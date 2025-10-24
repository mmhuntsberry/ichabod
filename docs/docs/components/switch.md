---
title: Switch
layout: component
---

```html {.example}
<ichabod-switch name="mode" value="kitten">Kitten mode</ichabod-switch>
```

## Examples

### Checked initially

Add the `checked` attribute to check the switch initially.

```html {.example}
<ichabod-switch name="mode" value="kitten" checked>Kitten mode</ichabod-switch>
```

## Adding inner labels

Use the `on` and `off` slots to show inner labels or icons that align with the switch's checked state. Space is very limited, so make sure the labels are short enough to fit.

```html {.example .flex-col}
<ichabod-switch name="mode" value="kitten">
  Kitten mode
  <span slot="on-label">on</span>
  <span slot="off-label">off</span>
</ichabod-switch>

<ichabod-switch name="mode" value="kitten">
  Kitten mode
  <ichabod-icon slot="on-label" name="check" label="On"></ichabod-icon>
  <ichabod-icon slot="off-label" name="x" label="Off"></ichabod-icon>
</ichabod-switch>
```

### Changing the size

Use the `size` attribute to change the text field's size.

```html {.example .flex-col}
<ichabod-switch size="xs">Extra small</ichabod-switch>
<ichabod-switch size="sm">Small</ichabod-switch>
<ichabod-switch size="md">Medium</ichabod-switch>
<ichabod-switch size="lg">Large</ichabod-switch>
<ichabod-switch size="xl">Extra large</ichabod-switch>
```

### Disabling

Use the `disabled` attribute to disable the switch.

```html {.example .flex-col}
<ichabod-switch disabled>Unchecked and disabled</ichabod-switch><br>
<ichabod-switch checked disabled>Checked and disabled</ichabod-switch>
```

### Validation

The `required` attribute can be applied to enable validation using the [Constraint Validation API](https://developer.mozilla.org/en-US/docs/Web/HTML/Constraint_validation). This will prevent form submission until the switch is checked.

```html {.example}
<form action="about:blank" method="get" target="_blank">
  <ichabod-switch name="sleep" value="zzz" required>Sleep mode</ichabod-switch>
  <br><br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
  <ichabod-button type="reset">Reset</ichabod-button>
</form>
```

### Using custom validation

Use the `setCustomValidity()` method to make the switch invalid and show a custom error message on submit. This will override all other validation parameters. To clear the error, remove the attribute or set it to an empty string.

```html {.example}
<form action="about:blank" method="get" target="_blank" id="switch__custom-validation">
  <ichabod-switch name="sleep" value="zzz" required>Sleep mode</ichabod-switch>
  <br><br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
  <ichabod-button type="reset">Reset</ichabod-button>
</form>

<script type="module">
  import { allDefined } from '/dist/ichabod.js';

  await allDefined();

  const form = document.getElementById('switch__custom-validation');
  const toggle = form.querySelector('ichabod-switch');

  toggle.setCustomValidity('Have you taken a nap first?');
</script>
```

### Styling validation

You can style valid and invalid switches using the `:valid` and `:invalid` pseudo classes.

```html {.example}
<form action="about:blank" method="get" target="_blank" class="switch__validation-pseudo">
  <ichabod-switch name="sleep" value="zzz" required>Sleep mode</ichabod-switch>
  <br><br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
  <ichabod-button type="reset">Reset</ichabod-button>
</form>

<style>
  .switch__validation-pseudo {
    ichabod-switch:valid {
      outline: solid 2px var(--ichabod-constructive-stroke-mid);
      outline-offset: .5rem;
    }

    ichabod-switch:invalid {
      outline: solid 2px var(--ichabod-destructive-stroke-mid);
      outline-offset: .5rem;
    }
  }
</style>
```

However, these selectors will match even before the user has had a chance to fill out the form. More often than not, you'll want to use the `user-valid` and `user-invalid` [custom states](#custom-states) instead. This way, validation styles are only shown _after_ the user interacts with the form control or when the form is submitted.

```html {.example}
<form action="about:blank" method="get" target="_blank" class="switch__validation-custom">
  <ichabod-switch name="sleep" value="zzz" required>Sleep mode</ichabod-switch>
  <br><br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
  <ichabod-button type="reset">Reset</ichabod-button>
</form>

<style>
  .switch__validation-custom {
    ichabod-switch:state(user-valid) {
      outline: solid 2px var(--ichabod-constructive-stroke-mid);
      outline-offset: .5rem;
    }

    ichabod-switch:state(user-invalid) {
      outline: solid 2px var(--ichabod-destructive-stroke-mid);
      outline-offset: .5rem;
    }
  }
</style>
```
