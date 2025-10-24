---
title: Checkbox
layout: component
---

```html {.example}
<ichabod-checkbox name="feed" value="yes">I will feed the cats</ichabod-checkbox>
```

## Examples

### Checked initially

Add the `checked` attribute to check the checkbox initially.

```html {.example}
<ichabod-checkbox name="feed" value="yes" checked>I will feed the cats</ichabod-checkbox>
```

### Filled checkboxes

Set the `appearance` attribute to `filled` to change the checkbox's appearance.

```html {.example}
<ichabod-checkbox appearance="filled">Filled checkbox</ichabod-checkbox>
```

### Changing the size

Use the `size` attribute to change the checkbox's size.

```html {.example}
<ichabod-checkbox size="xs">Extra small</ichabod-checkbox><br>
<ichabod-checkbox size="sm">Small</ichabod-checkbox><br>
<ichabod-checkbox size="md">Medium</ichabod-checkbox><br>
<ichabod-checkbox size="lg">Large</ichabod-checkbox><br>
<ichabod-checkbox size="xl">Extra large</ichabod-checkbox>
```

### Indeterminate

Use the `indeterminate` attribute to put the checkbox in an indeterminate state. This can be used to show a mixed selection in a group of "child" checkboxes.

```html {.example}
<ichabod-checkbox indeterminate>Indeterminate</ichabod-checkbox>
```

### Disabling

Use the `disabled` attribute to disable the checkbox.

```html {.example}
<ichabod-checkbox disabled>Unchecked and disabled</ichabod-checkbox><br>
<ichabod-checkbox checked disabled>Checked and disabled</ichabod-checkbox><br>
<ichabod-checkbox indeterminate disabled>Indeterminate and disabled</ichabod-checkbox>
```

### Validation

The `required` attribute can be applied to enable validation using the [Constraint Validation API](https://developer.mozilla.org/en-US/docs/Web/HTML/Constraint_validation). This will prevent form submission until the checkbox is checked.

```html {.example}
<form action="about:blank" method="get" target="_blank">
  <ichabod-checkbox name="feed" value="yes" required>I will feed the cats</ichabod-checkbox>
  <br><br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
  <ichabod-button type="reset">Reset</ichabod-button>
</form>
```

### Using custom validation

Use the `setCustomValidity()` method to make the checkbox invalid and show a custom error message on submit. This will override all other validation parameters. To clear the error, remove the attribute or set it to an empty string.

```html {.example}
<form action="about:blank" method="get" target="_blank" id="checkbox__custom-validation">
  <ichabod-checkbox name="feed" value="yes" required>I will feed the cats</ichabod-checkbox>
  <br><br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
  <ichabod-button type="reset">Reset</ichabod-button>
</form>

<script type="module">
  import { allDefined } from '/dist/ichabod.js';

  await allDefined();

  const form = document.getElementById('checkbox__custom-validation');
  const checkbox = form.querySelector('ichabod-checkbox');

  checkbox.setCustomValidity('Not so fast, bubba!');
</script>
```

### Styling validation

You can style valid and invalid checkboxes using the `:valid` and `:invalid` pseudo classes.

```html {.example}
<form action="about:blank" method="get" target="_blank" class="checkbox__validation-pseudo">
  <ichabod-checkbox name="feed" value="yes" required>I will feed the cats</ichabod-checkbox>
  <br><br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
  <ichabod-button type="reset">Reset</ichabod-button>
</form>

<style>
  .checkbox__validation-pseudo {
    ichabod-checkbox:valid {
      outline: solid 2px var(--ichabod-constructive-stroke-mid);
      outline-offset: .5rem;
    }

    ichabod-checkbox:invalid {
      outline: solid 2px var(--ichabod-destructive-stroke-mid);
      outline-offset: .5rem;
    }
  }
</style>
```

However, these selectors will match even before the user has had a chance to fill out the form. More often than not, you'll want to use the `user-valid` and `user-invalid` [custom states](#custom-states) instead. This way, validation styles are only shown _after_ the user interacts with the form control or when the form is submitted.

```html {.example}
<form action="about:blank" method="get" target="_blank" class="checkbox__validation-custom">
  <ichabod-checkbox name="feed" value="yes" required>I will feed the cats</ichabod-checkbox>
  <br><br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
  <ichabod-button type="reset">Reset</ichabod-button>
</form>

<style>
  .checkbox__validation-custom {
    ichabod-checkbox:state(user-valid) {
      outline: solid 2px var(--ichabod-constructive-stroke-mid);
      outline-offset: .5rem;
    }

    ichabod-checkbox:state(user-invalid) {
      outline: solid 2px var(--ichabod-destructive-stroke-mid);
      outline-offset: .5rem;
    }
  }
</style>
```

### Styling checkboxes

Checkboxes come with a simple, minimal appearance. Feel free to customize them with your own styles. Here's a quick way to turn a checkbox into a selectable tile.

```html {.example .flex-row}
<ichabod-checkbox checked class="checkbox__tile">
  <ichabod-icon name="ball-basketball"></ichabod-icon>
  <span>Basketball</span>
</ichabod-checkbox>

<ichabod-checkbox class="checkbox__tile">
  <ichabod-icon name="ball-american-football"></ichabod-icon>
  <span>Football</span>
</ichabod-checkbox>

<ichabod-checkbox class="checkbox__tile">
  <ichabod-icon name="ping-pong"></ichabod-icon>
  <span>Ping-pong</span>
</ichabod-checkbox>

<style>
  .checkbox__tile {
    position: relative;
    border: solid 1px var(--ichabod-neutral-stroke-soft);
    border-radius: var(--ichabod-border-radius-md);
    box-shadow: var(--ichabod-shadow-softer);

    &::part(label) {
      display: flex;
      flex-direction: column;
      gap: .5rem;
      padding: 2rem 1.5rem .5rem 1.5rem;
    }

    &::part(visual-box) {
      position: absolute;
      top: 0.5rem;
      left: 0.5rem;
    }

    ichabod-icon {
      font-size: 4rem;
      stroke-width: .75px;
    }

    span {
      font-size: .875rem;
      color: var(--ichabod-primary-text-on-soft);
    }

    &:state(checked) {
      background-color: var(--ichabod-primary-fill-softer);
      border-color: var(--ichabod-primary-stroke-mid);
    }
  }
</style>
```

```html {.example .flex-row}
<ichabod-checkbox checked class="checkbox__image">
  <img draggable="false" src="https://images.unsplash.com/photo-1620196244888-d31ff5bbf163?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="A gray kitten plays with a blue toy mouse">
</ichabod-checkbox>

<ichabod-checkbox class="checkbox__image">
  <img draggable="false" src="https://images.unsplash.com/photo-1597239351814-a5f03b4663c0?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="A gray kitten practices prowling on a brown floor">
</ichabod-checkbox>

<ichabod-checkbox class="checkbox__image">
  <img draggable="false" src="https://images.unsplash.com/photo-1503844281047-cf42eade5ca5?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="A gray kitten looks at the camera from behind a tree">
</ichabod-checkbox>

<style>
  .checkbox__image {
    isolation: isolate;
    position: relative;
    
    img {
      display: block;
      width: 150px;
      height: 150px;
      object-fit: cover;
      border-radius: .25rem;
    }

    &::part(visual-box) {
      position: absolute;
      bottom: .5rem;
      left: .5rem;
      width: 1.5rem;
      height: 1.5rem;
      border: none;
      background-color: color-mix(in oklab, black, transparent 50%);
    }

    &:state(checked)::part(visual-box) {
      background-color: var(--ichabod-primary-fill-mid);
    }

    &::part(check-icon) {
      scale: .75;
    }
  }
</style>
```

:::warn
It's not recommended to hide the checkbox unless your styles make it very clear to users that the control is checkable.
:::