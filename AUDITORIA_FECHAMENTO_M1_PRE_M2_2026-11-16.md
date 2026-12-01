# STAGIO 360 — Auditoria técnica do M1 / preparação do M2

**Versão de controle: 01/12/2026. Estado: M1 ainda parcial, não homologado integralmente.**

Este é um **resumo público de indicadores técnicos**. Identificações completas de colaboradores, fichas funcionais, comentários privados, dados de questionários e justificativas de homologação estão exclusivamente nas fontes institucionais autorizadas e nas tabelas protegidas do Supabase. O histórico individual de decisões não deve ser publicado neste repositório.

## Integridade das fontes do primeiro módulo

| Fonte | Quantidade | Ressalva |
| --- | ---: | --- |
| Formulários de alunos e famílias | 423 | Chaves de origem distintas |
| Itens desses questionários | 19.016 | Não equivalem a participantes |
| NPS válidos | 408 | 15 formulários não possuem nota NPS válida |
| Formulários FII (6º–8º) | 96 | 7.804 itens |
| Formulários 9º ano | 41 | 3.360 itens |
| Formulários Ensino Médio | 38 | 3.384 itens |
| Formulários famílias | 248 | 4.468 itens |
| Itens de coordenação FII/EM | 297 | 212 objetivos; 85 qualitativos; segmento compartilhado não deve ser duplicado |
| Evidências qualitativas legadas | 1.400 | Fontes individuais com restrições próprias |
| Pontuações AUTO legadas | 462 | Docentes podem atuar em mais de uma etapa |
| Pontuações de coordenação FI | 167 | Universo distinto |
| Planejamentos individuais 2026 | 336 | Mantidos na base original |
| Respostas completas à autoavaliação não incorporadas | 8 | 21 itens cada: 168 itens em staging protegido |
| Respostas incompletas preservadas | 6 | Não pontuadas |
| Respostas legadas exatamente conciliadas | 22 | Sem reinserção |

Todas as fontes continuam segregadas por ano, ciclo, público, etapa, turma e identidade, conforme aplicável. Nenhuma ausência de dados deve ser convertida em nota zero.

## Homologação de identidade / planejamento

O controle usa **32 combinações de docente e etapa**. A sequência de decisões institucionais preservadas em trilha privada foi:

| Marco | Vínculos homologados acumulados | Pendentes |
| --- | ---: | ---: |
| Fotografia anterior ao primeiro lote | 16 | 16 |
| Lote de validação 1 | 19 | 13 |
| Lote de validação 2 | 22 | 10 |
| Lote de validação 3 | 26 | 6 |
| Lote de validação 4 | 30 | 2 |
| Confirmação adicional de autoria | **31** | **1** |

O primeiro e segundo lotes concluíram todos os sete vínculos de planejamento do Ensino Médio, sem duplicar identidades canônicas. Nos lotes posteriores foram confirmados oito vínculos da origem Educação Infantil; quando havia cadastro canônico anterior, ele foi reutilizado.

**Resta exatamente um vínculo de planejamento sem nome completo formal confirmado.** A indicação institucional recebida identifica a docente pela área de atuação (Música) e pelo primeiro nome, mas não comprova um sobrenome; o caso permanece em `pending_review`, com nota documental preservada e sem identidade fictícia. O caso anterior de homonímia foi resolvido por decisão explícita e reuso do cadastro canônico correto. Não se infere identidade por prenome ou pelo código do questionário.

### Tratamento do 1º ano

A visão `public.stg_360_curricular_stage_2026` deriva `curricular_stage='fundamental1'` em **51 planejamentos de 1º ano** cuja etapa original estava marcada como `infantil`. A classificação original da fonte não é sobrescrita. A distinção curricular também precisa ser aplicada às autoavaliações antes de sua agregação por etapa.

## Conciliação das autoavaliações

Há 36 submissões originais em 2026-M1: 22 coincidem exatamente com o legado; oito estão completas e ainda não importadas; seis estão incompletas e preservadas fora do cálculo.

A rotina protegida `public.stg_360_integrate_autoeval` exige sessão autenticada de administração ou direção, identidade canônica, compatibilidade de etapa, justificativa individual, 21 critérios sem duplicação e ausência de AUTO M1 anterior. Ela grava o aprovador real em `imported_by`. Não se devem efetuar inserções diretas para simular autorização ou reutilizar artificialmente a identidade de outro usuário.

**Oito das oito respostas completas passaram na pré-verificação técnica após as decisões institucionais.** Uma identidade antes ambígua foi homologada, a equivalência de nome abreviado foi registrada em tabela privada e as duas respostas de professoras do 1º ano receberam decisão analítica específica de Fundamental I, preservando a autodeclaração Educação Infantil. A função de importação foi ajustada para aplicar essa distinção com checagem por fonte e identidade. Nenhuma nota foi incorporada nesta etapa.

## Blocos docentes das pesquisas de estudantes

Há **38 blocos originais** em FII (6º–8º), 9º ano e Ensino Médio. A tabela de origem `public.stg_360_survey_teacher_blocks` mantém deliberadamente o status imutável `source_only`, para preservar a referência correta à pergunta e à coorte.

Criou-se o controle auxiliar `public.stg_360_survey_block_review` (RLS + leitura restrita a master/admin), sem alterar respostas:

- **27 propostas de correspondência** entre rótulo de origem e identidade canônica. O estado `proposed` **não** é homologação.
- **11 blocos com identificação ainda insegura**, `needs_review`, devido a apelidos, homônimos, códigos reutilizados ou ausência de identidade.
- **0 vínculos de pesquisa estudantil promovidos por esse controle.**

Os códigos das pesquisas são vinculados ao **par (`cohort`, `block_number`)**, nunca tratados como IDs universais. O painel de Integração apresenta todos os 38 casos apenas para o perfil autorizado.

## Controles técnicos implementados

1. `stg_360_m1_quality_gate_curricular_stage_normalization_20261116`: visão curricular derivada e gate operacional protegido.
2. `stagio360_m1_fk_indexes_pre_m2_20261116`: índices de chaves estrangeiras para monitoramento de desempenho.
3. `stagio360_private_institutional_chat_confirmation_audit_20261201`: decisões institucionais documentadas no esquema privado, sem atribuição de assinatura eletrônica indevida.
4. `stagio360_m1_source_block_review_without_reassigning_answers_20261201`: fila de conferência dos blocos docentes, com acesso RLS e sem atribuição de notas.
5. Código da administração atualizado para exibir o gate M1 e a fila de conferência; a integração de autoavaliação exige autenticação e aprovação explícita no próprio painel.

## Critérios de fechamento

O ciclo permanece `2026-M1 = partial`, com `2026-M2` e `2026-M3 = not_imported`. O gate `public.stg_360_m1_gate` permanece em `requires_institutional_review` até as homologações e conciliações reais. A condição de fechamento **não deve ser satisfeita artificialmente** alterando rótulos de status ou aceitando automaticamente candidatos. Testes de permissão por SQL não substituem testes com login real no site publicado.

A declaração de `validated` depende de verificação da execução completa e do encerramento documentado das exceções, sem expor dados privados no painel público.

**Painel institucional:** https://henriquebovolopes-svg.github.io/stagio-360/admin/integracao.html

## Adendo histórico anterior às últimas decisões — 01/12/2026

A pesquisa documental adicional localizou as quatro respostas M1 com correspondência literal de identidade e etapa, mais uma equivalência de nome abreviado previamente confirmada e registrada no banco. A equivalência está protegida em `private.stg_360_autoeval_alias_approvals`, e a rotina `stg_360_integrate_autoeval` foi alterada **somente para aceitar aliases aprovados por fonte exata + identidade canônica**. Permanecem os filtros de direção autenticada, unicidade, 21 critérios válidos e verificação contra pontuações AUTO legadas.

A visão `public.stg_360_m1_autoeval_preflight` (segurança `security_invoker`, escopo master/admin) foi testada em uma **sessão de leitura simulada**, resultando em:
- **5 autoavaliações** tecnicamente elegíveis para importação com login master/admin;
- **2 respostas** com divergência curricular entre autodeclaração Infantil e planejamento de 1º ano (bloqueadas na interface até decisão de etapa);
- **1 resposta** cuja autoria nominal dos planejamentos permanece pendente;
- **0 notas novas importadas** no momento da auditoria.

Foi disponibilizada no painel administrativo a revisão individual dos 38 blocos e uma ação de **aprovação conjunta em transação atômica**, através de `public.stg_360_approve_survey_proposals`. A função é `SECURITY INVOKER` e exige `auth.uid()` de master/admin ativo, justificativa, contagem esperada idêntica e aprovação comprovada. Os blocos não identificáveis podem ser encerrados como exceções documentadas e **continuam sem atribuição pessoal**. A tabela original continua `source_only` por desenho e não é adulterada.

O `stg_360_m1_gate` diferencia os **38 blocos preservados na origem** de `survey_blocks_identity_confirmed`, `survey_blocks_pending_identity_decision` e `survey_blocks_exception_closed`. O gate requer **zero decisões pendentes**, admitindo exceções justificadas, além de vínculos de planejamento, autoavaliações e status `validated`. Assim, ele deixa de depender da alteração indevida do estado imutável da fonte.

Fotografia anterior à confirmação adicional: **30/32 vínculos homologados**, **2 vínculos indefinidos**, **27 propostas de bloco**, **11 blocos que exigem identificação ou exceção**, **8 autoavaliações completas ainda em staging**, **336 planejamentos intactos**, `2026-M1=partial`, `M2/M3=not_imported`.

Os controles RLS foram aplicados às novas tabelas e o acesso não autenticado às propostas, aliases e rotina de aprovação em lote está negado. O relatório de segurança continua apontando observações já existentes sobre RPCs `SECURITY DEFINER` que fazem checagens internas de autorização, e configuração de proteção contra senha vazada desativada no Auth, dependente de ajuste administrativo. Índices de FK novos foram criados, inclusive sobre o usuário revisor dos blocos.

**Limitação de validação:** análise SQL e verificação sintática do código administrativo foram executadas; não houve login real de direção em navegador publicado nem importação de notas sem tal sessão.

## Atualização mais recente — 01/12/2026 (autoria adicional, decisão curricular, fechamento técnico)

Uma associação adicional de planejamento foi homologada por confirmação expressa da direção, reutilizando a identidade canônica preexistente da pessoa correta. O outro cadastro homônimo permaneceu separado, e a trilha de auditoria da decisão foi inserida no esquema privado. O único vínculo remanescente carece de sobrenome documentado; foi registrada a indicação funcional fornecida pela direção, mas ela **não foi promovida a nome civil**. Resultado: **31 vínculos confirmados de 32 (96,875%)**, um pendente.

As duas professoras com planejamentos exclusivamente de 1º ano receberam decisões privadas para uso analítico em **Fundamental I**. A origem da pesquisa de autoavaliação continua **Educação Infantil** e o formulário de planejamento mantém a etapa original. As decisões ficam em `private.stg_360_autoeval_curricular_decisions`, protegidas por RLS, com chave composta da resposta e referência exata à identidade canônica. Foram verificados 22 e 25 planejamentos do primeiro ano respectivamente; a normalização derivada do acervo permanece em 51, incluindo 4 registros de docente cuja identificação formal ainda está pendente.

A RPC `stg_360_integrate_autoeval` passa a **impedir** importação de docente com planejamentos exclusivos de 1º ano como Educação Infantil sem decisão específica e confrontação da quantidade de planejamentos originais. Diante da decisão válida, a etapa armazenada nos itens importados será `fundamental1`, sem editar a etapa declarada no questionário original.

A visão protegida `stg_360_m1_autoeval_preflight` foi testada em modo somente leitura com perfil master simulado. Resultado atual: **8/8 respostas completas `eligible_for_authenticated_master_import`**, com distribuição analítica **4 Infantil, 2 Fundamental I, 2 Médio**. São **168 itens** preparados, mas **zero inseridos** até autenticação e aceite da direção.

Para reduzir etapas manuais foi criada a função `public.stg_360_integrate_m1_autoevals_batch`, `SECURITY INVOKER`, que exige sessão master/admin ativa, confirmação individual de elegibilidade, justificativa institucional, contagem esperada e chamada à RPC original por fonte; tudo em **uma única transação com reversão integral diante de divergências**. A página administrativa apresenta botão de importação conjunta, mas não executa operação sem autenticação e aprovação expressa.

Permanecem **27 propostas nominais não homologadas** e **11 blocos ainda sem identidade segura** nas pesquisas de estudantes, preservando comentários e notas brutos. A interface master oferece homologação conferida em lote e encerramento dos casos irresolúveis como exceções, sempre com justificativa e aprovação autenticada. Não há atribuição automática de professor a resposta anônima ou ao código de outra coorte.

O estado do ciclo continua **M1 parcial**, M2 e M3 não importados. O fechamento integral só deverá ser declarado após resolver o vínculo nominal remanescente, integrar fontes autenticadas, revisar os 38 blocos, testar a aplicação publicada com login de direção e revisar a consistência final de status. Todos os 336 planos de origem foram preservados; nenhuma pontuação nova foi importada nessa rodada.

## Fechamento definitivo condicionado — 01/12/2026

A gestão solicitou o encerramento do primeiro módulo. Foi executada uma nova consulta de verificação no Supabase, **sem inserir notas nem alterar o ciclo**. A fotografia verificada é:

| Condição | Estado antes das aprovações |
| --- | --- |
| Vínculos de planejamento homologados | 31/32 |
| Vínculos de planejamento com exceção autenticada | 0 |
| Autoavaliações completas aptas a importar | 8/8 |
| Autoavaliações novas já importadas | 0/8 (0/168 notas) |
| Blocos de pesquisa com candidato a homologar | 27 |
| Blocos de pesquisa ainda sem identificação segura | 11 |
| Blocos de pesquisa homologados ou com exceção aprovada | 0/38 |
| M1 | `partial` |
| M2 | `not_imported` |

### Novo protocolo de encerramento

Foram implementados controles separados para:

1. **Exceção auditada de identidade incompleta:** uma docente de Música está identificada apenas por primeiro nome/área funcional nos nove planos; a direção master/admin pode encerrá-los **como fonte sem identidade canônica**, sem fabricar sobrenome, sem reaproveitar pessoa errada e sem atribuir avaliações. A exceção é auditada em `private.stg_360_planning_exception_approvals` e refletida no gate; permanece distinta dos 31 vínculos de fato confirmados.
2. **Integração das oito autoavaliações:** a rotina existente `stg_360_integrate_m1_autoevals_batch` incorpora, em uma única transação autenticada, oito respostas de 21 critérios cada, incluindo as duas decisões individuais de enquadramento curricular do primeiro ano, mantendo a autodeclaração original.
3. **Decisão dos blocos de questionário:** `stg_360_approve_survey_proposals` e `stg_360_close_unidentifiable_survey_blocks` exigem direção autenticada e justificativa. A identidade dos blocos é por coorte e posição original; uma exceção não gera pontuação pessoal.
4. **Homologação final do ciclo:** `stg_360_finalize_m1_2026` foi adicionada como função `SECURITY INVOKER`, executável somente por sessão autenticada master/admin autorizada. Antes de mudar o estado para `validated`, verifica 32 vínculos com confirmação ou exceção, 336 planos, oito fontes AUTO importadas, 168 notas únicas, 38 blocos docentes decididos com revisor real, 423 formulários e 19.016 respostas da fonte, enquadramento curricular das duas professoras de primeiro ano, e o isolamento do M2. Qualquer falha reverte a operação. Após a validação exige que `stg_360_m1_gate.gate_status='ready_for_m2'` e registra `private.stg_360_m1_closeout_audit` com o aprovador real.

A página administrativa foi atualizada para apresentar um fluxo visível de exceção nominal, revisões de fontes e botão final condicionado. A SQL, as permissões RLS e a leitura do gate foram verificadas. As novas RPCs não possuem permissão de execução para `anon`; o histórico de decisões só pode ser assinado por pessoa autenticada.

**Estado real:** a infraestrutura está preparada, porém **o encerramento ainda não foi executado**, pois não houve sessão master real para assinar aprovações e integrar dados. Não atribuir status `validated` antecipadamente. As planilhas do M2 serão tratadas em etapa independente, sem sobrescrever M1.

## Homologação nominal concluída — 01/12/2026

A direção confirmou explicitamente o **nome civil completo** da última docente cujos nove planejamentos estavam associados somente a um nome abreviado. A descrição anterior que misturava nome e disciplina foi descartada como sobrenome. O cadastro canônico foi criado e o vínculo confirmado, com um evento individual em `private.stg_360_chat_homologation_audit`; a lista de conferência nominal antiga foi arquivada. Nenhum outro professor com nome semelhante foi fundido nem tiveram respostas ou notas atribuídas.

A leitura SQL após a transação confirmou: **32/32 vínculos de planejamento `confirmed`**, zero vínculos `pending_review`, zero `confirmed` sem identidade, e **336 planejamentos originais inalterados**. Entre os nove planos desse vínculo, quatro se referem curricularmente ao 1º ano do Fundamental I, preservando a etapa informada no formulário da fonte.

A exceção nominal antes preparada **não foi utilizada** (zero registros) porque houve confirmação do nome completo. A tabela de exceções e a ação do painel permanecem disponíveis apenas para outros cenários legitimamente não solucionáveis, mas o gate automaticamente esconde a etapa quando não existe vínculo pendente.

**Estado atual, distinto da conclusão da homologação de identidades:** `stg_360_m1_gate`: `links_confirmed=32`, `links_total=32`, `planning_links_pending=0`, `completed_autoevals_pending=8`, `survey_blocks_pending_identity_decision=38`, `gate_status=requires_institutional_review`. Não há notas novas integradas e o ciclo M1 continua `partial`; M2 continua `not_imported`.

Para concluir M1, direção master/admin deve integrar as oito autoavaliações completas em transação assinada (168 critérios), homologar ou encerrar com exceção documentada os 38 blocos por coorte e executar `stg_360_finalize_m1_2026` após verificação final. Não antecipar `validated`.

## Homologação consolidada — operação autenticada e verificação de bloqueio

**Autorização expressa pelo responsável no ChatGPT em 01/12/2026:** concluir aprovações e homologar o M1. A autorização foi recebida, porém o canal técnico Supabase deste assistente usa a sessão SQL `postgres`, sem `auth.uid()` da conta master do Stagio 360. É proibido registrar esse acesso como se fosse uma assinatura de direção.

Em resposta, foi implementada a RPC `public.stg_360_approve_and_finalize_m1_2026(8,27,11,text,boolean,boolean)`, `SECURITY INVOKER`, acessível somente a `authenticated`, que verifica papel `master/admin` ativo e confirmação expressa das correspondências nominais e das exceções. A execução será **atômica**: integra oito autoavaliações completas (168 itens), confirma 27 propostas de blocos docentes após revisão, encerra 11 blocos ambíguos como exceções sem atribuição pessoal e chama `stg_360_finalize_m1_2026`, com validação de integridade e criação de trilha privada de aprovação. Qualquer erro provoca `ROLLBACK` integral.

A página `admin/integracao.html` disponibiliza a ação **“Integrar, aprovar e homologar M1 em uma transação”**, com justificativa editável, duas confirmações explícitas e leitura posterior de `stg_360_cycles` e `stg_360_m1_gate`. Somente a ação de uma sessão institucional real pode executar as mudanças.

**Teste técnico realizado:** uma chamada à RPC sem `auth.uid()` foi rejeitada pela validação de autenticação, antes de qualquer alteração. A sessão técnica não foi convertida em uma conta master, e nenhum `reviewed_by` ou `imported_by` fictício foi atribuído.

**Último estado verificado antes de um clique autenticado:** `32/32` vínculos confirmados, zero exceções de planejamento, oito autoavaliações completas em staging (168 itens), **zero autoavaliações importadas**, 27 blocos `proposed`, 11 `needs_review`, zero blocos homologados, `2026-M1=partial`, `2026-M2=not_imported`, `gate_status=requires_institutional_review`. **Não declarar homologação concluída até que o banco registre `validated` e `ready_for_m2`.**

## Diagnóstico de rejeição da homologação no painel — 01/12/2026

A direção comunicou ter aceitado a homologação, mas a consulta de consistência ao Supabase mostrou que **não houve transação persistida**. Registros operacionais do Postgres confirmaram duas invocações reais da RPC de encerramento a partir do PostgREST autenticado, com erro `P0002: query returned no rows`, na verificação do status do M2. Não houve importação parcial porque a transação foi revertida antes de inserir notas ou aprovações.

**Causa:** `stg_360_approve_and_finalize_m1_2026` lia o M2 com `SELECT ... FOR UPDATE`, embora a política de UPDATE para `stg_360_cycles` só permita modificar o M1. O filtro de RLS fez a linha M2 não aparecer em uma leitura com bloqueio, disparando `INTO STRICT`.

**Correção aplicada na migration** `stagio360_m1_fix_m2_rls_for_update_blocking_one_shot_20261201`: manter `SELECT ... FOR UPDATE` apenas no M1 e consultar o M2 por `SELECT` simples, exclusivamente para verificar que continua `not_imported`; a função não altera o M2. As verificações de autorização institucional, escopo, identidade, critérios, auditoria e rollback permanecem. Conferido em SQL: inexistência de `module='M2' FOR UPDATE`, preservação de `module='M1' FOR UPDATE`, papel `authenticated` com SELECT e UPDATE nas colunas de M1, e ausência de autorização da função para acesso anônimo.

**Status pós-correção, antes de nova execução autenticada:** M1 `partial`; M2 `not_imported`; 0 autoavaliações importadas, 0 notas novas, 0 blocos homologados, 0 termos de homologação final. A correção de SQL **não altera o resultado retroativamente**. A direção precisa acionar novamente a aprovação consolidada no painel para efetivar a homologação. Só após leitura de `M1=validated` e `gate_status=ready_for_m2` se considerará o encerramento realizado.

## CERTIDÃO TÉCNICA — M1 2026 HOMOLOGADO

**Estado oficial, confirmado diretamente no Supabase em 01/12/2026:** o ciclo `2026-M1` está com `data_status='validated'`, e a visão protegida `public.stg_360_m1_gate` retorna `gate_status='ready_for_m2'`. A homologação final consta em `private.stg_360_m1_closeout_audit`, com aprovador autenticado e horário de registro **2026-12-01 18:45:20.722732+00** (15h45 em Brasília). Esta seção **prevalece sobre os instantâneos históricos anteriores** deste documento, nos quais M1 ainda constava como parcial.

| Verificação de encerramento | Resultado do banco |
| --- | ---: |
| Planejamentos originais intactos | 336 |
| Vínculos de planejamento confirmados | 32/32 |
| Vínculos de planejamento pendentes | 0 |
| Exceções de planejamento | 0 |
| Autoavaliações novas importadas | 8 |
| Critérios AUTO novos incorporados | 168 |
| Identidades AUTO distintas | 8 |
| Importações AUTO na etapa analítica Infantil | 4 |
| Importações AUTO na etapa analítica Fundamental I | 2 |
| Importações AUTO na etapa analítica Ensino Médio | 2 |
| Blocos de pesquisas estudantis homologados, com revisor autenticado | 27 |
| Blocos de pesquisas estudantis fechados por exceção, sem associação pessoal | 11 |
| Pendências de decisão nos blocos | 0 |
| Ciclo 2026-M1 | `validated` |
| Controle operacional M1 | `ready_for_m2` |
| Ciclo 2026-M2 | `not_imported` |
| Ciclo 2026-M3 | `not_imported` |

A conferência das 38 decisões de bloco encontrou **27 `confirmed` com registro de revisor e 11 `unresolvable` com registro de revisor**. Em todos os 11 casos de exceção o candidato canônico permanece nulo, de modo que não há atribuição de pontuação docente sem prova de identidade.

A distribuição analítica das oito autoavaliações é Infantil (4), Fundamental I (2) e Médio (2). As declarações originais de Educação Infantil das duas professoras com turmas de 1º ano continuam preservadas na origem, conforme a decisão curricular auditada em tabela privada.

**Declaração de fechamento:** M1 2026 está homologado e tecnicamente liberado para iniciar a carga independente do M2. O fato de M2 continuar `not_imported` não representa falha da homologação M1. Novas respostas M2 devem ser importadas em um universo próprio e só se tornam comparáveis após harmonização de itens, etapas e chaves de coorte. Não reutilizar automaticamente decisões nominais do M1 para resolver ambiguidades novas do M2.

O relatório mantém o histórico técnico anterior para rastreabilidade, mas sua conclusão atual é inequívoca: **M1 concluído, validado e pronto para M2.**
