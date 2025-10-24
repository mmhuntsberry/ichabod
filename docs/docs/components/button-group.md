---
title: Button Group
layout: component
---

```html {.example}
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
```

:::info
Button groups work really well in conjunction with the [toolbar component](/docs/components/toolbar).
:::

## Examples

### With dropdowns

You can nest [dropdowns](/docs/components/dropdown) inside button groups to give users additional options.

```html {.example}
<ichabod-button-group label="Options">
  <ichabod-button>
    <ichabod-icon slot="start" name="photo"></ichabod-icon>
    Details
  </ichabod-button>
  <ichabod-button>
    <ichabod-icon slot="start" name="message-circle"></ichabod-icon>
    Comments
  </ichabod-button>
  <ichabod-dropdown>
    <ichabod-button slot="trigger" with-caret>
      <ichabod-icon slot="start" name="download"></ichabod-icon>
      Download
    </ichabod-button>
    <ichabod-dropdown-item value="sm">Small <span slot="details">640&times;480</span></ichabod-dropdown-item>
    <ichabod-dropdown-item value="md">Medium <span slot="details">800&times;600</span></ichabod-dropdown-item>
    <ichabod-dropdown-item value="lg">Large <span slot="details">1280&times;1024</span></ichabod-dropdown-item>
    <ichabod-divider></ichabod-divider>
    <ichabod-dropdown-item value="og">Custom…</ichabod-dropdown-item>
  </ichabod-dropdown>  
</ichabod-button-group>
```

### Adding tooltips

You can add [tooltips](/docs/components/tooltip) to improve the user experience of your button groups.

```html {.example}
<ichabod-button-group label="Options">
  <ichabod-button icon-label="View image details" id="button-group__tooltip-image">
    <ichabod-icon name="photo"></ichabod-icon>
  </ichabod-button>
  <ichabod-button icon-label="Leave a comment" id="button-group__tooltip-comments">
    <ichabod-icon name="message-circle"></ichabod-icon>
  </ichabod-button>
  <ichabod-button icon-label="Save this image" id="button-group__tooltip-download">
    <ichabod-icon name="download"></ichabod-icon>
  </ichabod-button>
</ichabod-button-group>

<ichabod-tooltip for="button-group__tooltip-image">Details</ichabod-tooltip>
<ichabod-tooltip for="button-group__tooltip-comments">Comments</ichabod-tooltip>
<ichabod-tooltip for="button-group__tooltip-download">Download</ichabod-tooltip>
```

### Vertical button groups

To make a vertical button group, set the `orientation` attribute to `vertical`.

```html {.example}
<ichabod-button-group orientation="vertical" label="Options" style="max-width: 60px;">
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
```

### Making a split button

Create a split button by placing a [button](/docs/components/button) and a [dropdown](/docs/components/dropdown) inside a button group.

```html {.example}
<ichabod-button-group label="Options">
  <ichabod-button>
    <ichabod-icon name="share-2" slot="start"></ichabod-icon>
    Share
  </ichabod-button>
  <ichabod-dropdown placement="bottom-end">
    <ichabod-button slot="trigger" icon-label="Save options" with-caret></ichabod-button>
    <ichabod-dropdown-item value="cats">Share with cats</ichabod-dropdown-item>
    <ichabod-dropdown-item value="dogs" disabled>Share with dogs</ichabod-dropdown-item>
    <ichabod-divider></ichabod-divider>
    <ichabod-dropdown-item value="url">Copy URL</ichabod-dropdown-item>
    <ichabod-dropdown-item value="embed">Copy embed code</ichabod-dropdown-item>
  </ichabod-dropdown>  
</ichabod-button-group>
```
