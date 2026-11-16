"use client";
/* eslint-disable @next/next/no-img-element */
import { aindaNaoComeca, atrasada, importante, type ItemCartao } from "@/lib/cartao";
import { useDetalhe } from "./ProvedorDetalhe";
import { Avatar } from "./Avatar";
import { Icone } from "./Icone";
import { BotoesReacao } from "./BotoesReacao";

type Props = {
  item: ItemCartao;
  euId: string;
  destaque?: boolean; // tarefas da sessão: título um pouco maior
  mostrarProjeto?: boolean;
  semEntrega?: boolean; // dentro da gaveta da entrega, o nome dela já está no topo
  topo?: React.ReactNode; // linha acima do título (ex.: "por que agora")
  rodape?: React.ReactNode; // ações extras (começar, feita)
  onDragStart?: () => void;
};

// o cartão usado em todo lugar, compacto: bonequinho à esquerda, título, e numa linha só
// as marcas (importante, atrasada, em andamento), o projeto e as reações.
// clicar abre os detalhes na gaveta lateral
export function CartaoItem({ item, euId, destaque, mostrarProjeto, semEntrega, topo, rodape, onDragStart }: Props) {
  const { abrir } = useDetalhe();
  const tarefa = item.tipo === "tarefa";
  const pessoa = tarefa ? item.responsavel : item.autor;
  return (
    <article
      className={`cartao ${destaque ? "destaque" : ""} ${item.status === "fazendo" ? "fazendo" : ""} ${item.status === "concluida" && tarefa ? "feito" : ""}`}
      role="button"
      tabIndex={0}
      onClick={() => abrir(item.id)}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), abrir(item.id))}
      draggable={!!onDragStart}
      onDragStart={onDragStart}
      aria-label={`abrir ${item.titulo}`}
    >
      {item.imagem && <img className="cartao-img" src={item.imagem} alt="" loading="lazy" />}
      <div className="cartao-corpo">
        <Avatar nome={pessoa} tam={destaque ? 72 : 48} />
        <div className="cartao-texto">
          {topo}
          <h3 className="cartao-titulo">{item.titulo}</h3>
          <div className="cartao-meta">
            {importante(item) && <span title="importante" aria-label="importante"><Icone nome="importante" tam={16} /></span>}
            {atrasada(item) && <span title="atrasada" className="marca atrasada"><Icone nome="atrasada" tam={16} /> atrasada</span>}
            {item.status === "fazendo" && <span className="selo">em andamento</span>}
            {item.parte_de && <span className="m-mono" title="parte de outra tarefa">parte de: {item.parte_de}</span>}
            {item.entrega && !semEntrega && <span className="m-mono" title="entrega">entrega: {item.entrega}</span>}
            {item.recorrente && <span className="m-mono" title="tarefa que se repete">repete</span>}
            {item.espera && <span className="m-mono" title="espera outra tarefa">espera: {item.espera}</span>}
            {aindaNaoComeca(item) && <span className="m-mono">começa em {new Date(item.comeca_em + "T12:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })}</span>}
            {item.status === "concluida" && tarefa && <span className="m-mono">feita</span>}
            {item.status === "arquivada" && tarefa && <span className="m-mono">cancelada</span>}
            {mostrarProjeto && item.projeto && <span className="m-mono cartao-projeto">{item.projeto}</span>}
            <span className="cartao-reacoes" onClick={(e) => e.stopPropagation()}>
              <BotoesReacao itemId={item.id} euId={euId} foguinho={item.reacoes.foguinho} estrela={item.reacoes.estrela} />
            </span>
          </div>
        </div>
      </div>
      {rodape && <div className="cartao-acoes" onClick={(e) => e.stopPropagation()}>{rodape}</div>}
    </article>
  );
}
