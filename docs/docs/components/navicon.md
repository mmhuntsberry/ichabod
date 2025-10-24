---
title: Navicon
layout: component
---

```html {.example}
<ichabod-navicon label="Toggle menu" style="font-size: 1.75rem;"></ichabod-navicon>
```

## Examples

### Associating a menu

To associate the navicon with a navigation menu, add `for="id"`, where `id` is the ID of the nav menu that will show/hide when toggled. This tells assistive devices which element the navicon controls. The nav menu must exist in the same document as the navicon to work correctly.

```html
<ichabod-navicon for="nav-menu"></ichabod-navicon>

<!-- The navicon will toggle this element -->
<nav id="nav-menu">
  ...
</nav>
```

**The navicon does not show or hide the menu for you.** You must add your own JavaScript and/or CSS to toggle it. You can listen for the `click` event and manage things with JavaScript.

```js
const navicon = document.querySelector('ichabod-navicon');

navicon.addEventListener('click', () => {
  if (navicon.expanded) {
    // Show the menu
  } else {
    // Hide the menu
  }
});
```

For a CSS-only solution, try using the `:has()` selector combined with `:state(expanded)` to target the nav menu when the navicon is expanded.

```css
#nav-menu {
  /* Hidden menu styles */
}

body:has(ichabod-navicon:state(expanded)) #nav-menu {
  /* Visible menu styles */
}
```

### Customizing the label

By default, the navicon's accessible label is a localized version of the phrase "toggle navigation." Use the `label` attribute to provide your own label. Labels aren't displayed on the screen, but they're announced by assistive devices.

```html {.example}
<ichabod-navicon label="View mobile menu" style="font-size: 1.75rem;"></ichabod-navicon>
```

### Changing the symbol

Use the `symbol` attribute to choose between the `hamburger`, `equals`, `horizontal-dots`, and `vertical-dots` symbols.

```html {.example}
<div style="font-size: 1.75rem;">
  <ichabod-navicon symbol="hamburger"></ichabod-navicon>
  <ichabod-navicon symbol="equals"></ichabod-navicon>
  <ichabod-navicon symbol="horizontal-dots"></ichabod-navicon>
  <ichabod-navicon symbol="vertical-dots"></ichabod-navicon>
</div>
```

### Changing the size

Navicons are sized based on the current font size. You can make them bigger or smaller by changing the `font-size` property on the component or an ancestor. A good default size is 1.75rem, which equals 28&times;28px with a 16px root size.

```html {.example}
<ichabod-navicon style="font-size: 1rem;"></ichabod-navicon>
<ichabod-navicon style="font-size: 1rem;" symbol="equals"></ichabod-navicon>
<ichabod-navicon style="font-size: 1rem;" symbol="horizontal-dots"></ichabod-navicon>
<ichabod-navicon style="font-size: 1rem;" symbol="vertical-dots"></ichabod-navicon>
<br><br>
<ichabod-navicon style="font-size: 3rem;"></ichabod-navicon>
<ichabod-navicon style="font-size: 3rem;" symbol="equals" ></ichabod-navicon>
<ichabod-navicon style="font-size: 3rem;" symbol="horizontal-dots" ></ichabod-navicon>
<ichabod-navicon style="font-size: 3rem;" symbol="vertical-dots" ></ichabod-navicon>
```

### Changing the color

Set the `color` CSS property to control the color of the navicon.

```html {.example}
<div style="font-size: 1.75rem;">
  <ichabod-navicon style="color: deeppink;"></ichabod-navicon>
  <ichabod-navicon symbol="equals" style="color: dodgerblue;"></ichabod-navicon>
  <ichabod-navicon symbol="horizontal-dots" style="color: seagreen;"></ichabod-navicon>
  <ichabod-navicon symbol="vertical-dots" style="color: tomato;"></ichabod-navicon>
</div>
```

### Disabling

Use the `disabled` attribute to disable the navicon.

```html {.example}
<ichabod-navicon disabled style="font-size: 1.75rem;"></ichabod-navicon>
```
