# 🌱 Só por Hoje — Aplicativo de Apoio à Recuperação

> *"Um dia de cada vez."*

**Só por Hoje** é um Progressive Web App (PWA) gratuito, offline e privado, desenvolvido como projeto de extensão universitária para oferecer apoio motivacional a pessoas em recuperação da dependência química e do álcool.

---

## 🚧 Status do Projeto

> Projeto funcional em fase acadêmica de extensão universitária.

- **Versão atual:** v1.0
- **Status:** MVP concluído
- **Tipo:** Projeto de Extensão Universitária — Área de Saúde Mental e Tecnologia Social

---

## 📋 Sumário

- [Sobre o Projeto](#sobre-o-projeto)
- [Status do Projeto](#-status-do-projeto)
- [Funcionalidades](#funcionalidades)
- [Requisitos Funcionais](#-requisitos-funcionais)
- [Requisitos Não Funcionais](#️-requisitos-não-funcionais)
- [Objetivos Técnicos](#-objetivos-técnicos)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Como Instalar](#como-instalar)
- [Como Usar](#como-usar)
- [Privacidade](#privacidade)
- [Segurança e Ética](#-segurança-e-ética)
- [Limitações](#️-limitações)
- [Notificações](#notificações)
- [Arquitetura de Dados](#arquitetura-de-dados-localstorage)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Roadmap Futuro](#️-roadmap-futuro)
- [Screenshots](#-screenshots)
- [Contribuindo](#contribuindo)
- [Contexto Acadêmico](#contexto-acadêmico)
- [Contatos de Emergência](#contatos-de-emergência-integrados)
- [Licença](#licença)

---

## Sobre o Projeto

A dependência química é um problema de saúde pública que afeta milhões de brasileiros e suas famílias. A recuperação é um processo longo, não-linear, e que exige suporte contínuo — muitas vezes além do que serviços formais de saúde conseguem oferecer diariamente.

**Só por Hoje** nasceu da escuta de pessoas em recuperação e de seus relatos sobre a necessidade de um recurso simples, privado e sempre disponível. O app funciona como um companheiro de jornada: sem julgamentos, sem coleta de dados, disponível a qualquer hora — inclusive sem internet.

### Problema Identificado

- Falta de suporte motivacional no dia a dia, entre consultas e grupos
- Dificuldade em acompanhar o próprio progresso de forma visual
- Ausência de ferramentas acessíveis, gratuitas e anônimas
- Necessidade de registro emocional leve e sem exposição

### Solução Proposta

Um app instalável no celular, totalmente offline, que combina:
- Contador de dias de sobriedade com conquistas visuais
- Diário emocional com campos de comportamento
- Metas pessoais de valores com rastreamento de recaídas
- Frases motivacionais e suporte de emergência integrado

---

## Funcionalidades

### 🏠 Tela Inicial
- **Contador principal** — exibe dias, semanas, meses e anos de sobriedade
- **Frase do dia** — rotaciona automaticamente a cada 30s; toque para nova frase
- **Última conquista** — exibe a medalha mais recente ao configurar a data
- **Indicador de meta atual** — barra de progresso até a próxima conquista
- **Gráfico de evolução** — visualização simples de progresso semanal (aparece a partir de 7 dias)
- **Conquistas / medalhas** — 9 marcos desde o 1º dia até 2 anos
- **Botão de emergência** — acesso rápido a CVV (188), SAMU (192), CAPS AD e NA

### 📓 Diário Emocional
- **Seletor de humor** — 5 estados emocionais com emoji
- **Campos "Hoje eu..."** — seleção de comportamentos positivos e negativos do dia (honestidade, gratidão, craving, isolamento etc.)
- **Nota livre** — espaço de escrita aberta
- **Histórico de registros** — últimos 10 registros com humor, tags e notas
- Registros preservados por até 50 entradas

### 🎯 Metas Pessoais
- **Criação de metas de comportamento** — ex: Honestidade, Gratidão, Oração
- **Check diário** — marca cumprimento do dia, calcula streak (dias consecutivos)
- **Recaída sem punição** — ao marcar recaída, o histórico é preservado e o streak reinicia, mas a melhor sequência permanece registrada
- **Retomada** — retorno à meta sem perder o histórico anterior
- **Proteção contra duplicidade** — metas com nome igual são bloqueadas

### 💬 Frases de Força
- Biblioteca com 5 categorias: Presença, Força, Esperança, Amor-próprio, Apoio
- Frase aleatória com transição suave
- Lista completa navegável por categoria

### ⚙️ Configurações
- Nome/apelido e data de início
- Botão de recomeço (caso tenha recaído)
- Configuração de notificações diárias e alertas de marco
- Horário personalizável para lembrete

---

## 📌 Requisitos Funcionais

| ID | Requisito |
|----|-----------|
| RF01 | O sistema deve calcular automaticamente os dias de sobriedade a partir da data configurada. |
| RF02 | O sistema deve armazenar todos os dados localmente no dispositivo do usuário. |
| RF03 | O usuário deve conseguir registrar anotações emocionais diárias no diário. |
| RF04 | O sistema deve funcionar completamente offline após a primeira instalação. |
| RF05 | O sistema deve exibir frases motivacionais rotativas ao usuário. |
| RF06 | O sistema deve permitir redefinir a contagem em caso de recaída. |
| RF07 | O sistema deve disponibilizar acesso rápido a contatos de apoio emocional e emergência. |
| RF08 | O sistema deve registrar e exibir conquistas ao atingir marcos de sobriedade. |
| RF09 | O usuário deve poder criar e acompanhar metas pessoais de comportamento. |
| RF10 | O sistema deve enviar notificações de lembrete diário (quando autorizado). |

---

## ⚙️ Requisitos Não Funcionais

| ID | Requisito |
|----|-----------|
| RNF01 | A interface deve ser responsiva e funcionar bem em dispositivos móveis e desktop. |
| RNF02 | O aplicativo deve operar em modo offline após instalação como PWA. |
| RNF03 | O sistema deve ter baixo consumo de recursos (HTML/CSS/JS puro, sem frameworks). |
| RNF04 | A navegação deve ser simples e intuitiva, acessível a usuários sem conhecimento técnico. |
| RNF05 | O app deve ser compatível com Android (Chrome), iPhone (Safari 16.4+) e Desktop. |
| RNF06 | Todos os dados devem ser armazenados localmente, sem envio a servidores externos. |
| RNF07 | O tempo de carregamento inicial deve ser inferior a 3 segundos em conexões 3G. |

---

## 🎯 Objetivos Técnicos

- Desenvolver uma aplicação web progressiva (PWA) instalável em dispositivos móveis
- Aplicar armazenamento local com `localStorage` para persistência de dados sem backend
- Implementar funcionamento offline com Service Worker e cache de recursos
- Trabalhar responsividade mobile-first com CSS puro
- Aplicar conceitos de UX/UI acessível voltados a um público vulnerável
- Utilizar JavaScript puro (Vanilla JS) sem frameworks externos
- Demonstrar domínio de APIs nativas do navegador: Notifications API, Canvas API, Web App Manifest

---

## Tecnologias Utilizadas

| Tecnologia | Função |
|---|---|
| HTML5 | Estrutura e semântica |
| CSS3 | Estilização, animações, variáveis |
| JavaScript (Vanilla) | Lógica de negócio, localStorage |
| Web App Manifest | Instalação como PWA |
| Service Worker | Cache offline, notificações |
| Canvas API | Gráfico de evolução |
| Notifications API | Lembretes no Android/Desktop |
| Google Fonts | Tipografia (DM Serif Display + DM Sans) |

**Nenhum framework externo, nenhum backend, nenhum banco de dados remoto.**

---

## Como Instalar

### No Android (recomendado)
1. Acesse o link do app no Chrome
2. Toque no menu ⋮ → "Adicionar à tela inicial"
3. Confirme e o app aparece como ícone nativo

### No iPhone / Safari
1. Acesse o link no Safari
2. Toque em Compartilhar → "Adicionar à Tela de Início"
3. Confirme o nome e toque em "Adicionar"

### No Desktop (Chrome/Edge)
1. Acesse o link
2. Clique no ícone de instalação (⊕) na barra de endereço
3. Confirme a instalação

### Hospedagem Local (para desenvolvimento)
```bash
# Qualquer servidor HTTP simples funciona
python3 -m http.server 8080
# Acesse: http://localhost:8080
```

---

## Como Usar

1. **Configure seus dados** — Vá em "Config", insira seu nome e a data em que ficou limpo (formato: D/M/AA)
2. **Acompanhe seu progresso** — A tela Início mostrará seus dias, conquistas e próxima meta
3. **Registre seu dia** — Use o Diário para registrar como se sentiu e o que fez
4. **Crie metas pessoais** — Na aba Metas, adicione valores que deseja cultivar
5. **Marque diariamente** — Cada ✓ acumula um dia no streak da meta
6. **Se tiver uma recaída** — Toque em "Recaí" — o histórico é mantido. Quando retomar, toque em "Retomar"

---

## Privacidade

**Todos os dados ficam 100% no dispositivo do usuário.**

- Nenhuma informação é enviada para servidores externos
- Não há cadastro, login ou e-mail
- Não há analytics, rastreadores ou cookies de terceiros
- O usuário pode limpar todos os dados a qualquer momento pelas configurações do navegador
- O app pode ser usado com nome fictício ou apelido

Essa decisão é intencional e ética: pessoas em recuperação têm direito a privacidade absoluta.

---

## 🔒 Segurança e Ética

O projeto foi desenvolvido priorizando:

- **Privacidade do usuário** — nenhum dado sensível trafega pela rede
- **Anonimato** — não há cadastro, login ou identificação pessoal obrigatória
- **Armazenamento local** — todos os dados ficam no dispositivo do usuário
- **Ausência de coleta de dados sensíveis** — sem analytics ou rastreamento
- **Ausência de monetização** — app gratuito, sem anúncios, sem venda de dados

> ⚠️ A aplicação **não realiza diagnósticos, prescrições ou acompanhamento clínico**. Seu objetivo é exclusivamente motivacional e organizacional. Não substitui tratamento médico ou psicológico.

---

## ⚠️ Limitações

- O aplicativo **não substitui** tratamento médico, psicológico ou acompanhamento especializado.
- **Não possui sincronização em nuvem** — os dados existem apenas no dispositivo onde foram inseridos.
- **Os dados podem ser perdidos** ao limpar os dados do navegador ou desinstalar o app.
- **Não há autenticação ou login** — qualquer pessoa com acesso ao dispositivo pode ver os dados.
- **Não há integração** com sistemas hospitalares, CAPS ou outros serviços de saúde.
- As **notificações push com agendamento preciso** dependem do sistema operacional e não são garantidas em todos os dispositivos.
- **Periodic Background Sync** (para notificações em segundo plano) não é suportado por todos os navegadores.

---

## Notificações

O app suporta notificações nativas via Web Notifications API:

- **Lembrete diário** — mensagem para preencher o diário, no horário escolhido
- **Marco de conquista** — aviso imediato ao atingir um novo marco de dias

> **Nota técnica:** notificações push com agendamento preciso requerem que o app esteja instalado (PWA) e que o navegador/SO permita execução em segundo plano. Em dispositivos Android com Chrome, o Service Worker gerencia o envio. Em iOS, a partir do iOS 16.4, notificações de PWA são suportadas no Safari.

---

## Arquitetura de Dados (localStorage)

| Chave | Conteúdo |
|---|---|
| `nome` | Nome/apelido do usuário |
| `data` | Data de início da sobriedade |
| `historico` | Objeto `{nome: melhor_dias}` |
| `conquistas_{nome}` | Array de conquistas desbloqueadas |
| `registros` | Array de registros do diário (max 50) |
| `metas_pessoais` | Array de metas com streaks e histórico |
| `notif_prefs` | Preferências de notificação |

---

## Estrutura do Projeto

```
sohoje/
├── index.html        # App completo (HTML + CSS + JS em um único arquivo)
├── manifest.json     # Configuração do PWA (nome, ícones, tema)
├── sw.js             # Service Worker (cache offline + notificações)
├── 192.png           # Ícone 192×192 px
├── 512.png           # Ícone 512×512 px
└── README.md         # Esta documentação
```

A escolha por um **arquivo único** (`index.html`) é proposital: facilita a distribuição, hospedagem gratuita (GitHub Pages, Netlify, etc.) e uso local sem servidor.

---

## 🛣️ Roadmap Futuro

- Backup em nuvem opcional (com consentimento explícito do usuário)
- Exportação de relatórios em PDF
- Modo claro (light theme)
- Mais categorias emocionais no diário
- Integração com grupos de apoio online
- Estatísticas avançadas de progresso
- Versão em espanhol e inglês
- Acessibilidade aprimorada (WCAG 2.1)

---

## 📸 Screenshots

> *Screenshots a serem adicionados após registro das telas principais do aplicativo.*

### Tela Inicial
![alt text](Contador.jpeg)

### Diário Emocional
![alt text](image.png)

### Metas Pessoais
![alt text](Metas.jpeg)

---

## Contribuindo

Este é um projeto de extensão acadêmica com código aberto para fins educacionais e sociais.

### Para contribuir
1. Faça um fork do repositório
2. Crie uma branch: `git checkout -b melhoria/descricao`
3. Commit: `git commit -m 'feat: descrição da melhoria'`
4. Push e abra um Pull Request

---

## Contexto Acadêmico

**Projeto:** Só por Hoje — Aplicativo de Apoio à Recuperação
**Tipo:** Projeto de Extensão Universitária
**Área:** Saúde Mental, Tecnologia Social, Desenvolvimento Web
**Público-alvo:** Pessoas em recuperação da dependência química e do álcool

### Objetivos do Projeto de Extensão

1. **Desenvolver** uma ferramenta tecnológica acessível para apoio à saúde mental
2. **Aplicar** conhecimentos de desenvolvimento web em contexto social real
3. **Promover** autonomia e privacidade no cuidado com a saúde
4. **Aproximar** a universidade das demandas da comunidade em situação de vulnerabilidade
5. **Produzir** material técnico documentado para continuidade e replicação

### Justificativa

Segundo o relatório do IBGE (2019), aproximadamente 3,3% da população brasileira apresenta dependência de álcool e 0,9% de outras drogas. O acesso a serviços especializados é desigual e insuficiente, especialmente em regiões periféricas. Ferramentas digitais de baixo custo e alto impacto representam uma alternativa complementar viável.

### Metodologia

- Pesquisa bibliográfica sobre dependência química e recuperação
- Escuta de pessoas em recuperação e profissionais de saúde
- Desenvolvimento iterativo (prototipagem e teste)
- Avaliação qualitativa de usabilidade com usuários reais
- Documentação técnica para replicação e continuidade

### Resultados Esperados

- App funcional, gratuito e acessível a qualquer pessoa com smartphone
- Redução de barreiras de acesso ao suporte motivacional diário
- Modelo replicável por outras iniciativas de extensão
- Contribuição para o campo de tecnologia em saúde mental

---

## Contatos de Emergência Integrados

| Serviço | Contato | Disponibilidade |
|---|---|---|
| CVV — Centro de Valorização da Vida | 188 | 24h / 7 dias |
| SAMU | 192 | 24h |
| CAPS AD | CNES (busca local) | Horário comercial |
| Narcóticos Anônimos | na.org.br | Grupos regulares |

---

## Licença

Este projeto é disponibilizado sob a licença **MIT** para fins educacionais, sociais e de saúde pública.

Uso comercial deve respeitar os princípios éticos do projeto: privacidade do usuário, gratuidade e ausência de monetização de dados de saúde.

---

<div align="center">

*Feito com 💙 para quem está recomeçando.*

*"Só por hoje. E amanhã, só por hoje de novo."*

</div>
