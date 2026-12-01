-- várias tarefas em andamento por pessoa: o gatilho que devolvia a anterior para "a fazer" sai
drop trigger if exists itens_um_fazendo on itens;
drop function if exists itens_um_fazendo();

-- na página inicial, quem tem mais de uma em andamento mostra a mais recente e "(+N)"
create or replace function equipe_resumo()
returns table (
  id uuid, nome text, estados estado_trabalho[],
  fazendo_id uuid, fazendo_titulo text,
  concluidos_7d int, ultima_atividade timestamptz, feliz boolean
)
language sql stable set search_path = public as $$
  select
    p.id, p.nome, p.estados,
    f.id,
    case when f.total > 1 then f.titulo || ' (+' || (f.total - 1) || ')' else f.titulo end,
    (select count(*)::int from itens i
       where coalesce(i.responsavel_id, i.autor_id) = p.id
         and i.status = 'concluida' and i.concluido_em >= now() - interval '7 days'),
    greatest(
      p.criado_em,
      (select max(i.ultima_movimentacao) from itens i where i.autor_id = p.id or i.responsavel_id = p.id),
      (select max(r.criado_em) from reacoes r where r.pessoa_id = p.id)
    ),
    exists (
      select 1 from itens e
       where e.tipo = 'entrega' and e.autor_id = p.id
         and (select count(distinct r.pessoa_id) from reacoes r
               where r.item_id = e.id and r.pessoa_id <> p.id
                 and r.criado_em >= now() - interval '48 hours') >= 2
    )
  from pessoas p
  left join lateral (
    select i.id, i.titulo, count(*) over () as total from itens i
     where i.responsavel_id = p.id and i.status = 'fazendo'
     order by i.ultima_movimentacao desc limit 1
  ) f on true
  where p.papel = 'socia' and p.ativa
  order by p.nome;
$$;

-- comentários nas tarefas (e em qualquer item): só as sócias leem e escrevem; texto não muda e nada é apagado
create table comentarios (
  id        uuid primary key default gen_random_uuid(),
  item_id   uuid not null references itens on delete restrict,
  autor_id  uuid not null references pessoas,
  texto     text not null check (length(trim(texto)) > 0 and length(texto) <= 2000),
  criado_em timestamptz not null default now()
);
create index on comentarios (item_id, criado_em);

alter table comentarios enable row level security;
create policy comentarios_le on comentarios for select to authenticated using (eh_socia());
create policy comentarios_escreve on comentarios for insert to authenticated with check (autor_id = auth.uid() and eh_socia());

create or replace function comentarios_imutavel() returns trigger
language plpgsql as $$
begin
  raise exception 'um comentário escrito não muda';
end $$;
create trigger comentarios_sem_update before update on comentarios for each row execute function comentarios_imutavel();
create trigger comentarios_sem_delete before delete on comentarios for each row execute function bloqueia_delete();

-- comentário novo conta como movimentação da tarefa
create or replace function comentario_movimenta_item() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  update itens set ultima_movimentacao = now() where id = new.item_id;
  return null;
end $$;
create trigger comentarios_movimenta_item after insert on comentarios
  for each row execute function comentario_movimenta_item();

alter publication supabase_realtime add table comentarios;
