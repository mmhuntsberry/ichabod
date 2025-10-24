---
title: Hotkey
layout: component
---

```html {.example}
<ichabod-hotkey keys="$cmdctrl K"></ichabod-hotkey>
```

## Examples

### Basic usage

Set the `key` attribute to a string containing the space-separated keys you want to display in the hotkey. Do not include [delimiters](#customizing-the-delimiter), as they will be added automatically.

You can use any of the following keywords to show platform-specific keys.

| Keyword      | Mac | Others    |
|--------------|-----|-----------|
| `$command`   | ⌘   |           |
| `$cmdctrl`   | ⌘   | Ctrl      |
| `$control`   | ⌃   | Ctrl      |
| `$option`    | ⌥   | Alt       |
| `$shift`     | ⇧   | Shift     |
| `$escape`    | Esc | Esc       |
| `$enter`     | ↩   | ↩         |
| `$backspace` | ⌫   | ⌫         |
| `$delete`    | ⌦   | ⌦         |
| `$tab`       | ⇥   | ⇥         |
| `$up`        | ↑   | ↑         |
| `$down`      | ↓   | ↓         |
| `$left`      | ←   | ←         |
| `$right`     | →   | →         |

```html {.example}
<ichabod-hotkey keys="$option $command B"></ichabod-hotkey>
```

:::info
Note that `$command` doesn't output anything on non-Mac devices. When command and control are interchangeable, you can use `$cmdctrl` to show command on Mac and control on other platforms.
:::

### Platform-specific shortcuts

To show platform-specific hotkeys, use the `windows`, `mac`, and `linux` attributes. These will override the `keys` attribute, but only on the respective platforms.

```html {.example}
<ichabod-hotkey
  keys="$control $shift A"
  mac="$shift $command A"
></ichabod-hotkey>
```

### Adding a label

By default, screen readers will announce the hotkey text as-is. To set a custom label for assistive devices, use the `label` attribute.

```html {.example}
<ichabod-hotkey
  label="Press command or control + Q to quit"
  keys="$cmdctrl Q"
></ichabod-hotkey>
```

### Setting the platform

Use the `platform` attribute to show hotkeys for a specific platform, regardless of the user's operating system. The default value is `auto`, which will attempt to automatically detect the user's operating system.

```html {.example}
<div id="hotkeys__platform">
  <p>
    <ichabod-hotkey 
      platform="mac"
      mac="$shift $command M"
      windows="$control $shift W"
      linux="$control $shift L"
    ></ichabod-hotkey>
  </p>

  <ichabod-radio label="Platform" value="mac">
    <ichabod-radio-item value="mac">Mac</ichabod-radio-item>
    <ichabod-radio-item value="windows">Windows</ichabod-radio-item>
    <ichabod-radio-item value="linux">Linux</ichabod-radio-item>
  </ichabod-radio>
</div>

<script>
  const container = document.getElementById('hotkeys__platform');
  const hotkey = container.querySelector('ichabod-hotkey');
  const radio = container.querySelector('ichabod-radio');

  // Update the platform
  radio.addEventListener('ichabod-input', () => {
    hotkey.platform = radio.value;
  });
</script>
```

### Customizing the delimiter

By default, the delimiter is automatically determined by the platform (no character for Mac and "+" for others). To change it, set the `delimiter` attribute to the character you want to insert between each key.

```html {.example}
<ichabod-hotkey 
  keys="$cmdctrl $shift A" 
  delimiter="·"
></ichabod-hotkey>
```

### Changing the appearance

By default, the keyboard hotkey is styled with `<kbd>` styles. Set the `appearance` attribute to `unstyled` to make it look like plain text.

```html {.example}
Press 
<ichabod-hotkey 
  keys="$cmdctrl K"
  appearance="unstyled"
></ichabod-hotkey>
to search.
```

### Styling keys and keywords

Use the `key` and `keyword` parts to change the styles of individual characters.

```html {.example}
Press 
<ichabod-hotkey 
  keys="$cmdctrl K"
  id="hotkeys__styling"
></ichabod-hotkey>
to search.

<style>
  ichabod-hotkey#hotkeys__styling {
    &::part(keyword) {
      color: dodgerblue;
    }

    &::part(key) {
      color: deeppink;
    }
  }
</style>
```