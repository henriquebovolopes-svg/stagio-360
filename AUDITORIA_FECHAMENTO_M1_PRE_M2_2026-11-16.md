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
| Lote de validação 4 | **30** | **2** |

O primeiro e segundo lotes concluíram todos os sete vínculos de planejamento do Ensino Médio, sem duplicar identidades canônicas. Nos lotes posteriores foram confirmados oito vínculos da origem Educação Infantil; quando havia cadastro canônico anterior, ele foi reutilizado.

**Restam exatamente dois vínculos de planejamento sem confirmação nominal.** Um contém múltiplas identidades plausíveis com prenomes semelhantes e outro carece de nome completo verificado. Os registros seguem com `link_status='pending_review'`. Não é permitido inferir identidade pelo prenome, pelo número da turma ou pelo código de questionário.

### Tratamento do 1º ano

A visão `public.stg_360_curricular_stage_2026` deriva `curricular_stage='fundamental1'` em **51 planejamentos de 1º ano** cuja etapa original estava marcada como `infantil`. A classificação original da fonte não é sobrescrita. A distinção curricular também precisa ser aplicada às autoavaliações antes de sua agregação por etapa.

## Conciliação das autoavaliações

Há 36 submissões originais em 2026-M1: 22 coincidem exatamente com o legado; oito estão completas e ainda não importadas; seis estão incompletas e preservadas fora do cálculo.

A rotina protegida `public.stg_360_integrate_autoeval` exige sessão autenticada de administração ou direção, identidade canônica, compatibilidade de etapa, justificativa individual, 21 critérios sem duplicação e ausência de AUTO M1 anterior. Ela grava o aprovador real em `imported_by`. Não se devem efetuar inserções diretas para simular autorização ou reutilizar artificialmente a identidade de outro usuário.

A auditoria documental encontrou quatro respostas cujo nome completo, fonte e etapa são compatíveis com a rotina atual; duas autoavaliações apresentam conflito entre etapa declarada na resposta e planejamento curricular de 1º ano, uma requer equivalência de nome abreviado por fluxo autorizado, e outra depende de identificação inequívoca dos planejamentos. A integração autenticada continua necessária.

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

## Adendo de execução e permissões — 01/12/2026

A pesquisa documental adicional localizou as quatro respostas M1 com correspondência literal de identidade e etapa, mais uma equivalência de nome abreviado previamente confirmada e registrada no banco. A equivalência está protegida em `private.stg_360_autoeval_alias_approvals`, e a rotina `stg_360_integrate_autoeval` foi alterada **somente para aceitar aliases aprovados por fonte exata + identidade canônica**. Permanecem os filtros de direção autenticada, unicidade, 21 critérios válidos e verificação contra pontuações AUTO legadas.

A visão `public.stg_360_m1_autoeval_preflight` (segurança `security_invoker`, escopo master/admin) foi testada em uma **sessão de leitura simulada**, resultando em:
- **5 autoavaliações** tecnicamente elegíveis para importação com login master/admin;
- **2 respostas** com divergência curricular entre autodeclaração Infantil e planejamento de 1º ano (bloqueadas na interface até decisão de etapa);
- **1 resposta** cuja autoria nominal dos planejamentos permanece pendente;
- **0 notas novas importadas** no momento da auditoria.

Foi disponibilizada no painel administrativo a revisão individual dos 38 blocos e uma ação de **aprovação conjunta em transação atômica**, através de `public.stg_360_approve_survey_proposals`. A função é `SECURITY INVOKER` e exige `auth.uid()` de master/admin ativo, justificativa, contagem esperada idêntica e aprovação comprovada. Os blocos não identificáveis podem ser encerrados como exceções documentadas e **continuam sem atribuição pessoal**. A tabela original continua `source_only` por desenho e não é adulterada.

O `stg_360_m1_gate` diferencia os **38 blocos preservados na origem** de `survey_blocks_identity_confirmed`, `survey_blocks_pending_identity_decision` e `survey_blocks_exception_closed`. O gate requer **zero decisões pendentes**, admitindo exceções justificadas, além de vínculos de planejamento, autoavaliações e status `validated`. Assim, ele deixa de depender da alteração indevida do estado imutável da fonte.

Verificação final desta etapa: **30/32 vínculos homologados**, **2 vínculos indefinidos**, **27 propostas de bloco**, **11 blocos que exigem identificação ou exceção**, **8 autoavaliações completas ainda em staging**, **336 planejamentos intactos**, `2026-M1=partial`, `M2/M3=not_imported`.

Os controles RLS foram aplicados às novas tabelas e o acesso não autenticado às propostas, aliases e rotina de aprovação em lote está negado. O relatório de segurança continua apontando observações já existentes sobre RPCs `SECURITY DEFINER` que fazem checagens internas de autorização, e configuração de proteção contra senha vazada desativada no Auth, dependente de ajuste administrativo. Índices de FK novos foram criados, inclusive sobre o usuário revisor dos blocos.

**Limitação de validação:** análise SQL e verificação sintática do código administrativo foram executadas; não houve login real de direção em navegador publicado nem importação de notas sem tal sessão.
