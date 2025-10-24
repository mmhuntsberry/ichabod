---
title: Divider
layout: component
---

```html {.example}
<ichabod-divider></ichabod-divider>
```

## Examples

### Adding symbols

Add a decorative symbol or icon in the middle of the divider with the `symbol` slot. Symbols are presentational content, meaning they won't be announced by screen readers.

```html {.example .flex-col}
<ichabod-divider>
  <ichabod-icon slot="symbol" name="circle"></ichabod-icon>
</ichabod-divider>

<ichabod-divider>
  <span slot="symbol">§</span>
</ichabod-divider>

<ichabod-divider>
  <span slot="symbol" style="font-size: .875rem;">break</span>
</ichabod-divider>
```

### Changing the orientation

Set the `orientation` attribute to `vertical` for a vertical orientation. This is best used inside of flex containers.

```html {.example}
<div style="display: flex; align-items: center;">
  <span>First</span>
  <ichabod-divider orientation="vertical"></ichabod-divider>
  <span>Second</span>
  <ichabod-divider orientation="vertical"></ichabod-divider>
  <span>Third</span>
</div>
```

### Styling dividers

Use the `--color`, `--spacing`, and `--thickness` CSS properties to change the divider's appearance.

```html {.example}
<ichabod-divider style="--color: royalblue; --thickness: 4px;"></ichabod-divider>
```