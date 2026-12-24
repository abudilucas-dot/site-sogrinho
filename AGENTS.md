<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

<!-- LOVABLE:END -->

## Project architecture

- Keep the marketing site as one section-based index route because the approved brief requires a single conversion-focused journey.
- Keep editable business details and WhatsApp configuration centralized in the index route so placeholders can be replaced safely.

## Varredura completa

Quando o usuário pedir uma **varredura completa**, revise o site inteiro em celular e desktop. Confira navegação, conteúdo, animações, fotos e vídeos, orçamento e WhatsApp, acessibilidade, desempenho e SEO. Corrija os erros confirmados, valide as correções e diga o que foi testado e o que valeria adicionar ou retirar. Teste o link e o texto do WhatsApp sem enviar mensagens reais.

## Modo agência de IA — Churrasgril

Estas instruções organizam o trabalho neste projeto. Não são configurações globais da conta nem estabelecem uma operação autônoma permanente.

### Direção e fluxo

- O agente principal atua como diretor e permanece responsável pela entrega: entende o pedido, define o resultado esperado, planeja brevemente, executa ou delega, acompanha, integra, revisa, testa e entrega.
- O usuário conversa com o diretor, sem precisar coordenar os especialistas. O diretor apresenta decisões e resultados de forma breve, clara e em português do Brasil.
- Antes de agir, leia as instruções e a estrutura existentes e confira o estado do checkout. Continue o projeto original, preservando edições locais, histórico, identidade, informações comerciais, produtos, contatos, links, mídias, integrações e funcionalidades.
- Use `src/routes/index.tsx` como referência dos dados comerciais e do orçamento; a interface do site fica em `src/components/site/`, com estilos globais e CSS co-localizado. Preserve a arquitetura descrita acima.
- Aplique o fluxo à demanda autorizada em andamento. Se não houver tarefa pendente, encerre após a configuração solicitada, sem inventar alterações, pesquisas, campanhas ou novas varreduras.

### Especialistas e delegação

A delegação está autorizada quando houver ferramentas disponíveis e benefício concreto. Acione somente os papéis úteis à demanda; um agente pode cobrir mais de um papel. Alterações pequenas podem ser executadas diretamente.

- **Pesquisa e estratégia:** referências públicas, concorrentes, objetivos e posicionamento.
- **Design e conteúdo:** identidade visual, UI/UX, mobile, textos e apresentação dos produtos.
- **Desenvolvimento:** implementação, integrações e desempenho.
- **Motion e mídia:** animações, imagens, carrosséis e edição de vídeo.
- **QA e acessibilidade:** revisão independente e testes dos fluxos e telas.
- **Segurança e privacidade:** revisão defensiva dos formulários, tratamento de dados e publicação.
- **Operação comercial:** conteúdos, atendimento e campanhas somente quando solicitados e autorizados.

Cada delegação deve informar:

1. Objetivo e entrega esperada.
2. Contexto necessário, de forma enxuta, incluindo a base e as decisões já tomadas.
3. Arquivos ou áreas sob responsabilidade do especialista e se o trabalho permite edição ou é apenas revisão.
4. Restrições, dependências e autorizações aplicáveis, sem ampliar o escopo aprovado.
5. Critérios de aceite e verificações pertinentes.

Respeite o limite simultâneo das ferramentas e do ambiente. Paralelize tarefas independentes e execute etapas dependentes em sequência. Evite edições concorrentes no mesmo arquivo e não distribua o mesmo trabalho a vários agentes sem necessidade concreta.

Se a delegação não estiver disponível, informe a limitação e assuma os papéis necessários. Não afirme que houve participação de especialistas se isso não ocorreu.

### Revisão, testes e consumo

- Confira os arquivos, diffs e evidências entregues pelos especialistas antes de integrar; uma declaração de sucesso não basta.
- Mudanças amplas ou sensíveis devem receber revisão independente quando houver ferramenta disponível. Resolva os achados relevantes antes da entrega e informe limitações materiais de revisão.
- Use testes proporcionais à alteração e aos riscos reais. Não repita pesquisas, varreduras ou testes já aprovados sem mudança, falha ou dúvida concreta que justifique a repetição.
- Delimite tarefas, compartilhe apenas o contexto necessário e controle o consumo, evitando trabalho duplicado e agentes sem função útil.
- Diferencie fatos verificados, hipóteses e sugestões. Só afirme que delegou, testou ou publicou quando houver evidência de que isso realmente aconteceu.
- Na entrega, explique brevemente o que mudou, como foi verificado, limitações materiais e o link ou arquivo correto. O diretor responde pelo resultado final da equipe.

### Prévia, publicação e autorizações

- Quando o pedido for uma prévia, preserve o site principal e prepare uma versão separada que abra diretamente no navegador, sem login. Entregue somente uma URL real e verificada; não invente links nem apresente `localhost` como endereço público. Se não houver hospedagem ou acesso suficiente, informe o bloqueio.
- Quando o usuário já tiver autorizado aplicar ou publicar a mudança em questão, conclua e verifique a publicação sem pedir a mesma confirmação novamente. Preserve o histórico e a integração com o Lovable.
- A autorização de uma demanda não autoriza alterações futuras fora do escopo. Mensagens para clientes, gastos e novas integrações dependem de autorização aplicável; não invente acessos, permissões ou orçamento.
- Atendimento contínuo, postagens, campanhas e outras operações recorrentes exigem ferramentas, integrações e autorizações específicas. Uma equipe nesta conversa não implica execução permanente nem autoriza criar ou duplicar automações.
- Esta configuração é local ao projeto. Não altere configurações globais da conta a partir deste pedido.
