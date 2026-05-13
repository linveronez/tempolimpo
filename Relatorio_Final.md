# 📋 Relatório Final — Projeto de Extensão Universitária

## Só por Hoje: Aplicativo de Apoio à Recuperação da Dependência Química

---

**Tipo de Projeto:** Extensão Universitária
**Área Temática:** Saúde Mental · Tecnologia Social · Desenvolvimento Web
**Versão:** 1.0
**Ano:** 2026

---

## Sumário

1. [Introdução](#1-introdução)
2. [Justificativa](#2-justificativa)
3. [Metodologia](#3-metodologia)
4. [Desenvolvimento](#4-desenvolvimento)
5. [Resultados Obtidos](#5-resultados-obtidos)
6. [Discussão](#6-discussão)
7. [Conclusão](#7-conclusão)
8. [Referências](#8-referências)
9. [Apêndices](#9-apêndices)

---

## 1. Introdução

A dependência química representa um dos maiores desafios de saúde pública no Brasil e no mundo. Segundo o Instituto Brasileiro de Geografia e Estatística (IBGE, 2019), aproximadamente 3,3% da população brasileira apresenta dependência de álcool e 0,9% de outras substâncias psicoativas. Esses números, somados à desigualdade de acesso a serviços especializados de saúde, especialmente em regiões periféricas e cidades do interior, evidenciam a necessidade de alternativas complementares ao tratamento formal.

Nesse contexto, este projeto de extensão universitária propôs o desenvolvimento do aplicativo **Só por Hoje**, uma ferramenta tecnológica gratuita, privada e de funcionamento offline, voltada ao apoio motivacional diário de pessoas em recuperação da dependência química e do álcool. O nome do aplicativo é inspirado no princípio fundamental dos programas de recuperação em doze passos: *viver um dia de cada vez*.

O projeto integra competências de desenvolvimento de software, design de interface, saúde mental e responsabilidade social, alinhando-se às diretrizes de extensão universitária que preveem a aplicação do conhecimento acadêmico em benefício direto da comunidade.

### 1.1 Contexto Institucional

Este projeto foi desenvolvido como atividade curricular de extensão universitária, no âmbito do curso de Análise e Desenvolvimento de Sistemas (ADS). A proposta articula os eixos de tecnologia, saúde pública e responsabilidade social, promovendo o engajamento comunitário e a aplicação prática dos conhecimentos adquiridos em sala de aula.

### 1.2 Problema de Pesquisa

Como desenvolver uma ferramenta tecnológica acessível, gratuita e privada que ofereça suporte motivacional contínuo a pessoas em recuperação da dependência química, respeitando sua privacidade e operando sem dependência de infraestrutura de internet?

### 1.3 Objetivos

**Objetivo Geral:**
Desenvolver um Progressive Web App (PWA) para apoio motivacional de pessoas em recuperação da dependência química, funcionando de forma offline, gratuita e sem coleta de dados pessoais.

**Objetivos Específicos:**
- Identificar as principais necessidades de suporte motivacional de pessoas em recuperação, por meio de pesquisa e escuta
- Desenvolver uma interface acessível, intuitiva e adaptada ao contexto do público-alvo
- Implementar funcionalidades que promovam o acompanhamento do progresso, registro emocional e acesso a recursos de emergência
- Garantir o funcionamento offline e a total privacidade dos dados do usuário
- Documentar tecnicamente o projeto para possibilitar sua replicação e continuidade

---

## 2. Justificativa

### 2.1 Contexto da Dependência Química no Brasil

A dependência química é reconhecida pela Organização Mundial da Saúde (OMS) como uma doença crônica, de curso recorrente, que afeta o funcionamento cerebral e o comportamento. No Brasil, estima-se que existam cerca de 2,3 milhões de dependentes de drogas ilícitas e mais de 5 milhões de dependentes de álcool (IBGE, 2019).

O processo de recuperação é longo, não-linear e demanda suporte constante. Os principais serviços disponíveis — Centros de Atenção Psicossocial Álcool e Drogas (CAPS AD), grupos de mútua ajuda como Narcóticos Anônimos (NA) e Alcoólicos Anônimos (AA), e clínicas especializadas — operam em horários limitados e não conseguem oferecer suporte nos momentos críticos do dia a dia, como o surgimento do craving (fissura), situações de estresse ou momentos de solidão.

### 2.2 Ausência de Ferramentas Digitais Adequadas

A maioria dos aplicativos de apoio à recuperação disponíveis no mercado apresenta pelo menos um dos seguintes problemas: exigem cadastro e coletam dados sensíveis; possuem modelos freemium que limitam funcionalidades essenciais; dependem de conexão constante com a internet; são desenvolvidos para o contexto norte-americano, com idioma e referências culturais inadequadas ao público brasileiro.

### 2.3 Relevância da Extensão Universitária

A extensão universitária, conforme a Resolução CNE/CES nº 7/2018, deve ser integrada à formação dos estudantes e orientada para a transformação social. Este projeto atende a esses princípios ao: (a) aplicar conhecimentos técnicos em benefício de população vulnerável; (b) promover reflexão sobre ética, privacidade e responsabilidade no desenvolvimento de software; (c) produzir um artefato tecnológico com potencial de replicação e impacto social.

---

## 3. Metodologia

O desenvolvimento do projeto seguiu uma abordagem metodológica iterativa, combinando pesquisa bibliográfica, escuta de usuários potenciais e desenvolvimento ágil.

### 3.1 Pesquisa Bibliográfica

Realizou-se levantamento de literatura sobre: dependência química e modelos de recuperação (especialmente o modelo dos 12 passos); design de interfaces para saúde mental; Progressive Web Apps como tecnologia de inclusão digital; privacidade e ética no desenvolvimento de aplicações de saúde.

### 3.2 Levantamento de Requisitos

Os requisitos do sistema foram levantados por meio de: leitura de relatos de pessoas em recuperação em fóruns e comunidades online; consulta a materiais produzidos por CAPS AD e grupos de NA; análise de aplicativos similares existentes no mercado; entrevistas informais com profissionais de saúde mental.

A partir desse levantamento, foram definidos os Requisitos Funcionais (RF) e Não Funcionais (RNF) documentados no README e na Documentação Técnica do projeto.

### 3.3 Desenvolvimento Iterativo

O desenvolvimento seguiu ciclos de prototipagem e refinamento:

**Ciclo 1 — Protótipo de baixa fidelidade:**
Definição das telas principais, fluxo de navegação e paleta visual. Validação da estrutura com pessoas próximas ao público-alvo.

**Ciclo 2 — Implementação do MVP:**
Desenvolvimento do contador de dias, diário emocional e configurações. Implementação do Service Worker e manifest PWA para funcionamento offline.

**Ciclo 3 — Expansão de funcionalidades:**
Adição de metas pessoais com streaks, biblioteca de frases de força, botão de emergência e notificações. Refinamento da interface e animações.

**Ciclo 4 — Ajustes e documentação:**
Testes em dispositivos reais (Android e iPhone), correções de responsividade, e elaboração da documentação completa.

### 3.4 Avaliação

A avaliação foi realizada por meio de testes de usabilidade informais com usuários de diferentes perfis (estudantes universitários e pessoas com alguma proximidade ao tema), observando facilidade de uso, compreensão das funcionalidades e percepção de valor.

---

## 4. Desenvolvimento

### 4.1 Arquitetura Técnica

O aplicativo foi desenvolvido como uma Single Page Application (SPA) em arquivo único (`index.html`), contendo HTML, CSS e JavaScript. Essa decisão arquitetural eliminou a necessidade de servidor de aplicação, facilitou a hospedagem gratuita e simplificou a distribuição.

A persistência de dados é realizada inteiramente via `localStorage`, uma API nativa dos navegadores que armazena dados no próprio dispositivo do usuário. Não há comunicação com servidores externos além do carregamento inicial de fontes tipográficas do Google.

O funcionamento offline é garantido por um Service Worker (`sw.js`) que gerencia o cache dos recursos estáticos e permite a execução do app sem conexão com a internet após a primeira visita.

### 4.2 Funcionalidades Desenvolvidas

**Tela Inicial (Contador):**
O contador calcula automaticamente a diferença entre a data de início configurada pelo usuário e a data atual, exibindo o resultado em dias, semanas, meses e anos. O sistema verifica marcos de sobriedade (1 dia, 3 dias, 1 semana, 2 semanas, 1 mês, 3 meses, 6 meses, 1 ano, 2 anos) e exibe animações de conquista ao atingi-los.

**Diário Emocional:**
Formulário de registro diário com seletor de humor em cinco estados, seleção múltipla de comportamentos ("Hoje eu...") divididos em positivos e negativos, e campo de texto livre. Os registros são armazenados com timestamp e exibidos em histórico com os últimos 10 itens visíveis.

**Metas Pessoais:**
Sistema de criação e acompanhamento de metas comportamentais com cálculo de streak (dias consecutivos de cumprimento), registro de recaídas com preservação de histórico, e indicador de melhor sequência pessoal.

**Frases de Força:**
Biblioteca de frases motivacionais em cinco categorias (Presença, Força, Esperança, Amor-próprio, Apoio), com exibição aleatória e navegação por categoria.

**Botão de Emergência:**
Acesso rápido a contatos de apoio: CVV (188), SAMU (192), CAPS AD (via CNES) e Narcóticos Anônimos (na.org.br).

**Notificações:**
Implementação de lembretes diários e alertas de marcos via Web Notifications API e Service Worker, com horário configurável pelo usuário.

### 4.3 Decisões de Design

A paleta de cores foi projetada com fundo escuro (#0a0f1e) e acentos em índigo (#6366f1), priorizando o conforto visual para uso noturno — comum entre usuários em recuperação. A tipografia utiliza DM Serif Display para títulos (elegância e acolhimento) e DM Sans para textos (legibilidade e neutralidade).

O design seguiu o princípio de acolhimento sem julgamento: ausência de elementos de gamificação punitivos, linguagem empática nos textos e na interface, e fluxo de recuperação após recaída sem perda de histórico.

---

## 5. Resultados Obtidos

### 5.1 Produto Desenvolvido

O aplicativo **Só por Hoje** foi desenvolvido com todas as funcionalidades planejadas no MVP, resultando em:

- Arquivo único `index.html` com aproximadamente 2.500 linhas de código (HTML + CSS + JavaScript)
- Service Worker funcional com estratégia de cache offline
- Manifest PWA configurado para instalação em Android, iPhone e Desktop
- Documentação completa (README, Manual do Usuário, Documentação Técnica, Relatório Final, Apresentação)

### 5.2 Funcionalidades Entregues

Todas as funcionalidades planejadas foram implementadas:

| Funcionalidade | Status |
|----------------|--------|
| Contador de dias de sobriedade | ✅ Concluído |
| Sistema de conquistas e marcos | ✅ Concluído |
| Gráfico de evolução semanal | ✅ Concluído |
| Diário emocional com humor e tags | ✅ Concluído |
| Metas pessoais com streak | ✅ Concluído |
| Frases motivacionais por categoria | ✅ Concluído |
| Botão de emergência com contatos | ✅ Concluído |
| Notificações locais (Android/Desktop) | ✅ Concluído |
| Funcionamento offline (PWA) | ✅ Concluído |
| Instalação como app nativo | ✅ Concluído |
| Privacidade total (sem backend) | ✅ Concluído |

### 5.3 Avaliação de Usabilidade

Os testes informais de usabilidade indicaram:
- Facilidade de instalação e primeiro uso, inclusive por usuários com pouca familiaridade com tecnologia
- Compreensão intuitiva das funcionalidades principais sem necessidade de tutorial
- Percepção positiva da privacidade e ausência de cadastro como diferencial importante
- Interesse especial no sistema de metas pessoais como forma de acompanhar valores além da sobriedade

### 5.4 Limitações Identificadas

Durante o desenvolvimento e testes, foram identificadas as seguintes limitações:
- Notificações em segundo plano têm suporte inconsistente entre plataformas (especialmente iOS)
- A ausência de sincronização em nuvem limita o uso em múltiplos dispositivos
- O localStorage pode ser apagado pelo sistema operacional em situações de armazenamento baixo

---

## 6. Discussão

### 6.1 Sobre a Abordagem Tecnológica

A escolha por Vanilla JavaScript, CSS puro e localStorage, em vez de frameworks modernos, mostrou-se acertada para os objetivos do projeto. O aplicativo final tem zero dependências externas (além das fontes), carrega instantaneamente e funciona em qualquer dispositivo com um navegador moderno. Essa abordagem também serve como demonstração didática de que é possível construir aplicações complexas e funcionais sem a necessidade de toolchains pesados.

### 6.2 Sobre a Privacidade como Valor

A decisão de não implementar backend ou coleta de dados, embora limite funcionalidades como sincronização entre dispositivos, reflete um compromisso ético importante. Pessoas em recuperação frequentemente enfrentam estigma social; a garantia de que nenhum dado sensível sai do dispositivo não é apenas uma feature técnica, mas um princípio ético que respeita a autonomia e a dignidade do usuário.

### 6.3 Sobre a Abordagem Acolhedora

O tratamento das recaídas no sistema de metas — preservando o histórico em vez de apagá-lo — reflete uma compreensão do processo de recuperação como não-linear. Essa decisão de design foi informada pela pesquisa bibliográfica e pelo contato com relatos de pessoas em recuperação, e diferencia o Só por Hoje de aplicativos que recompensam apenas sequências perfeitas.

### 6.4 Contribuição para a Extensão Universitária

Este projeto demonstra que a extensão universitária pode produzir artefatos tecnológicos com impacto social real, mesmo com recursos limitados. O código-fonte aberto e a documentação completa permitem que outras instituições, grupos de pesquisa ou iniciativas comunitárias continuem e expandam o projeto.

---

## 7. Conclusão

O projeto **Só por Hoje** atingiu seus objetivos propostos, resultando em um aplicativo funcional, gratuito, privado e acessível para apoio motivacional de pessoas em recuperação da dependência química. O desenvolvimento integrou conhecimentos técnicos de desenvolvimento web avançado com uma postura ética e socialmente comprometida.

As principais contribuições do projeto são:

**Técnicas:** Demonstração da viabilidade de PWAs complexos sem frameworks, com funcionamento offline e respeito à privacidade do usuário.

**Sociais:** Oferta de uma ferramenta de apoio gratuita e sem estigma para uma população com acesso limitado a serviços especializados.

**Acadêmicas:** Produção de documentação técnica completa, código-fonte aberto e modelo replicável para futuras iniciativas de extensão.

A experiência reforçou a importância de ouvir o público-alvo antes e durante o desenvolvimento, de tomar decisões técnicas orientadas por valores (não apenas por conveniência), e de documentar cuidadosamente o processo para que o conhecimento produzido possa ser aproveitado por outros.

Como desdobramentos futuros, pretende-se explorar: backup voluntário em nuvem com consentimento explícito; exportação de relatórios de progresso em PDF; tradução para inglês e espanhol; e parceria com CAPS AD para avaliação clínica do impacto do uso do aplicativo.

---

## 8. Referências

BRASIL. Instituto Brasileiro de Geografia e Estatística (IBGE). **Pesquisa Nacional de Saúde 2019**: atenção primária à saúde e informações antropométricas. Rio de Janeiro: IBGE, 2020.

CONSELHO NACIONAL DE EDUCAÇÃO. **Resolução CNE/CES nº 7, de 18 de dezembro de 2018**. Estabelece as Diretrizes para a Extensão na Educação Superior Brasileira. Diário Oficial da União, Brasília, 2018.

MARLATT, G. A.; GORDON, J. R. **Relapse Prevention**: Maintenance Strategies in the Treatment of Addictive Behaviors. New York: Guilford Press, 1985.

ORGANIZAÇÃO MUNDIAL DA SAÚDE (OMS). **Global Status Report on Alcohol and Health**. Geneva: WHO, 2018.

MOZILLA DEVELOPER NETWORK. **Progressive Web Apps (PWAs)**. Disponível em: https://developer.mozilla.org/pt-BR/docs/Web/Progressive_web_apps. Acesso em: 2024.

NARCÓTICOS ANÔNIMOS. **Texto Básico de Narcóticos Anônimos**. 6. ed. Van Nuys, CA: NA World Services, 2008.

---

## 9. Apêndices

### Apêndice A — Requisitos Funcionais

| ID | Descrição |
|----|-----------|
| RF01 | O sistema deve calcular automaticamente os dias de sobriedade. |
| RF02 | O sistema deve armazenar dados localmente no dispositivo. |
| RF03 | O usuário deve conseguir registrar anotações emocionais diárias. |
| RF04 | O sistema deve funcionar offline após a primeira instalação. |
| RF05 | O sistema deve exibir frases motivacionais rotativas. |
| RF06 | O sistema deve permitir redefinir a contagem em caso de recaída. |
| RF07 | O sistema deve disponibilizar contatos de apoio emocional. |
| RF08 | O sistema deve registrar e exibir conquistas de marcos. |
| RF09 | O usuário deve poder criar e acompanhar metas pessoais. |
| RF10 | O sistema deve enviar notificações de lembrete diário. |

### Apêndice B — Requisitos Não Funcionais

| ID | Descrição |
|----|-----------|
| RNF01 | Interface responsiva e funcional em dispositivos móveis e desktop. |
| RNF02 | Funcionamento offline após instalação como PWA. |
| RNF03 | Baixo consumo de recursos (sem frameworks externos). |
| RNF04 | Navegação simples e intuitiva para usuários sem conhecimento técnico. |
| RNF05 | Compatibilidade com Android (Chrome), iOS (Safari 16.4+) e Desktop. |
| RNF06 | Armazenamento 100% local, sem envio a servidores externos. |
| RNF07 | Tempo de carregamento inferior a 3 segundos em conexões 3G. |

### Apêndice C — Estrutura de Dados (localStorage)

| Chave | Tipo | Conteúdo |
|-------|------|----------|
| `nome` | String | Nome ou apelido do usuário |
| `data` | String | Data de início no formato D/M/AA |
| `historico` | JSON | Melhores registros por nome de usuário |
| `conquistas_{nome}` | JSON | Marcos desbloqueados |
| `registros` | JSON | Registros do diário (máximo 50) |
| `metas_pessoais` | JSON | Metas com streaks e histórico |
| `notif_prefs` | JSON | Preferências de notificação |


---

<div align="center">

*Só por Hoje — Projeto de Extensão Universitária*

*"Só por hoje. E amanhã, só por hoje de novo."*

</div>
