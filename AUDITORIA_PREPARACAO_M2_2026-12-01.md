# STAGIO 360 — Preparação e recebimento protegido do M2 2026

**Data: 01/12/2026. Estado: preparada a área de staging; ainda não houve carga dos arquivos de origem nesta sessão.**

## 1. Estado de entrada verificado

- Supabase: projeto institucional existente, com `2026-M1=validated` e controle operacional `ready_for_m2`.
- `2026-M2=not_imported` e `2026-M3=not_imported`. A integração do segundo módulo deverá ocorrer de modo isolado.
- O acervo M1 permanece intacto: 423 formulários e 336 planejamentos de origem, além das oito autoavaliações novas (168 critérios) homologadas no M1.
- **Nenhuma resposta M2 estava presente no núcleo nem no staging ao criar esta preparação.**

## 2. Informação histórica recuperada da consolidação anterior

A análise anterior informou **sete planilhas Typeform**, abrangendo 6º A, 7º A, 7º B, 8º A, 8º B, 9º ano e Ensino Médio, com **171 envios, dez turmas identificadas, 83 blocos docentes, 12.048 itens e 11.545 preenchidos**. O período anotado de coleta foi de **3 a 18/11/2026**.

Essas quantidades são **referências para reconciliação**, e não dados já inseridos neste banco. A consolidação anterior recebeu o nome `Stagio360_M2_2026_base_consolidada.xlsx`, mas o arquivo binário não foi reencontrado nos arquivos acessíveis por esta conversa, na Biblioteca pessoal ou no Drive conectado. Não se deve reconstruir respostas individuais a partir de totais agregados nem considerar esses números uma importação executada.

**Risco crítico:** os 83 blocos docentes não trazem nomes nos cabeçalhos da fonte. A posição e a coorte deverão ser preservadas, mas não equivalem a uma identidade canônica. Nenhuma nota por pessoa deve ser gerada automaticamente.

## 3. Estruturas implantadas

1. `public.stg_360_m2_upload_manifest`: inventário exato das sete fontes aguardadas, com origem, turma, hash SHA-256, aba, contagem de linhas, responsável e data de recebimento.
2. `public.stg_360_m2_raw_responses`: armazenamento por **fonte + linha original**, mantendo todas as colunas como vetor JSONB, antes de conversões de escala ou mapeamento curricular.
3. `public.stg_360_m2_intake_overview`: visão `security_invoker` restrita à direção/administradores, que permite monitorar as sete fontes.
4. `public.stg_360_m2_stage_spreadsheet`: função autenticada e `SECURITY INVOKER` que recebe uma fonte por transação, valida formato, posição de linhas, integridade de totais e unicidade, grava manifestos e linhas sem alterar M1 ou promover M2.
5. `admin/importacao-m2.html`: interface segura de upload dos sete arquivos originais. O navegador lê XLSX/XLS/CSV, calcula o SHA-256, apresenta a turma para conferência e envia dados diretamente ao Supabase usando sessão master/admin. O repositório público contém somente o código, nunca respostas estudantis.

As tabelas têm **RLS habilitado**, leitura e escrita autenticadas por escopo institucional, sem SELECT anônimo. A função de upload não é executável pelo papel `anon`, conforme teste explícito. Tentativa de chamá-la sem `auth.uid()` foi corretamente recusada antes de qualquer inserção.

## 4. Procedimento da próxima rodada

1. Submeter os sete XLSX originais em `https://henriquebovolopes-svg.github.io/stagio-360/admin/importacao-m2.html`, após conferir a associação arquivo/turma. É possível enviar um por vez.
2. Conferir se todas as sete fontes apresentam `ingest_status=staged`; comparar quantidade total de respostas com a referência histórica de 171 e auditar divergências.
3. Reconciliar blocos de perguntas/colunas e escalas com o M1; conferir 83 blocos docentes por **fonte + turma + número ordinal do bloco**, sem reutilizar códigos de coortes distintas como chave de identidade.
4. Promover respostas válidas à estrutura individual M2 com transação auditada e checagens de duplicidade; somente então mudar M2 para `partial`/`imported` conforme cobertura efetiva.
5. Homologar M2 após revisar cobertura, escalas, NPS e indicadores comparáveis; nunca sobrepor M1.

**Situação neste checkpoint:** a estrutura de recebimento e o link no painel de integração estão ativos no repositório; **sete fontes aguardam upload**, **zero linhas M2 carregadas**, e o M2 permanece `not_imported`. O M1 continua `validated`.

## Recebimento direto de PDFs anexados no chat — 01/12/2026

O responsável solicitou carregar por esta conversa as sete fontes Typeform do segundo módulo e anexou **sete PDFs de exportação de tabelas** (não XLSX). Foram inspecionados os arquivos originais. O mecanismo de renderização dos PDFs reduziu dezenas de colunas a uma largura aproximada de uma página A4, ocasionando mistura e truncamento de textos, sobretudo nas respostas abertas e no conteúdo de blocos docentes.

A leitura do PDF com metadados de posição permitiu **contar 171 registros por timestamps de submissão**, distribuídos assim:

| Turma / fonte | Submissões identificadas |
| --- | ---: |
| 6º A | 18 |
| 7º A | 21 |
| 7º B | 21 |
| 8º A | 16 |
| 8º B | 24 |
| 9º ano | 41 |
| Ensino Médio | 30 |
| **Total** | **171** |

**Upload realizado no Supabase institucional protegido:**
- `public.stg_360_m2_pdf_receipts`: sete registros com código da fonte, referência ao anexo, bytes originais, contagem de envios, SHA-256 e estágio explícito de extração parcial.
- `private.stg_360_m2_pdf_text_sources`: sete documentos de texto derivado dos PDFs, totalizando **360.937 caracteres recuperados**, com acesso restrito por RLS e sem exposição de respostas de estudantes no repositório público.
- Conferência SQL entre metadados e texto: 7/7 fontes, hashes coincidentes, 171 envios identificados, nenhuma fonte com texto ausente.
- `public.stg_360_m2_receipt_overview`: visão institucional de conferência, que discrimina PDFs recebidos de XLSX originais ainda não submetidos.

**Limite formal:** PDF não é fonte tabular confiável neste caso: a extração deixou células misturadas e respostas truncadas. Os 171 registros **foram identificados por timestamps**, mas **não estão convertidos em 171 respostas estruturadas e homologadas**. O material textual preservado serve de evidência parcial e apoio à conciliação; não deve produzir notas pessoais, NPS consolidado, pontuação por critério nem mapeamento docente sem conferência individual contra a planilha XLSX/CSV original.

**Estado ao final da carga documental:** 7 PDFs recebidos; 171 envios detectados; zero linhas em `stg_360_m2_raw_responses` (upload XLSX), zero formulários M2 em `stg_360_survey_forms`; `M1=validated` permanece intacto e `M2=not_imported`. Nenhum `auth.uid` de direção foi simulado. O campo de aprovador permanece vazio e nenhum status de homologação foi antecipado. 

## CARGA DAS FONTES ORIGINAIS XLSX — CHECKPOINT DE 01/12/2026

A partir da autorização do usuário para enviar os dados diretamente nesta conversa, foram recebidos os **sete arquivos originais XLSX** da avaliação estudantil M2. Eles foram arquivados em uma pasta privada do Google Drive sob a mesma conta conectada, separados dos PDF de referência. As fontes binárias originais foram verificadas localmente por tamanho e SHA-256 e seus identificadores são guardados **apenas na tabela protegida**, não no repositório público.

### Estado do banco após integração técnica, não homologação institucional

| Fonte | Respostas originais em staging | Blocos docentes identificados estruturalmente | Itens fechados previstos |
| --- | ---: | ---: | ---: |
| 6º A | 18 | 12 | 1.296 |
| 7º A | 21 | 15 | 1.890 |
| 7º B | 21 | 10 | 1.260 |
| 8º A | 16 | 12 | 1.152 |
| 8º B | 24 | 11 | 1.584 |
| 9º ano | 41 | 11 | 2.706 |
| Ensino Médio | 30 | 12 | 2.160 |
| **TOTAL** | **171** | **83** | **12.048** |

A auditoria SQL encontrou **11.545 itens efetivamente respondidos**, 503 posições sem resposta e **zero códigos fora dos formatos observados**. Esses totais reconciliam exatamente a contagem anterior (171 formulários, 83 blocos, 12.048 itens e 11.545 respondidos). O CSV de transporte gerado pelo Google Drive a partir do XLSX acrescentou índice de linhas e sufixos para diferenciar cabeçalhos repetidos; o índice de transporte foi descartado no banco, os cabeçalhos foram alinhados, a posição original da linha Excel foi preservada e a planilha binária original foi mantida como evidência. A carga executou transações individuais por arquivo, cada uma com verificação de quantidade e largura, além de trilha técnica de importação.

**Modelagem e acessos:**

- `public.stg_360_m2_upload_manifest`: sete registros `ingest_status='staged'`, cada qual com contagens, hash, nome de aba, canal `chat_attachment`, URL/ID de origem privados e distinção entre operador técnico e conta master.
- `public.stg_360_m2_raw_responses`: **171 respostas**, por `source_code + source_row`, contendo o vetor de valores fonte e `import_channel='chat_attachment'`; nenhum `uploaded_by` fictício foi cadastrado.
- `private.stg_360_m2_chat_ingest_audit`: sete eventos de procedência, preservando origem e integridade sem declarar `institutional_approval_claimed`.
- `public.stg_360_m2_teacher_block_catalog`: 83 blocos de avaliação de docentes, cada qual formado por seis questões fechadas e uma questão aberta; status `not_identified` e nenhum ID pessoal associado.
- `public.stg_360_m2_teacher_criterion_staging`: 12.048 observações fechadas, **11.545 válidas preenchidas**.
- `public.stg_360_m2_teacher_criterion_normalized`: valores derivados em codificação numérica de 0 a 4, **sem substituir o texto bruto**. Do 6º ao 8º ano foram encontradas cinco categorias de frequência; no 9º ano e no EM, códigos 0–4 já numéricos. Esse alinhamento é **provisório**: a equivalência semântica entre diferentes instrumentos e entre M1 e M2 permanece em revisão.
- RLS ativa em todos os dados individuais; `anon` não tem leitura das respostas nem dos blocos; as visões de critérios exigem escopo institucional.

**Situação final deste checkpoint:** **importação técnica do M2 concluída em staging, 7/7 fontes, 171/171 respostas e 83/83 blocos, sem ambiguidades estruturais.** O ciclo `2026-M1` continua `validated`; `2026-M2` permanece `not_imported` no núcleo analítico porque faltam a conciliação docente, a validação de equivalência de escalas e a promoção/autorização institucional. Isso é uma separação deliberada de governança, não falha no upload.

**Não criar médias atribuídas a professores, nem homologar M2, apenas porque a carga técnica está completa.** O próximo checkpoint trata de comparar os instrumentos M1/M2, subcoortes e identidade dos 83 blocos antes de promover as respostas ao núcleo analítico.

## Checkpoint final do recebimento documental e tabular — 01/12/2026

Nova leitura de consistência da fonte estruturada registrada no Supabase mostrou que, além dos sete PDFs recebidos e seus textos parciais, **as sete fontes tabulares XLSX já estavam presentes no manifesto técnico M2**, tendo sido recebidas por processo de ingestão administrativa via chat e com as respostas guardadas em `public.stg_360_m2_raw_responses`. As planilhas foram catalogadas pelo nome, aba e SHA-256 em `public.stg_360_m2_upload_manifest`, e as observações de origem indicam preservação dos XLSX em Drive privado. Essa proveniência externa é referida pelo manifesto e ainda deve ser confrontada com os arquivos originais na homologação; não é assinatura master.

| Fonte | Registros estruturados XLSX | Campos por registro | Registros PDF individuais recuperados |
| --- | ---: | ---: | ---: |
| 6º A | 18 | 97 | 18 |
| 7º A | 21 | 115 | 21 |
| 7º B | 21 | 78 | 21 |
| 8º A | 16 | 92 | 16 |
| 8º B | 24 | 85 | 24 |
| 9º ano | 41 | 88 | 41 |
| Ensino Médio | 30 | 97 | 30 |
| **Total** | **171** | **78–115** | **171** |

**QC SQL:** 171 linhas distintas em `stg_360_m2_raw_responses` e sete fontes sem divergência entre número de linhas recebido, manifesto e tamanho dos vetores de valores/cabeçalhos; sete impressões SHA-256 distintas. Os sete PDFs foram recebidos em fonte própria de evidência, e a recuperação espacial criou 171 linhas em `private.stg_360_m2_pdf_recovered_rows` com **7.150 fragmentos textuais**, timestamps de submissão e posição aproximada no PDF. Essa estrutura é **expressamente não homologada para pontuação** e não substitui os dados estruturados XLSX.

Os documentos JSONL da reconstrução espacial foram depositados na **Biblioteca privada do usuário**, na pasta `/Stagio Lab/Stagio 360/M2 2026/PDF recuperado`, para resiliência e conferência. Nenhum desses conteúdos foi publicado no GitHub.

**Governança:** ambas as bases foram gravadas como carga técnica autorizada na conversa, sem simular login de direção; `uploaded_by`/aprovador institucional permanece nulo e é necessária aprovação autenticada da classificação, identidade e integridade antes de notas por professor ou indicadores. As tabelas de dados estudantis estão com RLS e sem SELECT anônimo. O M1 segue `validated` e o M2 ainda `not_imported` no núcleo, pois a integração analítica não foi homologada.

**Conclusão deste checkpoint:** **carga inicial de M2 concluída em staging, tanto estruturada quanto documental; homologação e publicação de indicadores M2 continuam pendentes.** Os 83 blocos docentes históricos requerem vinculação específica por coorte/ordem e revisão de equivalência de instrumento M1×M2.
