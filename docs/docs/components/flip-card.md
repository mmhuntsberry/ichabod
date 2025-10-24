---
title: Flip Card
layout: component
---

```html {.example}
<ichabod-flip-card id="flip-card__overview">
  <ichabod-card slot="front">
    <ichabod-avatar image="https://images.unsplash.com/photo-1672487209629-4d52e0c043d0?q=80&w=256&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"></ichabod-avatar>
    <h3 class="name">Meowy McGee</h3>
    <div class="tagline">Freedom's just another word for nothing left to lose.</div>
    <div class="buttons">
      <ichabod-button data-flip-card="toggle">
        <ichabod-icon slot="start" name="edit"></ichabod-icon>
        Edit
      </ichabod-button>
    </div>
  </ichabod-card>

  <ichabod-card slot="back">
    <form>
      <ichabod-text-field label="Name" name="name" value="Meowy McGee"></ichabod-text-field>
      <ichabod-text-area label="Tagline" name="tagline" value="Freedom's just another word for nothing left to lose."></ichabod-text-area>
      <div class="buttons">
        <ichabod-button type="submit" variant="primary">
          Update
        </ichabod-button>
      </div>
    </form>
  </ichabod-card>
</ichabod-flip-card>

<script>
  const flipCard = document.getElementById('flip-card__overview');
  const form = flipCard.querySelector('form');
  const nameTextField = form.querySelector('ichabod-text-field[name="name"]');
  const tagLineTextArea = form.querySelector('ichabod-text-area[name="tagline"]');

  form.addEventListener('submit', event => {
    flipCard.querySelectorAll('.name').forEach(el => el.textContent = nameTextField.value);
    flipCard.querySelectorAll('.tagline').forEach(el => el.textContent = tagLineTextArea.value);
    flipCard.flipped = !flipCard.flipped;
    event.preventDefault();
  });
</script>

<style>
  #flip-card__overview {
    max-width: 20rem;

    /* Front */
    ichabod-card:not([slot="back"]) {
      &::part(body) {
        flex: 1 1 auto;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        text-align: center;
        gap: 0.5rem;
      }

      ichabod-avatar {
        --size: 5rem;
      }

      .name {
        margin-block: 0;
      }

      .tagline {
        margin-block-end: 1rem;
      }
    }

    /* Back */
    ichabod-card[slot="back"] {
      background: var(--ichabod-paper-color);

      &::part(body) {
        margin-block: auto;
      }

      form {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
      }
    }

    .buttons {
      text-align: center;
    }        
  }
</style>
```

## Examples

### Flip card basics

Flip cards span the full width of their container, by default. The height is determined by the content you slot in. The flip card will grow to fit the content of the front or back side, whichever is greater.

The most basic flip card requires two child elements. Content in the `front` slot will be shown on the card's front side and content in the `back` slot will be shown on the card's back side.

```html
<ichabod-flip-card>
  <div slot="front">Front content</div>
  <div slot="back">Back content</div>
</ichabod-flip-card>
```

Flip cards work with any content, but they work exceptionally well with [cards](/docs/components/card).

:::info
If your flip card appears empty, make sure you've included `slot="front"` as shown above.
:::

### Flipping the card

You can flip a card programmatically by obtaining a reference to it and setting the `flipped` property to `true` or `false`.

```js
const flipCard = document.querySelector('ichabod-flip-card');

// Flip the card
flipCard.flipped = true;

// Flip it back
flipCard.flipped = false;
```

However, it's often more convenient for a button to control the flip card _without_ additional scripting. In this case, you can add the `data-flip-card="toggle *"` attribute to any button in the document, where `*` is the target flip card's `id`. If the button is inside of a flip card, the ID can be omitted.

```html {.example}
<ichabod-flip-card id="flip-card__toggle">
  <ichabod-card slot="front">Front content</ichabod-card>
  <ichabod-card slot="back">Back content</ichabod-card>
</ichabod-flip-card>

<ichabod-button data-flip-card="toggle flip-card__toggle">
  Toggle
</ichabod-button>

<style>
  #flip-card__toggle {
    max-width: 20rem;
    margin-block-end: 1rem;
  }
</style>
```

To flip the card to a specific side, use `data-flip-card="front *"` or `data-flip-card="back *"`. Again, the ID can be omitted if the button is inside the flip card.

```html {.example}
<ichabod-flip-card id="flip-card__sides">
  <ichabod-card slot="front">Front content</ichabod-card>
  <ichabod-card slot="back">Back content</ichabod-card>
</ichabod-flip-card>

<ichabod-button data-flip-card="front flip-card__sides">
  Show the front
</ichabod-button>

<ichabod-button data-flip-card="back flip-card__sides">
  Show the back
</ichabod-button>

<style>
  #flip-card__sides {
    max-width: 20rem;
    margin-block-end: 1rem;
  }
</style>
```

### Changing the orientation

Use the `orientation` attribute to set the flip animation to `horizontal` (default) or `vertical`.

```html {.example}
<ichabod-flip-card orientation="vertical" style="max-width: 300px;" id="flip-card__vertical">
  <ichabod-card slot="front">
    <img slot="media" src="https://images.unsplash.com/photo-1734654901149-02a9a5f7993b?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="A beautiful food dish surrounded by kibbles">
    <h3>Kitty Bowl</h3>
    <p>Our signature dinner plate.</p>
    <p><strong>$9.99</strong></p>
    <button type="button" data-flip-card="toggle">View features</button>
  </ichabod-card>

  <ichabod-card slot="back">
    <h3>Features</h3>
    <ul>
      <li><ichabod-icon name="check"></ichabod-icon> Stylish design</li>
      <li><ichabod-icon name="check"></ichabod-icon> Durable ceramic</li>
      <li><ichabod-icon name="check"></ichabod-icon> Easy to clean</li>
      <li><ichabod-icon name="check"></ichabod-icon> Dishwasher safe</li>
      <li><ichabod-icon name="check"></ichabod-icon> Perfect for treats</li>
      <li><ichabod-icon name="check"></ichabod-icon> Made in the USA</li>
    </ul>
    <ichabod-button data-flip-card="toggle" icon-label="Close" appearance="text">
      <ichabod-icon name="x"></ichabod-icon>
    </ichabod-button>
  </ichabod-card>
</ichabod-flip-card>

<style>
  #flip-card__vertical {
    ichabod-card  {
      text-align: center;

      h3 {
        margin-block-start: 0;
      }

      p {
        margin-block-end: 1rem;
      }
    }
  
    img {
      width: 100%;
      height: auto;
      border-radius: 0.5rem;
    }
  
    ul {
      margin: 1rem 0;
    }

    li {
      list-style: none;
    }

    li ichabod-icon {
      color: #60914a;
      vertical-align: -2px;
    }

    ichabod-card[slot="back"] {
      &::part(body) {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
      }

      ichabod-button {
        position: absolute;
        top: 1rem;
        right: 1rem;
      }
    }
  }
</style>
```

### Showing the backside initially

Add the `flipped` attribute to show the back of the flip card initially.

```html {.example}
<ichabod-flip-card id="flip-card__back" orientation="vertical" flipped>
  <div slot="front" class="front" aria-label="Ace of hearts">
    <span class="corner" aria-hidden="true">A<br><ichabod-icon name="heart" family="filled"></ichabod-icon></span>
    <span class="corner" aria-hidden="true">A<br><ichabod-icon name="heart" family="filled"></ichabod-icon></span>
    <ichabod-icon name="heart" family="filled" aria-hidden="true"></ichabod-icon>
  </div>
  <div slot="back" class="back" aria-label="Flip the card to reveal what it is"></div>
</ichabod-flip-card>

<ichabod-button data-flip-card="toggle flip-card__back">
  Flip
</ichabod-button>

<style>
  #flip-card__back {
    width: 150px;
    height: 230px;
    margin-block-end: 1rem;

    .front,
    .back {
      border-radius: 1rem;
    }

    .back {
      background-color: #366BE8;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='82' height='82' viewBox='0 0 120 120'%3E%3Cpolygon fill='%233B82F6' points='120 120 60 120 90 90 120 60 120 0 120 0 60 60 0 0 0 60 30 90 60 120 120 120 '/%3E%3C/svg%3E");
    }

    .front {
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 4rem;
      background-color: white;
      border: solid 1px lightgray;
      color: #b91c1c;
      line-height: 1;

      .corner {
        display: flex;
        flex-direction: column;
        font-size: 1.5rem;
        justify-content: center;
        align-items: center;

        &:nth-child(1) {
          position: absolute;
          top: 0.75rem;
          left: 0.75rem;
        }

        &:nth-child(2) {
          position: absolute;
          bottom: 0.75rem;
          right: 0.75rem;
          scale: 1 -1;
        }

        ichabod-icon {
          font-size: 1.25rem;
        }
      }      
    }
  }
</style>
```

### Setting focus on flip

Use the `autofocus` attribute to assign focus to a specific element when the flip card turns over.

```html {.example}
<ichabod-flip-card id="flip-card__autofocus">
  <ichabod-card slot="front">
    Flip the card to observe autofocus. The text field will receive focus as soon as you flip it.
  </ichabod-card>

  <ichabod-card slot="back">
    <ichabod-text-field label="Enter a value" autofocus></ichabod-text-field>
  </ichabod-card>
</ichabod-flip-card>

<ichabod-button data-flip-card="toggle flip-card__autofocus">
  Flip
</ichabod-button>

<style>
  #flip-card__autofocus {
    max-width: 20rem;
    margin-block-end: 1rem;
  }
</style>
```

### Centering content vertically

The height of a flip card is the height of its tallest side. If you're using [cards](/docs/components/card), you can vertically center the shorter side with a few lines of CSS applied to the card's `body` part.

```html {.example}
<ichabod-flip-card id="flip-card__centering">
  <ichabod-card slot="front">
    Front content, nicely centered
  </ichabod-card>
  <ichabod-card slot="back">
  Playful kittens chase sunbeams dancing across wooden floors while their mother watches contentedly. Determined hunters stalk imaginary prey through tall grass and behind rustling leaves. Silent paws explore moonlit windowsills at midnight.
  </ichabod-card>
</ichabod-flip-card>

<ichabod-button data-flip-card="toggle flip-card__centering">
  Flip
</ichabod-button>

<style>
  #flip-card__centering {
    max-width: 20rem;
    margin-block-end: 1rem;

    ichabod-card::part(body) {
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
</style>
```
