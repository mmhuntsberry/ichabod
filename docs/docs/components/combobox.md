---
title: Combobox
layout: component
---

Comboboxes implement the [ARIA APG combobox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) for roles and keyboard navigation, with enhanced screen reader announcements via ARIA live regions for improved context while navigating options.

```html {.example}
<ichabod-combobox
  label="Select a cat breed"
  description="Type to search or select from the list"
  placeholder="Search breeds"
  with-clear
>
  <ichabod-combobox-item value="persian">Persian</ichabod-combobox-item>
  <ichabod-combobox-item value="siamese">Siamese</ichabod-combobox-item>
  <ichabod-combobox-item value="tabby">Tabby</ichabod-combobox-item>
  <ichabod-combobox-item value="ragdoll">Ragdoll</ichabod-combobox-item>
  <ichabod-combobox-item value="bengal">Bengal</ichabod-combobox-item>
  <ichabod-combobox-item value="sphynx">Sphynx</ichabod-combobox-item>
  <ichabod-combobox-item value="calico">Calico</ichabod-combobox-item>
  <ichabod-combobox-item value="russian">Russian Blue</ichabod-combobox-item>
</ichabod-combobox>
```

## Examples

### Labels and descriptions

You can use the `label` and `description` attributes to provide plain text labels and descriptions for the combobox. If you want to provide HTML, use the `label` and `description` slots instead.

```html {.example}
<ichabod-combobox placeholder="Type to search">
  <span slot="label">Choose your <strong>purrfect</strong> companion</span>
  <span slot="description">
    Browse our available cats or <a href="https://example.com/" target="_blank">schedule a visit</a>.
  </span>
  <ichabod-combobox-item value="luna">Luna (Tabby, 2 years)</ichabod-combobox-item>
  <ichabod-combobox-item value="milo">Milo (Orange, 1 year)</ichabod-combobox-item>
  <ichabod-combobox-item value="bella">Bella (Calico, 3 years)</ichabod-combobox-item>
</ichabod-combobox>
```

### Providing options

Create combobox options by adding `<ichabod-combobox-item>` elements inside the combobox. Each item should have a `value` attribute that will be submitted with the form. If no value is provided, the text content is used.

```html {.example}
<ichabod-combobox label="Cat personalities" placeholder="Search personalities">
  <ichabod-combobox-item value="playful">Playful and Energetic</ichabod-combobox-item>
  <ichabod-combobox-item value="cuddly">Cuddly Lap Cat</ichabod-combobox-item>
  <ichabod-combobox-item value="independent">Independent Spirit</ichabod-combobox-item>
  <ichabod-combobox-item value="social">Social Butterfly</ichabod-combobox-item>
  <ichabod-combobox-item value="curious">Curious Explorer</ichabod-combobox-item>
</ichabod-combobox>
```

Combobox items can have structured content with icons and details.

```html {.example}
<ichabod-combobox label="Adoption status" placeholder="Filter by status" id="combobox__structured">
  <ichabod-combobox-item value="available">
    <ichabod-icon slot="icon" name="circle-check" variant="constructive"></ichabod-icon>
    <span>Available Now</span>
    <span slot="details">Ready for adoption</span>
  </ichabod-combobox-item>
  <ichabod-combobox-item value="pending">
    <ichabod-icon slot="icon" name="clock" variant="informative"></ichabod-icon>
    <span>Adoption Pending</span>
    <span slot="details">Application in review</span>
  </ichabod-combobox-item>
  <ichabod-combobox-item value="medical">
    <ichabod-icon slot="icon" name="heart" variant="critical"></ichabod-icon>
    <span>Medical Hold</span>
    <span slot="details">Recovering from treatment</span>
  </ichabod-combobox-item>
  <ichabod-combobox-item value="foster">
    <ichabod-icon slot="icon" name="home" variant="primary"></ichabod-icon>
    <span>Foster Only</span>
    <span slot="details">Temporary care needed</span>
  </ichabod-combobox-item>
</ichabod-combobox>

<style>
  #combobox__structured {
    ichabod-combobox-item {
      padding-block: 0.75rem;
    }
  }
</style>
```

:::warn
Avoid placing interactive elements such as buttons and links inside the combobox item, as this will hinder accessibility and can lead to unexpected behaviors.
:::

### Providing an initial value

Add the `selected` attribute to the combobox item you want to select initially. When using `multiple`, you can apply `selected` to more than one option.

```html {.example}
<ichabod-combobox label="Preferred feeding time" placeholder="Select a time">
  <ichabod-combobox-item value="morning">Morning (6-9 AM)</ichabod-combobox-item>
  <ichabod-combobox-item value="noon" selected>Noon (11 AM-1 PM)</ichabod-combobox-item>
  <ichabod-combobox-item value="evening">Evening (5-7 PM)</ichabod-combobox-item>
  <ichabod-combobox-item value="night">Night (8-10 PM)</ichabod-combobox-item>
</ichabod-combobox>
```

### Getting and setting the value

The combobox's value can be accessed and modified through JavaScript. For single selection, use the `value` property. For multiple selection, `value` will be an array.

```js
// Single selection
const combobox = document.querySelector('ichabod-combobox');
console.log(combobox.value); // "persian"
combobox.value = 'siamese';

// Multiple selection
const multiCombobox = document.querySelector('ichabod-combobox[multiple]');
console.log(multiCombobox.value); // ["persian", "siamese"]
multiCombobox.value = ['bengal', 'ragdoll'];
```

### Adding a clear button

Add the `with-clear` attribute to show a clear button when the combobox has a value. This allows users to quickly clear their selection.

```html {.example}
<ichabod-combobox 
  label="With clear button"
  placeholder="Select and then clear"
  with-clear
>
  <ichabod-combobox-item value="yes" selected>Yes, I want treats!</ichabod-combobox-item>
  <ichabod-combobox-item value="no">No treats needed</ichabod-combobox-item>
  <ichabod-combobox-item value="maybe">Maybe later</ichabod-combobox-item>
</ichabod-combobox>
```

### Multiple selection

Use the `multiple` attribute to enable multi-selection mode. Selected items appear as tags in the input area. Users can remove tags by clicking the × button or pressing Backspace.

```html {.example}
<ichabod-combobox
  label="Cat behaviors"
  description="Select all behaviors your cat exhibits"
  placeholder="Search behaviors"
  multiple
  with-clear
>
  <ichabod-combobox-item value="purring" selected>Purring</ichabod-combobox-item>
  <ichabod-combobox-item value="kneading">Kneading (Making Biscuits)</ichabod-combobox-item>
  <ichabod-combobox-item value="chirping" selected>Chirping at Birds</ichabod-combobox-item>
  <ichabod-combobox-item value="head-bunting">Head Bunting</ichabod-combobox-item>
  <ichabod-combobox-item value="slow-blinking">Slow Blinking</ichabod-combobox-item>
  <ichabod-combobox-item value="zoomies">Midnight Zoomies</ichabod-combobox-item>
  <ichabod-combobox-item value="bringing-gifts">Bringing "Gifts"</ichabod-combobox-item>
  <ichabod-combobox-item value="chattering">Teeth Chattering</ichabod-combobox-item>
</ichabod-combobox>
```

:::info
In multiple mode, the dropdown stays open after selecting an item, allowing users to quickly select multiple options. Press Escape or click outside to close the dropdown.
:::

### Start and end content

Use the `start` and `end` slots to add presentational icons or text. Avoid interactive elements such as buttons, links, etc. Works well with [`<ichabod-icon>`](/docs/components/icon) and `<svg>` elements.

```html {.example}
<ichabod-combobox name="breed" label="Cat breed" with-clear>
  <ichabod-icon slot="start" name="cat"></ichabod-icon>
  <ichabod-combobox-item value="persian">Persian</ichabod-combobox-item>
  <ichabod-combobox-item value="siamese">Siamese</ichabod-combobox-item>
  <ichabod-combobox-item value="tabby">Tabby</ichabod-combobox-item>
  <ichabod-combobox-item value="ragdoll">Ragdoll</ichabod-combobox-item>
</ichabod-combobox>

<br>

<ichabod-combobox name="toy" label="Cat toy" placeholder="Choose a toy" with-clear>
  <ichabod-icon slot="end" name="gift"></ichabod-icon>
  <ichabod-combobox-item value="feather-wand">Feather Wand</ichabod-combobox-item>
  <ichabod-combobox-item value="laser-pointer">Laser Pointer</ichabod-combobox-item>
  <ichabod-combobox-item value="catnip-mouse">Catnip Mouse</ichabod-combobox-item>
  <ichabod-combobox-item value="puzzle-feeder">Puzzle Feeder</ichabod-combobox-item>
</ichabod-combobox>

<br>

<ichabod-combobox name="vet-visit" label="Visit type" multiple with-clear>
  <ichabod-icon slot="start" name="cat"></ichabod-icon>
  <ichabod-icon slot="end" name="clipboard-heart"></ichabod-icon>
  <ichabod-combobox-item value="checkup">Annual Checkup</ichabod-combobox-item>
  <ichabod-combobox-item value="vaccination">Vaccination</ichabod-combobox-item>
  <ichabod-combobox-item value="dental">Dental Cleaning</ichabod-combobox-item>
  <ichabod-combobox-item value="grooming">Grooming</ichabod-combobox-item>
</ichabod-combobox>
```

### Filled and unstyled comboboxes

Use the `appearance` attribute to change the visual style of the combobox. Options are `normal` (default), `filled`, and `unstyled`.

```html {.example}
<ichabod-combobox 
  label="Normal appearance"
  appearance="normal"
  placeholder="Select one"
>
  <ichabod-combobox-item value="1">Fluffy</ichabod-combobox-item>
  <ichabod-combobox-item value="2">Sleek</ichabod-combobox-item>
  <ichabod-combobox-item value="3">Short-haired</ichabod-combobox-item>
</ichabod-combobox>

<br>

<ichabod-combobox 
  label="Filled appearance"
  appearance="filled"
  placeholder="Select one"
>
  <ichabod-combobox-item value="1">Fluffy</ichabod-combobox-item>
  <ichabod-combobox-item value="2">Sleek</ichabod-combobox-item>
  <ichabod-combobox-item value="3">Short-haired</ichabod-combobox-item>
</ichabod-combobox>

<br>

<ichabod-combobox 
  label="Unstyled appearance"
  appearance="unstyled"
  placeholder="Select one"
>
  <ichabod-combobox-item value="1">Fluffy</ichabod-combobox-item>
  <ichabod-combobox-item value="2">Sleek</ichabod-combobox-item>
  <ichabod-combobox-item value="3">Short-haired</ichabod-combobox-item>
</ichabod-combobox>
```

### Pill-shaped comboboxes

Add the `pill` attribute to give the combobox rounded edges.

```html {.example}
<ichabod-combobox 
  label="Cat's favorite treat"
  placeholder="Choose a treat"
  pill
  with-clear
>
  <ichabod-combobox-item value="salmon">Salmon Bites</ichabod-combobox-item>
  <ichabod-combobox-item value="chicken">Chicken Strips</ichabod-combobox-item>
  <ichabod-combobox-item value="tuna">Tuna Flakes</ichabod-combobox-item>
  <ichabod-combobox-item value="catnip">Catnip Cookies</ichabod-combobox-item>
  <ichabod-combobox-item value="cheese">Cheese Cubes</ichabod-combobox-item>
</ichabod-combobox>
```

When using `multiple`, tags become pill-shaped and the combobox will curve to wrap around them.

```html {.example}
<ichabod-combobox 
  label="Cat's daily activities"
  description="Select all that apply"
  placeholder="What does your cat enjoy?"
  pill
  multiple
  with-clear
>
  <ichabod-combobox-item value="window-watching" selected>Bird Watching</ichabod-combobox-item>
  <ichabod-combobox-item value="sunbathing" selected>Sunbathing</ichabod-combobox-item>
  <ichabod-combobox-item value="toy-hunting" selected>Toy Hunting</ichabod-combobox-item>
  <ichabod-combobox-item value="box-sitting" selected>Box Sitting</ichabod-combobox-item>
  <ichabod-combobox-item value="treat-begging" selected>Treat Begging</ichabod-combobox-item>
  <ichabod-combobox-item value="midnight-racing" selected>Midnight Racing</ichabod-combobox-item>
  <ichabod-combobox-item value="lap-napping" selected>Lap Napping</ichabod-combobox-item>
</ichabod-combobox>
```

### Changing the size

Use the `size` attribute to change the combobox's size. Available sizes are `xs`, `sm`, `md` (default), `lg`, and `xl`.

```html {.example}
<ichabod-select label="Select a size" value="xs" style="max-width: 18rem; margin-block-end: 2rem;">
  <option value="xs">Extra small</option>
  <option value="sm">Small</option>
  <option value="md">Medium</option>
  <option value="lg">Large</option>
  <option value="xl">Extra large</option>
</ichabod-select>

<ichabod-combobox 
  size="xs" 
  label="Cat coat pattern"
  description="Size changes dynamically based on selection above"
  placeholder="Search patterns"
  id="combobox__size"
  with-clear
>
  <ichabod-combobox-item value="solid">Solid Color</ichabod-combobox-item>
  <ichabod-combobox-item value="tabby">Tabby Stripes</ichabod-combobox-item>
  <ichabod-combobox-item value="calico">Calico</ichabod-combobox-item>
  <ichabod-combobox-item value="tortoiseshell">Tortoiseshell</ichabod-combobox-item>
  <ichabod-combobox-item value="tuxedo">Tuxedo</ichabod-combobox-item>
  <ichabod-combobox-item value="pointed">Pointed (Siamese)</ichabod-combobox-item>
</ichabod-combobox>

<script>
  const combobox = document.getElementById('combobox__size');
  const select = combobox.previousElementSibling;

  select.addEventListener('ichabod-change', () => {
    combobox.size = select.value;
  });  
</script>
```

### Disabling the combobox

Add the `disabled` attribute to disable the entire combobox.

```html {.example}
<ichabod-combobox 
  label="Grooming services" 
  description="Currently unavailable"
  placeholder="Service selection disabled"
  disabled
>
  <ichabod-combobox-item value="bath">Bath & Blow-dry</ichabod-combobox-item>
  <ichabod-combobox-item value="trim" selected>Nail Trim</ichabod-combobox-item>
  <ichabod-combobox-item value="full">Full Grooming</ichabod-combobox-item>
</ichabod-combobox>
```

### Disabling items

Add the `disabled` attribute to individual combobox items to make them non-selectable. Disabled items will still appear in search results but cannot be selected.

```html {.example}
<ichabod-combobox label="Veterinary services" placeholder="Select service">
  <ichabod-combobox-item value="checkup">Annual Checkup</ichabod-combobox-item>
  <ichabod-combobox-item value="vaccination">Vaccination</ichabod-combobox-item>
  <ichabod-combobox-item value="spay-neuter" disabled>Spay/Neuter (Fully booked)</ichabod-combobox-item>
  <ichabod-combobox-item value="dental">Dental Cleaning</ichabod-combobox-item>
  <ichabod-combobox-item value="emergency" disabled>Emergency Care (Call first)</ichabod-combobox-item>
</ichabod-combobox>
```

### Showing labels on the side

With the [`ichabod-side-label`](/docs/css-utilities/#showing-labels-on-the-side) utility, you can show labels on the side instead of on top of the combobox. You can control the width of the label by setting the `--label-width` custom property.

```html {.example}
<ichabod-combobox
  class="ichabod-side-label"
  style="--label-width: 12ch;"
  name="age" 
  label="Cat's age" 
  description="How old is your cat?"
  placeholder="Select age range"
>
  <ichabod-combobox-item value="kitten">Kitten (0-1 year)</ichabod-combobox-item>
  <ichabod-combobox-item value="young">Young (1-3 years)</ichabod-combobox-item>
  <ichabod-combobox-item value="adult">Adult (3-7 years)</ichabod-combobox-item>
  <ichabod-combobox-item value="senior">Senior (7+ years)</ichabod-combobox-item>
</ichabod-combobox>
<br>
<ichabod-combobox
  class="ichabod-side-label"
  style="--label-width: 12ch;"
  name="activity" 
  label="Activity level" 
  description="How active is your cat?"
  placeholder="Select activity"
>
  <ichabod-combobox-item value="low">Couch Potato</ichabod-combobox-item>
  <ichabod-combobox-item value="moderate">Moderately Active</ichabod-combobox-item>
  <ichabod-combobox-item value="high">Very Energetic</ichabod-combobox-item>
</ichabod-combobox>
```

### Validation

The `required` attribute can be used to enable validation using the [Constraint Validation API](https://developer.mozilla.org/en-US/docs/Web/HTML/Constraint_validation).

```html {.example}
<form action="about:blank" method="get" target="_blank">
  <ichabod-combobox 
    name="emergency-contact" 
    label="Emergency vet contact" 
    placeholder="Select a veterinarian"
    required
  >
    <ichabod-combobox-item value="dr-smith">Dr. Smith - City Animal Hospital</ichabod-combobox-item>
    <ichabod-combobox-item value="dr-jones">Dr. Jones - Pet Emergency Center</ichabod-combobox-item>
    <ichabod-combobox-item value="dr-brown">Dr. Brown - 24/7 Pet Care</ichabod-combobox-item>
  </ichabod-combobox>
  <br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
  <ichabod-button type="reset">Reset</ichabod-button>
</form>
```

### Using custom validation

Use the `setCustomValidity()` method to make the combobox invalid and show a custom error message on submit. This will override all other validation parameters. To clear the error, call the method with an empty string.

```html {.example}
<form action="about:blank" method="get" target="_blank" id="combobox__custom-validation">
  <ichabod-combobox 
    name="special-diet"
    label="Special dietary needs"
    description="This field demonstrates custom validation"
    placeholder="Select diet"
  >
    <ichabod-combobox-item value="regular">Regular Diet</ichabod-combobox-item>
    <ichabod-combobox-item value="grain-free">Grain-Free</ichabod-combobox-item>
    <ichabod-combobox-item value="prescription">Prescription Diet</ichabod-combobox-item>
  </ichabod-combobox>
  <br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
</form>

<script type="module">
  import { allDefined } from '/dist/ichabod.js';

  await allDefined();

  const form = document.getElementById('combobox__custom-validation');
  const combobox = form.querySelector('ichabod-combobox');

  combobox.setCustomValidity('Please consult with your vet first!');
  
  // Clear validation after user selects an option
  combobox.addEventListener('ichabod-change', () => {
    combobox.setCustomValidity('');
  });
</script>
```

### Styling validation

You can style valid and invalid comboboxes using the `:valid` and `:invalid` pseudo classes.

```html {.example}
<form action="about:blank" method="get" target="_blank" class="combobox__validation-pseudo">
  <ichabod-combobox 
    name="chip-id"
    label="Microchip ID"
    description="Required for registration"
    placeholder="Enter or select chip ID"
    required
  >
    <ichabod-combobox-item value="chip-12345">CHIP-12345</ichabod-combobox-item>
    <ichabod-combobox-item value="chip-67890">CHIP-67890</ichabod-combobox-item>
    <ichabod-combobox-item value="chip-24680">CHIP-24680</ichabod-combobox-item>
  </ichabod-combobox>
  <br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
  <ichabod-button type="reset">Reset</ichabod-button>
</form>

<style>
  .combobox__validation-pseudo {
    ichabod-combobox:valid {
      outline: solid 2px var(--ichabod-constructive-stroke-mid);
      outline-offset: .5rem;
    }

    ichabod-combobox:invalid {
      outline: solid 2px var(--ichabod-destructive-stroke-mid);
      outline-offset: .5rem;
    }
  }
</style>
```

However, these selectors will match even before the user has had a chance to interact with the form. More often than not, you'll want to use the `user-valid` and `user-invalid` custom states instead. This way, validation styles are only shown _after_ the user interacts with the form control or when the form is submitted.

```html {.example}
<form action="about:blank" method="get" target="_blank" class="combobox__validation-custom">
  <ichabod-combobox 
    name="insurance"
    label="Pet insurance provider"
    description="Select your insurance company"
    placeholder="Search providers"
    required
  >
    <ichabod-combobox-item value="pawguard-plus">PawGuard Plus</ichabod-combobox-item>
    <ichabod-combobox-item value="furry-shield">Furry Shield</ichabod-combobox-item>
    <ichabod-combobox-item value="petcare-prime">PetCare Prime</ichabod-combobox-item>
    <ichabod-combobox-item value="whiskers-wellness">Whiskers Wellness</ichabod-combobox-item>
  </ichabod-combobox>
  <br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
  <ichabod-button type="reset">Reset</ichabod-button>
</form>

<style>
  .combobox__validation-custom {
    ichabod-combobox:state(user-valid) {
      outline: solid 2px var(--ichabod-constructive-stroke-mid);
      outline-offset: .5rem;
    }

    ichabod-combobox:state(user-invalid) {
      outline: solid 2px var(--ichabod-destructive-stroke-mid);
      outline-offset: .5rem;
    }
  }
</style>
```
