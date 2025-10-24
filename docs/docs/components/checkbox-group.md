---
title: Checkbox Group
layout: component
---

You can use [checkboxes](/docs/components/checkbox) without grouping them but, when you want to apply a label and description to a group of related checkboxes, this component will come in handy.

You can also use checkbox groups with [toggle icons](/docs/components/toggle-icon) and [toggle tags](/docs/components/toggle-tag).

```html {.example}
<ichabod-checkbox-group label="Things for the cats" description="Select as few or as many as you'd like.">
  <ichabod-checkbox name="catnip">Catnip</ichabod-checkbox>
  <ichabod-checkbox name="food">Food</ichabod-checkbox>
  <ichabod-checkbox name="litter">Litter</ichabod-checkbox>
  <ichabod-checkbox name="treats">Treats</ichabod-checkbox>
</ichabod-checkbox-group>
```

## Examples

### Labels and descriptions

You can use the `label` and `description` attributes to provide plain text labels and descriptions for the checkbox group. If you want to provide HTML, use the `label` and `description` slots instead.

```html {.example}
<ichabod-checkbox-group label="Things for the cats">
  <span slot="description">
    For more information, <a href="https://example.com/" target="_blank">visit our website</a>.
  </span>
  <ichabod-checkbox name="catnip">Catnip</ichabod-checkbox>
  <ichabod-checkbox name="food">Food</ichabod-checkbox>
  <ichabod-checkbox name="litter">Litter</ichabod-checkbox>
  <ichabod-checkbox name="treats">Treats</ichabod-checkbox>
</ichabod-checkbox-group>
```

### Changing the orientation

To stack checkboxes on top of each other instead of side by side, set the `orientation` attribute to `vertical`.

```html {.example}
<ichabod-checkbox-group label="Places to hide" orientation="vertical">
  <ichabod-checkbox name="couch">Behind the couch</ichabod-checkbox>
  <ichabod-checkbox name="backyard">In the backyard</ichabod-checkbox>
  <ichabod-checkbox name="fridge">On top of the refrigerator</ichabod-checkbox>
  <ichabod-checkbox name="bed">Under the bed</ichabod-checkbox>
</ichabod-checkbox-group>
```

### Grouping switches

You can also group [switches](/docs/components/switch) in a checkbox group. For best results, avoid mixing checkboxes and switches in the same group.

```html {.example}
<ichabod-checkbox-group 
  label="Remote control kitty" 
  description="Toggle an option and watch your cat react instantly!"
>
  <ichabod-switch name="eating">Eating</ichabod-switch>
  <ichabod-switch name="hiding">Hiding</ichabod-switch>
  <ichabod-switch name="purring">Purring</ichabod-switch>
  <ichabod-switch name="sleeping">Sleeping</ichabod-switch>
</ichabod-checkbox-group>
```

### Adding a required indicator

Use the `required` attribute to show a required indicator in the checkbox group's label. This just adds a visual indicator. To perform validation, use the checkbox's `required` attribute and/or `setCustomValidity()` method.

```html {.example}
<form action="about:blank" method="get" target="_blank" id="checkbox-group__required">
  <ichabod-checkbox-group 
    label="Things for the cats" 
    description="Please select at least two items."
    required 
  >
    <ichabod-checkbox name="catnip">Catnip</ichabod-checkbox>
    <ichabod-checkbox name="food">Food</ichabod-checkbox>
    <ichabod-checkbox name="litter">Litter</ichabod-checkbox>
    <ichabod-checkbox name="treats">Treats</ichabod-checkbox>
  </ichabod-checkbox-group>
  <br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
</form>

<script type="module">
  import { allDefined } from '/dist/ichabod.js';

  await allDefined();

  const form = document.getElementById('checkbox-group__required');
  const checkboxes = form.querySelectorAll('ichabod-checkbox');
  const firstCheckbox = checkboxes[0];
  const validationMessage = 'Select at least two items before continuing.';

  firstCheckbox.setCustomValidity(validationMessage);

  // Listen for checkboxes to be checked
  form.addEventListener('ichabod-input', () => {
    const numChecked = [...checkboxes].filter(checkbox => checkbox.checked).length;

    // If less than two are checked, set the custom validation message. Otherwise, remove it.
    if (numChecked < 2) {
      firstCheckbox.setCustomValidity(validationMessage);
    } else {
      firstCheckbox.setCustomValidity('');
    }    
  });
</script>
```
