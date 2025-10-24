---
title: Listbox
layout: component
---

Listboxes follow the [ARIA APG listbox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/) for accessibility. The listbox is labeled for assistive devices and listbox items are announced as options. To function more like native listboxes, the alternate selection model is used for keyboard interaction.

```html {.example}
<ichabod-listbox label="Our kittens" description="Select your new friends." multiple>
  <ichabod-listbox-item value="1">Bella</ichabod-listbox-item>
  <ichabod-listbox-item value="2">Luna</ichabod-listbox-item>
  <ichabod-listbox-item value="3">Meowy McGee</ichabod-listbox-item>
  <ichabod-listbox-item value="4">Milo</ichabod-listbox-item>
  <ichabod-listbox-item value="5">Mittens</ichabod-listbox-item>
  <ichabod-listbox-item value="6">Oliver</ichabod-listbox-item>
  <ichabod-listbox-item value="7">Pepper</ichabod-listbox-item>
  <ichabod-listbox-item value="8">Shadow</ichabod-listbox-item>
  <ichabod-listbox-item value="9">Simba</ichabod-listbox-item>
  <ichabod-listbox-item value="10">Whiskers</ichabod-listbox-item>
</ichabod-listbox>
```

## Examples

### Labels and descriptions

You can use the `label` and `description` attributes to provide plain text labels and descriptions for the listbox. If you want to provide HTML, use the `label` and `description` slots instead.

```html {.example}
<ichabod-listbox>
  <span slot="label">Feline <strong>Friends</strong></span>
  <span slot="description">
    For adoption information, <a href="https://example.com/" target="_blank">visit our cat sanctuary</a>.
  </span>
  <ichabod-listbox-item value="1">Whiskers (3 years old)</ichabod-listbox-item>
  <ichabod-listbox-item value="2">Mittens (2 years old)</ichabod-listbox-item>
  <ichabod-listbox-item value="3">Shadow (5 years old)</ichabod-listbox-item>
</ichabod-listbox>
```

### Providing options

Create listbox options by adding `<ichabod-listbox-item>` elements inside the listbox. Each item should have a `value` attribute that will be submitted with the form.

```html {.example}
<ichabod-listbox label="Favorite Cat Toys">
  <ichabod-listbox-item value="feather">Feather Wand</ichabod-listbox-item>
  <ichabod-listbox-item value="laser">Laser Pointer</ichabod-listbox-item>
  <ichabod-listbox-item value="catnip">Catnip Mouse</ichabod-listbox-item>
  <ichabod-listbox-item value="tunnel">Crinkle Tunnel</ichabod-listbox-item>
  <ichabod-listbox-item value="box">Cardboard Box</ichabod-listbox-item>
</ichabod-listbox>
```

Listbox items can have structured content, too.

```html {.example}
<ichabod-listbox label="Favorite Cat Toys" id="listbox__options">
  <ichabod-listbox-item value="feather">
    <h4>Feather Wand</h4>
    <small aria-hidden="true">Interactive toy that mimics bird movements</small>
  </ichabod-listbox-item>
  <ichabod-listbox-item value="laser">
    <h4>Laser Pointer</h4>
    <small aria-hidden="true">Creates a moving red dot for cats to chase</small>
  </ichabod-listbox-item>
  <ichabod-listbox-item value="catnip">
    <h4>Catnip Mouse</h4>
    <small aria-hidden="true">Soft toy filled with enticing catnip</small>
  </ichabod-listbox-item>
  <ichabod-listbox-item value="tunnel">
    <h4>Crinkle Tunnel</h4>
    <small aria-hidden="true">Collapsible tunnel with crinkly material cats love</small>
  </ichabod-listbox-item>
  <ichabod-listbox-item value="box">
    <h4>Cardboard Box</h4>
    <small aria-hidden="true">Simple but beloved hiding spot for feline friends</small>
  </ichabod-listbox-item>
</ichabod-listbox>

<style>
  #listbox__options {
    &::part(listbox) {
      height: auto; 
    }

    h4 {
      font-size: 1.125rem;
      font-weight: var(--ichabod-font-weight-semibold);
      line-height: 1.4;
      margin-block: 0;
    }

    ichabod-listbox-item:state(selected) small {
      color: var(--ichabod-primary-text-on-soft);
    }
  }
</style>
```

:::warn
Avoid placing interactive elements such as buttons and links inside the listbox item, as this will hinder accessibility and can lead to unexpected behaviors.
:::
  
### Providing an initial value

Add the `selected` attribute to the listbox item you want to select initially. When using `multiple`, you can apply `selected` to more than one option.

```html {.example}
<ichabod-listbox label="Favorite Nap Location">
  <ichabod-listbox-item value="windowsill">Sunny Windowsill</ichabod-listbox-item>
  <ichabod-listbox-item value="lap" selected>Human's Lap</ichabod-listbox-item>
  <ichabod-listbox-item value="bed">Middle of the Bed</ichabod-listbox-item>
  <ichabod-listbox-item value="keyboard">Computer Keyboard</ichabod-listbox-item>
</ichabod-listbox>
```

### Getting and setting the selection

Listboxes provide several properties for interacting with their selection state programmatically. Use the `value` property for getting/setting a single value. Use the `selectedValues` property for multiple values. If you need to get or set a list of selected [`<ichabod-listbox-item>`](/docs/components/listbox-item) elements, use the `selectedItems` property.

#### Getting the selection

Use `value` to get a single value. To get all selected values, use `selectedValues`. If you need to get an array of DOM elements, use `selectedItems`.

```js
// Get the first selected value
const value = listbox.value;

// Get an array of all selected values
const values = listbox.selectedValues;

// Get an array of all selected listbox item elements
const items = listbox.selectedItems;
```

#### Setting the selection

Use `value` to set a single value. To set multiple values, use `selectedValues`. If you need to get or set the selection via DOM elements, use `selectedItems`.

```js
// Set a single value
listbox.value = 'a';

// Set multiple values
listbox.selectedValues = ['a', 'b', 'c'];

// Set using DOM elements
const itemA = document.querySelector('ichabod-listbox-item#a');
const itemB = document.querySelector('ichabod-listbox-item#b');
const itemC = document.querySelector('ichabod-listbox-item#c');

listbox.selectedItems = [itemA, itemB, itemC];
```

#### Convenience methods

Use `selectAll()` and `deselectAll()` as a quick way to select all or no items.

```js
// Select all items
listbox.selectAll();

// Deselect all items
listbox.deselectAll();
```

### Disabling items

Add the `disabled` attribute to individual listbox items to make them non-selectable.

```html {.example}
<ichabod-listbox label="Feeding Schedule">
  <ichabod-listbox-item value="morning">Morning (7am)</ichabod-listbox-item>
  <ichabod-listbox-item value="noon">Noon (12pm)</ichabod-listbox-item>
  <ichabod-listbox-item value="night" disabled>Night (10pm) - Currently unavailable</ichabod-listbox-item>
</ichabod-listbox>
```

### Multiple selection

Use the `multiple` attribute to enable multi-selection mode. Users can select multiple items using <ichabod-hotkey keys="$command" platform="mac"></ichabod-hotkey> or <ichabod-hotkey keys="$control" platform="windows"></ichabod-hotkey> + click, <ichabod-hotkey keys="$shift"></ichabod-hotkey> + click for ranges, or <ichabod-hotkey keys="$cmdctrl A"></ichabod-hotkey> to select all. For coarse pointers, such as touch, tapping an item will toggle the selection.

```html {.example}
<ichabod-listbox label="Kitty Behavior" description="Select your cat's typical antics." multiple>
  <ichabod-listbox-item value="1">Midnight Zoomies</ichabod-listbox-item>
  <ichabod-listbox-item value="2" selected>Knocking Things Off Tables</ichabod-listbox-item>
  <ichabod-listbox-item value="3" selected>Ignoring Expensive Toys</ichabod-listbox-item>
  <ichabod-listbox-item value="4">Sitting on Open Books</ichabod-listbox-item>
  <ichabod-listbox-item value="5">Watching Birds Through Windows</ichabod-listbox-item>
  <ichabod-listbox-item value="6">Following You to the Bathroom</ichabod-listbox-item>
  <ichabod-listbox-item value="7" selected>Demanding Pets Then Biting</ichabod-listbox-item>
  <ichabod-listbox-item value="8">Sleeping in Weird Positions</ichabod-listbox-item>
  <ichabod-listbox-item value="9">Hiding in Paper Bags</ichabod-listbox-item>
  <ichabod-listbox-item value="10">Sudden Grooming Sessions</ichabod-listbox-item>
</ichabod-listbox>
```

### Changing the size

Use the `size` attribute to change the listbox's size.

```html {.example}
<ichabod-select label="Select a size" style="max-width: 18rem; margin-block-end: 2rem;">
  <option value="xs">Extra small</option>
  <option value="sm">Small</option>
  <option value="md">Medium</option>
  <option value="lg">Large</option>
  <option value="xl">Extra large</option>
</ichabod-select>

<ichabod-listbox 
  size="xs" 
  label="Cat Accessories"
  description="Size changes dynamically based on selection above"
  id="listbox__size"
  multiple
>
  <ichabod-listbox-item value="cat-tree">Cat Tree</ichabod-listbox-item>
  <ichabod-listbox-item value="food-bowl">Food Bowl</ichabod-listbox-item>
  <ichabod-listbox-item value="scratching-post">Scratching Post</ichabod-listbox-item>
  <ichabod-listbox-item value="toy-mouse">Toy Mouse</ichabod-listbox-item>
</ichabod-listbox>

<script>
  const listbox = document.getElementById('listbox__size');
  const select = listbox.previousElementSibling;

  select.addEventListener('ichabod-change', () => {
    listbox.size = select.value;
  });  
</script>
```

### Disabling

Add the `disabled` attribute to disable the entire listbox.

```html {.example}
<ichabod-listbox label="Treat Options" description="Treats temporarily unavailable." disabled>
  <ichabod-listbox-item value="1">Tuna Treats</ichabod-listbox-item>
  <ichabod-listbox-item value="2" selected>Chicken Bites</ichabod-listbox-item>
  <ichabod-listbox-item value="3">Salmon Flakes</ichabod-listbox-item>
  <ichabod-listbox-item value="4">Cheese Nibbles</ichabod-listbox-item>
  <ichabod-listbox-item value="5">Catnip Crisps</ichabod-listbox-item>
</ichabod-listbox>
```

### Showing labels on the side

With the [`ichabod-side-label`](/docs/css-utilities/#showing-labels-on-the-side) utility, you can show labels on the side instead of on top of the listbox. You can control the width of the label by setting the `--label-width` custom property.

```html {.example}
<ichabod-listbox
  class="ichabod-side-label"
  style="--label-width: 10ch;"
  name="fur" 
  label="Fur Type" 
  description="What's your cat's coat like?"
>
  <ichabod-listbox-item value="short">Short-haired</ichabod-listbox-item>
  <ichabod-listbox-item value="long">Long-haired</ichabod-listbox-item>
  <ichabod-listbox-item value="curly">Curly-coated</ichabod-listbox-item>
</ichabod-listbox>
<br>
<ichabod-listbox
  class="ichabod-side-label"
  style="--label-width: 10ch;"
  name="eye" 
  label="Eye Color" 
  description="What color are your cat's eyes?"
>
  <ichabod-listbox-item value="green">Green</ichabod-listbox-item>
  <ichabod-listbox-item value="blue">Blue</ichabod-listbox-item>
  <ichabod-listbox-item value="amber">Amber</ichabod-listbox-item>
</ichabod-listbox>
```

### Validation

The `required` attribute can be used to enable validation using the [Constraint Validation API](https://developer.mozilla.org/en-US/docs/Web/HTML/Constraint_validation).

```html {.example}
<form action="about:blank" method="get" target="_blank">
  <ichabod-listbox name="meow" label="Meow Volume" required>
    <ichabod-listbox-item value="1">Barely Audible</ichabod-listbox-item>
    <ichabod-listbox-item value="2">Conversational</ichabod-listbox-item>
    <ichabod-listbox-item value="3">Wake the Neighbors</ichabod-listbox-item>
  </ichabod-listbox>
  <br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
  <ichabod-button type="reset">Reset</ichabod-button>
</form>
```

### Using custom validation

Use the `setCustomValidity()` method to make the listbox invalid and show a custom error message on submit. This will override all other validation parameters. To clear the error, call the method with an empty string.

```html {.example}
<form action="about:blank" method="get" target="_blank" id="listbox__custom-validation">
  <ichabod-listbox 
    name="purr"
    label="Purr Intensity"
    description="This field will be invalid until custom validation is removed"
  >
    <ichabod-listbox-item value="1">Gentle Rumble</ichabod-listbox-item>
    <ichabod-listbox-item value="2">Medium Motor</ichabod-listbox-item>
    <ichabod-listbox-item value="3">Thunderous Vibration</ichabod-listbox-item>
  </ichabod-listbox>
  <br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
</form>

<script type="module">
  import { allDefined } from '/dist/ichabod.js';

  await allDefined();

  const form = document.getElementById('listbox__custom-validation');
  const listbox = form.querySelector('ichabod-listbox');

  listbox.setCustomValidity('Not so fast, bubba!');
</script>
```

### Styling validation

You can style valid and invalid listboxes using the `:valid` and `:invalid` pseudo classes.

```html {.example}
<form action="about:blank" method="get" target="_blank" class="listbox__validation-pseudo">
  <ichabod-listbox 
    name="claws"
    label="Claw Trimming"
    description="This field is required for grooming appointments"
    required
  >
    <ichabod-listbox-item value="1">Front Paws Only</ichabod-listbox-item>
    <ichabod-listbox-item value="2">All Paws</ichabod-listbox-item>
    <ichabod-listbox-item value="3">No Trimming Needed</ichabod-listbox-item>
  </ichabod-listbox>
  <br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
  <ichabod-button type="reset">Reset</ichabod-button>
</form>

<style>
  .listbox__validation-pseudo {
    ichabod-listbox:valid {
      outline: solid 2px var(--ichabod-constructive-stroke-mid);
      outline-offset: .5rem;
    }

    ichabod-listbox:invalid {
      outline: solid 2px var(--ichabod-destructive-stroke-mid);
      outline-offset: .5rem;
    }
  }
</style>
```

However, these selectors will match even before the user has had a chance to interact with the form. More often than not, you'll want to use the `user-valid` and `user-invalid` custom states instead. This way, validation styles are only shown _after_ the user interacts with the form control or when the form is submitted.

```html {.example}
<form action="about:blank" method="get" target="_blank" class="listbox__validation-custom">
  <ichabod-listbox 
    name="diet"
    label="Dietary Needs"
    description="Please select your cat's dietary preference"
    required
  >
    <ichabod-listbox-item value="1">Grain-Free Formula</ichabod-listbox-item>
    <ichabod-listbox-item value="2">Senior Cat Diet</ichabod-listbox-item>
    <ichabod-listbox-item value="3">Hairball Control</ichabod-listbox-item>
  </ichabod-listbox>
  <br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
  <ichabod-button type="reset">Reset</ichabod-button>
</form>

<style>
  .listbox__validation-custom {
    ichabod-listbox:state(user-valid) {
      outline: solid 2px var(--ichabod-constructive-stroke-mid);
      outline-offset: .5rem;
    }

    ichabod-listbox:state(user-invalid) {
      outline: solid 2px var(--ichabod-destructive-stroke-mid);
      outline-offset: .5rem;
    }
  }
</style>
```

### Styling listboxes

Listboxes are styled like form controls for consistency, but feel free to customize them to your liking. Here's an example you might see in an email client.

```html {.example}
<ichabod-listbox 
  label="Select a message to view" 
  class="ichabod-vh-label" 
  id="listbox__styling"
>
  <ichabod-listbox-item value="1000">
    <ichabod-avatar image="https://images.unsplash.com/photo-1735820474275-dd0ff4f28d71?q=80&w=256&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"></ichabod-avatar>
    <h4 class="name">Sir Fluffington III</h4>
    <time class="time" datetime="2025-03-20T14:45">2:45 PM</time>
    <div class="summary" aria-hidden="true">Just knocked your favorite vase off the shelf. Not sorry.</div>
    <ichabod-icon class="attachment" name="paperclip" label="1 attachment"></ichabod-icon>
  </ichabod-listbox-item>

  <ichabod-listbox-item value="1001">
    <ichabod-avatar image="https://images.unsplash.com/photo-1529778873920-4da4926a72c2?q=80&w=256&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"></ichabod-avatar>
    <h4 class="name">Captain Whiskers</h4>
    <time class="time" datetime="2025-03-20T13:37">1:37 PM</time>
    <div class="summary" aria-hidden="true">Require immediate attention. Food bowl is half empty. This is an emergency.</div>
    <ichabod-icon class="attachment" name="flag" family="filled" label="Urgent!"></ichabod-icon>
  </ichabod-listbox-item>

  <ichabod-listbox-item value="1002">
    <ichabod-avatar image="https://images.unsplash.com/photo-1569591159212-b02ea8a9f239?q=80&w=256&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"></ichabod-avatar>
    <h4 class="name">Lady Purrlington</h4>
    <time class="time" datetime="2025-03-20T11:15">11:15 AM</time>
    <div class="summary" aria-hidden="true">Your lap is required for napping purposes at 3 PM sharp. Clear your schedule.</div>
  </ichabod-listbox-item>
  
  <ichabod-listbox-item value="1003">
    <ichabod-avatar image="https://images.unsplash.com/photo-1672487209629-4d52e0c043d0?q=80&w=256&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"></ichabod-avatar>
    <h4 class="name">Meowy McGee</h4>
    <time class="time" datetime="2025-03-20T10:22">10:22 AM</time>
    <div class="summary" aria-hidden="true">Spotted a bird outside. Making weird chattering noises. Send help.</div>
    <ichabod-icon class="attachment" name="paperclip" label="1 attachment"></ichabod-icon>
  </ichabod-listbox-item>
  
  <ichabod-listbox-item value="1004">
    <ichabod-avatar image="https://images.unsplash.com/photo-1579014868745-23e405c5605d?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"></ichabod-avatar>
    <h4 class="name">Chairman Meow</h4>
    <time class="time" datetime="2025-03-20T09:30">9:30 AM</time>
    <div class="summary" aria-hidden="true">Have claimed the new cardboard box. All other cats shall bow to my superiority.</div>
  </ichabod-listbox-item>  
</ichabod-listbox>

<style>
  #listbox__styling {
    max-width: 600px;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, sans-serif;

    &::part(listbox) {
      height: auto;
      padding: 0;
    }
    
    ichabod-listbox-item {
      display: grid;
      grid-template-areas: 
        "avatar name time"
        "avatar summary attachment";
      grid-template-columns: auto 1fr auto;
      grid-gap: 4px .75em;
      padding: .75em;
      border-bottom-color: var(--ichabod-neutral-stroke-softer);
      border-radius: 0;
      align-items: center;
    }

    ichabod-listbox-item:has(+ ichabod-listbox-item:state(selected)),
    ichabod-listbox-item:state(selected) {
      border-bottom-color: var(--ichabod-neutral-stroke-soft);
    }

    &:state(focused) {
      ichabod-listbox-item:has(+ ichabod-listbox-item:state(selected)),
      ichabod-listbox-item:state(selected) {
        border-bottom-color: var(--ichabod-primary-stroke-soft);
      }
    }
    
    ichabod-avatar {
      grid-area: avatar;
      margin-right: 0.25rem;
    }
    
    .name {
      grid-area: name;
      margin: 0;
      font-size: 0.9375rem;
      font-weight: var(--ichabod-font-weight-semibold);
    }
    
    .time {
      grid-area: time;
      font-size: 0.875em;
      color: var(--ichabod-text-muted);
      justify-self: end;
      font-style: normal;
    }
    
    .summary {
      grid-area: summary;
      color: var(--ichabod-text-muted);
      font-size: 0.875rem;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      margin: 0;
    }
    
    .attachment {
      grid-area: attachment;
      color: var(--ichabod-text-muted);
      justify-self: end;
      font-size: 0.875rem;

      &[name="flag"] {
        color: crimson;
      }
    }

    ichabod-listbox-item:state(selected) {
      .name,
      .time,
      .summary,
      .attachment {
        color: var(--ichabod-primary-text-on-soft);
      }
    }
  }
</style>
```

:::info
Note the use of `aria-hidden` on summaries, which reduces verbosity when used with screen readers.
:::
