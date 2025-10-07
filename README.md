# Gap vs Margin

![preview](./.github/preview.png)

Este repositório serve como um **Exemplo Interativo** para entender de forma clara e visual a principal diferença e os casos de uso das propriedades **`gap`** e **`margin`** no CSS Moderno (especificamente em layouts Flex e Grid).

---

## 🎯 Diferença Fundamental

Enquanto ambas as propriedades criam espaço, elas o fazem de maneiras fundamentalmente diferentes no contexto de layouts Flexbox e CSS Grid:

| Característica | Gap | Margin |
| :--- | :--- | :--- |
| **O que controla?** | **Espaço ENTRE os elementos** (apenas o espaço interno). | **Espaço AO REDOR** de cada elemento individualmente. |
| **Comportamento** | É uma propriedade do **Container**, que controla os filhos. | É uma propriedade dos **Itens**, controlando seu próprio espaço externo. |
| **Colapso** | **Não colapsa** (cria o espaço de maneira confiável). | **Pode colapsar** com outras margins. |
| **Espaço Externo** | **Não afeta** o espaço externo do Container. | **Controla** o espaço externo dos Itens. |
| **Simplicidade** | Mais simples para criar espaçamento uniforme e seguro entre itens. | Mais controle individual, mas pode ser complexo em containers. |

---

## 🛠️ Experimente no Playground

O Playground permite selecionar e combinar os métodos de espaçamento para ver o impacto em tempo real, usando diferentes sistemas de layout:

### 1. Seleção do Método:

* **Usar Gap:** Aplica o espaçamento apenas com `gap` no Container.
* **Usar Margin:** Aplica o espaçamento usando `margin` nos Itens.
* **Usar Ambos:** Mostra como `gap` e `margin` se somam.

### 2. Controle de Layout:

* **Flexbox:** Veja como `gap` e `margin` interagem em um container `display: flex`.
* **CSS Grid:** Veja como `gap` e `margin` interagem em um container `display: grid`.

Ao alternar entre **Gap** e **Margin**, note a principal diferença: **Margin afeta as bordas do Container**, enquanto **Gap afeta apenas os espaços internos**.

---

## 💻 Código CSS Atual (Exemplo)

A seção de código mostra o CSS aplicado em tempo real. Por exemplo, ao usar o layout **Grid** com **Ambos** ativados, o código será similar a:

```css
.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 31px; /* Espaço INTERNO, definido pelo container */
}

.item {
    margin: 10px; /* Espaço EXTERNO, definido pelo item */
}
 
