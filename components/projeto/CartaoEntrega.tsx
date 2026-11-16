"use client";
import { useState } from "react";
import type { ItemCartao } from "@/lib/cartao";
import { Gaveta } from "../Gaveta";
import { CartaoItem } from "../CartaoItem";

type Props = { titulo: string; tarefas: ItemCartao[]; feitas: number; total: number; euId: string };

// entrega (frente) da sprint: menor que o cartão da tarefa e sem dono.
// clicar abre a gaveta lateral com as tarefas dela em tamanho completo (dono, status...); clicar numa tarefa abre os detalhes por cima
export function CartaoEntrega({ titulo, tarefas, feitas, total, euId }: Props) {
  const [aberta, setAberta] = useState(false);
  const nome = titulo.includes(" · ") ? titulo.split(" · ").slice(1).join(" · ") : titulo;
  return (
    <>
      <button type="button" className="cartao-entrega" aria-label={`abrir entrega ${nome}`} onClick={() => setAberta(true)}>
        <h3>{nome}</h3>
        <span className="entrega-progresso" aria-hidden><span style={{ width: `${total ? (feitas / total) * 100 : 0}%` }} /></span>
        <span className="m-mono">{feitas} de {total} {total === 1 ? "tarefa feita" : "tarefas feitas"}</span>
      </button>
      {aberta && (
        <Gaveta titulo={`entrega · ${nome}`} onFechar={() => setAberta(false)}>
          <p className="m-mono" style={{ margin: 0 }}>{feitas} de {total} {total === 1 ? "tarefa feita" : "tarefas feitas"} · {tarefas.length} nesta sprint</p>
          <div className="entrega-tarefas">
            {tarefas.map((t) => <CartaoItem key={t.id} item={t} euId={euId} semEntrega />)}
          </div>
        </Gaveta>
      )}
    </>
  );
}
