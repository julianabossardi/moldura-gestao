-- duração da sprint por projeto: o padrão continua quinzenal (14 dias); o folga trabalha em sprints semanais até o lançamento.
alter table projetos add column sprint_dias int not null default 14 check (sprint_dias between 7 and 28);
