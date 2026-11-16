-- entregas (frentes): o que a equipe quer ter pronto, ligando várias tarefas.
-- ajudam a ver em que cada sprint está focada. a tarefa aponta para a entrega; a entrega não tem prazo próprio.

create table entregas (
  id             uuid primary key default gen_random_uuid(),
  projeto_id     uuid not null references projetos,
  titulo         text not null,
  responsavel_id uuid references pessoas,   -- quem puxa a entrega (as tarefas podem ter outros donos)
  etapa          text,                       -- em que fase do plano ela cai (ex.: S1); só rótulo
  criado_em      timestamptz not null default now(),
  unique (projeto_id, titulo)
);
create index on entregas (projeto_id);

alter table entregas enable row level security;
create policy socia_entregas on entregas for all to authenticated using (eh_socia()) with check (eh_socia());
create trigger entregas_sem_delete before delete on entregas for each row execute function bloqueia_delete();

alter table itens add column entrega_id uuid references entregas;
create index on itens (entrega_id);
