---
title: Popover
layout: component
---

Popovers appear when a corresponding anchor element is clicked. Unlike [tooltips](/docs/components/tooltip), popovers can contain interactive content such as links, buttons, and form controls. They are not modal, so no overlay is shown when open. Popovers will close when the user clicks outside of them or presses [[Escape]]. Only one popover can be open at a time.

```html {.example}
<ichabod-popover for="popover__overview">
  <div style="display: flex; gap: 1.5rem; align-items: center;">
    <img 
      src="https://images.unsplash.com/photo-1579014868745-23e405c5605d?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
      alt="A gray kitten stares into the camera"
      style="max-width: 8rem;"
    >
    <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 1.5rem">
      Cats love chasing popovers that appear on the screen. I wonder what they would do if they actually caught one.
      <ichabod-button variant="primary" size="sm">Learn more</ichabod-button>
    </div>
  </div>
</ichabod-popover>

<ichabod-button id="popover__overview">Show popover</ichabod-button>
```

## Examples

### Assigning an anchor

Popover anchors should be `<ichabod-button>` or `<button>` elements. Use the `for` attribute on the popover to link it to the anchor's `id`.

```html {.example}
<ichabod-button id="popover__anchor-button">Show popover</ichabod-button>

<ichabod-popover for="popover__anchor-button">
  I'm just a popover anchored to a button.
</ichabod-popover>

<br><br>

<button id="popover__anchor-native-button">Show popover</button>

<ichabod-popover for="popover__anchor-native-button">
  I'm just a popover anchored to a native button.
</ichabod-popover>
```

:::warn
The anchor element must be in the DOM when the popover is connected, otherwise the popover won't be attached and a warning will be shown in the console.
:::

### Opening and closing popovers

Popovers will be shown when their anchor element is clicked. You can open and close a popover programmatically by obtaining a reference to it and setting the `open` property to `true` or `false`, respectively.

As a convenience, you can add `data-popover="close"` to any button inside a popover to close it without additional JavaScript.

```html {.example}
<ichabod-popover for="popover__opening">
  <p>The button below has <code>data-popover="close"</code> so clicking it will close the popover.</p>
  <ichabod-button data-popover="close" variant="primary">Dismiss</ichabod-button>
</ichabod-popover>

<ichabod-button id="popover__opening">Show popover</ichabod-button>
```

:::info
Nested popovers are allowed. When opening a popover, all non-ancestor popovers will close, but parent popovers will remain open.
:::

### Placement

Use the `placement` attribute to change the preferred location of the popover in reference to its anchor. The popover will shift to a more optimal location if the preferred placement doesn't have enough room. The default placement is `top`.

```html {.example .flex-row}
<ichabod-button id="popover__top">Top</ichabod-button>
<ichabod-popover for="popover__top" placement="top">I'm on the top</ichabod-popover>

<ichabod-button id="popover__bottom">Bottom</ichabod-button>
<ichabod-popover for="popover__bottom" placement="bottom">I'm on the bottom</ichabod-popover>

<ichabod-button id="popover__left">Left</ichabod-button>
<ichabod-popover for="popover__left" placement="left">I'm on the left </ichabod-popover>

<ichabod-button id="popover__right">Right</ichabod-button>
<ichabod-popover for="popover__right" placement="right">I'm on the right</ichabod-popover>
```


### Distance

You can change the distance of the popover from the anchor by setting the `distance` attribute to the desired number of pixels.

```html {.example .flex-row}
<ichabod-button id="popover__distance-near">Near</ichabod-button>
<ichabod-popover for="popover__distance-near" distance="0">I'm so near</ichabod-popover>

<ichabod-button id="popover__distance-far">Far</ichabod-button>
<ichabod-popover for="popover__distance-far" distance="30">I'm so far</ichabod-popover>
```

### Changing the arrow size

You can change the size of the popover's arrow with the `--arrow-size` custom property. To hide it, use the `without-arrow` attribute.

```html {.example .flex-row}
<ichabod-button id="popover__big-arrow">Big arrow</ichabod-button>
<ichabod-popover for="popover__big-arrow" style="--arrow-size: 8px;">I have a big arrow</ichabod-popover>

<ichabod-button id="popover__no-arrow">No arrow</ichabod-button>
<ichabod-popover for="popover__no-arrow" without-arrow>I don't have an arrow</ichabod-popover>
```

### Setting a max width

Use the `--max-width` custom property to change the maximum width of the popover.

```html {.example}
<ichabod-button id="popover__max-width">Toggle me</ichabod-button>
<ichabod-popover for="popover__max-width" style="--max-width: 160px;">
  Popovers will usually grow to be a lot wider, but this one has a custom max width.
</ichabod-popover>
```

### Setting focus on open

To move focus to a specific form control when the popover opens, use the [`autofocus`](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/autofocus) global attribute.

```html {.example}
<ichabod-popover for="popover__autofocus">
  <div style="display: flex; flex-direction: column; gap: 1rem;">
    <ichabod-text-area 
      autofocus
      placeholder="What did you think?"
      size="sm" 
      resize="none" 
      class="ichabod-vh-label"
    ></ichabod-text-area>
    <ichabod-button variant="primary" size="sm" data-popover="close">
      Submit
    </ichabod-button>
  </div>
</ichabod-popover>

<ichabod-button id="popover__autofocus">
  <ichabod-icon slot="start" name="message-circle"></ichabod-icon>
  Feedback
</ichabod-button>
```

### Using popovers as confirmations

A common popover pattern is to get confirmation before performing a destructive action.

```html {.example}
<ichabod-popover for="popover__confirmation" placement="right">
  <div style="display: flex; flex-direction: column; gap: 0.5rem;">
    <ichabod-button variant="destructive" size="sm" data-popover="close">Confirm delete</ichabod-button>
    <ichabod-button size="sm" data-popover="close">Cancel</ichabod-button>
  </div>
</ichabod-popover>

<ichabod-button id="popover__confirmation" variant="destructive">Delete</ichabod-button>
```

### Using tab lists in popovers

You can use [tab lists](/docs/components/tab-list) in popovers to categorize content as needed.

```html {.example}
<ichabod-popover for="popover__tabs" id="popover__tablist">
  <ichabod-tab-list label="Select a tab">
    <ichabod-tab panel="first">First</ichabod-tab>
    <ichabod-tab panel="second">Second</ichabod-tab>
    <ichabod-tab panel="third">Third</ichabod-tab>

    <ichabod-tab-panel name="first">Cats have a unique way of communicating — they can make over 100 vocal sounds, each meaning something different.</ichabod-tab-panel>
    <ichabod-tab-panel name="second">A cat's sense of smell is much stronger than that of humans, making their noses one of their most important tools.</ichabod-tab-panel>
    <ichabod-tab-panel name="third">A group of kittens is called a "kindle," a term that perfectly captures the warmth and charm they bring.</ichabod-tab-panel>
  </ichabod-tab-list>
</ichabod-popover>

<ichabod-button id="popover__tabs">Facts about cats</ichabod-button>

<style>
  #popover__tablist::part(content) {
    padding: 0;
  }

  #popover__tablist ichabod-tab-list::part(panels) {
    padding: 1rem;
  }
</style>
```
