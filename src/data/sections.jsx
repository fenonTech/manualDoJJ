import CredentialField from "../components/CredentialField";

export const SECTIONS = {
  frontend: {
    id: "frontend",
    eyebrowNum: "01 · Produto",
    title: "📱 App (Frontend)",
    lead: (
      <>
        É o aplicativo de verdade — aquele que aparece na tela do celular. Ele é construído com{" "}
        <strong>React Native</strong> usando uma ferramenta chamada <strong>Expo</strong>, que ajuda a
        criar um único app que funciona tanto no <strong>Android</strong> quanto no{" "}
        <strong>iOS (iPhone)</strong> a partir do mesmo código.
      </>
    ),
    cards: [
      {
        id: "frontend-tech",
        title: "🛠️ Tecnologias principais",
        searchText:
          "Tecnologias principais React Native Expo Expo Router NativeWind Tailwind TypeScript checagem de erros",
        body: (
          <ul>
            <li>
              <strong>React Native</strong> — a "base" do app, o que faz ele rodar em celulares.
            </li>
            <li>
              <strong>Expo</strong> — um conjunto de ferramentas que facilita criar, testar e publicar o app
              (versão atual: Expo 54).
            </li>
            <li>
              <strong>Expo Router</strong> — organiza as telas/páginas do app, parecido com pastas de um site.
            </li>
            <li>
              <strong>NativeWind / Tailwind</strong> — forma de estilizar (cores, espaçamentos, fontes) usando
              classes prontas.
            </li>
            <li>
              <strong>TypeScript</strong> — uma versão do JavaScript com "checagem de erros" antes de rodar.
            </li>
          </ul>
        ),
      },
      {
        id: "frontend-estrutura",
        title: (
          <>
            📂 Onde fica cada coisa (pasta <code>Nutrify---app</code>)
          </>
        ),
        searchText:
          "Onde fica cada coisa pasta Nutrify app src/app telas login abas treino refeição atividade src/components botões cards gráficos src/contexts memórias globais login treino atividade tema claro escuro src/services backend nutrição treino atividade assinatura afiliados src/lib configurações Supabase IA assets imagens ícones splash screen",
        body: (
          <table className="table">
            <tbody>
              <tr>
                <td><code>src/app</code></td>
                <td>As telas do app (cada pasta é uma parte do app: login, abas principais, treino, refeição, atividade)</td>
              </tr>
              <tr>
                <td><code>src/components</code></td>
                <td>Pedacinhos de tela reutilizáveis (botões, cards, gráficos)</td>
              </tr>
              <tr>
                <td><code>src/contexts</code></td>
                <td>"Memórias globais" do app — login, treino, atividade, tema (claro/escuro)</td>
              </tr>
              <tr>
                <td><code>src/services</code></td>
                <td>Funções que conversam com o backend (nutrição, treino, atividade, assinatura, afiliados)</td>
              </tr>
              <tr>
                <td><code>src/lib</code></td>
                <td>Configurações gerais: conexão com Supabase, IA, etc.</td>
              </tr>
              <tr>
                <td><code>assets</code></td>
                <td>Imagens, ícones, splash screen</td>
              </tr>
            </tbody>
          </table>
        ),
      },
      {
        id: "frontend-telas",
        title: "🧱 Principais áreas do app",
        searchText:
          "Principais áreas do app Autenticação login cadastro email Google Apple Abas principais tabs navegação central home Refeições meal fotografar comida análise nutricional IA Treinos workout geração acompanhamento Atividades activity corrida caminhada pedalada mapa",
        body: (
          <ul>
            <li>
              <strong>Autenticação</strong> — telas de login/cadastro (e-mail, Google e Apple).
            </li>
            <li>
              <strong>Abas principais (tabs)</strong> — navegação central do app (home, etc).
            </li>
            <li>
              <strong>Refeições (meal)</strong> — fotografar comida e receber análise nutricional da IA.
            </li>
            <li>
              <strong>Treinos (workout)</strong> — geração e acompanhamento de treinos.
            </li>
            <li>
              <strong>Atividades (activity)</strong> — corrida, caminhada, pedalada com mapa.
            </li>
          </ul>
        ),
      },
      {
        id: "frontend-identidade",
        title: "🏷️ Identidade do app",
        searchText:
          "Identidade do app Nome Nutrify Versão atual 1.0.6 Pacote Android iOS com.phenomtech.nutrify Cor de fundo padrão Preto Cor de destaque Verde Tema Escuro dark mode",
        body: (
          <ul>
            <li><strong>Nome:</strong> Nutrify</li>
            <li><strong>Versão atual:</strong> 1.0.6</li>
            <li><strong>Pacote (Android/iOS):</strong> com.phenomtech.nutrify</li>
            <li><strong>Cor de fundo padrão:</strong> Preto (#000000)</li>
            <li><strong>Cor de destaque:</strong> Verde (#2ecc71)</li>
            <li><strong>Tema:</strong> Escuro (dark mode)</li>
          </ul>
        ),
      },
    ],
  },

  backend: {
    id: "backend",
    eyebrowNum: "02 · Infraestrutura",
    title: "🧠 Backend",
    lead: (
      <>
        O backend é o "funcionário invisível" do Nutrify. Ele fica rodando em um servidor (não no celular),
        recebe pedidos do app, fala com a Inteligência Artificial, organiza os dados e devolve as respostas.
        Pasta do projeto: <code>Nutrify---BackEnd</code>.
      </>
    ),
    cards: [
      {
        id: "backend-tech",
        title: "🛠️ Tecnologias principais",
        searchText:
          "Tecnologias principais Node.js Express Supabase banco de dados OpenAI IA gerar treinos analisar fotos node-cron tarefas automáticas Resend envio de emails",
        body: (
          <ul>
            <li>
              <strong>Node.js + Express</strong> — a tecnologia que faz o servidor "escutar" os pedidos do app.
            </li>
            <li>
              <strong>Supabase</strong> — banco de dados (guarda tudo: usuários, refeições, treinos, assinaturas).
            </li>
            <li>
              <strong>OpenAI</strong> — Inteligência Artificial usada para gerar treinos e analisar fotos de
              refeições.
            </li>
            <li>
              <strong>node-cron</strong> — agenda tarefas automáticas (ex: rodar algo todo dia de madrugada).
            </li>
            <li>
              <strong>Resend</strong> — serviço de envio de e-mails (recuperação de senha, avisos, etc).
            </li>
          </ul>
        ),
      },
      {
        id: "backend-rotas",
        title: "📂 Principais arquivos e rotas",
        searchText:
          "Principais arquivos e rotas server.js IA endpoints routes/iap.js compras in-app purchase routes/webhooks.js RevenueCat assinaturas routes/influencer.js afiliados influenciadores routes/push.js notificações push routes/admin.js funções administrativas lib/email.js Resend",
        body: (
          <table className="table">
            <tbody>
              <tr>
                <td><code>server.js</code></td>
                <td>Arquivo principal — liga tudo, define as regras da IA e os endpoints gerais</td>
              </tr>
              <tr>
                <td><code>routes/iap.js</code></td>
                <td>Compras dentro do app (assinaturas, "in-app purchase")</td>
              </tr>
              <tr>
                <td><code>routes/webhooks.js</code></td>
                <td>Recebe avisos automáticos da RevenueCat sobre assinaturas</td>
              </tr>
              <tr>
                <td><code>routes/influencer.js</code></td>
                <td>Programa de afiliados/influenciadores</td>
              </tr>
              <tr>
                <td><code>routes/push.js</code></td>
                <td>Notificações push (avisos que aparecem no celular)</td>
              </tr>
              <tr>
                <td><code>routes/admin.js</code></td>
                <td>Funções administrativas internas</td>
              </tr>
              <tr>
                <td><code>lib/email.js</code></td>
                <td>Envio de e-mails via Resend</td>
              </tr>
            </tbody>
          </table>
        ),
      },
      {
        id: "backend-ia",
        title: "🤖 O que a IA faz no Nutrify",
        searchText:
          "O que a IA faz no Nutrify Analisa fotos de refeição calorias proteínas carboidratos gorduras Monta treinos personalizados objetivo grupos musculares Assistente de treino personal trainer musculação nutrição básica",
        body: (
          <ul>
            <li>
              <strong>Analisa fotos de refeição</strong> e estima calorias, proteínas, carboidratos e gorduras.
            </li>
            <li>
              <strong>Monta treinos personalizados</strong> com base no perfil da pessoa (idade, objetivo, grupos
              musculares).
            </li>
            <li>
              <strong>Assistente de treino</strong> — um "personal trainer" que só responde sobre musculação,
              treino e nutrição básica (tem regras pra não falar de outros assuntos).
            </li>
          </ul>
        ),
      },
      {
        id: "backend-db",
        title: "🗄️ Banco de dados (Supabase)",
        searchText:
          "Banco de dados Supabase perfil refeições registradas treinos atividades assinaturas indicações de afiliados Excel gigante seguro na nuvem Service Role acesso total",
        body: (
          <p>
            Tudo o que o usuário faz no app — perfil, refeições registradas, treinos, atividades, assinaturas,
            indicações de afiliados — é guardado no <strong>Supabase</strong>, que é como um "Excel gigante e
            seguro na nuvem", mas muito mais poderoso. O backend acessa esse banco com uma chave especial
            (Service Role), que tem acesso total — por isso ela precisa ser bem guardada.
          </p>
        ),
      },
    ],
  },

  integracoes: {
    id: "integracoes",
    eyebrowNum: "03 · Parceiros",
    title: "🔌 Integrações",
    lead: (
      <>
        O Nutrify não funciona sozinho — ele se conecta com várias outras empresas/serviços especializados.
        Pensa assim: cada integração é como "contratar" um especialista pra fazer uma tarefa específica.
      </>
    ),
    cards: [
      {
        id: "integracoes-supabase",
        title: "🗄️ Supabase",
        searchText:
          "Supabase banco de dados login usuários armazenamento de arquivos App Backend perfis senhas criptografadas refeições treinos",
        body: (
          <>
            <p><strong>O que faz:</strong> banco de dados + login dos usuários + armazenamento de arquivos.</p>
            <p><strong>Onde é usado:</strong> App e Backend.</p>
            <p><strong>Em bom português:</strong> é onde TUDO fica guardado — perfis, senhas (criptografadas), refeições, treinos.</p>
          </>
        ),
      },
      {
        id: "integracoes-revenuecat",
        title: "💳 RevenueCat",
        searchText:
          "RevenueCat assinaturas Nutrify Premium pagamentos recorrentes App Store Play Store webhook benefícios",
        body: (
          <>
            <p><strong>O que faz:</strong> gerencia as assinaturas do "Nutrify Premium" (pagamentos recorrentes pela App Store e Play Store).</p>
            <p><strong>Onde é usado:</strong> App (compra) e Backend (confirmação via webhook).</p>
            <p><strong>Em bom português:</strong> é quem garante que, quando alguém assina o Premium, o sistema saiba e libere os benefícios.</p>
          </>
        ),
      },
      {
        id: "integracoes-openai",
        title: "🤖 OpenAI",
        searchText:
          "OpenAI Inteligência Artificial analisar fotos de comida montar treinos cérebro pensante",
        body: (
          <>
            <p><strong>O que faz:</strong> é a Inteligência Artificial usada para analisar fotos de comida e montar treinos.</p>
            <p><strong>Onde é usado:</strong> Backend.</p>
            <p><strong>Em bom português:</strong> é o "cérebro pensante" do Nutrify.</p>
          </>
        ),
      },
      {
        id: "integracoes-gemini",
        title: "✨ Gemini (Google AI)",
        searchText:
          "Gemini Google AI Inteligência Artificial alternativa complemento IA reserva",
        body: (
          <>
            <p><strong>O que faz:</strong> Inteligência Artificial do Google, disponível no stack do app como alternativa/complemento de IA.</p>
            <p><strong>Onde é usado:</strong> App.</p>
            <p><strong>Em bom português:</strong> outra "IA reserva" que o time pode usar para tarefas inteligentes.</p>
          </>
        ),
      },
      {
        id: "integracoes-social",
        title: "🔐 Google Sign-In / Apple Sign-In",
        searchText:
          "Google Sign-In Apple Sign-In login conta Google Apple sem senha entrar com Google Apple",
        body: (
          <>
            <p><strong>O que faz:</strong> permite a pessoa entrar no app usando a conta Google ou Apple, sem precisar criar senha nova.</p>
            <p><strong>Onde é usado:</strong> App.</p>
            <p><strong>Em bom português:</strong> aquele botão "Entrar com Google/Apple".</p>
          </>
        ),
      },
      {
        id: "integracoes-resend",
        title: "✉️ Resend",
        searchText:
          "Resend emails automáticos recuperação de senha avisos carteiro digital",
        body: (
          <>
            <p><strong>O que faz:</strong> envia e-mails automáticos (ex: recuperação de senha, avisos importantes).</p>
            <p><strong>Onde é usado:</strong> Backend.</p>
            <p><strong>Em bom português:</strong> é o "carteiro digital" do Nutrify.</p>
          </>
        ),
      },
      {
        id: "integracoes-push",
        title: "🔔 Notificações Push",
        searchText:
          "Notificações Push notificações tela do celular app fechado registrou sua refeição hoje",
        body: (
          <>
            <p><strong>O que faz:</strong> envia aquelas notificações que aparecem na tela do celular, mesmo com o app fechado.</p>
            <p><strong>Onde é usado:</strong> App e Backend.</p>
            <p><strong>Em bom português:</strong> "Ei, você já registrou sua refeição hoje?"</p>
          </>
        ),
      },
      {
        id: "integracoes-maps",
        title: "🗺️ Mapas (react-native-maps)",
        searchText:
          "Mapas react-native-maps mapa rota atividades físicas corrida caminhada pedalada",
        body: (
          <>
            <p><strong>O que faz:</strong> mostra o mapa e a rota das atividades físicas (corrida, caminhada, pedalada).</p>
            <p><strong>Onde é usado:</strong> App.</p>
          </>
        ),
      },
    ],
  },

  deploy: {
    id: "deploy",
    eyebrowNum: "04 · Operação",
    title: "🚀 Deploy / Builds",
    lead: (
      <>
        "Deploy" é o nome chique pra "colocar a versão mais nova no ar" — seja o app nas lojas (App Store /
        Play Store) ou o site no ar.
      </>
    ),
    cards: [
      {
        id: "deploy-eas",
        title: "📦 EAS (Expo Application Services)",
        highlight: true,
        searchText:
          "EAS Expo Application Services empacota app comando buildar BUILDS.md plataforma Android iOS ambos desenvolvimento produção",
        body: (
          <>
            <p>
              É a ferramenta que "empacota" o app e gera os arquivos que vão para a Apple e o Google. Quem
              builda usa o comando <code>/buildar</code> (já configurado no projeto) que pergunta:
            </p>
            <ul>
              <li><strong>Plataforma:</strong> Android, iOS ou Ambos</li>
              <li><strong>Ambiente:</strong> Desenvolvimento (testes internos) ou Produção (vai pra loja)</li>
            </ul>
            <p>Todos os detalhes técnicos dos comandos estão no arquivo <code>BUILDS.md</code> na raiz do projeto.</p>
          </>
        ),
      },
      {
        id: "deploy-appstore",
        title: "🍏 App Store (iOS)",
        searchText:
          "App Store iOS TestFlight produção equipe testa publica conta phen6m@icloud.com Apple Team ID 37S58372G6",
        body: (
          <ul>
            <li>Build de produção é enviado automaticamente pro <strong>TestFlight</strong> (versão de teste antes da loja).</li>
            <li>A equipe testa no TestFlight → depois publica na App Store de verdade.</li>
            <li>Conta usada: <code>phen6m@icloud.com</code></li>
            <li>Time de desenvolvedor (Apple Team ID): <code>37S58372G6</code></li>
          </ul>
        ),
      },
      {
        id: "deploy-playstore",
        title: "🤖 Play Store (Android)",
        searchText:
          "Play Store Android Google Play Console Teste Interno produção todo mundo Pacote com.phenomtech.nutrify",
        body: (
          <ul>
            <li>Build de produção pode ser enviado automaticamente para o <strong>Google Play Console</strong>.</li>
            <li>Primeiro fica em "Teste Interno", depois é promovido para produção (todo mundo).</li>
            <li>Pacote: <code>com.phenomtech.nutrify</code></li>
          </ul>
        ),
      },
      {
        id: "deploy-fluxo",
        title: "🔁 Fluxo recomendado pra uma nova versão",
        searchText:
          "Fluxo recomendado nova versão npx expo start dev-client nativo pacotes ícones permissões desenvolvimento produção TestFlight Teste Interno Play Store aprovado publicar",
        body: (
          <ol>
            <li>Testar tudo localmente (<code>npx expo start --dev-client</code>)</li>
            <li>Se mudou algo "nativo" (novos pacotes, ícones, permissões) → gerar build de <strong>desenvolvimento</strong> primeiro</li>
            <li>Quando estiver tudo certo → gerar build de <strong>produção</strong></li>
            <li>iOS → conferir no TestFlight</li>
            <li>Android → conferir no Teste Interno da Play Store</li>
            <li>Aprovado → publicar para todo mundo</li>
          </ol>
        ),
      },
      {
        id: "deploy-backend",
        title: "🌐 Backend e Landing Page",
        searchText:
          "Backend Landing Page servidor na nuvem Railway Render site institucional Next.js Nutrify LandPage Vercel",
        body: (
          <ul>
            <li><strong>Backend:</strong> roda em um servidor na nuvem (configurado para rodar atrás de proxy, ex: Railway/Render).</li>
            <li><strong>Landing page:</strong> site institucional feito em Next.js (pasta <code>Nutrify---LandPage</code>), publicável em serviços como Vercel.</li>
          </ul>
        ),
      },
    ],
  },

  credenciais: {
    id: "credenciais",
    eyebrowNum: "05 · Acesso restrito",
    title: "🔑 Credenciais",
    lead: (
      <>
        Preencha aqui as chaves e senhas importantes do projeto. <strong>Isso fica salvo apenas no seu
        navegador (localStorage)</strong> — não é enviado pra nenhum lugar e não fica gravado neste arquivo.
        Use como uma "agenda pessoal" de senhas do projeto.
      </>
    ),
    cards: [
      {
        id: "credenciais-supabase",
        title: "🗄️ Supabase",
        searchText: "Supabase URL do projeto anon key service role",
        body: (
          <>
            <CredentialField dataKey="supabase_url" label="URL do projeto" placeholder="https://xxxx.supabase.co" />
            <CredentialField dataKey="supabase_anon" label="Chave pública (anon key)" placeholder="eyJ..." type="password" />
            <CredentialField dataKey="supabase_service" label="Chave secreta (service role)" placeholder="eyJ... (NUNCA compartilhar)" type="password" />
          </>
        ),
      },
      {
        id: "credenciais-ia",
        title: "🤖 IA (OpenAI / Gemini)",
        searchText: "IA OpenAI Gemini chave da API",
        body: (
          <>
            <CredentialField dataKey="openai_key" label="Chave da OpenAI" placeholder="sk-..." type="password" />
            <CredentialField dataKey="gemini_key" label="Chave do Gemini (Google AI)" placeholder="AIza..." type="password" />
          </>
        ),
      },
      {
        id: "credenciais-revenuecat",
        title: "💳 RevenueCat",
        searchText: "RevenueCat chave pública iOS Android entitlement webhook secret",
        body: (
          <>
            <CredentialField dataKey="rc_ios" label='Chave pública iOS' placeholder="appl_..." type="password" />
            <CredentialField dataKey="rc_android" label="Chave pública Android" placeholder="goog_..." type="password" />
            <CredentialField dataKey="rc_entitlement" label='ID do "Entitlement" (benefício)' placeholder="Nutrify Premium" />
            <CredentialField dataKey="rc_webhook" label="Segredo do Webhook" placeholder="..." type="password" />
            <CredentialField dataKey="rc_secret" label="Chave secreta da API" placeholder="sk_..." type="password" />
          </>
        ),
      },
      {
        id: "credenciais-social",
        title: "🔐 Login Social",
        searchText: "Login Social Google Client ID iOS Web",
        body: (
          <>
            <CredentialField dataKey="google_ios" label="Google Client ID (iOS)" placeholder="xxxxxxxx.apps.googleusercontent.com" />
            <CredentialField dataKey="google_web" label="Google Client ID (Web)" placeholder="xxxxxxxx.apps.googleusercontent.com" />
          </>
        ),
      },
      {
        id: "credenciais-apple",
        title: "🍏 Apple / App Store",
        searchText: "Apple App Store Apple ID ASC App ID Team ID Shared Secret",
        body: (
          <>
            <CredentialField dataKey="apple_id" label="Apple ID (e-mail da conta)" placeholder="email@icloud.com" />
            <CredentialField dataKey="asc_app_id" label="ASC App ID" placeholder="0000000000" />
            <CredentialField dataKey="apple_team" label="Apple Team ID" placeholder="XXXXXXXXXX" />
            <CredentialField dataKey="apple_shared_secret" label="Segredo compartilhado (Shared Secret)" placeholder="..." type="password" />
          </>
        ),
      },
      {
        id: "credenciais-resend",
        title: "✉️ Resend (E-mails)",
        searchText: "Resend chave da API email de envio from",
        body: (
          <>
            <CredentialField dataKey="resend_key" label="Chave da API" placeholder="re_..." type="password" />
            <CredentialField dataKey="email_from" label="E-mail de envio (From)" placeholder="naoresponda@nutrify.com" />
          </>
        ),
      },
      {
        id: "credenciais-expo",
        title: "📦 Expo / EAS",
        searchText: "Expo EAS conta owner project id",
        body: (
          <>
            <CredentialField dataKey="expo_owner" label="Conta (owner)" placeholder="phenomtechoficial" />
            <CredentialField dataKey="expo_project_id" label="Project ID" placeholder="0000-0000-0000" />
          </>
        ),
      },
      {
        id: "credenciais-backend",
        title: "🌐 Backend / Servidor",
        searchText: "Backend Servidor URL produção porta local dev",
        body: (
          <>
            <CredentialField dataKey="backend_url" label="URL do Backend (produção)" placeholder="https://seu-backend.up.railway.app" />
            <CredentialField dataKey="backend_port" label="Porta local (dev)" placeholder="3000" />
          </>
        ),
      },
    ],
  },
};

export const SECTION_ORDER = ["frontend", "backend", "integracoes", "deploy", "credenciais"];
