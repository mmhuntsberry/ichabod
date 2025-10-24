---
title: Dropdown
layout: component
---

Dropdown menus appear when their trigger element is clicked. They are not modal, so no overlay is shown when open. Dropdowns will close when the user selects an item, clicks outside of them, or presses [[Escape]]. Only one dropdown can be open at a time.

```html {.example}
<ichabod-dropdown>
  <ichabod-button slot="trigger" with-caret>
    <ichabod-icon slot="start" name="mail"></ichabod-icon>
    Message
  </ichabod-button>

  <h3>Actions</h3>

  <ichabod-dropdown-item value="reply">
    <ichabod-icon slot="icon" name="corner-up-left"></ichabod-icon>
    Reply
    <ichabod-hotkey slot="details" keys="$cmdctrl R" appearance="unstyled"></ichabod-hotkey>
  </ichabod-dropdown-item>

  <ichabod-dropdown-item value="forward">
    <ichabod-icon slot="icon" name="corner-up-right"></ichabod-icon>
    Forward
    <ichabod-hotkey slot="details" keys="$cmdctrl F" appearance="unstyled"></ichabod-hotkey>
  </ichabod-dropdown-item>

  <ichabod-dropdown-item value="archive">
    <ichabod-icon slot="icon" name="archive"></ichabod-icon>
    Archive
    <ichabod-hotkey slot="details" keys="$shift $cmdctrl A" appearance="unstyled"></ichabod-hotkey>
  </ichabod-dropdown-item>

  <ichabod-dropdown-item value="delete" variant="destructive">
    <ichabod-icon slot="icon" name="trash"></ichabod-icon>
    Delete
    <span slot="details">Del</span>
  </ichabod-dropdown-item>

  <ichabod-divider></ichabod-divider>

  <ichabod-dropdown-item value="images" type="checkbox" checked>
    Show images
  </ichabod-dropdown-item>

  <ichabod-dropdown-item value="wrap" type="checkbox" checked>
    Word wrap
  </ichabod-dropdown-item>

  <ichabod-divider></ichabod-divider>

   <ichabod-dropdown-item>
    <ichabod-icon slot="icon" name="tag"></ichabod-icon>
    Labels
    <ichabod-dropdown-item slot="submenu" value="add-label">
      <ichabod-icon slot="icon" name="plus"></ichabod-icon>
      Add label
    </ichabod-dropdown-item>
    <ichabod-dropdown-item slot="submenu" value="manage-labels">
      <ichabod-icon slot="icon" name="edit"></ichabod-icon>
      Manage labels
    </ichabod-dropdown-item>
  </ichabod-dropdown-item> 

  <ichabod-dropdown-item value="preferences">
    <ichabod-icon slot="icon" name="adjustments-horizontal"></ichabod-icon>
    Preferences
  </ichabod-dropdown-item>
</ichabod-dropdown>
```

### Getting the selected item

When an item is selected, the `ichabod-select` event will be emitted by the dropdown. You can inspect `event.detail.item` to get a reference to the selected item. If you've provided a value for each [dropdown item](/docs/components/dropdown-item), it will be available in `event.detail.item.value`.

```html {.example}
<ichabod-dropdown id="dropdown__selected">
  <ichabod-button slot="trigger" with-caret>View</ichabod-button>
  <ichabod-dropdown-item value="full-screen">Enter full screen</ichabod-dropdown-item>
  <ichabod-dropdown-item value="actual">Actual size</ichabod-dropdown-item>
  <ichabod-dropdown-item value="zoom-in">Zoom in</ichabod-dropdown-item>
  <ichabod-dropdown-item value="zoom-out">Zoom out</ichabod-dropdown-item>
</ichabod-dropdown>

<script>
  const dropdown = document.getElementById('dropdown__selected');

  dropdown.addEventListener('ichabod-select', event => {
    console.log(event.detail.item.value);
  });
</script>
```

:::info
To keep the dropdown open after selection, call `event.preventDefault()` in the `ichabod-select` event's callback.
:::

### Showing icons

Use the `icon` slot to add icons to [dropdown items](/docs/components/dropdown-item). This works best with [icon](/docs/components/icon) elements.

```html {.example}
<ichabod-dropdown>
  <ichabod-button slot="trigger" with-caret>Edit</ichabod-button>

  <ichabod-dropdown-item value="cut">
    <ichabod-icon slot="icon" name="scissors"></ichabod-icon>
      Cut
  </ichabod-dropdown-item>

  <ichabod-dropdown-item value="copy">
    <ichabod-icon slot="icon" name="clipboard-copy"></ichabod-icon>
      Copy
  </ichabod-dropdown-item>

  <ichabod-dropdown-item value="paste">
    <ichabod-icon slot="icon" name="clipboard-plus"></ichabod-icon>
      Paste
  </ichabod-dropdown-item>

  <ichabod-dropdown-item value="delete">
    <ichabod-icon slot="icon" name="backspace"></ichabod-icon>
      Delete
  </ichabod-dropdown-item>
</ichabod-dropdown>
```

### Showing labels & dividers

Use any heading, e.g. `<h1>`–`<h6>` to add labels and the [`<ichabod-divider>`](/docs/components/divider) element for separators.

```html {.example}
<ichabod-dropdown>
  <ichabod-button slot="trigger" with-caret>Device</ichabod-button>
  <h3>Type</h3>
  <ichabod-dropdown-item value="phone">Phone</ichabod-dropdown-item>
  <ichabod-dropdown-item value="tablet">Tablet</ichabod-dropdown-item>
  <ichabod-dropdown-item value="desktop">Desktop</ichabod-dropdown-item>
  <ichabod-divider></ichabod-divider>
  <ichabod-dropdown-item value="more">More options…</ichabod-dropdown-item>
</ichabod-dropdown>
```

### Showing details

Use the `details` slot to display details, such as keyboard shortcuts, inside [dropdown items](/docs/components/dropdown-item).

```html {.example}
<ichabod-dropdown>
  <ichabod-button slot="trigger" with-caret>Message</ichabod-button>

  <ichabod-dropdown-item value="reply">
    Reply
    <ichabod-hotkey slot="details" keys="$cmdctrl R" appearance="unstyled"></ichabod-hotkey>
  </ichabod-dropdown-item>

  <ichabod-dropdown-item value="forward">
    Forward
    <ichabod-hotkey slot="details" keys="$cmdctrl F" appearance="unstyled"></ichabod-hotkey>
  </ichabod-dropdown-item>

  <ichabod-dropdown-item value="move">
    Move
    <ichabod-hotkey slot="details" keys="$cmdctrl M" appearance="unstyled"></ichabod-hotkey>
  </ichabod-dropdown-item>

  <ichabod-divider></ichabod-divider>

  <ichabod-dropdown-item value="archive">
    Archive
    <ichabod-hotkey slot="details" keys="$cmdctrl A" appearance="unstyled"></ichabod-hotkey>
  </ichabod-dropdown-item>

  <ichabod-dropdown-item value="delete" variant="destructive">
    Delete
    <span slot="details">Delete</span>
  </ichabod-dropdown-item>
</ichabod-dropdown>
```

### Checkable items

You can turn a [dropdown item](/docs/components/dropdown-item) into a checkable option by setting `type="checkbox"`. Add the `checked` attribute to make it checked initially. When clicked, the item's checked state will toggle and the dropdown will close. You can cancel the `ichabod-select` event if you want to keep it open instead.

```html {.example}
<ichabod-dropdown id="dropdown__checkboxes">
  <ichabod-button slot="trigger" with-caret>View</ichabod-button>
  <ichabod-dropdown-item type="checkbox" value="canvas" checked>Show canvas</ichabod-dropdown-item>
  <ichabod-dropdown-item type="checkbox" value="grid" checked>Show grid</ichabod-dropdown-item>
  <ichabod-dropdown-item type="checkbox" value="source">Show source</ichabod-dropdown-item>
  <ichabod-divider></ichabod-divider>
  <ichabod-dropdown-item value="preferences">Preferences…</ichabod-dropdown-item>
</ichabod-dropdown>

<script>
  const dropdown = document.getElementById('dropdown__checkboxes');

  dropdown.addEventListener('ichabod-select', event => {
    if (event.detail.item.type === 'checkbox') {
      // Checkbox
      console.log(
        event.detail.item.value,
        event.detail.item.checked ? 'checked' : 'unchecked'
      );
    } else {
      // Not a checkbox
      console.log(event.detail.item.value);
    }
  });
</script>
```

:::info
When a checkable option exists anywhere in the dropdown, all of items will receive additional padding so they align properly.
:::

### Destructive items

Add `variant="destructive"` to any [dropdown item](/docs/components/dropdown-item) to highlight that it's a dangerous action.

```html {.example}
<ichabod-dropdown>
  <ichabod-button slot="trigger" with-caret>Project</ichabod-button>

  <ichabod-dropdown-item value="share">
    <ichabod-icon slot="icon" name="share-2"></ichabod-icon>
    Share
  </ichabod-dropdown-item>

  <ichabod-dropdown-item value="preferences">
    <ichabod-icon slot="icon" name="adjustments-horizontal"></ichabod-icon>
    Preferences
  </ichabod-dropdown-item>

  <ichabod-divider></ichabod-divider>

  <h3>Danger zone</h3>
  
  <ichabod-dropdown-item value="archive">
    <ichabod-icon slot="icon" name="archive"></ichabod-icon>
    Archive
  </ichabod-dropdown-item>

  <ichabod-dropdown-item value="delete" variant="destructive">
    <ichabod-icon slot="icon" name="trash"></ichabod-icon>
    Delete
  </ichabod-dropdown-item>
</ichabod-dropdown>
```

### Link items

Add `href` to any [dropdown item](/docs/components/dropdown-item) to make it behave like a link. When selected, the browser will navigate to the target URL. When creating link items, you can also use the `target`, `rel`, and `download` attributes to control how the link opens.

```html {.example}
<ichabod-dropdown>
  <ichabod-button slot="trigger" with-caret>Components</ichabod-button>
  <ichabod-dropdown-item href="/docs/components/button">Button</ichabod-dropdown-item>
  <ichabod-dropdown-item href="/docs/components/checkbox">Checkbox</ichabod-dropdown-item>
  <ichabod-dropdown-item href="/docs/components/radio">Radio</ichabod-dropdown-item>
  <ichabod-dropdown-item href="/docs/components/switch">Switch</ichabod-dropdown-item>
  <ichabod-dropdown-item href="/docs/components/text-field">Text Field</ichabod-dropdown-item>
  <ichabod-dropdown-item href="/docs/components/text-area">Text Area</ichabod-dropdown-item>
  <ichabod-divider></ichabod-divider>
  <ichabod-dropdown-item href="https://example.com/" target="_blank">
    Visit external website
    <ichabod-icon name="external-link" slot="icon"></ichabod-icon>
  </ichabod-dropdown-item>
</ichabod-dropdown>
```

:::info
Note that link items are not actual links! You won't see a URL when hovering and users of assistive devices will need to infer it's behavior from context.

When a link item is selected, the component renders a hidden link and dispatches a synthetic event to open it. Modifier keys are passed from the original event, but only Chrome and Firefox appear to honor them. Safari opens the link, but ignores modifier keys.
:::

### Submenus

To create submenus, nest additional [dropdown items](/docs/components/dropdown-item) in a dropdown item and assign `slot="submenu"` to them. You can also add [dividers](/docs/components/divider) as needed.

```html {.example}
<ichabod-dropdown id="dropdown__submenus">
  <ichabod-button slot="trigger" with-caret>Cat Type</ichabod-button>

  <ichabod-dropdown-item>
    Domestic
    <ichabod-dropdown-item slot="submenu" value="shorthair">Shorthair</ichabod-dropdown-item>
    <ichabod-dropdown-item slot="submenu" value="longhair">Longhair</ichabod-dropdown-item>
  </ichabod-dropdown-item>

  <ichabod-dropdown-item>
    Pedigree
    <ichabod-dropdown-item slot="submenu">
      European
      <ichabod-dropdown-item slot="submenu" value="british">British Shorthair</ichabod-dropdown-item>
      <ichabod-dropdown-item slot="submenu" value="scottish">Scottish Fold</ichabod-dropdown-item>
      <ichabod-dropdown-item slot="submenu" value="chartreux">Chartreux</ichabod-dropdown-item>
    </ichabod-dropdown-item>

    <ichabod-dropdown-item slot="submenu">
      Asian
      <ichabod-dropdown-item slot="submenu" value="siamese">Siamese</ichabod-dropdown-item>
      <ichabod-dropdown-item slot="submenu" value="bengal">Bengal</ichabod-dropdown-item>
      <ichabod-dropdown-item slot="submenu" value="burmese">Burmese</ichabod-dropdown-item>
    </ichabod-dropdown-item>
    
    <ichabod-dropdown-item slot="submenu" value="american">American Breeds</ichabod-dropdown-item>
  </ichabod-dropdown-item>

  <ichabod-divider></ichabod-divider>

  <ichabod-dropdown-item>
    Sizes
    <ichabod-dropdown-item slot="submenu" type="checkbox" value="small">Small</ichabod-dropdown-item>
    <ichabod-dropdown-item slot="submenu" type="checkbox" checked value="medium">Medium</ichabod-dropdown-item>
    <ichabod-dropdown-item slot="submenu" type="checkbox" value="large">Large</ichabod-dropdown-item>
  </ichabod-dropdown-item>
</ichabod-dropdown>

<script>
  const dropdown = document.getElementById('dropdown__submenus');
  
  dropdown.addEventListener('ichabod-select', event => {
    console.log(event.detail.item.value);
  });
</script>
```

:::info
Dropdown items that contain a submenu will not dispatch the `ichabod-select` event when clicked. However, items inside of the submenu will, unless they also have a submenu.
:::

### Disabling items

Add the `disabled` attribute to any [dropdown item](/docs/components/dropdown-item) to disabled it.

```html {.example}
<ichabod-dropdown>
  <ichabod-button slot="trigger" with-caret>Payment method</ichabod-button>
  <ichabod-dropdown-item value="cash">Cash</ichabod-dropdown-item>
  <ichabod-dropdown-item value="check" disabled>Personal check</ichabod-dropdown-item>
  <ichabod-dropdown-item value="credit">Credit card</ichabod-dropdown-item>
  <ichabod-dropdown-item value="gift-card">Gift card</ichabod-dropdown-item>
</ichabod-dropdown>
```

### Changing the placement

You can set the preferred placement of the dropdown menu with the `placement` attribute. The menu will shift to a more optimal location if the preferred placement doesn't have enough room.

```html {.example}
<ichabod-dropdown placement="right">
  <ichabod-button slot="trigger">
    Types of cats
    <ichabod-icon slot="end" name="chevron-right"></ichabod-icon>
  </ichabod-button>
  <ichabod-dropdown-item value="bengal">Bengal</ichabod-dropdown-item>
  <ichabod-dropdown-item value="calico">Calico</ichabod-dropdown-item>
  <ichabod-dropdown-item value="maine-coon">Maine coon</ichabod-dropdown-item>
  <ichabod-dropdown-item value="siamese">Siamese</ichabod-dropdown-item>
  <ichabod-dropdown-item value="tabby">Tabby</ichabod-dropdown-item>
  <ichabod-dropdown-item value="tuxedo">Tuxedo</ichabod-dropdown-item>
</ichabod-dropdown>
```

### Context menus

To turn a dropdown menu into a context menu, omit the trigger and set the `context-menu` attribute to the ID of an element in the same document. When you right-click or long press (touch only) the target element, the context menu will be shown.

```html {.example}
<div id="dropdown__context" tabindex="0">
  Right-click or long press here to show the context menu
</div>

<ichabod-dropdown context-menu="dropdown__context">
  <ichabod-dropdown-item value="cut">Cut</ichabod-dropdown-item>
  <ichabod-dropdown-item value="cut">Copy</ichabod-dropdown-item>
  <ichabod-dropdown-item value="cut">Paste</ichabod-dropdown-item>
  <ichabod-divider></ichabod-divider>
  <ichabod-dropdown-item>
    Adjust
    <ichabod-dropdown-item slot="submenu" value="brightness">Brightness</ichabod-dropdown-item>
    <ichabod-dropdown-item slot="submenu" value="contrast">Contrast</ichabod-dropdown-item>
  </ichabod-dropdown-item>
  <ichabod-dropdown-item>
    Filters
    <ichabod-dropdown-item slot="submenu">
      Artistic
      <ichabod-dropdown-item slot="submenu" value="watercolor">Watercolor</ichabod-dropdown-item>
      <ichabod-dropdown-item slot="submenu" value="oil-paint">Oil Paint</ichabod-dropdown-item>
      <ichabod-dropdown-item slot="submenu" value="sketch">Sketch</ichabod-dropdown-item>
    </ichabod-dropdown-item>
    <ichabod-dropdown-item slot="submenu">
      Color
      <ichabod-dropdown-item slot="submenu" value="grayscale">Grayscale</ichabod-dropdown-item>
      <ichabod-dropdown-item slot="submenu" value="sepia">Sepia</ichabod-dropdown-item>
      <ichabod-dropdown-item slot="submenu" value="vibrance">Vibrance</ichabod-dropdown-item>
    </ichabod-dropdown-item>
    <ichabod-dropdown-item slot="submenu" value="blur">Blur Effects</ichabod-dropdown-item>
  </ichabod-dropdown-item>
  <ichabod-dropdown-item>
    Transform
    <ichabod-dropdown-item slot="submenu" value="crop">Crop</ichabod-dropdown-item>
    <ichabod-dropdown-item slot="submenu" value="rotate">Rotate</ichabod-dropdown-item>
    <ichabod-dropdown-item slot="submenu" value="resize">Resize</ichabod-dropdown-item>
  </ichabod-dropdown-item>
</ichabod-dropdown>

<style>
  #dropdown__context {
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    min-height: 200px;
    color: var(--ichabod-text-muted);
    background-color: var(--ichabod-paper-color);
    border: dashed var(--ichabod-border-width) var(--ichabod-neutral-stroke-soft);
    border-radius: var(--ichabod-border-radius-md);
    padding: 1rem;

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: var(--ichabod-focus-ring);
      outline-offset: calc(var(--ichabod-border-width) * -1);
    }
  }
</style>
```

:::warn
The context menu element must be in the DOM when the dropdown is connected, otherwise the dropdown won't be attached and a warning will be shown in the console.
:::

