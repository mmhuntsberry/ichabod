---
title: Callout
layout: component
---

```html {.example}
<ichabod-callout variant="primary">
  <ichabod-icon slot="icon" name="book"></ichabod-icon>
  A playful cat's antics can brighten any day with their boundless energy and curiosity. Watching a cat pounce and chase after toys is an endless source of entertainment.
</ichabod-callout>
```

## Examples

### Variants

Set the `variant` attribute to `neutral`, `primary`, `constructive`, or `destructive` to change the callout's variant.

```html {.example}
<ichabod-callout variant="neutral">
  This is a neutral callout. Use me for informative content.
</ichabod-callout>

<ichabod-callout variant="primary">
  This is a primary callout. Use me for informative content that stands out.  
</ichabod-callout>

<ichabod-callout variant="constructive">
  This is a constructive callout. Use me to show confirmations.
</ichabod-callout>

<ichabod-callout variant="destructive">
  This is a destructive callout. Use me when danger lies ahead.
</ichabod-callout>
```

### Adding icons

Add an icon to a callout using the `icon` slot. Works best with `<ichabod-icon>` and `<svg>` elements.

```html {.example}
<ichabod-callout variant="neutral">
  <ichabod-icon slot="icon" name="settings"></ichabod-icon>
  Sleep mode has been enabled. You can disable it in settings.
</ichabod-callout>

<ichabod-callout variant="primary">
  <ichabod-icon slot="icon" name="info-circle"></ichabod-icon>  
  A cat's soft, gentle gaze can melt even the coldest of hearts.
</ichabod-callout>

<ichabod-callout variant="constructive">
  <ichabod-icon slot="icon" name="circle-check"></ichabod-icon>
  Great job! The litter box has been successfully cleaned.
</ichabod-callout>

<ichabod-callout variant="destructive">
  <ichabod-icon slot="icon" name="alert-triangle"></ichabod-icon>
  Doing this will anger the cats. Are you sure you want to continue?
</ichabod-callout>
```

### Changing the size

Callouts are sized relative to the current font size. To change their size, apply `font-size` to the callout or an ancestor element.

```html {.example}
<ichabod-callout variant="primary" style="font-size: 1.25rem;">
  <ichabod-icon slot="icon" name="rocket"></ichabod-icon>
  It's a magical world, ol' buddy…let's go exploring!
</ichabod-callout>

<ichabod-callout variant="constructive" style="font-size: 1.25rem;">
  <ichabod-icon slot="icon" name="bulb"></ichabod-icon>
  You know what's weird? Day by day nothing seems to change, but pretty soon…everything is different.
</ichabod-callout>
```