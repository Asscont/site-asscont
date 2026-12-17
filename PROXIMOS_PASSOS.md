# Asscont — status do site

## Telas prontas
- **Início** (`src/pages/TelaInicio.tsx`) — hero, Quem Somos, carrossel ampliado de clientes, diferenciais, parcerias internacionais, LinkedIn, publicações, contato e mapa.
- **Serviços** (`src/pages/TelaServicos.tsx`) — hero, setores, “O que oferecemos”, faixas de serviço, depoimentos, FAQ, CTA, newsletter e rodapé.
- **Quem Somos** (`src/pages/TelaQuemSomos.tsx`) — banner, certificações interativas, pilares, propósito, histórico, indicadores, parcerias, apoio social, parceiros e clientes.
- **Publicações** (`src/pages/TelaBlog.tsx`) — listagem e leitura individual dos três conteúdos disponíveis no layout.

## Componentes e dados compartilhados
- `components/SiteChrome.tsx` — header, newsletter e rodapé.
- `components/Carousel.tsx` — carrossel responsivo com setas, indicadores e autoplay.
- `components/ScrollReveal.tsx` — animação de entrada com `IntersectionObserver` e respeito a `prefers-reduced-motion`.
- `data/clientes.ts` — logos reais extraídos do pacote enviado.
- `data/publicacoes.ts` — conteúdo compartilhado entre Home e Publicações.

## Rotas
- `#/inicio`
- `#/servicos`
- `#/quem-somos`
- `#/publicacoes`
- `#/publicacoes/<slug>`
- `#/blog` (atalho para Publicações)
- `#/contato` (abre a Home e rola até a seção de contato)

## Ajustes concluídos nesta etapa
1. Selos PQEC/ABNT extraídos da planilha e associados às descrições corretas em modais clicáveis.
2. Logos de clientes extraídos, recortados e organizados em carrosséis na Home e em Quem Somos.
3. Página de Publicações criada, com links “Ler mais” funcionais.
4. URL do LinkedIn atualizada para o perfil informado.
5. Overflow da imagem da seção IECnet corrigido.
6. Animações de entrada adicionadas a blocos relevantes.
7. Roteamento por hash expandido sem adicionar `react-router`.

## Pendências que exigem decisão/conteúdo
1. **FAQ da tela Serviços** — perguntas 2 a 5 e parte da copy seguem como no material atual; revisar texto final antes da publicação.
2. **Mapa** — continua sendo a imagem do layout com link para Google Maps; pode ser substituído por embed/iframe.
3. **Newsletter** — interface pronta, mas sem integração de backend. Credenciais não foram embutidas no front-end por segurança.
4. **Facebook/Twitter e Termos/Privacidade** — ainda precisam das URLs ou páginas definitivas.
5. Fazer conferência visual final em navegador contra o Figma/PDF no ambiente local.

## Robô do LinkedIn (12/11/2026)
A aba LinkedIn de "Nas nossas redes" passou a ser atualizada por um robô diário
no GitHub Actions. Detalhes, erros e **renovação do token**:
`frontend/scripts/linkedin/LEIAME.md`.

- **Criado:** `.github/workflows/linkedin-posts.yml`, `frontend/scripts/linkedin/`
  (script, dependência e LEIAME), `frontend/src/data/linkedinPosts.json` e as
  imagens em `frontend/public/linkedin/`. Os 3 posts fixos foram movidos para
  esse formato, com os textos alternativos em pt/en/es.
- **Alterado:** o workflow do Azure ganhou o gatilho `workflow_dispatch`, que o
  robô usa para publicar o site depois do commit dele.
- **Removido:** a função `api/linkedin` (busca ao vivo), `api/ferramentas/linkedin-autorizar.mjs`
  e `frontend/src/services/linkedin.ts`.
- **Falta:**
  1. ~~Rodar o workflow pela primeira vez à mão~~ — feito em 12/11/2026: trouxe
     6 posts, fez o commit e publicou no Azure sem erro.
  2. Apagar no Azure (site-asscont → Variáveis de ambiente) as configurações da
     função antiga, se existirem: `LINKEDIN_ORG_ID`, `LINKEDIN_CLIENT_ID`,
     `LINKEDIN_CLIENT_SECRET`, `LINKEDIN_REFRESH_TOKEN`, `LINKEDIN_ACCESS_TOKEN`,
     `LINKEDIN_VERSION`.
  3. Renovar o `LINKEDIN_TOKEN` antes de **11/01/2027**.

## Publicações: texto de artigo longo invisível (corrigido, PR #4, 12/11/2026)
O corpo dos artigos longos (IFRS 18; Reforma Tributária no celular) não
aparecia: o `ScrollReveal` só mostrava um bloco com 12% dele na tela, o que
nunca acontece num bloco mais alto que ~8 telas. Agora aparece quando o topo
entra na tela (`threshold: 0`), para qualquer altura. A página Quem Somos tem
uma cópia própria desse detector (`TelaQuemSomos.tsx`, 12%), mantida: os
blocos dela têm no máximo ~360px e não correm esse risco.

## Ajustes do Marketing (nov/2026)
- **Banner de 49 anos removido** da Início: slide, imagens (computador e
  celular), texto alternativo em pt/en/es, estilos e a cor `--asc-navy-49anos`.
  O carrossel passou a ter 4 slides.
- **Identidade nova da IECnet:**
  - Logo novo em `src/assets/logoIecnet.webp` (transparente, no slide da rede,
    sobre vidro translúcido) e `logoIecnetFundoBranco.webp` (na caixinha branca
    do bloco "Parcerias"). O `logoIecnet.png` antigo foi apagado.
  - Arte nova `src/assets/bannerIecnet.webp`: aparece **só no computador e só
    em português** (o texto dela é em português), cobrindo o slide da rede. No
    celular e em en/es fica o slide em HTML, traduzido, com o logo novo.
    Recurso novo no carrossel: campo `arte` em `HeroCarousel.tsx`.
  - O fundo antigo `imgFundoBannerRede.jpg` **continua em uso** (celular e
    en/es); não apagar.
- **Artigo novo em Publicações:** "NR-1: suspensão temporária de sanções pelo
  STF e orientações às empresas" (`/publicacoes/nr-1-suspensao-sancoes-stf`),
  categoria Trabalhista, capa `publicacaoNr1Stf.webp`, traduções em en/es em
  `blog.artigos`. A data (11/11/2026) está na primeira linha do texto, como no
  comunicado: a seção não tem campo de data.
- **Falta:**
  1. **Versão vertical da arte da IECnet**, pedida ao Marketing. Quando chegar,
     converter para .webp e usar no celular em português (hoje o celular mostra
     o slide em HTML). A arte de 49 anos usava 3:2 no celular.
  2. Ver no portal do Azure se a função `/api/vagas` responde: a pasta
     `api/vagas` não tem `function.json` no repositório, e sem ele o Azure
     provavelmente não reconhece a função (a página Trabalhe Conosco cai na
     lista fixa de vagas). Achado em 12/11, não corrigido.

## Artigos do LinkedIn em Publicações: manual, com alerta (decisão de 12/11/2026)
- **Por que manual:** os artigos da newsletter "Ponto Contábil" aparecem na API
  só como itens "reference" que apontam para `urn:li:linkedInArticle:...`, e a
  API não entrega o conteúdo (diagnósticos dos PRs #8 e #9: 400/404 ao abrir).
  Não haverá robô que copie artigos para Publicações.
- **Alerta:** o job diário do robô do LinkedIn abre uma **Issue** para cada
  artigo novo da página ("Novo artigo no LinkedIn em DD/MM/AAAA: incluir em
  Publicações"), com etiqueta `artigo-linkedin`, atribuída à conta Asscont,
  sem duplicatas e só para artigos publicados a partir de 12/11/2026 22:00 UTC.
  Detalhes em `frontend/scripts/linkedin/LEIAME.md`.
- **Ao incluir um artigo à mão:**
  - **Artigo que já existe em Publicações não entra de novo.** Conferir em
    `src/data/publicacoes.ts` pelo título (sem acentos, maiúsculas e
    pontuação) e pelo `slug`: os artigos publicados à mão não guardam o link
    original do LinkedIn.
  - Seguir o formato atual (`slug`, `titulo`, `resumo`, `texto`, `imagem`,
    `categoria`), o mais recente primeiro, com tradução em `en.ts` e `es.ts`.
  - Fechar a Issue depois de publicar.
- Artigos longos já aparecem normalmente (correção do PR #4).
- **Notificação:** a conta Asscont
  não "acompanha" o repositório; o aviso chega porque a Issue é atribuída a
  ela. Se o e-mail não chegar, conferir em github.com → Settings →
  Notifications se "Participating, @mentions and custom" está com e-mail
  ligado (não foi possível ler essa configuração pela API em 12/11/2026).

## Artigos de 19/11/2026 em Publicações (branch `artigos-19-11-2026`, 23/11/2026)
- **Publicados:** "Novo pacote fiscal: o que pode mudar para as empresas e
  quais os impactos para 2027" (`/publicacoes/novo-pacote-fiscal-impactos-2027`)
  e "Holdings patrimoniais e empresariais: os riscos da insegurança jurídica
  diante das novas propostas tributárias"
  (`/publicacoes/holdings-seguranca-juridica-propostas-tributarias`).
  Vieram dos alertas do robô do LinkedIn (Issues #13 e #14, fechadas pelo PR).
- **Onde:**
  - `frontend/src/data/publicacoes.ts`: as duas entradas no topo (mais
    recentes), categoria "Tributário e societário", texto completo sem
    alteração de conteúdo.
  - `frontend/src/i18n/textos/en.ts` e `es.ts`: traduções em `blog.artigos`.
  - Capas: `frontend/src/assets/publicacaoPacoteFiscal2027.webp` e
    `publicacaoHoldingsSegurancaJuridica.webp` (1280×720). Os arquivos
    recebidos estavam com os nomes trocados (`artigo 1.jpg` era a capa das
    holdings); valeu o texto da imagem.
- **Padrão adotado (aprovado):** a linha fina de cada artigo é o `resumo`
  (aparece em destaque sob o título e nos cartões); a assinatura "ASSCONT |
  Informação e Orientação Empresarial 19 de novembro de 2026" é o primeiro
  parágrafo do texto, como a data da NR-1. Intertítulos e "Considerações
  finais" como `## `; listas como `- `. O leitor da página não tem negrito
  dentro do texto nem segundo nível de subtítulo, e ficou como está: os nomes
  da lista do item 6 (artigo 1) aparecem sem negrito, e os subtítulos do item 4
  (artigo 2) no mesmo nível dos intertítulos numerados.
- **Categoria em inglês padronizada:** "Tributário e societário" passa a ser
  "Tax and corporate law" em todos os artigos (o do STF usava "Tax and
  corporate"; só esse termo mudou nele).
- **Efeito na Início:** o carrossel de Publicações mostra os 3 mais recentes;
  com os dois artigos novos, o do pró-labore sai do carrossel (continua em
  Publicações).
- **Pendências desta seção (todas resolvidas em 23/11/2026):**
  1. ~~Issues #11 e #12~~: confirmadas pelo título do artigo de cada post
     (#11 = pró-labore, #12 = 6x1) e fechadas como concluídas, com o link do
     artigo publicado.
  2. ~~6x1 fora do padrão~~: ver a seção "6x1 no padrão dos artigos" abaixo.
  3. ~~Prévia e merge~~: PR #15 com merge; Issues #13 e #14 fechadas por ele.

## 6x1 no padrão dos artigos e links no texto (branch `artigo-6x1-padrao`, 23/11/2026)
- **Antes:** o artigo "Fim da escala 6x1" tinha arquivo de dados próprio
  (`src/data/artigoFimEscala6x1.ts`, com o texto em blocos e as traduções),
  página própria (`src/pages/TelaArtigoEscala6x1.tsx` + `.css`), um desvio em
  `TelaBlog.tsx` só para ele, capa JPG 1300×731 em `src/assets/publicacoes/` e
  categoria "Legislação trabalhista". Na página própria, "← Todas as
  publicações" e "Fale com a Asscont" apontavam para `#/publicacoes` e
  `#/contato` (formato antigo) e **não funcionavam** no site publicado.
- **Agora:**
  - `src/data/publicacoes.ts`: entrada comum, mesmo slug e mesma posição na
    lista, categoria **"Trabalhista"** (en "Labour", es "Laboral"), a mesma da
    NR-1. Texto montado a partir dos blocos originais sem mudar nenhuma
    palavra (conferido palavra por palavra nos três idiomas): título → `## `,
    lista → `- `, parágrafo e nota → parágrafo comum (as notas perderam a
    caixa destacada), fonte → link.
  - `src/i18n/textos/en.ts` e `es.ts`: entradas comuns em `blog.artigos`.
  - Capa: `src/assets/publicacaoFimEscala6x1.webp`, 1280×720 (só redução de
    escala, sem corte; título da imagem conferido). O JPG e a pasta
    `src/assets/publicacoes/` foram apagados.
  - Apagados: `artigoFimEscala6x1.ts`, `TelaArtigoEscala6x1.tsx` e
    `TelaArtigoEscala6x1.css`; o desvio saiu de `TelaBlog.tsx`.
  - Endereços iguais nos três idiomas:
    `/publicacoes/fim-da-escala-6x1-o-que-as-empresas-precisam-fazer-agora`
    (e `/en/...`, `/es/...`). "Voltar" e "Fale com a Asscont" agora funcionam,
    no idioma da página.
- **Links dentro do texto (novo no leitor da página comum, `TelaBlog.tsx`):**
  escrever `[texto que aparece](https://endereço)` num parágrafo ou item de
  lista. Só vira link esse formato exato, com endereço `http://` ou
  `https://`; abre em nova aba (`rel="noopener noreferrer"`). Subtítulos não
  têm link. Texto sem esse padrão sai exatamente como antes: os outros 11
  artigos, nos três idiomas, ficaram com o HTML idêntico ao do site publicado
  (33 de 33 comparados).
- **Falta:**
  1. ~~Conferir a prévia do PR e fazer o merge~~: PR #16 com merge em
     23/11/2026 (commit `ea1a2e9`), publicado no Azure e conferido no ar nos
     três idiomas (página comum, categoria, links de fonte, "Voltar" e
     "Fale com a Asscont").
  2. Os quatro artigos sem tradução (Reforma Tributária, IFRS 18, "Depois das
     urnas" e "Quando a informação é incompleta") aparecem em português nas
     páginas em inglês e espanhol; ficaram para depois, separado.

## Artigo de 30/11/2026 em Publicações (branch `artigo-contratos-simples-presumido`, PR #18, 30/11/2026)
- **Publicado:** "A importância dos contratos de prestação de serviços para
  empresas do Simples Nacional e do Lucro Presumido", categoria "Tributário e
  societário" (en "Tax and corporate law", es "Tributario y societario").
  Endereço igual nos três idiomas:
  `/publicacoes/contratos-prestacao-servicos-simples-presumido` (e `/en/...`,
  `/es/...`). Antes de incluir, conferido pelo título e pelo slug: não existia
  em Publicações.
- **Onde:**
  - `frontend/src/data/publicacoes.ts`: entrada no topo (mais recente). Texto
    em português sem alteração de conteúdo: seções 1 a 6 e "Conclusão" como
    `## `, subtítulos em negrito como `### `, listas como `- `, assinatura
    final como parágrafo. O cabeçalho do LinkedIn (nome da página, seguidores
    e data) não entra no texto, como no 6x1.
  - `resumo` (cartão): começo do 1º parágrafo cortado com "...", no tamanho
    dos outros cartões (~160 caracteres); o leitor abre o texto com ele em
    destaque.
  - `frontend/src/i18n/textos/en.ts` e `es.ts`: traduções em `blog.artigos`.
    Na "Fundamentação legal", nomes das leis, números dos artigos ("Art. 104",
    "Arts. 421 e 422", "Art. 149, VII" etc.) e "ITG 2000 (R1)" ficaram em
    português, sem alteração; só a explicação ao lado foi traduzida. A
    "Lei nº 15.270/2025", citada no item 2, também ficou como no original.
  - Capa: `frontend/src/assets/publicacaoContratosSimplesPresumido.webp`,
    1280×720, a mesma nos três idiomas (texto da arte em português).
- **Decisões de 30/11/2026:**
  1. **Segundo nível de subtítulo no leitor (aprovado):** `TelaBlog.tsx`
     passou a ler `### ` como subtítulo menor (`<h3>`, em negrito), dentro de
     uma seção; estilo em `TelaBlog.css` (`.tblog-article-card h3`). Nenhum
     artigo anterior usa `### `, então eles saem iguais. Em 19/11 o leitor
     não tinha esse nível (ver a seção dos artigos de 19/11); daqui em diante,
     subtítulos em negrito dentro de uma seção usam `### `.
  2. **Capa:** a imagem enviada no chat (a mesma capa do post), sem esperar a
     Issue nem baixar do LinkedIn. Já vinha em 1280×720; só foi convertida
     para .webp, sem corte.
  3. **Issue:** quando o robô abrir a Issue deste artigo, acrescentar
     "Closes #<número>" à descrição do PR. Não fechar a Issue à mão.
- **Conferido:** `npm run lint` (só o aviso antigo de `download_assets.js`),
  `npm run build` (63 páginas: o artigo nos 3 idiomas, no sitemap) e, no
  navegador, a página nos três idiomas (7 seções, 20 subtítulos em negrito,
  37 itens de lista, capa e destaque) e a listagem de Publicações (o artigo
  em primeiro). No carrossel da Início, o artigo das holdings sai e continua
  em Publicações.
- **Onde paramos / falta:**
  1. A Issue do robô para este artigo ainda não existia ao abrir o PR (o
     robô de 30/11 ainda não tinha rodado). Quando aparecer, acrescentar
     "Closes #<número>" à descrição do PR.
  2. Conferir a prévia do Azure (link na descrição do PR #18) e fazer o merge (fica com a responsável pelo
     site; não fazer o merge pelo Claude).

## Artigo de 03/12/2026 em Publicações (branch `artigo-caso-kitchens`, 04/12/2026, Issue #20)
- **Publicado:** "O caso Kitchens e os desafios do setor de móveis planejados:
  vender muito não significa ganhar dinheiro", categoria "Gestão empresarial"
  (en "Business management", es "Gestión empresarial"). Endereço igual nos
  três idiomas: `/publicacoes/caso-kitchens-moveis-planejados` (e `/en/...`,
  `/es/...`). Antes de incluir, conferido pelo título e pelo slug: não existia
  em Publicações.
- **Onde:**
  - `frontend/src/data/publicacoes.ts`: entrada no topo (mais recente). Texto
    em português sem alteração de conteúdo: os seis intertítulos como `## `,
    as duas enumerações (13 custos e 10 mecanismos de controle) como `- `, a
    pergunta "É possível selecionar um pedido...?" como parágrafo comum e a
    assinatura final como parágrafos.
  - `resumo` (cartão): a linha fina do artigo, como nos artigos de 19/11; ela
    não se repete no texto.
  - Autor: o padrão não tem campo de autor e o nome não entra no repositório
    (regra de não ter nomes de pessoas no repositório público).
  - `frontend/src/i18n/textos/en.ts` e `es.ts`: traduções em `blog.artigos`.
    "recuperação judicial" explicada entre parênteses na primeira menção; a
    linha "ASSCONT – Assessoria Contábil e Auditoria" mantida como no original.
  - Capa: `frontend/src/assets/publicacaoCasoKitchens.webp`, 1280×720, a mesma
    nos três idiomas (texto da arte em português), convertida da imagem do post.
- **Onde paramos:** PR com "Closes #20", aguardando a conferência da prévia e
  o merge.
- **O que falta:** conferir a prévia nos três idiomas e fazer o merge; a Issue
  #20 fecha sozinha no merge.

## Artigo de 04/12/2026 em Publicações (mesma branch `artigo-caso-kitchens`, 04/12/2026)
- **Publicado:** "Mineração e terras raras: o Brasil deixará um legado de
  prosperidade ou apenas um grande buraco?", categoria "Cenário econômico"
  (en "Economic outlook", es "Panorama económico": primeira tradução dessa
  categoria; "Depois das urnas" segue sem tradução). Endereço igual nos três
  idiomas: `/publicacoes/mineracao-terras-raras-legado`. Conferido pelo título
  e pelo slug: não existia em Publicações.
- **Onde:**
  - `frontend/src/data/publicacoes.ts`: entrada no topo. Texto em português sem
    alteração de conteúdo: os 12 intertítulos como `## ` e as três enumerações
    (aplicações das terras raras, medidas do pós-mineração e indicadores do
    legado) como `- `. O cabeçalho do LinkedIn (título repetido, nome da
    página, seguidores, data e "Por ...") não entra no texto, como nos outros.
  - `resumo` (cartão): começo do 1º parágrafo cortado com "...", como no
    artigo de 30/11 (este artigo não tem linha fina).
  - `en.ts` e `es.ts`: traduções em `blog.artigos`; "Sumário Mineral
    Brasileiro" citado também no original, entre parênteses.
  - Capa: `frontend/src/assets/publicacaoMineracaoTerrasRaras.webp`, 752×423
    (tamanho da imagem recebida, sem ampliar para não perder nitidez). A arte
    traz o nome do autor escrito nela.
- **Onde paramos:** no mesmo PR do artigo de 03/12.
- **O que falta:** se houver a capa em tamanho maior (1280×720), trocar o
  arquivo mantendo o nome; quando o robô abrir a Issue deste artigo, fechá-la
  com o link do PR (o artigo já estará publicado).

## Artigo de 07/12/2026 em Publicações (branch `artigo-fraudes-bancarias`, PR #25, 08/12/2026, Issue #24)
- **Publicado:** "Fraudes bancárias nas empresas: é possível deduzir as perdas do
  Imposto de Renda?", categoria "Tributário e societário" (en "Tax and corporate
  law", es "Tributario y societario"). Endereço igual nos três idiomas:
  `/publicacoes/fraudes-bancarias-deducao-imposto-renda` (e `/en/...`,
  `/es/...`). Antes de incluir, conferido pelo título e pelo slug: não existia
  em Publicações. Issue do robô: #24 (identificada pela data, 07/12/2026).
- **Onde:**
  - `frontend/src/data/publicacoes.ts`: import da capa e entrada no topo (mais
    recente). Texto em português sem alteração de conteúdo: os 9 intertítulos
    como `## ` e as três enumerações (exemplo de R$ 500 mil, primeiras
    providências e práticas de prevenção; 17 itens) como `- `; a frase final sem
    alteração. Só acréscimos; a estrutura da seção não mudou.
  - `resumo` (cartão): começo do 1º parágrafo cortado com "...", como nos
    artigos de 30/11 e 04/12 (este artigo não tem linha fina).
  - Data: o padrão não tem campo de data e, como nos artigos de 30/11, 03/12 e
    04/12, ela não entra no texto. Autor: não entra (sem nomes de pessoas no
    repositório).
  - `frontend/src/i18n/textos/en.ts` e `es.ts`: traduções em `blog.artigos`
    (aprovadas em 08/12/2026). Em inglês, "Actual Profit (Lucro Real)" e
    "Presumed Profit"; em espanhol, "Lucro Real" e "Lucro Presumido" em
    português, como nos outros artigos. IRPJ e CSLL explicados na primeira
    menção; MED com o nome original em inglês; CPC 25 com explicação curta;
    números de leis e decretos como no original.
  - Capa: `frontend/src/assets/publicacaoFraudesBancarias.webp`, 1280×720, a
    mesma nos três idiomas (texto da arte em português). O arquivo
    `capa-fraudes-bancarias.png` não estava em Downloads; usada a imagem enviada
    no chat (a mesma capa, já em 1280×720), convertida para .webp sem corte.
- **Efeito na Início:** o carrossel mostra os 3 mais recentes; o artigo do caso
  Kitchens sai do carrossel (continua em Publicações).
- **Conferido:** `npm run lint` (só o aviso antigo de `download_assets.js`),
  `npm run build` (72 páginas: o artigo nos 3 idiomas, no sitemap) e, no
  navegador, a página nos três idiomas (9 intertítulos, 17 itens de lista, capa,
  categoria) e a listagem de Publicações (o artigo em primeiro).
- **Onde paramos:** PR #25 aberto com "Closes #24", aguardando a conferência da
  prévia. Não fazer o merge pelo Claude.
- **O que falta:**
  1. Conferir a prévia do Azure nos três idiomas e fazer o merge; a Issue #24
     fecha sozinha no merge.
  2. ~~Issues #19 (artigo de 30/11) e #23 (artigo de 04/12) continuam abertas,
     embora os artigos já estejam publicados (PRs #18 e #22 sem "Closes"):
     fechá-las à mão com o link do artigo.~~ Feito em 11/12/2026 (ver a seção
     seguinte).

## Artigos de 08/12, 10/12 e 11/12/2026 em Publicações (branch `artigos-dez-erp-cbs-maquiavel`, PR #28, 11/12/2026, Issues #26 e #27)
- **Publicados** (endereço igual nos três idiomas, `/publicacoes/<slug>`, `/en/...`, `/es/...`):
  1. 11/12: "Entre a sabedoria de Gracián e o realismo de Maquiavel: lições para a
     gestão dos negócios" (`gracian-maquiavel-licoes-gestao-negocios`), categoria
     "Gestão empresarial". **Ainda sem Issue do robô** ao abrir o PR.
  2. 10/12: "Reforma Tributária: a 21 dias da virada do ano, o Senado aprova a
     alíquota da CBS, mas as incertezas permanecem"
     (`reforma-tributaria-aliquota-cbs-incertezas`), categoria "Reforma
     tributária". Issue #27.
  3. 08/12: "A sua empresa está preparada para o ERP que pretende contratar?"
     (`empresa-preparada-erp-pretende-contratar`), categoria "Gestão
     empresarial". Issue #26. O texto veio com o título "ERP: sua empresa está
     preparada para esse investimento?" (o mesmo da capa); valeu o título do
     LinkedIn (decisão de 11/12/2026: título igual ao do LinkedIn).
  Antes de incluir, conferido pelo título e pelo slug: nenhum existia em
  Publicações. As Issues não trazem o título; a correspondência foi feita
  abrindo o post de cada uma no LinkedIn.
- **Onde:**
  - `frontend/src/data/publicacoes.ts`: imports das capas e as três entradas no
    topo (C, B, A). Texto em português sem alteração de conteúdo: intertítulos
    como `## `, os dez critérios do artigo do ERP como `### `, listas como `- `.
    Só acréscimos; a estrutura da seção não mudou.
  - `resumo`: ERP e CBS usam a linha fina (como em 19/11 e 03/12). Gracián e
    Maquiavel não têm linha fina: resumo = começo do 1º parágrafo com "...", e
    a assinatura "11 de dezembro de 2026 | ASSCONT" vai para o **fim** do texto
    (com a assinatura no topo, o leitor repetiria o começo do texto). No da CBS,
    a assinatura "10 de dezembro de 2026 | ASSCONT" é o 1º parágrafo, como em
    19/11. O do ERP não tem assinatura; a nota final "ASSCONT — Há quase 50
    anos..." é o último parágrafo.
  - O artigo da CBS termina no item 3, sem conclusão: é assim no original
    (confirmado em 11/12/2026).
  - **Categoria "Reforma tributária" traduzida pela primeira vez:** en "Tax
    reform", es "Reforma tributaria". O artigo antigo "Reforma Tributária sob
    revisão" segue sem tradução.
  - `frontend/src/i18n/textos/en.ts` e `es.ts`: traduções em `blog.artigos`,
    lidas por inteiro antes do commit. Convenções: "Final remarks" /
    "Consideraciones finales"; CBS, IBS, TCU, ICMS, ISS, PIS/Cofins, IPI e NCM
    explicados na 1ª menção; "anterioridade nonagesimal" → "90-day prior-notice
    principle (anterioridade nonagesimal)" / "principio de anterioridad
    nonagesimal (90 días)"; "hiato de conformidade" → "compliance gap" /
    "brecha de cumplimiento"; "split payment" mantido; "virtù" e "fortuna"
    mantidos; obras: "The Prince" / "El príncipe", "The Art of Worldly Wisdom" /
    "El arte de la prudencia", título original citado em espanhol ("Oráculo
    manual y arte de prudencia"); "Diferenciais de alíquotas" com a sigla DIFAL
    entre parênteses nas traduções.
  - Capas: `frontend/src/assets/publicacaoErp.webp`, `publicacaoReformaCbs.webp`
    e `publicacaoMaquiavelGracian.webp`, 1280×720 (os PNGs já vinham nesse
    tamanho; só convertidos, sem corte). Texto das artes em português; a mesma
    capa nos três idiomas. A capa do artigo de 11/12 traz outra frase ("A arte
    de administrar: o que Maquiavel e Gracián nos ensinam sobre liderança").
- **Efeito na Início:** o carrossel passa a mostrar os três artigos novos;
  fraudes bancárias, mineração e caso Kitchens saem dele (continuam em
  Publicações).
- **Conferido:** `npm run lint` (só o aviso antigo de `download_assets.js`),
  `npm run build` (81 páginas, os 3 artigos nos 3 idiomas no sitemap) e, no
  navegador, as 9 páginas (título, categoria, destaque, intertítulos, listas,
  capa, assinatura sem repetir o texto) e a ordem na listagem.
- **Prévia do Azure falhou (11/12/2026):** o build do PR #28 passou, mas o
  Azure recusou publicar a prévia: "This Static Web App already has the maximum
  number of staging environments". O site está no limite de ambientes de
  prévia. Provável causa: o PR #17 (`registro-merge-16`), aberto desde 23/11, e
  prévias de PRs antigos que ficaram no Azure. Para liberar: apagar ambientes
  antigos no portal do Azure (site-asscont → Ambientes) ou fechar o PR #17.
  Nada foi alterado no Azure nem no PR #17. Não impede o merge: o site
  principal é publicado normalmente depois dele.
- **Issues #19 e #23 fechadas (11/12/2026):** conferido antes, na `main`, que os
  artigos estão em `publicacoes.ts`, `en.ts` e `es.ts`, e que a data de cada
  Issue bate com a do artigo. Fechadas como concluídas, com o slug comentado:
  #19 (30/11) → `contratos-prestacao-servicos-simples-presumido` (PR #18);
  #23 (04/12) → `mineracao-terras-raras-legado` (PR #22).
- **Onde paramos:** PR #28 aberto com "Closes #26" e "Closes #27", aguardando o
  merge (fica com a responsável pelo site; não fazer o merge pelo Claude).
- **O que falta:**
  1. Fazer o merge do PR #28; as Issues #26 e #27 fecham sozinhas.
  2. **Issue do artigo de 11/12 (Gracián e Maquiavel):** quando o robô abri-la,
     ela deve ser fechada à mão, como concluída, com um comentário com o slug
     `gracian-maquiavel-licoes-gestao-negocios`, porque o artigo é publicado
     pelo PR #28 (não acrescentar "Closes" ao PR).
  3. Liberar ambientes de prévia no Azure (ver acima), para os próximos PRs
     terem prévia.
