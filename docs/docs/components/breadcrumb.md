---
title: Breadcrumb
layout: component
---

Breadcrumbs follow the [ARIA APG breadcrumb pattern](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/examples/breadcrumb/) for accessibility. The breadcrumb is labeled for assistive devices and breadcrumb items are announced as links. The breadcrumb corresponding to the current page is styled differently, but remains a functional link. Separators are presentational and will not be announced by screen readers.

```html {.example}
<ichabod-breadcrumb>
  <ichabod-breadcrumb-item href="https://example.com/">
    Home
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item href="https://example.com/services/">
    Services
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item href="https://example.com/services/adoption/">
    Adoption
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item current href="">
    Available Cats
  </ichabod-breadcrumb-item>
</ichabod-breadcrumb>
```

## Examples

### Setting the current item

Add the `current` attribute to the breadcrumb item that represents the current page. An empty `href` can be used on current items instead of the full URL. The breadcrumb will be drawn differently, but the link will still be active for optimal accessibility.

```html {.example}
<ichabod-breadcrumb>
  <ichabod-breadcrumb-item href="https://example.com/">
    Home
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item href="https://example.com/support/">
    Support
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item href="https://example.com/support/faq/">
    FAQ
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item current href="">
    What do I feed my cat?
  </ichabod-breadcrumb-item>
</ichabod-breadcrumb>
```

### Changing the separator

Use the `separator` slot to change the separator between breadcrumb items. Text and icons work well here.

```html {.example}
<ichabod-breadcrumb>
  <ichabod-breadcrumb-item href="https://example.com/">
    Home
    <span slot="separator">/</span>
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item href="https://example.com/products/">
    Products
    <span slot="separator">/</span>
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item href="https://example.com/products/pets/">
    Pets
    <span slot="separator">/</span>
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item current href="">
    Toys for cats
    <span slot="separator">/</span>
  </ichabod-breadcrumb-item>
</ichabod-breadcrumb>

<br>

<ichabod-breadcrumb>
  <ichabod-breadcrumb-item href="https://example.com/">
    Home
    <ichabod-icon slot="separator" name="fish-bone"></ichabod-icon>
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item href="https://example.com/products/">
    Products
    <ichabod-icon slot="separator" name="fish-bone"></ichabod-icon>
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item href="https://example.com/products/pets/">
    Pets
    <ichabod-icon slot="separator" name="fish-bone"></ichabod-icon>
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item current href="">
    Toys for cats
    <ichabod-icon slot="separator" name="fish-bone"></ichabod-icon>
  </ichabod-breadcrumb-item>
</ichabod-breadcrumb>
```

### Changing the size

Breadcrumbs are sized relative to the current font size. To change their size, apply `font-size` to the breadcrumb or an ancestor element.

```html {.example}
<ichabod-breadcrumb style="font-size: .875rem;">
  <ichabod-breadcrumb-item href="https://example.com/">
    Home
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item href="https://example.com/food/">
    Cat food
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item href="https://example.com/food/flavors/">
    Flavors
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item current href="">
    Tuna
  </ichabod-breadcrumb-item>
</ichabod-breadcrumb>

<br>

<ichabod-breadcrumb style="font-size: 1rem;">
  <ichabod-breadcrumb-item href="https://example.com/">
    Home
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item href="https://example.com/food/">
    Cat food
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item href="https://example.com/food/flavors/">
    Flavors
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item current href="">
    Tuna
  </ichabod-breadcrumb-item>
</ichabod-breadcrumb>

<br>

<ichabod-breadcrumb style="font-size: 1.25rem;">
  <ichabod-breadcrumb-item href="https://example.com/">
    Home
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item href="https://example.com/food/">
    Cat food
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item href="https://example.com/food/flavors/">
    Flavors
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item current href="">
    Tuna
  </ichabod-breadcrumb-item>
</ichabod-breadcrumb>
```

### Start & end icons

Use the `start` and `end` slots to add icons and other presentational elements to various breadcrumb items.

```html {.example}
<ichabod-breadcrumb>
  <ichabod-breadcrumb-item href="https://example.com/">
    <ichabod-icon slot="start" name="home"></ichabod-icon>
    Home
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item href="https://example.com/products/">
    Products
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item href="https://example.com/products/pets/">
    Pets
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item current href="">
    Toys for cats
    <ichabod-icon slot="end" name="cat"></ichabod-icon>
  </ichabod-breadcrumb-item>
</ichabod-breadcrumb>
```

### Icon-only items

To create icon-only breadcrumb item, slot in an icon and a visually hidden label for assistive devices. If you're using [Ichabod Restyle](/docs/restyle), you can use the `ichabod-vh` utility class to visually hide the label.

```html {.example}
<ichabod-breadcrumb>
  <ichabod-breadcrumb-item href="https://example.com/">
    <ichabod-icon slot="start" name="home"></ichabod-icon>
    <span class="ichabod-vh">Home</span>
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item href="https://example.com/products/">
    Products
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item href="https://example.com/products/pets/">
    Pets
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item current href="">
    Toys for cats
  </ichabod-breadcrumb-item>
</ichabod-breadcrumb>
```

### With collapsed items

You can create a collapsed breadcrumb item by adding a [dropdown](/docs/components/dropdown) with additional options. In this case, omit the `href` attribute so the dropdown won't be wrapped with a link.

```html {.example}
<ichabod-breadcrumb id="breadcrumb__collapsed">
  <ichabod-breadcrumb-item href="https://example.com/">
    Home
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item href="https://example.com/pets/">
    Pets
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item>
    <ichabod-dropdown style="font-size: 1rem;">
      <ichabod-button slot="trigger" appearance="text" icon-label="More pages" size="sm">
        <ichabod-icon name="dots"></ichabod-icon>
      </ichabod-button>
      <ichabod-dropdown-item value="https://example.com/pets/birds">Birds</ichabod-dropdown-item>
      <ichabod-dropdown-item value="https://example.com/pets/cats">Cats</ichabod-dropdown-item>
      <ichabod-dropdown-item value="https://example.com/pets/dogs">Dogs</ichabod-dropdown-item>
      <ichabod-dropdown-item value="https://example.com/pets/all">All animals</ichabod-dropdown-item>
    </ichabod-dropdown>
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item current href="">
    Favorites
  </ichabod-breadcrumb-item>
</ichabod-breadcrumb>

<script>
  const breadcrumb = document.getElementById('breadcrumb__collapsed');

  breadcrumb.addEventListener('ichabod-select', event => {
    location.href = event.detail.item.value;
  });
</script>
```

### Styling breadcrumbs

Breadcrumbs come with a simple, minimal appearance. Feel free to customize them with your own styles.

```html {.example}
<ichabod-breadcrumb class="breadcrumb__bar">
  <ichabod-breadcrumb-item href="https://example.com/">
    <ichabod-icon slot="start" name="music"></ichabod-icon>
    Music
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item href="https://example.com/products/">
    Artist
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item href="https://example.com/products/pets/">
    Album
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item current href="">
    Song
  </ichabod-breadcrumb-item>
</ichabod-breadcrumb>

<style>
  .breadcrumb__bar {
    background-color: var(--ichabod-neutral-fill-softer);
    border-radius: var(--ichabod-border-radius-pill);
    padding-inline: 1em;
    padding-block: .5em;

    ichabod-breadcrumb-item::part(link) {
      color: var(--ichabod-text-muted);
    }
     
    ichabod-breadcrumb-item[current]::part(link) {
      color: var(--ichabod-text-body);
    }

    ichabod-breadcrumb-item:not([current])::part(link):hover {
      text-decoration: underline;
      text-underline-offset: 0.125em;
    }
  }
</style>
```

```html {.example}
<ichabod-breadcrumb class="breadcrumb__borders">
  <ichabod-breadcrumb-item href="https://example.com/">
    <ichabod-icon slot="start" name="music"></ichabod-icon>
    Music
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item href="https://example.com/products/">
    Artist
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item href="https://example.com/products/pets/">
    Album
  </ichabod-breadcrumb-item>

  <ichabod-breadcrumb-item current href="">
    Song
  </ichabod-breadcrumb-item>
</ichabod-breadcrumb>

<style>
  .breadcrumb__borders {
    ichabod-breadcrumb-item::part(label) {
      padding: .33em .5em;
    }

    ichabod-breadcrumb-item:not([current])::part(label) {
      background-color: var(--ichabod-paper-color);
      border: var(--ichabod-border-style) var(--ichabod-border-width) var(--ichabod-neutral-stroke-soft);
      border-radius: var(--ichabod-border-radius-md);
      box-shadow: var(--ichabod-shadow-softer);
    }

    ichabod-breadcrumb-item::part(separator) {
      display: none;
    }
  }
</style>
```
