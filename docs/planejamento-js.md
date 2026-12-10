# Planejamento JavaScript
## SSRL — Sistema Web de Seleção e Reserva de Lugares

**Data de criação:** 09/12/2026  
**Última atualização:** 09/12/2026  
**Contexto:** Projeto acadêmico — Desenvolvimento Web I  
**Instituição:** IFCE — Campus Maranguape  
**Responsável:** João Marcos Araújo Fernandes

---

## 1. Identificação

O presente documento descreve o planejamento das funcionalidades JavaScript do SSRL (Sistema Web de Seleção e Reserva de Lugares).

Seu objetivo é estabelecer previamente como serão implementadas as interações da aplicação, identificando as ações do usuário, os elementos HTML envolvidos, a lógica pretendida e os recursos JavaScript necessários.

A implementação será realizada utilizando JavaScript puro (Vanilla JavaScript), sem frameworks ou bibliotecas externas, respeitando os requisitos técnicos definidos no Documento de Requisitos Iniciais (DRI).

## 2. Planejamento das funcionalidades

### RF02 — Seleção e desmarcação de lugares

**Ação do usuário:** clicar em um assento disponível ou em um assento que já esteja selecionado.

**Elementos HTML envolvidos:**
- Botões que representam os assentos (`.assento`).
- Elementos identificados como assentos selecionados (`.selecionado`).

**Lógica pretendida:**

Quando o usuário clicar em um assento disponível, o sistema deverá identificar qual lugar foi selecionado e alterar seu estado para selecionado.

Caso o usuário clique novamente no mesmo assento, o sistema deverá remover sua seleção, retornando-o ao estado disponível.

A interação deverá atualizar a aparência do assento, permitindo que o usuário identifique visualmente suas escolhas.

**Recursos JavaScript previstos:**
- `addEventListener()` para detectar cliques.
- `querySelectorAll()` para localizar os assentos.
- `classList.add()` para adicionar a classe de seleção.
- `classList.remove()` para remover a seleção.
- `classList.contains()` para verificar o estado atual.
- Condicionais `if/else` para controlar o comportamento.

### RF03 — Impedir a seleção de lugares ocupados

**Ação do usuário:** tentar clicar em um assento previamente ocupado.

**Elementos HTML envolvidos:**
- Botões dos assentos (`.assento`).
- Assentos identificados pela classe `.ocupado`.
- Atributo HTML `disabled`.

**Lógica pretendida:**

O sistema deverá verificar se o assento clicado está ocupado antes de permitir qualquer alteração em seu estado.

Caso o assento esteja ocupado, nenhuma seleção ou desmarcação deverá acontecer.

Os assentos ocupados também deverão permanecer visualmente identificados, impedindo que o usuário os confunda com lugares disponíveis.

**Recursos JavaScript previstos:**
- `classList.contains()` para verificar a classe de ocupação.
- Propriedade `disabled` para identificar elementos desabilitados.
- Condicionais `if` para impedir alterações indevidas.

### RF04 — Identificação visual dos estados dos assentos

**Ação do usuário:** selecionar ou desmarcar um assento disponível.

**Elementos HTML envolvidos:**
- Botões dos assentos (`.assento`).
- Classes CSS `.disponivel`, `.selecionado` e `.ocupado`.

**Lógica pretendida:**

A aplicação deverá apresentar diferentes aparências para cada estado dos assentos.

Quando um lugar for selecionado, sua aparência deverá mudar para indicar essa condição. Quando for desmarcado, deverá retornar à aparência de disponível.

Os lugares ocupados deverão manter sua identificação visual independentemente das demais interações.

**Recursos JavaScript previstos:**
- `classList.add()` e `classList.remove()` para controlar as classes.
- `classList.contains()` para verificar o estado.
- Manipulação de classes CSS por meio do DOM.

### RF05 — Exibir a relação de assentos selecionados

**Ação do usuário:** selecionar ou desmarcar um ou mais assentos.

**Elementos HTML envolvidos:**
- Botões dos assentos (`.assento`).
- Painel de resumo da seleção (`.painel-resumo`).
- Elemento destinado à listagem dos lugares selecionados (`#lista-assentos`).

**Lógica pretendida:**

Sempre que um assento for selecionado, sua identificação deverá ser adicionada à relação de lugares escolhidos pelo usuário.

Quando um assento for desmarcado, sua identificação deverá ser removida dessa relação.

A lista deverá ser atualizada automaticamente, mantendo apenas os lugares que continuam selecionados.

Caso nenhum lugar esteja selecionado, deverá ser apresentada uma mensagem informando que não existem assentos escolhidos.

**Recursos JavaScript previstos:**
- Arrays para armazenar as identificações dos assentos.
- `push()` para adicionar identificações.
- `splice()` para remover elementos.
- `textContent` para atualizar os textos.
- `querySelector()` para localizar o elemento da lista.
- Estruturas condicionais para verificar se existem lugares selecionados.

### RF06 — Atualizar a quantidade de assentos selecionados

**Ação do usuário:** selecionar ou desmarcar assentos.

**Elementos HTML envolvidos:**
- Botões dos assentos (`.assento`).
- Elemento de exibição da quantidade (`#quantidade-selecionados`).

**Lógica pretendida:**

O sistema deverá calcular automaticamente a quantidade de assentos selecionados pelo usuário.

A cada seleção ou desmarcação, a quantidade deverá ser atualizada no painel de resumo.

O número apresentado deverá corresponder à quantidade real de lugares presentes na lista de assentos selecionados.

**Recursos JavaScript previstos:**
- Propriedade `length` para obter a quantidade de elementos do array.
- `textContent` para atualizar o número apresentado.
- Funções para centralizar a atualização das informações.
- Eventos de clique para identificar as alterações.

### RF07 — Confirmação simulada da seleção

**Ação do usuário:** clicar no botão "Confirmar seleção".

**Elementos HTML envolvidos:**
- Botão de confirmação (`.botao-confirmar`).
- Painel de resumo (`.painel-resumo`).
- Elemento destinado à apresentação da mensagem de confirmação (`#mensagem-confirmacao`).

**Lógica pretendida:**

Quando o usuário clicar no botão de confirmação, o sistema deverá verificar se existe pelo menos um assento selecionado.

Caso não exista nenhum lugar escolhido, deverá ser apresentada uma mensagem solicitando que o usuário selecione algum assento.

Caso existam lugares selecionados, a aplicação deverá apresentar uma mensagem informando que a seleção foi confirmada com sucesso.

A confirmação terá caráter exclusivamente demonstrativo. Nenhuma reserva real será realizada e os dados não serão armazenados permanentemente.

**Recursos JavaScript previstos:**
- `addEventListener()` para detectar o clique no botão.
- `length` para verificar a quantidade de assentos selecionados.
- Condicionais `if/else` para validar a seleção.
- `textContent` para apresentar mensagens.
- `classList` para controlar a exibição de mensagens, se necessário.

---

## 3. Tabela de planejamento da equipe

A tabela abaixo reúne as funcionalidades que dependem de JavaScript e suas respectivas estratégias de implementação.

| RF | Ação do usuário | Elementos HTML | Lógica pretendida | Recursos JS previstos | Responsável |
|---|---|---|---|---|---|
| RF02 | Clicar em um assento disponível ou selecionado. | `.assento` | Alternar o estado do assento entre disponível e selecionado. | `addEventListener()`, `classList`, `if/else`. | João Marcos |
| RF03 | Tentar clicar em um assento ocupado. | `.assento.ocupado`, `disabled` | Verificar a ocupação e impedir alterações no assento. | `classList.contains()`, `disabled`, `if`. | João Marcos |
| RF04 | Selecionar ou desmarcar um assento. | `.assento`, classes CSS | Alterar a aparência conforme o estado do assento. | `classList.add()`, `classList.remove()`, `classList.contains()`. | João Marcos |
| RF05 | Selecionar ou desmarcar lugares. | `.assento`, `#lista-assentos` | Adicionar ou remover identificações da lista de selecionados. | Arrays, `push()`, `splice()`, `textContent`. | João Marcos |
| RF06 | Alterar a seleção de assentos. | `.assento`, `#quantidade-selecionados` | Calcular e apresentar a quantidade atual de lugares selecionados. | `length`, `textContent`, funções. | João Marcos |
| RF07 | Clicar em confirmar seleção. | `.botao-confirmar`, `#mensagem-confirmacao` | Verificar a existência de assentos selecionados e apresentar uma confirmação simulada. | `addEventListener()`, `if/else`, `length`, `textContent`. | João Marcos |

**Observação:** O RF01 não aparece na tabela porque a apresentação do mapa de lugares identificados individualmente pode ser realizada por meio de HTML e CSS, sem exigir uma funcionalidade JavaScript específica.

---

## 4. Organização prevista do JavaScript

Para facilitar a manutenção e a compreensão do código, a implementação deverá ser organizada em funções com responsabilidades específicas.

| Função prevista | Responsabilidade |
|---|---|
| `inicializarAssentos()` | Localizar os assentos e preparar os eventos de interação. |
| `alternarAssento()` | Controlar a seleção e a desmarcação dos lugares. |
| `atualizarListaAssentos()` | Atualizar a relação dos lugares selecionados. |
| `atualizarQuantidade()` | Atualizar a quantidade de assentos escolhidos. |
| `confirmarSelecao()` | Validar a seleção e apresentar a mensagem de confirmação. |

As funções poderão ser ajustadas durante a implementação, conforme a necessidade de organização do código.

### Elementos HTML que deverão ser preparados

Para permitir a integração entre JavaScript e HTML, alguns elementos da estrutura inicial precisarão receber identificadores específicos:

- `lista-assentos`: local onde serão apresentados os lugares selecionados.
- `quantidade-selecionados`: local onde será apresentada a quantidade de assentos.
- `mensagem-confirmacao`: local destinado às mensagens de confirmação.
- `botao-confirmar`: identificação do botão responsável pela confirmação.

Os elementos deverão ser localizados e manipulados por meio dos seletores do DOM.

---

## 5. Revisões

Esta seção deverá registrar alterações significativas realizadas no planejamento inicial, especialmente quando a implementação apresentar uma estratégia diferente da originalmente prevista.

| Data | Requisito | Mudança | Motivo |
|---|---|---|---|
| 09/12/2026 | RF02 a RF07 | Elaboração do planejamento inicial das funcionalidades JavaScript. | Estabelecer a lógica de funcionamento antes da implementação. |

Novas alterações deverão ser registradas conforme o desenvolvimento da aplicação.

---

**Documento elaborado por João Marcos Araújo Fernandes.**

*IFCE — Campus Maranguape | Desenvolvimento Web I | 2026*
