"use client";
import { useState } from "react";
import type { ItemCartao } from "@/lib/cartao";
import { CartaoItem } from "../CartaoItem";

type Agrupar = "nenhum" | "pessoa" | "entrega" | "status";
const OPCOES: { valor: Agrupar; rotulo: string }[] = [
  { valor: "nenhum", rotulo: "todas" },
  { valor: "pessoa", rotulo: "por pessoa" },
  { valor: "entrega", rotulo: "por entrega" },
  { valor: "status", rotulo: "por status" },
];
const STATUS: Record<string, string> = { fazendo: "em andamento", aberta: "a fazer", concluida: "feita" };
const ORDEM_STATUS = ["em andamento", "a fazer", "feita"];

// as tarefas da sprint, com um filtro de organização: sem grupo, por pessoa, por entrega ou por status
export function TarefasDaSprint({ tarefas, euId }: { tarefas: ItemCartao[]; euId: string }) {
  const [agrupar, setAgrupar] = useState<Agrupar>("nenhum");

  const chave = (t: ItemCartao) =>
    agrupar === "pessoa" ? t.responsavel ?? "sem responsável"
    : agrupar === "entrega" ? t.entrega ?? "sem entrega"
    : agrupar === "status" ? STATUS[t.status] ?? t.status
    : "";
  const sem = (g: string) => g.startsWith("sem ");
  const nome = (g: string) => (g.includes(" · ") ? g.split(" · ").slice(1).join(" · ") : g);
  const grupos = [...new Set(tarefas.map(chave))].sort((a, b) =>
    agrupar === "status" ? ORDEM_STATUS.indexOf(a) - ORDEM_STATUS.indexOf(b) : Number(sem(a)) - Number(sem(b)) || nome(a).localeCompare(nome(b), "pt-BR"));

  return (
    <div className="entrega-grupo">
      <div className="linha" style={{ justifyContent: "space-between", flexWrap: "wrap" }}>
        <h3 className="entrega-titulo">tarefas da sprint <span className="m-mono">{tarefas.length}</span></h3>
        <div className="filtro-grupo" role="group" aria-label="organizar tarefas">
          {OPCOES.map((o) => (
            <button key={o.valor} type="button" className="btn sutil" aria-pressed={agrupar === o.valor} onClick={() => setAgrupar(o.valor)}>{o.rotulo}</button>
          ))}
        </div>
      </div>
      {grupos.map((g) => {
        const doGrupo = tarefas.filter((t) => chave(t) === g);
        return (
          <div key={g || "todas"} className="entrega-grupo">
            {agrupar !== "nenhum" && <h4 className="entrega-subtitulo">{nome(g)} <span className="m-mono">{doGrupo.length}</span></h4>}
            <div className="grade-cartoes">{doGrupo.map((t) => <CartaoItem key={t.id} item={t} euId={euId} />)}</div>
          </div>
        );
      })}
    </div>
  );
}
