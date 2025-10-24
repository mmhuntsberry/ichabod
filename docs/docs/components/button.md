---
title: Button
layout: component
---

## Examples

### Variants

Set the `variant` attribute to `neutral`, `primary`, or `destructive` to change the button's variant.

```html {.example .flex-row}
<ichabod-button variant="neutral">
  Neutral
</ichabod-button>

<ichabod-button variant="primary">
  Primary  
</ichabod-button>

<ichabod-button variant="destructive">
  Destructive
</ichabod-button>
```

:::info
There is no `constructive` button by design. Use the `primary` variant for constructive actions.
:::

### Start & end icons

Use the `start` and `end` slots to add icons. For best results, use a [`<ichabod-icon>`](/docs/components/icon) or an `<svg>` element.

```html {.example .flex-row}
<ichabod-button>
  <ichabod-icon slot="start" name="settings"></ichabod-icon>
  Settings
</ichabod-button>

<ichabod-button>
  Favorite
  <ichabod-icon slot="end" name="heart"></ichabod-icon>
</ichabod-button>

<ichabod-button>
  <ichabod-icon slot="start" name="link"></ichabod-icon>
  Open
  <ichabod-icon slot="end" name="external-link"></ichabod-icon>
</ichabod-button>
```

### Link buttons

Any button can be rendered as a link by setting the `href` attribute. This is useful to allow buttons to act as navigation. When `href` is present, other link options such as `download`, `rel`, and `target` also become available.

```html {.example .flex-row}
<ichabod-button href="https://example.com/" target="_blank" rel="noreferrer noopener">
  I'm secretly a link
</ichabod-button>

<ichabod-button href="/assets/images/logo-light.svg" download>
  Download the logo
</ichabod-button>
```

:::info
Because link buttons become anchors, they cannot be used with `disabled` or `loading`.
:::

### Changing the width

To change a button's width, use the CSS `width` property.

```html {.example}
<ichabod-button style="width: 100%">
  I'm much longer now
</ichabod-button>
```

### Changing the size

Use the `size` attribute to change the button's size. Available sizes include `xs`, `sm`, `md`, `lg`, and `xl`, with the default being `md`.

```html {.example .flex-row}
<ichabod-button size="xs">Extra small</ichabod-button>
<ichabod-button size="sm">Small</ichabod-button>
<ichabod-button size="md">Medium</ichabod-button>
<ichabod-button size="lg">Large</ichabod-button>
<ichabod-button size="xl">Extra large</ichabod-button>
```

### Outline buttons

Set the `appearance` attribute to `outline` to draw outlined buttons.

```html {.example .flex-row}
<ichabod-button appearance="outline" variant="neutral">
  Neutral
</ichabod-button>

<ichabod-button appearance="outline" variant="primary">
  Primary
</ichabod-button>

<ichabod-button appearance="outline" variant="destructive">
  Destructive
</ichabod-button>
```

### Text buttons

Set the `appearance` attribute to `text` to draw text buttons. Text buttons share the same size and padding as normal buttons, but don't have a background.

```html {.example .flex-row}
<ichabod-button appearance="text">
  I'm text
</ichabod-button>
```

### Image buttons

Image buttons are a special appearance that let you create application icons and other picture-based buttons using images. Set the `appearance` attribute to `image` to create an image button. Image buttons are designed to conform to the size of the image you slot in.

```html {.example}
<ichabod-button appearance="image">
  <img src="/assets/images/app-icon.png" alt="Launch Ichabod" style="width: 60px; height: 60px;">
</ichabod-button>
```

:::info
Don't forget to include `alt` text on images for assistive devices.
:::

### Pill-shaped buttons

Buttons can be rendered with pill-shaped edges by adding the `pill` attribute.

```html {.example .flex-row}
<ichabod-button pill variant="neutral">
  Neutral
</ichabod-button>

<ichabod-button pill variant="primary">
  Primary
</ichabod-button>

<ichabod-button pill variant="destructive">
  Destructive
</ichabod-button>
```

### Icon buttons

To create an icon button, place an icon into the button's default slot and set the `icon-label` attribute to an appropriate label. The label won't be visible, but it will be available to assistive devices.

```html {.example .flex-row}
<ichabod-button icon-label="Accept" variant="primary">
  <ichabod-icon name="check"></ichabod-icon>
</ichabod-button>

<ichabod-button icon-label="Reload">
  <ichabod-icon name="refresh"></ichabod-icon>
</ichabod-button>

<ichabod-button icon-label="Delete" variant="destructive">
  <ichabod-icon name="trash"></ichabod-icon>
</ichabod-button>

<ichabod-button icon-label="Close" appearance="text">
  <ichabod-icon name="x"></ichabod-icon>
</ichabod-button>
```

### Toggle buttons

Create a toggle button by adding the `toggle="off"` attribute. To make it active by default, use `toggle="on"` instead. An indicator is shown to make it obvious when the toggle is selected.

```html {.example .flex-row}
<ichabod-button variant="neutral" toggle="off" icon-label="Filter">
  <ichabod-icon name="filter"></ichabod-icon>
</ichabod-button>

<ichabod-button variant="primary" toggle="off" icon-label="Alarm">
  <ichabod-icon name="bell"></ichabod-icon>  
</ichabod-button>

<ichabod-button variant="destructive" toggle="off" icon-label="Record">
  <ichabod-icon name="microphone"></ichabod-icon>
</ichabod-button>

<ichabod-button appearance="text" toggle="off" icon-label="Mute">
  <ichabod-icon name="volume-3"></ichabod-icon>
</ichabod-button>
```

:::warn
Toggle buttons cannot be used with link buttons or submit buttons.
:::

### Loading buttons

To show the button in a loading state, add the `loading` attribute. When a button is loading, it is effectively disabled and `click` events will not be emitted.

```html {.example}
<ichabod-button loading>
  I'm loading
</ichabod-button>
```

### Disabling

To disable a button, add the `disabled` attribute. When a button is disabled, the `click` event will not be emitted.

```html {.example .flex-row}
<ichabod-button disabled>Regular button</ichabod-button>
<ichabod-button href="https://example.com/" disabled>Link button</ichabod-button>
```

### Adding a dropdown caret

A caret can be shown to indicate the button opens a dropdown menu by adding the `with-caret` attribute.

```html {.example}
<ichabod-button with-caret>Dropdown</ichabod-button>
```

### Listening for long press

You can detect long presses by listening to the `ichabod-long-press` event. The event is dispatched when the button is clicked or tapped and held for 700 milliseconds.

You can determine if the initiating event was a click (`pointer`) or tap (`touch`) by looking at `event.detail.type`. You can also look at `event.detail.originalEvent` to get the coordinates and other details.

```html {.example}
<ichabod-button id="button__long-press">Press and hold</ichabod-button>

<script>
  const button = document.getElementById('button__long-press');

  button.addEventListener('ichabod-long-press', async event => {
    // Log the coordinates and the type of event that initiated the 
    // long press, i.e. pointer (mouse) or touch (tap)
    const type = event.detail.type;
    const { clientX, clientY } = event.detail.originalEvent;
    
    console.log(`${type} at ${parseInt(clientX)}×${parseInt(clientY)}`);
    
    // Animate the button
    button.animate([
      { scale: 1, offset: 0 },
      { scale: 1.2, offset: 0.1 },
      { scale: 1, offset: 1 }
    ], {
      duration: 500,
      easing: 'linear'
    });
  });
</script>
```