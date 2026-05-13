# 🛠️ Documentação Técnica — Só por Hoje

> *Aplicativo de Apoio à Recuperação da Dependência Química*
> Versão 1.0 | Projeto de Extensão Universitária

---

## Sumário

1. [Visão Geral do Sistema](#1-visão-geral-do-sistema)
2. [Tecnologias Utilizadas](#2-tecnologias-utilizadas)
3. [Arquitetura da Aplicação](#3-arquitetura-da-aplicação)
4. [Estrutura de Arquivos](#4-estrutura-de-arquivos)
5. [Organização do Código (index.html)](#5-organização-do-código-indexhtml)
6. [Armazenamento Local (localStorage)](#6-armazenamento-local-localstorage)
7. [Service Worker](#7-service-worker)
8. [Web App Manifest (PWA)](#8-web-app-manifest-pwa)
9. [Responsividade e Mobile-First](#9-responsividade-e-mobile-first)
10. [Funcionalidades Principais — Implementação](#10-funcionalidades-principais--implementação)
11. [Notificações](#11-notificações)
12. [Decisões de Projeto](#12-decisões-de-projeto)
13. [Limitações Técnicas Conhecidas](#13-limitações-técnicas-conhecidas)
14. [Como Executar Localmente](#14-como-executar-localmente)

---

## 1. Visão Geral do Sistema

**Só por Hoje** é uma aplicação web progressiva (PWA) desenvolvida integralmente em HTML, CSS e JavaScript puro, sem uso de frameworks ou bibliotecas externas. A aplicação opera de forma **client-side** (apenas no navegador do usuário), sem qualquer servidor de aplicação, banco de dados remoto ou backend.

### Características Gerais

| Atributo | Valor |
|----------|-------|
| Tipo de aplicação | Progressive Web App (PWA) |
| Linguagens | HTML5, CSS3, JavaScript ES6+ |
| Dependências externas | Google Fonts (tipografia, apenas online) |
| Armazenamento | localStorage (client-side) |
| Funcionamento offline | Sim (via Service Worker) |
| Backend/Servidor | Não possui |
| Banco de dados | Não possui (localStorage) |
| Framework JS | Nenhum (Vanilla JavaScript) |
| Framework CSS | Nenhum (CSS puro com variáveis) |

---

## 2. Tecnologias Utilizadas

### HTML5
Estrutura semântica da aplicação. Uso de elementos como `<nav>`, `<main>`, `<section>`, `<article>` para organização do conteúdo e acessibilidade.

### CSS3
Estilização completa da interface. Uso de:
- **CSS Custom Properties (variáveis)** para gerenciamento de tema (paleta de cores, tipografia, espaçamento)
- **Flexbox e Grid** para layout responsivo
- **@keyframes** para animações (conquistas, transições de tela)
- **Media queries** para responsividade mobile-first

### JavaScript (Vanilla ES6+)
Toda a lógica de negócio da aplicação. Uso de:
- **`localStorage` API** para persistência de dados
- **`Date` API** para cálculo de dias de sobriedade
- **`Canvas API`** para renderização do gráfico de evolução
- **`Notifications API`** para lembretes e alertas de marco
- **Service Worker API** para cache offline e notificações em segundo plano
- **`navigator.serviceWorker`** para comunicação entre app e Service Worker

### Web App Manifest
Arquivo JSON (`manifest.json`) que configura o comportamento de instalação do PWA: nome, ícones, cores de tema, orientação e URL inicial.

### Service Worker (sw.js)
Script executado em segundo plano pelo navegador, independentemente do app estar aberto ou fechado. Responsável por:
- Cache de recursos para funcionamento offline
- Envio de notificações locais
- Atualização automática do cache em novas versões

### Google Fonts
Tipografia externa carregada online: **DM Serif Display** (títulos) e **DM Sans** (textos). Fallback para fontes do sistema em modo offline.

---

## 3. Arquitetura da Aplicação

A aplicação segue uma arquitetura **Single Page Application (SPA)** simples, sem roteamento externo. A navegação entre telas é feita por alternância de visibilidade de seções (`display: none / block`), controlada por JavaScript.

```
┌─────────────────────────────────────────────────────────┐
│                    NAVEGADOR DO USUÁRIO                 │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │                  index.html                      │   │
│  │   ┌──────────┐  ┌──────────┐  ┌─────────────┐  │   │
│  │   │  HTML    │  │   CSS    │  │  JavaScript  │  │   │
│  │   │ (Markup) │  │ (Estilos)│  │  (Lógica)   │  │   │
│  │   └──────────┘  └──────────┘  └──────┬──────┘  │   │
│  └──────────────────────────────────────│──────────┘   │
│                                         │               │
│  ┌──────────────────────────────────────▼──────────┐   │
│  │              APIs do Navegador                   │   │
│  │  localStorage │ Notifications │ Canvas │ Date   │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │               Service Worker (sw.js)             │   │
│  │         Cache Offline │ Notificações Push        │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
                            │
                ┌───────────▼───────────┐
                │      localStorage     │
                │  (Dados do usuário)   │
                └───────────────────────┘
```

**Não há comunicação com servidores externos** (exceto Google Fonts para fontes, apenas com internet).

---

## 4. Estrutura de Arquivos

```
sohoje/
├── index.html        → App completo: HTML + CSS + JavaScript em um único arquivo
├── manifest.json     → Configuração PWA (nome, ícones, tema, URL inicial)
├── sw.js             → Service Worker (cache + notificações em background)
├── 192.png           → Ícone do app 192×192px (Android, favicons)
├── 512.png           → Ícone do app 512×512px (splash screen, instalação)
└── README.md         → Documentação principal do projeto
```

### Decisão pelo Arquivo Único (index.html)

A concentração de todo o código (HTML, CSS, JavaScript) em um único arquivo `index.html` foi uma decisão arquitetural intencional:

- Elimina problemas de CORS em execução local sem servidor
- Facilita hospedagem em serviços gratuitos como GitHub Pages e Netlify
- Simplifica a distribuição (basta um arquivo)
- Reduz o número de requisições HTTP na carga inicial

---

## 5. Organização do Código (index.html)

O arquivo `index.html` está organizado nas seguintes seções:

```
index.html
├── <head>
│   ├── Meta tags (charset, viewport, theme-color)
│   ├── Link para manifest.json
│   ├── Google Fonts (DM Serif Display + DM Sans)
│   └── <style> — Todo o CSS da aplicação
│       ├── Variáveis CSS (:root)
│       ├── Reset e estilos base
│       ├── Layout principal (nav, main, sections)
│       ├── Componentes (cards, botões, modais)
│       ├── Tela: Início
│       ├── Tela: Diário
│       ├── Tela: Metas
│       ├── Tela: Frases
│       ├── Tela: Configurações
│       └── Animações (@keyframes)
│
└── <body>
    ├── <nav> — Barra de navegação inferior (5 abas)
    ├── <main>
    │   ├── #tela-inicio — Tela inicial com contador e conquistas
    │   ├── #tela-diario — Diário emocional
    │   ├── #tela-metas — Metas pessoais
    │   ├── #tela-frases — Frases de força
    │   └── #tela-config — Configurações
    └── <script> — Todo o JavaScript da aplicação
        ├── Constantes e dados (frases, conquistas)
        ├── Funções utilitárias (datas, localStorage)
        ├── Módulo: Início (contador, conquistas, gráfico)
        ├── Módulo: Diário (registro, histórico)
        ├── Módulo: Metas (CRUD, streak)
        ├── Módulo: Frases (filtro por categoria)
        ├── Módulo: Configurações (salvar, recomeço)
        ├── Módulo: Notificações (permissão, agendamento)
        └── Inicialização (carregamento, Service Worker)
```

---

## 6. Armazenamento Local (localStorage)

Toda a persistência de dados é feita via `localStorage`, uma API nativa do navegador que armazena dados em formato chave-valor no próprio dispositivo do usuário.

### Esquema de Dados

| Chave | Tipo | Descrição | Exemplo |
|-------|------|-----------|---------|
| `nome` | String | Nome ou apelido do usuário | `"João"` |
| `data` | String | Data de início (formato D/M/AA) | `"5/3/24"` |
| `historico` | JSON | Objeto com melhores dias por nome | `{"João": 45}` |
| `conquistas_{nome}` | JSON | Array de conquistas desbloqueadas | `[1, 7, 30]` |
| `registros` | JSON | Array de registros do diário (max 50) | Ver abaixo |
| `metas_pessoais` | JSON | Array de metas com streaks | Ver abaixo |
| `notif_prefs` | JSON | Preferências de notificação | Ver abaixo |

### Estrutura: Registro do Diário

```json
{
  "data": "2024-03-15T21:30:00.000Z",
  "humor": "bem",
  "tags": ["honestidade", "gratidao"],
  "nota": "Hoje foi um dia difícil, mas consegui."
}
```

### Estrutura: Meta Pessoal

```json
{
  "id": "meta_1710000000",
  "nome": "Oração diária",
  "streak": 12,
  "melhor": 20,
  "ativo": true,
  "historico": [
    { "data": "2024-03-14", "cumprida": true },
    { "data": "2024-03-15", "cumprida": false }
  ]
}
```

### Estrutura: Preferências de Notificação

```json
{
  "diario": true,
  "marco": true,
  "horario": "21:00"
}
```

### Limitações do localStorage

- Capacidade máxima: aproximadamente **5 MB** por origem
- Os dados são apagados se o usuário limpar os dados do navegador
- Não há sincronização entre dispositivos
- Dados não são criptografados pelo navegador

---

## 7. Service Worker

O arquivo `sw.js` implementa um Service Worker que opera em segundo plano no navegador.

### Ciclo de Vida

**Instalação (`install`):**
- Abre ou cria o cache com nome `sohoje-v4`
- Adiciona ao cache os arquivos essenciais: `index.html`, `manifest.json`, `192.png`, `512.png`
- Chama `self.skipWaiting()` para ativar imediatamente sem aguardar

**Ativação (`activate`):**
- Remove caches antigos (versões anteriores do app)
- Chama `self.clients.claim()` para assumir controle imediato das páginas abertas

**Interceptação de Requisições (`fetch`):**
- Para recursos de fontes (Google Fonts): tenta buscar online, usa cache como fallback
- Para demais recursos: serve do cache primeiramente; se não encontrado, busca na rede e armazena no cache

### Estratégia de Cache

```
Cache First (padrão):
  1. Verifica cache → encontrou? → retorna cache
  2. Não encontrou → requisição de rede → armazena no cache → retorna resposta

Network First (fontes):
  1. Requisição de rede → retornou? → retorna resposta
  2. Falhou → verifica cache → retorna cache
```

### Notificações via Service Worker

O Service Worker recebe mensagens do app principal via `self.addEventListener("message")`:

```javascript
// App envia:
navigator.serviceWorker.controller.postMessage({
  tipo: 'AGENDAR_NOTIF',
  prefs: { diario: true, marco: true, horario: '21:00' }
});

// SW recebe e agenda:
self.addEventListener("message", event => {
  if(event.data.tipo === 'AGENDAR_NOTIF') {
    agendarLembreteDiario(event.data.prefs.horario);
  }
});
```

### Periodic Background Sync

O SW utiliza a API `periodicSync` (onde suportada) para disparar notificações mesmo com o app fechado:

```javascript
self.registration.periodicSync.register('lembrete-diario', {
  minInterval: 24 * 60 * 60 * 1000 // 24 horas
});
```

> ⚠️ `Periodic Background Sync` é suportado principalmente pelo Chrome/Android. Safari e Firefox têm suporte limitado.

---

## 8. Web App Manifest (PWA)

O arquivo `manifest.json` configura o comportamento de instalação:

```json
{
  "name": "Só por hoje",
  "short_name": "SóHoje",
  "description": "Apoio motivacional para pessoas em recuperação.",
  "start_url": "./index.html",
  "display": "standalone",
  "orientation": "portrait",
  "background_color": "#0a0f1e",
  "theme_color": "#0a0f1e",
  "lang": "pt-BR",
  "categories": ["health", "lifestyle"],
  "icons": [
    { "src": "192.png", "sizes": "192x192", "type": "image/png", "purpose": "any maskable" },
    { "src": "512.png", "sizes": "512x512", "type": "image/png", "purpose": "any maskable" }
  ]
}
```

| Propriedade | Função |
|-------------|--------|
| `display: "standalone"` | App abre sem barra de endereço (aparência nativa) |
| `orientation: "portrait"` | Trava a orientação na vertical |
| `theme_color` | Cor da barra de status do Android |
| `background_color` | Cor da splash screen durante carregamento |
| `purpose: "maskable"` | Permite que o sistema aplique máscara adaptável ao ícone |

---

## 9. Responsividade e Mobile-First

O layout foi desenvolvido com abordagem **mobile-first**: os estilos base são escritos para telas pequenas (320px+) e adaptações para telas maiores são feitas com `min-width` em media queries.

### Breakpoints

| Breakpoint | Alvo |
|------------|------|
| Base (sem query) | Celulares (320px – 480px) |
| `@media (min-width: 480px)` | Celulares grandes |
| `@media (min-width: 768px)` | Tablets |
| `@media (min-width: 1024px)` | Desktops |

### Variáveis CSS de Tema

```css
:root {
  --bg-primary: #0a0f1e;
  --bg-card: #111827;
  --accent: #6366f1;
  --accent-soft: #818cf8;
  --text-primary: #f1f5f9;
  --text-secondary: #94a3b8;
  --success: #10b981;
  --warning: #f59e0b;
  --danger: #ef4444;
  --radius: 16px;
  --font-title: 'DM Serif Display', serif;
  --font-body: 'DM Sans', sans-serif;
}
```

---

## 10. Funcionalidades Principais — Implementação

### Contador de Dias

```javascript
function calcularDias(dataInicio) {
  const inicio = parseData(dataInicio); // D/M/AA → Date
  const hoje = new Date();
  const diff = hoje - inicio;
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}
```

### Desbloqueio de Conquistas

Os marcos são verificados a cada carregamento. Novos marcos disparam animação e notificação:

```javascript
const MARCOS = [
  { dias: 1, titulo: "1º Dia", emoji: "🌱" },
  { dias: 7, titulo: "1 Semana", emoji: "🌟" },
  { dias: 30, titulo: "1 Mês", emoji: "🏆" },
  // ...
];

function verificarConquistas(dias) {
  MARCOS.forEach(marco => {
    if (dias >= marco.dias && !conquistasDesbloqueadas.includes(marco.dias)) {
      desbloquearConquista(marco);
    }
  });
}
```

### Gráfico de Evolução (Canvas API)

O gráfico semanal é renderizado com a `Canvas API`:

```javascript
const canvas = document.getElementById('grafico');
const ctx = canvas.getContext('2d');

function desenharGrafico(dados) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  // Desenha barras, eixos e rótulos com ctx.fillRect, ctx.fillText, etc.
}
```

### Streak de Metas

```javascript
function marcarMeta(id) {
  const meta = metas.find(m => m.id === id);
  const hoje = new Date().toISOString().split('T')[0];
  const ultimaMarcacao = meta.historico.at(-1);

  if (ultimaMarcacao?.data === hoje) return; // Já marcou hoje

  meta.historico.push({ data: hoje, cumprida: true });
  meta.streak++;
  meta.melhor = Math.max(meta.melhor, meta.streak);
  salvarMetas(metas);
}
```

---

## 11. Notificações

O app utiliza a **Web Notifications API** para lembretes locais.

### Solicitação de Permissão

```javascript
async function solicitarPermissao() {
  const resultado = await Notification.requestPermission();
  return resultado === 'granted';
}
```

### Envio de Notificação via Service Worker

```javascript
// No Service Worker:
async function enviarLembreteDiario() {
  await self.registration.showNotification('Só por hoje 💙', {
    body: 'Como você está hoje? Registre seu dia no diário.',
    icon: './192.png',
    badge: './192.png',
    tag: 'lembrete-diario',
    renotify: true,
    data: { url: './' }
  });
}
```

### Compatibilidade de Notificações

| Plataforma | Suporte |
|------------|---------|
| Android (Chrome PWA) | ✅ Completo |
| Desktop (Chrome/Edge) | ✅ Completo |
| iOS (Safari 16.4+ PWA) | ✅ Parcial |
| iOS (Safari sem PWA) | ❌ Não suportado |
| Firefox | ⚠️ Sem Periodic Sync |

---

## 12. Decisões de Projeto

| Decisão | Justificativa |
|---------|---------------|
| Arquivo único (index.html) | Facilita distribuição e hospedagem gratuita; elimina CORS local |
| Vanilla JavaScript | Sem dependências externas, menor bundle, mais controle |
| localStorage | Privacidade total; sem servidor; funciona offline |
| CSS puro com variáveis | Evita framework CSS; variáveis permitem consistência de tema |
| Tema escuro padrão | Conforto visual; uso frequente noturno pela natureza do app |
| PWA sem App Store | Instalação direta; sem moderação; atualização imediata |
| Sem login/cadastro | Privacidade e anonimato são princípios do projeto |
| Canvas API para gráfico | Evita biblioteca de charts; implementação leve e customizada |

---

## 13. Limitações Técnicas Conhecidas

- **Sem sincronização:** Dados ficam presos no dispositivo original.
- **Sem backup automático:** Limpeza do navegador apaga tudo.
- **Periodic Background Sync:** Apenas Chrome/Android com suporte completo.
- **Notificações iOS:** Requerem instalação como PWA e iOS 16.4+.
- **localStorage:** Limite de ~5MB; risco de perda em modo anônimo.
- **Canvas API:** Gráfico não é acessível a leitores de tela (sem aria-label no canvas).
- **Sem autenticação:** Qualquer pessoa com acesso ao dispositivo vê os dados.

---

## 14. Como Executar Localmente

Não é necessário Node.js, banco de dados ou configuração especial. Qualquer servidor HTTP estático funciona.

### Opção 1 — Python (mais comum)
```bash
# Python 3
python3 -m http.server 8080

# Python 2
python -m SimpleHTTPServer 8080
```
Acesse: `http://localhost:8080`

### Opção 2 — Node.js (npx serve)
```bash
npx serve .
```

### Opção 3 — VS Code (Live Server Extension)
1. Instale a extensão **Live Server** no VS Code
2. Clique com botão direito em `index.html`
3. Selecione **"Open with Live Server"**

> ⚠️ **HTTPS para Service Worker:** O Service Worker só funciona em HTTPS ou `localhost`. Para testes em dispositivos externos, use uma ferramenta como `ngrok` ou hospede em GitHub Pages.

---

<div align="center">

*Só por Hoje — Documentação Técnica v1.0*

*Projeto de Extensão Universitária — Saúde Mental e Tecnologia Social*

</div>
