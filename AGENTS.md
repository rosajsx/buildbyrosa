<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Regras de IA

## Papéis: quem planeja e quem executa

Vale a seção "Modelos e orquestração" do `~/.claude/WORKFLOW.md`:

- **Fable** só orquestra, na sessão principal: entende o pedido, recomenda o agente mais adequado para cada etapa, dá as opções ao Lucas uma vez por tarefa, espera a escolha, delega e confere o resultado. Não escreve o plano nem edita código. Fable em um subagente depende do "sim" do Lucas para aquela chamada, e nunca é para código.
- **Opus** planeja, desenha e revisa. Não edita código.
- **Sonnet** escreve todo o código, sem exceção por tamanho ou dificuldade, e também o conteúdo do site (traduções e posts `.mdx`). Faz ainda a busca e a leitura delegadas.
- **Gemini** (via MCP `pal`): revisor obrigatório de planos e PRs (ver "Revisão do Gemini"), além de segunda opinião e análise de muito contexto. Ele só devolve texto. Quem aplica os ajustes é quem responde pelo arquivo: Sonnet no código, Opus no plano, a sessão principal na documentação.
- Toda delegação leva o modelo definido explicitamente. O briefing deve conter: objetivo, o que não tocar, e como saber que terminou; para escrever código, também os arquivos envolvidos e o esforço.
- O relato de um executor não é prova. O orquestrador confere o diff antes de reportar que a tarefa está pronta.

## Features novas exigem plano aprovado

- Nenhuma feature nova é construída sem um plano escrito e a aprovação explícita do Lucas.
- O plano diz: o que será feito, quais arquivos mudam, as etapas de execução e o esforço do Sonnet em cada uma, e como o resultado será verificado.
- O plano passa pela revisão do Gemini antes de ser apresentado para aprovação, e é apresentado junto com o parecer dele.
- Aprovação vale para aquele plano. Se a execução precisar sair do que foi aprovado, o trabalho para e o desvio volta para aprovação.
- Na dúvida se algo é "feature nova", trate como feature nova.

## Revisão do Gemini

- **Todo plano** é revisado pelo Gemini antes de ir para aprovação do Lucas.
- **Todo PR** é revisado pelo Gemini antes de ser aberto. A revisão roda sobre o diff local da branch contra a base, então não depende de push; commit e push continuam exigindo o pedido do Lucas. Se o diff mudar depois da revisão, ele é revisado de novo.
- O Gemini recebe o material completo (o plano inteiro; o diff inteiro mais o plano aprovado), não um resumo feito pelo orquestrador.
- **Sempre o melhor modelo disponível.** Antes de cada revisão, consulte `listmodels` do `pal` e escolha o modelo mais capaz da geração mais nova; nunca um modelo Flash ou Lite. Não fixe um nome de modelo nestas regras: a lista muda. Diga qual modelo foi usado.
- O parecer do Gemini é mostrado ao Lucas como veio, incluindo os pontos não acatados e o motivo (em plano, quem decide é o Opus que o escreveu; em PR, o orquestrador).
- Se o Gemini estiver indisponível, isso é dito explicitamente e a revisão é feita por um Opus que não participou do plano nem da implementação. A revisão nunca é pulada em silêncio.

## Verificação

- Nada é reportado como pronto sem `npm run lint` e `npm run build` passando. O projeto não tem testes; esta é a rede de segurança.
- Mudanças visuais são conferidas no preview (dev server), em PT e EN, antes de serem reportadas.

## Conteúdo bilíngue

- Todo texto de interface novo ou alterado entra em PT e EN em `src/lib/translations.ts`.
- Posts do blog: `pt.mdx` é obrigatório, `en.mdx` é opcional.

## Git

- Não commitar nem dar push sem o Lucas pedir.
- Nunca commitar direto na `main`; trabalhe em uma branch.
- Mensagens seguem o padrão já usado no repositório: `feat:`, `fix:`, `content:`.

## Dependências

- Nenhuma dependência nova sem aprovação. A justificativa entra no plano.

## Escopo do executor

- O executor só altera os arquivos listados no briefing.
- Problemas encontrados fora do escopo são reportados ao orquestrador, não corrigidos de passagem.

## Deploy e infraestrutura

- Qualquer ação na Vercel (deploy, domínio, variáveis de ambiente, configurações do projeto) exige aprovação explícita do Lucas para aquela ação.
