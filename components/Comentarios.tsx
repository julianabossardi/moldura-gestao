"use client";
import { useCallback, useEffect, useState } from "react";
import { supabaseNavegador } from "@/lib/supabase/client";

type Comentario = { id: string; texto: string; criado_em: string; autor: { nome: string } | null };

const quando = (iso: string) =>
  new Date(iso).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });

// comentários de uma tarefa: lista de baixo para cima (o mais novo por último) e um campo para escrever.
// um comentário escrito não muda e não se apaga
export function Comentarios({ itemId, euId }: { itemId: string; euId: string }) {
  const [supabase] = useState(() => supabaseNavegador());
  const [lista, setLista] = useState<Comentario[]>([]);
  const [texto, setTexto] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [aviso, setAviso] = useState("");

  const buscar = useCallback(async () => {
    const { data, error } = await supabase
      .from("comentarios")
      .select("id, texto, criado_em, autor:pessoas!autor_id(nome)")
      .eq("item_id", itemId)
      .order("criado_em", { ascending: true });
    return { lista: error ? null : ((data ?? []) as unknown as Comentario[]) };
  }, [itemId, supabase]);

  const carregar = useCallback(async () => {
    const r = await buscar();
    if (!r.lista) return setAviso("não consegui abrir os comentários agora.");
    setAviso("");
    setLista(r.lista);
  }, [buscar]);

  useEffect(() => {
    let vivo = true;
    buscar().then((r) => {
      if (!vivo) return;
      if (!r.lista) return setAviso("não consegui abrir os comentários agora.");
      setLista(r.lista);
    });
    return () => { vivo = false; };
  }, [buscar]);

  useEffect(() => {
    const canal = supabase
      .channel(`comentarios-${itemId}`)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "comentarios", filter: `item_id=eq.${itemId}` }, () => carregar())
      .subscribe();
    return () => { supabase.removeChannel(canal); };
  }, [carregar, itemId, supabase]);

  async function enviar() {
    const limpo = texto.trim();
    if (!limpo || enviando) return;
    setEnviando(true);
    const { error } = await supabase.from("comentarios").insert({ item_id: itemId, autor_id: euId, texto: limpo });
    setEnviando(false);
    if (error) return setAviso("o comentário não foi enviado. tente de novo.");
    setTexto("");
    setAviso("");
    carregar();
  }

  return (
    <div className="bloco" style={{ gap: 8 }}>
      <span className="m-meta">comentários{lista.length > 0 ? ` · ${lista.length}` : ""}</span>
      {lista.map((c) => (
        <div key={c.id}>
          <span className="m-meta">{(c.autor?.nome ?? "alguém").toLowerCase()} · {quando(c.criado_em)}</span>
          <p className="m-body" style={{ margin: "2px 0 0", whiteSpace: "pre-line" }}>{c.texto}</p>
        </div>
      ))}
      {lista.length === 0 && !aviso && <p className="aviso" style={{ margin: 0 }}>ainda sem comentários.</p>}
      <textarea
        className="campo"
        rows={2}
        maxLength={2000}
        placeholder="escreva um comentário"
        aria-label="novo comentário"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); enviar(); } }}
      />
      <div className="linha">
        <button className="btn" disabled={enviando || !texto.trim()} onClick={enviar}>comentar</button>
      </div>
      {aviso && <p className="erro" role="status" style={{ margin: 0 }}>{aviso}</p>}
    </div>
  );
}
