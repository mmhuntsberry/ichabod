---
title: Toggle Icon
layout: component
---

Toggle icons can be used just like [checkboxes](/docs/components/checkbox) and [switches](/docs/components/switch) to turn features on and off. You can listen for state changes with the `ichabod-input` event and submit them with forms by adding `name` and `value` attributes.

Assistive devices will recognize toggle icons as [toggle buttons](https://www.w3.org/WAI/ARIA/apg/patterns/button/). The default icon is a star, but you can customize it with [any icon you want](#custom-icons).

```html {.example .flex-row}
<ichabod-toggle-icon 
  label="Star this"
  effect="fade"
></ichabod-toggle-icon>

<ichabod-toggle-icon 
  label="Save to favorites"
  effect="scale"
  style="--checked-color: crimson;"
>
  <ichabod-icon slot="unchecked" name="heart" family="outline"></ichabod-icon>
  <ichabod-icon slot="checked" name="heart" family="filled"></ichabod-icon>
</ichabod-toggle-icon>

<ichabod-toggle-icon 
  label="Like this post"
  effect="flip-x"
  style="--checked-color: dodgerblue;"
>
  <ichabod-icon slot="unchecked" name="thumb-up" family="outline"></ichabod-icon>
  <ichabod-icon slot="checked" name="thumb-up" family="filled"></ichabod-icon>
</ichabod-toggle-icon>

<ichabod-toggle-icon 
  label="Play / pause"
  effect="scale"
  style="
    --checked-color: var(--ichabod-neutral-fill-mid); 
    --unchecked-color: var(--ichabod-neutral-fill-mid);
  "
>
  <ichabod-icon slot="unchecked" name="player-pause" family="filled"></ichabod-icon>
  <ichabod-icon slot="checked" name="player-play" family="filled"></ichabod-icon>
</ichabod-toggle-icon>
```

## Examples

### Checked initially

Add the `checked` attribute to check the toggle icon initially.

```html {.example}
<ichabod-toggle-icon 
  label="Star this"
  name="favorite" 
  value="1" 
  checked
></ichabod-toggle-icon>
```

### Custom icons

Place a [`<ichabod-icon>`](/docs/components/icon) into the default slot to show a custom unchecked state. Place one into the `checked` slot to show a custom checked state.

You can use any icon you want for each state, but `outline` for unchecked icons and `filled` for checked icons usually work best. Use the `--unchecked-color` and `--checked-color` custom properties to change colors.

```html {.example}
<ichabod-toggle-icon 
  label="Save to favorites"
  style="--checked-color: crimson;"
>
  <ichabod-icon slot="unchecked" name="heart" family="outline"></ichabod-icon>
  <ichabod-icon slot="checked" name="heart" family="filled"></ichabod-icon>
</ichabod-toggle-icon>

<ichabod-toggle-icon 
  label="Like this post"
  style="--checked-color: dodgerblue;"
>
  <ichabod-icon slot="unchecked" name="thumb-up" family="outline"></ichabod-icon>
  <ichabod-icon slot="checked" name="thumb-up" family="filled"></ichabod-icon>
</ichabod-toggle-icon>

<ichabod-toggle-icon 
  label="Enable filter" 
  style="--checked-color: blueviolet;"
>
  <ichabod-icon slot="unchecked" name="filter" family="outline"></ichabod-icon>
  <ichabod-icon slot="checked" name="filter" family="filled"></ichabod-icon>
</ichabod-toggle-icon>
```

### Changing the effect

Set the `effect` attribute to change the toggle icon's animation. This works great with custom icons.

```html {.example}
<ichabod-toggle-icon 
  label="Star this"
  effect="fade"
></ichabod-toggle-icon>

<ichabod-toggle-icon 
  label="Love this"
  effect="scale" 
  style="--checked-color: crimson;"
>
  <ichabod-icon slot="unchecked" name="heart" family="outline"></ichabod-icon>
  <ichabod-icon slot="checked" name="heart" family="filled"></ichabod-icon>
</ichabod-toggle-icon>

<ichabod-toggle-icon 
  label="Mark as complete"
  effect="flip-x" 
  style="--checked-color: cadetblue;"
>
  <ichabod-icon slot="unchecked" name="clipboard" family="outline"></ichabod-icon>
  <ichabod-icon slot="checked" name="clipboard-check" family="filled"></ichabod-icon>
</ichabod-toggle-icon>

<ichabod-toggle-icon 
  label="Secure this"
  effect="flip-y" 
  style="--checked-color: forestgreen;"
>
  <ichabod-icon slot="unchecked" name="shield" family="outline"></ichabod-icon>
  <ichabod-icon slot="checked" name="shield-check" family="filled"></ichabod-icon>
</ichabod-toggle-icon>

<ichabod-toggle-icon 
  label="Ship this"
  effect="translate-x" 
  style="--checked-color: blueviolet;"
>
  <ichabod-icon slot="unchecked" name="truck" family="outline"></ichabod-icon>
  <ichabod-icon slot="checked" name="truck" family="filled"></ichabod-icon>
</ichabod-toggle-icon>

<ichabod-toggle-icon 
  label="Enable reader mode"
  effect="translate-y" 
  style="--checked-color: dodgerblue;"
>
  <ichabod-icon slot="unchecked" name="eyeglass" family="outline"></ichabod-icon>
  <ichabod-icon slot="checked" name="eyeglass" family="filled"></ichabod-icon>
</ichabod-toggle-icon>
```

### Sizes

Use the `size` attribute to change the size of the toggle icon.

```html {.example}
<ichabod-toggle-icon size="xs"></ichabod-toggle-icon>
<ichabod-toggle-icon size="sm"></ichabod-toggle-icon>
<ichabod-toggle-icon size="md"></ichabod-toggle-icon>
<ichabod-toggle-icon size="lg"></ichabod-toggle-icon>
<ichabod-toggle-icon size="xl"></ichabod-toggle-icon>
```

### Disabling

Use the `disabled` attribute to disable the toggle icon.

```html {.example}
<ichabod-toggle-icon disabled></ichabod-toggle-icon>
<ichabod-toggle-icon checked disabled></ichabod-toggle-icon>
```

### Validation

The `required` attribute can be applied to enable validation using the [Constraint Validation API](https://developer.mozilla.org/en-US/docs/Web/HTML/Constraint_validation). This will prevent form submission until the toggle icon is checked.

```html {.example}
<form action="about:blank" method="get" target="_blank">
  <ichabod-toggle-icon 
    label="Star this"
    name="star" 
    value="1" 
    required
  ></ichabod-toggle-icon>
  <br><br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
  <ichabod-button type="reset">Reset</ichabod-button>
</form>
```

### Using custom validation

Use the `setCustomValidity()` method to make the toggle icon invalid and show a custom error message on submit. This will override all other validation parameters. To clear the error, remove the attribute or set it to an empty string.

```html {.example}
<form action="about:blank" method="get" target="_blank" id="toggle__custom-validation">
  <ichabod-toggle-icon 
    label="Star this"
    name="star" 
    value="1" 
    required
  ></ichabod-toggle-icon>
  <br><br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
  <ichabod-button type="reset">Reset</ichabod-button>
</form>

<script type="module">
  import { allDefined } from '/dist/ichabod.js';

  await allDefined();

  const form = document.getElementById('toggle__custom-validation');
  const toggleIcon = form.querySelector('ichabod-toggle-icon');

  toggleIcon.setCustomValidity('Not so fast, bubba!');
</script>
```

### Styling validation

You can style valid and invalid toggle icons using the `:valid` and `:invalid` pseudo classes.

```html {.example}
<form action="about:blank" method="get" target="_blank" class="toggle__validation-pseudo">
  <ichabod-toggle-icon 
    label="Star this"
    name="star" 
    value="1" 
    required
  ></ichabod-toggle-icon>
  <br><br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
  <ichabod-button type="reset">Reset</ichabod-button>
</form>

<style>
  .toggle__validation-pseudo {
    ichabod-toggle-icon:valid {
      outline: solid 2px var(--ichabod-constructive-stroke-mid);
      outline-offset: .5rem;
    }

    ichabod-toggle-icon:invalid {
      outline: solid 2px var(--ichabod-destructive-stroke-mid);
      outline-offset: .5rem;
    }
  }
</style>
```

However, these selectors will match even before the user has had a chance to fill out the form. More often than not, you'll want to use the `user-valid` and `user-invalid` [custom states](#custom-states) instead. This way, validation styles are only shown _after_ the user interacts with the form control or when the form is submitted.

```html {.example}
<form action="about:blank" method="get" target="_blank" class="toggle__validation-custom">
  <ichabod-toggle-icon 
    label="Star this"
    name="star" 
    value="1" 
    required
  ></ichabod-toggle-icon>
  <br><br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
  <ichabod-button type="reset">Reset</ichabod-button>
</form>

<style>
  .toggle__validation-custom {
    ichabod-toggle-icon:state(user-valid) {
      outline: solid 2px var(--ichabod-constructive-stroke-mid);
      outline-offset: .5rem;
    }

    ichabod-toggle-icon:state(user-invalid) {
      outline: solid 2px var(--ichabod-destructive-stroke-mid);
      outline-offset: .5rem;
    }
  }
</style>
```