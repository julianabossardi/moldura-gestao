# tarefas da reunião de 10/11 · para subir no sistema

Extraído da transcrição da reunião das três sócias (a data de 10/11 foi deduzida: a fala diz "amanhã, quarta"; escrito em 13/11/2026). A transcrição não separa as vozes: o dono vem da fala quando ela diz, e do papel quando não diz (marcado "papel" ou "provável").

## como subir

1. Mostre primeiro o que entraria, o que seria pulado e o que seria atualizado (modo simulação). Só grave depois de eu confirmar.
2. Não duplique: compare título e projeto com o que já está no banco. O que está em "já existem" só ganha atualização, nunca tarefa nova.
3. Cada item leva o `trecho` indicado (literal da transcrição) e `dono_origem`: `fala` quando a fala diz quem faz, `papel` quando é sugestão.
4. Prioridade: `alta` só no folga e só para o que é necessário para publicar. O resto do folga é `media`. A moldura é `media` ou `baixa`.
5. Origem: `reuniao`. Data da reunião: 10/11/2026.
6. Onde o dono está como "sem dono", deixe sem responsável (não atribua a ninguém).

## tarefas novas · moldura

| título | dono | origem do dono | prio | prazo | trecho | definição de pronto |
|---|---|---|---|---|---|---|
| mandar mensagem à Júlia avisando do lançamento da moldura | juliana | fala | media | 13/11/2026 | "eu vou mandar uma mensagem pra ela essa semana" | mensagem enviada |
| marcar conversa com a Dani sobre projetos na GIZ | juliana | fala | baixa | | "a gente ficou na verdade de marcar pra conversar" | conversa marcada |
| receber os dados da GIZ e fazer o inventário de dados | sem dono | | media | `comeca_em` 13/11/2026 | "ela vai me enviar o que os doutores já reuniram de dados" | dados recebidos e catalogados (o que existe, formato, possibilidades de visualização) |
| ↳ montar a proposta de visualização para o aditivo de 10 mil | sem dono | | media | | "fazer tipo a proposta em cima do inventário de dados" | proposta pronta para a pessoa levar à GIZ (772 municípios, lentes de gênero e raça, por ano e por base) |
| finalizar os cadastros individuais em consultorias (UNESCO, PNUD) e o da moldura como empresa | juliana | fala | media | 13/11/2026 | "tá na lista pra finalizar até o final dessa semana" | cadastros enviados |
| fazer o cadastro no Sebrae | juliana | fala | baixa | | "esse da Sebrae também pra depois" | cadastro enviado |
| ver como funciona o contrato por tempo determinado do Banco Mundial | juliana | fala | baixa | | "depois dá uma olhada em como funciona do Banco Mundial" | resumo do que pede, inclusive a indicação |
| subir o repositório de editais no GitHub da moldura (privado) e convidar Lari e Viviane | juliana | fala | media | | "eu vou subir pelo da moldura" | repositório privado na conta da moldura, com as duas como membros |
| gerar o perfil no sistema de editais e mandar para Lari e Viviane revisarem | juliana | fala | media | | "eu vou gerar um perfil do sistema aí eu vou mandar pra Lari revisar" | perfil enviado às duas |
| ensinar a Viviane o fluxo de posts da moldura | juliana | fala | media | | "me chama amanhã entre 9h10" | Viviane sabe pedir um post usando as skills da moldura |

Observação sobre os dois últimos: a Juliana marcou com a Viviane para 11/11, das 9h às 10h, que já passou. Se o banco não tiver como feita, crie sem prazo e marque como `fazendo`.

## tarefas novas · folga

| título | dono | origem do dono | prio | prazo | trecho | definição de pronto |
|---|---|---|---|---|---|---|
| aplicar as migrations pendentes do novo design, ou mandar a lista para a Viviane | larissa | fala | alta | | "tenho na lista todos que eu não fiz" | migrations aplicadas e catálogo, agenda e filtros carregando |
| fazer a sessão de teste do folga (home e mais uma página) | juliana (marca); as três testam | papel | alta | feito em 13/11/2026 | "preciso ser uma sessão de teste" | sessão feita com as três e problemas listados | 
| corrigir evento que aparece em dia errado (só aos domingos aparecendo hoje; datas 8, 22 e 29 lidas como 8 a 29) | viviane | papel | alta | | "era oito 22 e 29" | os dois casos corrigidos e nenhum evento de hoje com data errada |
| investigar os 47% de eventos recusados por risco médio e mostrar os critérios de forma visual | viviane | fala | media | | "47 por cento recusados por risco médio" | causa encontrada e critérios (objetivos e subjetivos) visíveis |
| criar o log do pipeline: motivo da recusa, descrição, data e link original | viviane | fala | media | | "criar uma rotina no Vercel de log" | cada execução grava os recusados com esses campos |
| levantar o que muda no banco para mais de uma cidade (duplicados entre cidades, coordenadas, OpenStreetMap ou API do Google) | viviane | fala | media | | "eu posso reestruturar o banco" | lista de mudanças e riscos escrita, com recomendação |
| confirmar a virada do hackathon do folga (18 para 19 ou 19 para 20 de novembro) | juliana | papel | alta | | "mais perto a gente decide" | data confirmada com as três |

O teste do folga foi feito em 13/11: suba essa tarefa como concluída (`status: concluida`), sem duplicar.


## marco

| projeto | marco | data | observação |
|---|---|---|---|
| folga | hackathon para fechar o folga | 18/11/2026 a 20/11/2026 (provisório) | Juliana pôs na agenda de quarta à noite até sexta "2h00" (provavelmente 14h; confirmar). A virada ainda será escolhida. O dia 20/11 é feriado. |

## já existem no app: só atualizar

| tarefa existente | o que atualizar |
|---|---|
| pegar o número DUNS e passar para a Viviane | `comeca_em` 12/11/2026, já definido. Trecho: "assim que ele chegar é pra eu mandar pra Vivi" |
| refazer o design da home do folga (Lari) | no objetivo: a home mostra de 3 a 5 eventos, nunca um só, e nunca sugere um evento de hoje que possa estar errado. Trecho: "não vou botar mais do que cinco" |
| refazer o design da agenda do folga (Lari) | no corpo: "tá quase pronta, tem que subir", subir antes da sessão de teste |
| revisar o texto da landing, as notificações e o fluxo da newsletter (Juliana) | sem mudança. Só registrar no corpo da landing: a Viviane já fez e ainda não teve feedback |
| montar o mecanismo de posts automáticos (Viviane) | no corpo: depende de a Lari liberar o visual. A Viviane pega na semana seguinte à reunião |
| criar um post para as redes usando o plugin do folga (Viviane) | na definição de pronto: antes, três rodadas de teste de direção de arte; a que a Juliana aprovar vira referência salva |
| terminar o mecanismo de inscrição em editais (Juliana) | sem mudança |
| tarefas de editais para a Lari e a Viviane (revisar o perfil, indicar duas referências, listar cursos, oficinas e mentorias, gravar um áudio) | a Juliana disse que já criou. Confira se existem. Se não, crie para as duas, em `media`, sem prazo |

## como a Larissa trabalha (não aplicar ainda; a Juliana revê depois)

A Larissa disse que não pega página, pega fluxo ("eu nunca pego página, eu pego fluxo"). Ela está nos fluxos da tela inicial: home até evento, home até catálogo, e o fluxo da agenda. A Juliana vai rever as tarefas por página mais tarde. Não mexa nelas.

## decisões

| decisão | trecho |
|---|---|
| a home mostra de 3 a 5 eventos, nunca um só | "não vou botar mais do que cinco" |
| o app mostra só o Rio por enquanto, com filtro | "só apareceu do Rio por enquanto" |
| banco e pipelines ficam preparados para mais cidades | "deixar o app preparado e os pipelines montados pra mais" |
| o repositório de editais fica privado e compartilhado com as sócias | "pode deixar privado o projeto" |

Decisões não geram tarefa. Os desdobramentos, se quiser mostrar, são só sugestão.

## ideias

- Mais posts sobre os projetos de data viz (Ethos, Vetor, escala de cor do mapa), guardando alguns para a divulgação do site na volta às aulas. Trecho: "eu queria mais narrativa no Instagram sobre isso".
- Estudar Salvador, São Paulo e Brasília como próximas cidades. Trecho: "vamos começar a estudar Salvador".
- Apostar na curadoria manual como diferencial difícil de copiar. Trecho: "pegar as nossas coisinhas diferentes e enfatizar elas".
- Entender como manter domínios, banco e custos, e transferir para o cliente. Trecho: "tem que entender melhor como é que a galera faz pra manter isso".
- Mostrar na home quanto mais há no catálogo. Trecho: "o quanto mais que tem".
- Medir a lentidão ao carregar eventos e imagens antes da divulgação e estimar o custo. Trecho: "quanto mais o lado a gente tiver talvez mais isso vai ficar pesado".
- App de gestão: as tarefas ainda não aparecem em todos os lugares, e falta vincular a gravação da reunião. Projeto: `app-gestao` (ou `moldura`). Trecho: "ainda não fiz toda essa parte".

## já feito (entram como concluídas, sem duplicar)

- Os dois posts da semana (recorrência de posts desta semana). Trecho: "eu fiz dois posts agora".
- Landing do folga montada pela Viviane.
- Cores e tipografia do folga.
- Espaçamento, bordas e sombras do folga.
- Botões e campos do folga.
- Catálogo voltou a carregar eventos.

Navegação e ícones: a gravação está cortada nesse trecho. Não marque como feitos.

## perguntas abertas (não suba nada sobre elas)

1. Quem estava falando do projeto da GIZ? As duas tarefas dos dados ficaram sem dono.
