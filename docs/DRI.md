# Documento de Requisitos Iniciais (DRI)
## SSRL — Sistema Web de Seleção e Reserva de Lugares

**Data de criação:** 07/12/2026  
**Última atualização:** 07/12/2026  
**Contexto:** Projeto acadêmico — Desenvolvimento Web I  
**Instituição:** IFCE — Campus Maranguape  
**Professor:** Thomaz Maia de Almeida

---

## 1. Identificação

O projeto SSRL (Sistema Web de Seleção e Reserva de Lugares) consiste em uma aplicação web que simula a seleção e reserva de assentos em um cinema.

| Nome do integrante | Usuário do GitHub | Responsabilidade principal |
|---|---|---|
| João Marcos Araújo Fernandes | [@Joaomarquirosgs](https://github.com/Joaomarquirosgs) | Desenvolvimento da aplicação, coordenação do DRI, elaboração do Wireframe e realização dos testes. |

---

## 2. Descrição da aplicação

O SSRL é uma aplicação web desenvolvida com o objetivo de simular o processo de seleção e reserva de lugares em um cinema. Por meio de uma interface interativa, o usuário poderá visualizar um mapa de assentos, identificar os lugares disponíveis e ocupados, selecionar os assentos desejados e acompanhar suas escolhas durante a utilização do sistema.

A aplicação será executada diretamente no navegador, utilizando HTML5, CSS3 e JavaScript. O projeto possui finalidade exclusivamente acadêmica e demonstrativa, não sendo destinado à realização de reservas reais. Portanto, não contará com banco de dados, servidores, sistemas de pagamento, autenticação de usuários ou armazenamento permanente de informações.

---

## 3. Requisitos funcionais

Os requisitos funcionais descrevem os comportamentos e as funcionalidades que deverão estar presentes na aplicação.

| ID | Descrição |
|---|---|
| RF01 | Apresentar um mapa de lugares identificados individualmente, permitindo a visualização dos assentos do cinema. |
| RF02 | Permitir que o usuário selecione e desmarque lugares disponíveis por meio de cliques. |
| RF03 | Impedir a seleção de lugares previamente ocupados. |
| RF04 | Apresentar visualmente os diferentes estados dos assentos, distinguindo lugares disponíveis, selecionados e ocupados. |
| RF05 | Exibir uma relação dos assentos atualmente selecionados pelo usuário. |
| RF06 | Atualizar automaticamente a quantidade de assentos selecionados conforme as interações realizadas pelo usuário. |
| RF07 | Apresentar uma confirmação simulada da seleção dos lugares, sem realizar uma reserva real. |

**Observações:** 

Os requisitos RF01, RF02 e RF03 são obrigatórios conforme o guia do trabalho. Os requisitos RF04, RF05, RF06 e RF07 são funcionalidades adicionais propostas para complementar a experiência de utilização.

Os requisitos adicionais que envolvem JavaScript são RF04, RF05, RF06 e RF07, pois dependem de alterações dinâmicas na interface e da interação com o usuário.

---

## 4. Requisitos técnicos

Os requisitos técnicos definem as tecnologias e condições que deverão ser respeitadas durante o desenvolvimento da aplicação.

| ID | Tecnologia | Requisito |
|---|---|---|
| RT01 | HTML5 | Utilizar tags semânticas para estruturar e organizar os elementos da página. |
| RT02 | CSS3 | Utilizar Flexbox na construção e organização do mapa de lugares. |
| RT03 | JavaScript | Implementar a lógica de funcionamento e interatividade da aplicação. |

Além dos requisitos técnicos obrigatórios, serão adotadas as seguintes práticas:

- Manter os arquivos HTML, CSS e JavaScript separados.
- Utilizar indentação e organização adequada do código.
- Adotar nomes significativos para variáveis, funções, classes e identificadores.
- Organizar imagens e demais recursos em diretórios específicos.
- Não utilizar frameworks ou bibliotecas externas de CSS ou JavaScript.
- Garantir que a aplicação possa ser executada diretamente em um navegador.

---

## 5. Decisões iniciais da equipe

As decisões iniciais definem algumas características e escolhas que orientarão o desenvolvimento da aplicação.

| Questão | Decisão |
|---|---|
| Quantos lugares haverá no mapa? | A definir durante a elaboração da interface. |
| Como serão identificados? | Cada assento possuirá uma identificação individual, permitindo reconhecer sua posição no mapa. |
| Como serão organizados? | Os assentos serão distribuídos em fileiras, utilizando Flexbox para sua organização. |
| Como o usuário identificará os estados dos lugares? | Por meio de diferenças visuais na interface, distinguindo assentos disponíveis, selecionados e ocupados. |
| Quais informações serão apresentadas na página? | Mapa de assentos, identificação dos lugares, estados dos assentos, quantidade de lugares selecionados e informações sobre a seleção. |
| Quais tecnologias serão utilizadas? | HTML5, CSS3 e JavaScript puro. |
| Como a aplicação será executada? | Diretamente no navegador do usuário. |
| Haverá armazenamento permanente das reservas? | Não. A aplicação será apenas uma simulação, sem banco de dados ou armazenamento permanente. |
| Como será realizada a publicação? | Por meio do GitHub Pages. |

---

**Documento elaborado por João Marcos Araújo Fernandes.**

*IFCE — Campus Maranguape | Desenvolvimento Web I | 2026*
