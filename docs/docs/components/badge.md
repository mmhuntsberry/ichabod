---
title: Badge
layout: component
---

```html {.example .flex-row}
<ichabod-badge>12 items</ichabod-badge>
```

## Examples

### Variants

Set the `variant` attribute to `neutral`, `primary`, `constructive`, or `destructive` to change the badges's variant.

```html {.example .flex-row}
<ichabod-badge variant="neutral">Neutral</ichabod-badge>
<ichabod-badge variant="primary">Primary</ichabod-badge>
<ichabod-badge variant="constructive">Constructive</ichabod-badge>
<ichabod-badge variant="destructive">Destructive</ichabod-badge>
```

### Outline badges

Set the `appearance` attribute to `outline` to draw outlined badges.

```html {.example .flex-row}
<ichabod-badge appearance="outline" variant="neutral">Neutral</ichabod-badge>
<ichabod-badge appearance="outline" variant="primary">Primary</ichabod-badge>
<ichabod-badge appearance="outline" variant="constructive">Constructive</ichabod-badge>
<ichabod-badge appearance="outline" variant="destructive">Destructive</ichabod-badge>
```

### Changing the size

Badges are sized relative to the current font size. This allows you to place them into many contexts without having to explicitly size them. To change the size, set the `font-size` property on the badge or an ancestor element.

```html {.example .flex-row}
<ichabod-badge>Normal</ichabod-badge>
<ichabod-badge style="font-size: 1rem;">Big</ichabod-badge>
<ichabod-badge style="font-size: 1.25rem;">Bigger</ichabod-badge>
```

### Drawing attention

Set the `attention` attribute to `tap`, `shake`, or `sparkle` to draw attention to a badge with an animation. Remove the attribute to stop the animation. Users with a preference for reduced motion will see a more subtle pulse animation.

```html {.example .flex-row}
<ichabod-badge attention="tap" variant="primary">Primary</ichabod-badge>
<ichabod-badge attention="shake" variant="primary">Shake</ichabod-badge>
<ichabod-badge attention="sparkle" variant="primary">Sparkle</ichabod-badge>
```

:::info
You can customize the speed and easing of attention animations using the `--attention-duration` and `--attention-easing` custom properties.
:::

### Styling badges

Use the `color`, `background-color`, and `border-color` properties to change badge colors. You can also apply gradients with the `background-image` property.

```html {.example .flex-row}
<ichabod-badge style="background-color: royalblue; color: white; border: none;">Royal Blue</ichabod-badge>
<ichabod-badge style="background-color: deeppink; color: white; border: none;">Deep Pink</ichabod-badge>
<ichabod-badge style="background-color: forestgreen; color: white; border: none;">Forest Green</ichabod-badge>
```

### Using icons

Icons can be added before or after the badge's text.

```html {.example .flex-row}
<ichabod-badge style="background-color: firebrick; color: white;"><ichabod-icon name="bug"></ichabod-icon> Bug</ichabod-badge>
<ichabod-badge style="background-color: #2563eb; color: white;"><ichabod-icon name="book-2"></ichabod-icon> Documentation</ichabod-badge>
<ichabod-badge style="background-color: #d97706; color: white;"><ichabod-icon name="copy"></ichabod-icon> Duplicate</ichabod-badge>
```

Badges can also be icon-only.

```html {.example .flex-row}
<ichabod-badge style="background-color: #ea580c; color: white;"><ichabod-icon label="Cat" name="cat"></ichabod-icon></ichabod-badge>
<ichabod-badge style="background-color: #059669; color: white;"><ichabod-icon label="Dog" name="dog"></ichabod-icon></ichabod-badge>
<ichabod-badge style="background-color: #4f46e5; color: white;"><ichabod-icon label="Mouse" name="mouse"></ichabod-icon></ichabod-badge>
```
