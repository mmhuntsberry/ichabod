---
title: Transition Group
layout: component
---

Wrap a collection of elements in a transition group and use normal DOM APIs to add, remove, and reorder them. The transition group will automatically apply the appropriate animations as elements enter and exit the group.

```html {.example}
<div id="transition-group__boxes">
  <!-- Add your elements here -->
  <ichabod-transition-group>
    <div class="box">1</div>
    <div class="box">2</div>
    <div class="box">3</div>
    <div class="box">4</div>
    <div class="box">5</div>
    <div class="box">6</div>
    <div class="box">7</div>
    <div class="box">8</div>
  </ichabod-transition-group>

  <div class="buttons">
    <ichabod-button data-action="add">Add random</ichabod-button>
    <ichabod-button data-action="remove">Remove random</ichabod-button>
    <ichabod-button data-action="shuffle">Shuffle</ichabod-button>
    <ichabod-button data-action="disable" toggle="off">Disable transitions</ichabod-button>
  </div>
</div>

<!-- Everything below is for the demo -->
<script>
  const container = document.getElementById('transition-group__boxes');
  const transitionGroup = container.querySelector('ichabod-transition-group');
  const shuffleButton = container.querySelector('ichabod-button[data-action="shuffle"]');
  const addButton = container.querySelector('ichabod-button[data-action="add"]');
  const removeButton = container.querySelector('ichabod-button[data-action="remove"]');
  const disableButton = container.querySelector('ichabod-button[data-action="disable"]');
  let count = transitionGroup.children.length;

  function addRandomBox() {
    if (transitionGroup.isTransitioning) return;
    const children = [...transitionGroup.children];
    const randomSibling = children[Math.floor(Math.random() * children.length)];
    const box = document.createElement('div');

    box.classList.add('box');
    box.textContent = String(++count);

    if (randomSibling) {
      randomSibling.before(box);
    } else {
      transitionGroup.append(box)
    }
  }

  function removeRandomBox() {
    if (transitionGroup.isTransitioning) return;
    const boxes = [...transitionGroup.children];
    if (boxes.length > 0) {
      const randomIndex = Math.floor(Math.random() * boxes.length);
      boxes[randomIndex].remove();
    }
  }

  function shuffleBoxes() {
    if (transitionGroup.isTransitioning) return;
    const boxes = [...transitionGroup.children];
    boxes.sort(() => Math.random() - 0.5);
    boxes.forEach(box => transitionGroup.append(box));
  }

  // Handle button clicks
  addButton.addEventListener('click', addRandomBox);
  removeButton.addEventListener('click', removeRandomBox);
  shuffleButton.addEventListener('click', shuffleBoxes);
  disableButton.addEventListener('click', () => {
    transitionGroup.disableTransitions = disableButton.toggle !== 'off';
  });
</script>

<style>
  #transition-group__boxes {
    ichabod-transition-group {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
      flex-direction: row;
      margin-block-end: 2rem;
    }

    .buttons {
      display: flex;
      gap: .5rem;
      flex-wrap: wrap;
    }

    .box {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100px;
      height: 100px;
      font-size: 1.5rem;
      font-weight: var(--ichabod-font-weight-semibold);
      background: var(--ichabod-primary-fill-mid);
      border-radius: var(--ichabod-border-radius-md);
      color: var(--ichabod-primary-text-on-mid);

      @media screen and (max-width: 959px) {
        font-size: 1.25rem;
        width: 80px;
        height: 80px;  
      }
    }
  }
</style>
```

This example includes logic and styles for the demo, but the minimal markup you need for a transition group is shown below. Note that only _direct children_ of the transition group will be animated.

```html
<ichabod-transition-group>
  <div class="item">...</div>
  <div class="item">...</div>
  <div class="item">...</div>
</ichabod-transition-group>
```

For best results, avoid applying transitions, animations, and inline styles to transition group items, as they may interfere with the component's animations. Also avoid modifying the DOM _during_ a transition to prevent interruptions.

:::info
Transition groups honor the user's [`prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) setting. If you're not seeing animations, this might be why. To override this behavior, which is generally not recommended, use the `ignore-reduced-motion` attribute.
:::

## Examples

### Working with elements

Use standard DOM APIs to add, remove, and reorder elements and the transition group will automatically animate your changes. This example demonstrates how adding, removing, and reordering list items will be handled by the transition group.

```html {.example}
<div id="transition-group__list">
  <!-- A template for list items -->
  <template>
    <div class="list-item">
      <span class="label"></span>
      <ichabod-button-group label="Sort">
        <ichabod-button size="sm" data-action="up" icon-label="Move up"><ichabod-icon name="arrow-up"></ichabod-icon></ichabod-button>
        <ichabod-button size="sm" data-action="down" icon-label="Move down"><ichabod-icon name="arrow-down"></ichabod-icon></ichabod-button>
      </ichabod-button-group>
      <ichabod-button size="sm" variant="text" data-action="delete" icon-label="Delete"><ichabod-icon name="trash"></ichabod-icon></ichabod-button>
    </div>
  </template>

  <ichabod-transition-group>
    <!-- Items are generated using the <template> above -->
  </ichabod-transition-group>

  <form>
    <ichabod-text-field placeholder="New item" appearance="filled" pill></ichabod-text-field>
    <ichabod-button type="submit" variant="primary" icon-label="Add to list" pill><ichabod-icon name="plus"></ichabod-icon></ichabod-button>
    <ichabod-divider orientation="vertical"></ichabod-divider>
    <ichabod-button pill data-action="shuffle">Shuffle</ichabod-button>
  </form>
</div>

<script>
  const container = document.getElementById('transition-group__list');
  const transitionGroup = container.querySelector('ichabod-transition-group');
  const template = container.querySelector('template');
  const addForm = container.querySelector('form');
  const shuffleButton = container.querySelector('[data-action="shuffle"]');
  let count = transitionGroup.children.length;

  function createListItem(label = '') {
    const listItem = template.content.cloneNode(true);
    listItem.querySelector('.label').textContent = label;
    return listItem;
  }

  // Create the initial list
  if (transitionGroup.children.length === 0) {
    ['Feed the cats', 'Change the litter box', 'Buy catnip', 'Playtime'].forEach(label => {
      const listItem = createListItem(label);
      transitionGroup.append(listItem);
      updateListItems();
    });
  }

  // Update the list now that the content has changed
  transitionGroup.addEventListener('ichabod-content-changed', updateListItems);

  // Add an item
  addForm.addEventListener('submit', event => {
    const textField = addForm.querySelector('ichabod-text-field');
    const label = textField.value;
    const listItem = createListItem(label || '(Untitled)');
    transitionGroup.append(listItem);
    textField.value = '';    

    event.preventDefault();
  });

  // Shuffle items
  shuffleButton.addEventListener('click', () => {
    const items = [...transitionGroup.children];
    items.sort(() => Math.random() - 0.5);
    items.forEach(item => transitionGroup.append(item));
  });

  // Handle item actions
  container.addEventListener('click', event => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const action = button.getAttribute('data-action');
    const listItem = button.closest('.list-item');

    // Delete an item
    if (action === 'delete') {
      listItem.remove();
    }

    // Move an item up
    if (action === 'up' && listItem.previousElementSibling) {
      listItem.previousElementSibling.before(listItem);
    }

    // Move an item down 
    if (action === 'down' && listItem.nextElementSibling) {
      listItem.nextElementSibling.after(listItem);
    }
  });

  // Make sure the first/last items have the up/down buttons disabled
  function updateListItems() {
    const listItems = transitionGroup.querySelectorAll('.list-item');

    listItems.forEach((listItem, index) => {
      listItem.querySelector('[data-action="up"]').disabled = index === 0;
      listItem.querySelector('[data-action="down"]').disabled = index === listItems.length - 1;
    });
  }
</script>

<style>
  #transition-group__list {
    ichabod-transition-group {
      display: flex; 
      flex-direction: column; 
      gap: .5rem; 
      margin-block-end: 1rem;
    }

    form {
      display: flex;
      gap: .5rem;
      align-items: center;

      ichabod-text-field {
        flex: 1 1 auto;
      }

      ichabod-button {
        flex: 0 0 auto;
      }

      ichabod-divider {
        height: 2rem;
      }

      ichabod-text-field::part(label),
      ichabod-text-field::part(description) {
        display: none;
      }
    }

    .list-item {
      display: flex;
      gap: .5rem;
      align-items: center;
      justify-content: start;
      width: 100%;
      background-color: var(--ichabod-paper-color);
      border: var(--ichabod-border-style) var(--ichabod-border-width) var(--ichabod-neutral-stroke-softer);
      border-radius: var(--ichabod-border-radius-md);
      box-shadow: var(--ichabod-shadow-softer);
      color: var(--ichabod-neutral-text-on-soft);
      padding: .5rem 1rem;

      .label {
        flex: 1 1 auto;
      }

      ichabod-button {
        flex: 0 0 auto;
      }

      ichabod-button[data-action="delete"] ichabod-icon {
        color: var(--ichabod-destructive-text-colorful);
      }
    }      
  }
</style>
```

:::info
As elements are added, removed, and reordered, their positions in the DOM change instantly. The elements are then animated from their old positions to their new positions, meaning CSS selectors such as `:first-child`, `:last-child`, `:nth-child()`, et al will apply as soon as the transition starts, which may not always be desirable. To avoid this, use IDs and classes in lieu of position-based selectors.
:::

### Awaiting transitions

Avoid making DOM changes while a transition is running. The `transitionComplete` property holds a promise that resolves when the current or next transition ends. You can await it to be sure all animations are complete before proceeding with further DOM changes.

```html {.example}
<div id="transition-group__awaiting">
  <ichabod-transition-group style="--duration: 1000ms;">
    <div class="box" style="background-color: deeppink;"></div>
    <div class="box" style="background-color: dodgerblue;"></div>
  </ichabod-transition-group>

  <div class="controls">
    <ichabod-button>Swap</ichabod-button>
  </div>
</div>

<script>
  const container = document.getElementById('transition-group__awaiting');
  const transitionGroup = container.querySelector('ichabod-transition-group');
  const swapButton = container.querySelector('ichabod-button');

  swapButton.addEventListener('click', async () => {
    const box = transitionGroup.querySelector('.box');

    // Disable the button and swap the elements
    swapButton.disabled = true;
    transitionGroup.append(box);

    // Wait for the transition to complete and enable the button
    await transitionGroup.transitionComplete();
    swapButton.disabled = false;
  });
</script>

<style>
  #transition-group__awaiting {
    ichabod-transition-group {
      flex-direction: row;
      gap: 1rem;
    }

    .box {
      width: 80px;
      height: 80px;
      border-radius: var(--ichabod-border-radius-md);
    }

    .controls {
      margin-block-start: 2rem;
    }
  }
</style>
```

### Changing the layout

Transition groups use a columnar flex layout, by default. To change the layout, apply `flex-direction: row` to the transition group. You can add spacing between items by setting the `gap` property.

```css
ichabod-transition-group {
  flex-direction: row;
  gap: 2rem;
}
```

For best results, avoid using complex layouts within transition groups.

### Changing the duration

To change the animation speed, set the `--duration` custom property on the transition group. Each transition is made up of one or more steps (e.g. add, remove, reposition) and the duration applies to each individual step, not the total transition time.

```html {.example}
<ichabod-transition-group style="--duration: 1250ms;" id="transition-group__duration">
  <div class="box" style="background-color: deeppink;"></div>
  <div class="box" style="background-color: dodgerblue;"></div>
  <div class="box" style="background-color: rebeccapurple;"></div>
  <div class="box" style="background-color: tomato;"></div>
</ichabod-transition-group>

<script>
  const transitionGroup = document.getElementById('transition-group__duration');

  function moveTheBox() {
    const lastChild = transitionGroup.lastElementChild;
    if (lastChild) {
      transitionGroup.prepend(lastChild);
    }
  }

  // Move the box again after the transition ends
  transitionGroup.addEventListener('ichabod-transition-end', () => {
    setTimeout(moveTheBox, 1000);
  });

  // Ensure the element is registered
  Promise.all([
    customElements.whenDefined('ichabod-transition-group'),
    transitionGroup.updateComplete
  ])
  .then(moveTheBox);
</script>

<style>
  #transition-group__duration {
    flex-direction: row;
    gap: 1rem;

    .box {
      width: 80px;
      height: 80px;
      border-radius: var(--ichabod-border-radius-md);
    }
  }
</style>
```

### Changing the animation

Transition groups use the [Web Animations API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API) to move elements around. To customize the enter and exit animations, pass a `IchabodTransitionAnimation` object to the transition group's `transitionAnimation` property. A `IchabodTransitionAnimation` includes [keyframes](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API/Keyframe_Formats) and [easings](https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function) for entering and exiting animations. The interface looks like this:

```ts
interface IchabodTransitionAnimation {
  enter: {
    keyframes: Keyframe[];
    easing: string;
  };

  exit: {
    keyframes: Keyframe[];
    easing: string;
  };
}
```

Here's an example of a custom animation that scales and fades elements in and out as they enter and leave.

```js
const transitionGroup = document.querySelector('ichabod-transition-group');

transitionGroup.transitionAnimation = {
  enter: {
    keyframes: [
      { opacity: 0, scale: 0.75 },
      { opacity: 1, scale: 1 }
    ],
    easing: 'cubic-bezier(0.33, 1.2, 0.66, 1)'
  },
  exit: {
    keyframes: [
      { opacity: 1, scale: 1 },
      { opacity: 0, scale: 0.75 }
    ],
    easing: 'cubic-bezier(0.33, 0, 0.67, 0.2)'
  }
};
```
### Using Scurry animations

Ichabod's [Scurry](https://github.com/ichabodui/scurry) module provides a number of ready-to-use, RTL-friendly animations that work great with transition groups. You can install Scurry locally using npm or import animations directly from the CDN.

If you're using npm, install Scurry using the following command.

```sh
npm i @ichabodui/scurry
```

Here you can preview the animations that are available in Scurry.

<ichabod-card id="transition-group__animation">
  <ichabod-transition-group>
    <div class="box" style="background-color: dodgerblue;"></div>
    <div class="box" style="background-color: rebeccapurple;"></div>
  </ichabod-transition-group>

  <div class="controls">
    <ichabod-select label="Animation"></ichabod-select>
    <ichabod-button icon-label="Play"><ichabod-icon family="filled" name="player-play"></ichabod-icon></ichabod-button>
    <ichabod-button-group>
      <ichabod-copy id="copy-animation-from-cdn-button" data="https://ichabodui.org/">
        <ichabod-button>Copy CDN import</ichabod-button>
      </ichabod-copy>
      <ichabod-copy id="copy-animation-from-npm-button" data="https://ichabodui.org/">
        <ichabod-button>Copy npm import</ichabod-button>
      </ichabod-copy>
    </ichabod-button-group>
  </div>

  <div class="description"></div>
</ichabod-card>

<script type="module">
  import { animations as manifest } from 'https://cdn.jsdelivr.net/npm/@ichabodui/scurry@latest/dist/manifest.js';
  import * as animations from 'https://cdn.jsdelivr.net/npm/@ichabodui/scurry@latest/dist/index.js';

  const container = document.getElementById('transition-group__animation');
  const transitionGroup = container.querySelector('ichabod-transition-group');
  const select = container.querySelector('ichabod-select');
  const description = container.querySelector('.description');
  const swapButton = container.querySelector('ichabod-button');
  const copyAnimationFromCdnButton = document.getElementById('copy-animation-from-cdn-button');
  const copyAnimationFromNpmButton = document.getElementById('copy-animation-from-npm-button');
  let lastRemoved;

  function updateSelectedAnimation(name) {
    const animation = manifest.find(a => a.name === name);
    if (!animation) return;
    transitionGroup.transitionAnimation = animations[name]({ dir: 'ltr' });
    copyAnimationFromCdnButton.data = `import { ${name} } from 'https://cdn.jsdelivr.net/npm/@ichabodui/scurry@5/${animation.path}';`;
    copyAnimationFromNpmButton.data = `import { ${name} } from '@ichabodui/scurry';`;
    description.textContent = animation.description;
  }

  // Add options
  manifest.filter(a => a.type === 'transition').forEach((animation, index) => {
    const option = document.createElement('option');
    option.value = animation.name;
    option.textContent = animation.name;
    select.append(option);

    // Apply 
    if (index === 0) {
      updateSelectedAnimation(animation.name);
    }
  });

  const pinkBox = document.createElement('div');
  pinkBox.classList.add('box');
  pinkBox.style.backgroundColor = 'deeppink';
  
  async function play() {
    // Disable the button and insert the pink box
    swapButton.disabled = true;
    transitionGroup.querySelector('.box').after(pinkBox);

    // Wait for the transition to complete
    await transitionGroup.transitionComplete();

    // Remove the box after a moment
    setTimeout(async () => {
      pinkBox.remove();
      await transitionGroup.transitionComplete();
      swapButton.disabled = false;
    }, 500);
  }

  // Change the effect
  select.addEventListener('ichabod-input', () => {
    updateSelectedAnimation(select.value);
    play();
  });
  
  // Play
  swapButton.addEventListener('click', play);
</script>

<style>
  #transition-group__animation {
    margin-block-end: 2rem;

    ichabod-transition-group {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
      flex-direction: row;
      margin-block-end: 2rem;
    }

    .box {
      display: flex;
      width: 80px;
      height: 80px;
      border-radius: var(--ichabod-border-radius-md);
      color: var(--ichabod-primary-text-on-mid);
    }

    .controls {
      display: flex;
      flex-wrap: wrap;
      width: 100%;
      align-items: end;
      gap: 1rem;
    }

    .description {
      font-size: .875rem;
      color: var(--ichabod-text-muted);
      margin-block-start: 1rem;
    }
  }
</style>

Import any of the transition animation functions as shown below. Animations are RTL-aware, so make sure to call each function with the `dir` parameter to get a `IchabodTransitionAnimation` object with proper directionality. Then, apply it to the appropriate transition group's `transitionAnimation` property.

```js
// Import an animation
import { tornado } from '@ichabodui/scurry';

// Get a reference to the transition group
const transitionGroup = document.querySelector('ichabod-transition-group');

// Change the animation
transitionGroup.transitionAnimation = tornado({ dir: 'ltr' });
```

### Disabling transitions

Add the `disable-transitions` attribute to disable transition animations. Note that the DOM will still be modified when this option is enabled.

```html {.example}
<div id="transition-group__disabling">
  <ichabod-transition-group>
    <div class="circle" style="background-color: deeppink;"></div>
    <div class="circle" style="background-color: dodgerblue;"></div>
    <div class="circle" style="background-color: rebeccapurple;"></div>
  </ichabod-transition-group>

  <ichabod-switch label="Disable transitions"></ichabod-switch>
</div>

<script>
  const container = document.getElementById('transition-group__disabling');
  const transitionGroup = container.querySelector('ichabod-transition-group');
  const disableSwitch = container.querySelector('ichabod-switch');

  // Toggle transitions
  disableSwitch.addEventListener('ichabod-change', () => {
    transitionGroup.disableTransitions = !transitionGroup.disableTransitions;
  });

  // Rotate the circles every second
  setInterval(() => {
    const firstChild = transitionGroup.firstElementChild;
    if (firstChild) {
      transitionGroup.append(firstChild);
    }
  }, 1000);
</script>

<style>
  #transition-group__disabling {
    text-align: center;

    ichabod-transition-group {
      --duration: 500ms;
      --easing: ease-in-out;
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-template-rows: 1fr 1fr;
      gap: 60px;
      height: 220px;
      margin-block-end: 2rem;
    }

    .circle {
      width: 80px;
      height: 80px;
      border-radius: var(--ichabod-border-radius-circle);

      &:nth-child(1) {
        grid-column: 1 / -1;
        grid-row: 1;
        justify-self: center;
      }

      &:nth-child(2) {
        grid-column: 1;
        grid-row: 2;
        justify-self: end;
      }

      &:nth-child(3) {
        grid-column: 2;
        grid-row: 2;
        justify-self: start;  
      }      
    }
  }
</style>
```
