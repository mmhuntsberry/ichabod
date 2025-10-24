---
title: Tooltip
layout: component
---

Tooltips follow the [ARIA APG tooltip pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/) for accessibility. They show on hover and on focus. A transparent "safe polygon" is drawn between the tooltip and its anchor element to allow mouse users to hover over the tooltip without closing it. Only one tooltip will be visible on the page at a time. Tooltips are not be shown when the pointer type is `touch`.

```html {.example}
<ichabod-button id="tooltip__overview">Hover over me</ichabod-button>
<ichabod-tooltip for="tooltip__overview">I'm a tooltip</ichabod-tooltip>
```

:::info
Due to platform limitations, some Ichabod components are treated differently when used as tooltip anchors, but they will still be announced as expected by screen readers.
:::

## Examples

### Assigning an anchor

Tooltip anchors must be interactive/focusable elements such as buttons, links, etc. Use the `for` attribute on the tooltip to link it to the anchor's `id`. Do not include interactive elements _inside_ your tooltips, as they won't be accessible to users.

```html {.example}
<ichabod-button id="tooltip__anchor-button">Ichabod button with tooltip</ichabod-button>
<ichabod-tooltip for="tooltip__anchor-button">This is a Ichabod button</ichabod-tooltip>

<br><br>

<button id="tooltip__anchor-native-button">Native button with tooltip</button>
<ichabod-tooltip for="tooltip__anchor-native-button">This is a native button</ichabod-tooltip>

<br><br>

<a href="#" id="tooltip__anchor-link">Link with tooltip</a>
<ichabod-tooltip for="tooltip__anchor-link">This is a link</ichabod-tooltip>
```

:::warn
The anchor element must be in the DOM when the tooltip is connected, otherwise the tooltip won't be attached and a warning will be shown in the console.
:::

### Placement

Use the `placement` attribute to change the preferred location of the tooltip in reference to its anchor. The tooltip will shift to a more optimal location if the preferred placement doesn't have enough room. The default placement is `top`.

```html {.example .flex-row}
<ichabod-button id="tooltip__top">Top</ichabod-button>
<ichabod-tooltip for="tooltip__top" placement="top">I'm on the top</ichabod-tooltip>

<ichabod-button id="tooltip__bottom">Bottom</ichabod-button>
<ichabod-tooltip for="tooltip__bottom" placement="bottom">I'm on the bottom</ichabod-tooltip>

<ichabod-button id="tooltip__left">Left</ichabod-button>
<ichabod-tooltip for="tooltip__left" placement="left">I'm on the left </ichabod-tooltip>

<ichabod-button id="tooltip__right">Right</ichabod-button>
<ichabod-tooltip for="tooltip__right" placement="right">I'm on the right</ichabod-tooltip>
```

### Distance

You can change the distance of the tooltip from the anchor by setting the `distance` attribute to the desired number of pixels.

```html {.example .flex-row}
<ichabod-button id="tooltip__distance-near">Near</ichabod-button>
<ichabod-tooltip for="tooltip__distance-near" distance="0">I'm so near</ichabod-tooltip>

<ichabod-button id="tooltip__distance-far">Far</ichabod-button>
<ichabod-tooltip for="tooltip__distance-far" distance="30">I'm so far</ichabod-tooltip>
```

### Open and close delays

Tooltips allow a brief duration before opening and closing when hovering in and out with the mouse. You can control these value by setting the `open-delay` and `close-delay` attributes to the desired number of milliseconds.

```html {.example .flex-row}
<ichabod-button id="tooltip__no-delay">No delay</ichabod-button>
<ichabod-tooltip for="tooltip__no-delay" open-delay="0" close-delay="0">I have no delay whatsoever</ichabod-tooltip>

<ichabod-button id="tooltip__long-delay">Long delay</ichabod-button>
<ichabod-tooltip for="tooltip__long-delay" open-delay="500" close-delay="500">I have a long delay to open and close</ichabod-tooltip>
```

### Changing the arrow size

You can change the size of the tooltip's arrow with the `--arrow-size` custom property. Set it to `0` to remove the arrow.

```html {.example .flex-row}
<ichabod-button id="tooltip__big-arrow">Big arrow</ichabod-button>
<ichabod-tooltip for="tooltip__big-arrow" style="--arrow-size: 8px;">I have a big arrow</ichabod-tooltip>

<ichabod-button id="tooltip__no-arrow">No arrow</ichabod-button>
<ichabod-tooltip for="tooltip__no-arrow" without-arrow>I don't have an arrow</ichabod-tooltip>
```

### Setting a max width

Use the `--max-width` custom property to change the maximum width of the tooltip.

```html {.example}
<ichabod-button id="tooltip__max-width">Hover over me</ichabod-button>
<ichabod-tooltip for="tooltip__max-width" style="--max-width: 160px;">
  I'm a tooltip with a lot of content. So much, in fact, that it will wrap to the next line.
</ichabod-tooltip>
```
