---
title: Toolbar
layout: component
---

Toolbars follows the [ARIA APG toolbar pattern](https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/) for accessibility. A roving tab index is used, meaning users can tab into the control and use the arrow keys to navigate options. A subsequent tab will exit the toolbar.

By grouping related [buttons](/docs/components/button) and [button groups](/docs/components/button-group) into toolbars, the number of tab stops in the keyboard interface is reduced, resulting in a more user-friendly experience.

```html {.example}
<ichabod-toolbar>
  <ichabod-button-group>
    <ichabod-button icon-label="Undo"><ichabod-icon name="arrow-back-up"></ichabod-icon></ichabod-button>
    <ichabod-button icon-label="Redo"><ichabod-icon name="arrow-forward-up"></ichabod-icon></ichabod-button>
  </ichabod-button-group>

  <ichabod-button-group>
    <ichabod-button icon-label="Bold"><ichabod-icon name="bold"></ichabod-icon></ichabod-button>
    <ichabod-button icon-label="Italic"><ichabod-icon name="italic"></ichabod-icon></ichabod-button>
    <ichabod-button icon-label="Underline"><ichabod-icon name="underline"></ichabod-icon></ichabod-button>
  </ichabod-button-group>

  <ichabod-button-group>
    <ichabod-button icon-label="Align left"><ichabod-icon name="align-left"></ichabod-icon></ichabod-button>
    <ichabod-button icon-label="Align center"><ichabod-icon name="align-center"></ichabod-icon></ichabod-button>
    <ichabod-button icon-label="Align right"><ichabod-icon name="align-right"></ichabod-icon></ichabod-button>
    <ichabod-button icon-label="Justify"><ichabod-icon name="align-justified"></ichabod-icon></ichabod-button>
  </ichabod-button-group>
</ichabod-toolbar>
```

## Examples

### Toolbars with various components

Toolbars can be used with a mixture of buttons, button groups, and dropdowns that have a `<ichabod-button>` trigger. Keyboard users will be able to cycle through all buttons with [[Left]] and [[Right]], as expected.

```html {.example}
<ichabod-toolbar>
  <ichabod-button variant="primary">
    <ichabod-icon slot="start" name="plus"></ichabod-icon>
    New
  </ichabod-button>

  <ichabod-button-group>
    <ichabod-button icon-label="Bold"><ichabod-icon name="bold"></ichabod-icon></ichabod-button>
    <ichabod-button icon-label="Italic"><ichabod-icon name="italic"></ichabod-icon></ichabod-button>
    <ichabod-button icon-label="Underline"><ichabod-icon name="underline"></ichabod-icon></ichabod-button>
  </ichabod-button-group>

    <ichabod-dropdown id="dropdown__checkboxes">
      <ichabod-button slot="trigger" with-caret>View</ichabod-button>
      <ichabod-dropdown-item type="checkbox" value="canvas" checked>Show canvas</ichabod-dropdown-item>
      <ichabod-dropdown-item type="checkbox" value="grid" checked>Show grid</ichabod-dropdown-item>
      <ichabod-dropdown-item type="checkbox" value="source">Show source</ichabod-dropdown-item>
      <ichabod-divider></ichabod-divider>
      <ichabod-dropdown-item value="preferences">Preferences…</ichabod-dropdown-item>
    </ichabod-dropdown>    
  </ichabod-button-group>


  <ichabod-button icon-label="Print"><ichabod-icon name="printer"></ichabod-icon></ichabod-button>
  <ichabod-button icon-label="Share"><ichabod-icon name="share-2"></ichabod-icon></ichabod-button>
</ichabod-toolbar>
```

### Vertical toolbars

To make a vertical toolbar, set the `orientation` attribute to `vertical`. Keyboard users will be able to use [[Up]] and [[Down]] instead of [[Left]] and [[Right]]. Button groups will automatically assume the correct orientation.

```html {.example}
<ichabod-toolbar orientation="vertical" style="max-width: 60px;">
  <ichabod-button-group>
    <ichabod-button>
      <ichabod-icon slot="start" name="plus"></ichabod-icon>
      New
    </ichabod-button>
    <ichabod-button>
      <ichabod-icon slot="start" name="folder-open"></ichabod-icon>
      Open
    </ichabod-button>
    <ichabod-button>
      <ichabod-icon slot="start" name="device-floppy"></ichabod-icon>
      Save
    </ichabod-button>
    <ichabod-button>
      <ichabod-icon slot="start" name="printer"></ichabod-icon>
      Print
    </ichabod-button>
  </ichabod-button-group>
</ichabod-toolbar>
```