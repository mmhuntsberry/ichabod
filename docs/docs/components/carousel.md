---
title: Carousel
layout: component
---

```html {.example}
<ichabod-carousel label="Example slides" id="carousel__overview" loop>
  <ichabod-carousel-item>Slide 1</ichabod-carousel-item>
  <ichabod-carousel-item>Slide 2</ichabod-carousel-item>
  <ichabod-carousel-item>Slide 3</ichabod-carousel-item>
  <ichabod-carousel-item>Slide 4</ichabod-carousel-item>
  <ichabod-carousel-item>Slide 5</ichabod-carousel-item>
</ichabod-carousel>

<style>
  #carousel__overview {
    ichabod-carousel-item {
      background: var(--ichabod-neutral-fill-softer);
      color: var(--ichabod-text-muted);
      font-size: 2rem;
      font-weight: 500;
    }
  }
</style>

<script>
  const carousel = document.getElementById('carousel__overview');

  carousel.addEventListener('ichabod-item-change', event => console.log(event.detail.index));
</script>
```

## Examples

### Providing content

Slot in `<ichabod-carousel>` items with the content you'd like to show in each slide. Images work well, but you can add just about any content, including interactive elements such as links and buttons.

By default, the carousel spans 100% of the width and uses a 16/9 aspect ratio. You can adjust this using the `--aspect-ratio` custom property as shown below. For full control over the width and height, you can target the `items` part using CSS.

```html {.example}
<ichabod-carousel label="Example slides" id="carousel__providing">
  <ichabod-carousel-item>
    <ichabod-card>
      <img slot="media" src="https://images.unsplash.com/photo-1737912031624-e17ba0d7f673?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="A gray and white cat sleeps on a blanket with evening lights in the background">
      <p>Kittens dream of chasing moonbeams across the sky.</p>
      <ichabod-button slot="footer">Learn more</ichabod-button>
    </ichabod-card>    
  </ichabod-carousel-item>

  <ichabod-carousel-item>
    <ichabod-card>
      <img slot="media" src="https://images.unsplash.com/photo-1707520595303-d6b499aa84af?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="A kitten sleeps peacefully on the floor">
      <p>Kittens nap to plot their next playful adventure.</p>
      <ichabod-button slot="footer">Learn more</ichabod-button>
    </ichabod-card>    
  </ichabod-carousel-item>

  <ichabod-carousel-item>
    <ichabod-card>
      <img slot="media" src="https://images.unsplash.com/photo-1626603084013-1bf8c6627707?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="An orange cat sleeps peacefully at the edge of a bed">
      <p>Kittens snooze, dreaming of fluffy clouds to leap.</p>
      <ichabod-button slot="footer">Learn more</ichabod-button>
    </ichabod-card>    
  </ichabod-carousel-item>

  <ichabod-carousel-item>
    <ichabod-card>
      <img slot="media" src="https://images.unsplash.com/photo-1664037170371-045dee5604a3?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="A sleepy cat looks up in dim, hazy purple lighting"> 
      <p>Kittens yawn, scheming to pounce on twilight stars.</p> 
      <ichabod-button slot="footer">Learn more</ichabod-button>
    </ichabod-card>    
  </ichabod-carousel-item> 

  <ichabod-carousel-item>
    <ichabod-card>
      <img slot="media" src="https://images.unsplash.com/photo-1518143099890-1e8a03745563?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="A gray cat curled up but keeping an eye out">  
      <p>Kittens curl up, plotting to unravel yarn mysteries.</p>
      <ichabod-button slot="footer">Learn more</ichabod-button>
    </ichabod-card>    
  </ichabod-carousel-item>  
</ichabod-carousel>

<style>
  #carousel__providing {
    --aspect-ratio: 3 / 4;
    --item-height: fit-content;
    max-width: 360px;
  }
</style>
```

### Setting items by index

Use the `active-index` attribute to set the item that should show initially. The index is zero-based, so the first slide has an index of 0, the second slide has an index of 1, etc.

```html {.example}
<ichabod-carousel active-index="2" id="carousel__index">
  <ichabod-carousel-item>Slide 1</ichabod-carousel-item>
  <ichabod-carousel-item>Slide 2</ichabod-carousel-item>
  <ichabod-carousel-item>Slide 3</ichabod-carousel-item>
  <ichabod-carousel-item>Slide 4</ichabod-carousel-item>
  <ichabod-carousel-item>Slide 5</ichabod-carousel-item>
</ichabod-carousel>

<style>
  #carousel__index {
    ichabod-carousel-item {
      background: var(--ichabod-neutral-fill-softer);
      color: var(--ichabod-text-muted);
      font-size: 2rem;
      font-weight: 500;
    }
  }
</style>
```

### Setting items by name

You can assign names to carousel items using the `name` attribute. When a carousel item is named, you can use the `active-name` attribute on the carousel to point to the respective item. This is a convenient way to reference specific slides without having to track index numbers.

```html {.example}
<ichabod-carousel active-name="fourth" label="Named slides" id="carousel__named">
  <ichabod-carousel-item name="first">Slide 1</ichabod-carousel-item>
  <ichabod-carousel-item name="second">Slide 2</ichabod-carousel-item>
  <ichabod-carousel-item name="third">Slide 3</ichabod-carousel-item>
  <ichabod-carousel-item name="fourth">Slide 4</ichabod-carousel-item>
  <ichabod-carousel-item name="fifth">Slide 5</ichabod-carousel-item>
</ichabod-carousel>

<style>
  #carousel__named {
    ichabod-carousel-item {
      background: var(--ichabod-neutral-fill-softer);
      color: var(--ichabod-text-muted);
      font-size: 2rem;
      font-weight: 500;
    }
  }

  .controls {
    display: flex;
    gap: 1rem;
    justify-content: center;
    margin-top: 1rem;
  }
</style>

<script>
  const namedCarousel = document.getElementById('carousel__named');
  
  namedCarousel.addEventListener('ichabod-item-change', event => {
    console.log(`Active slide: ${namedCarousel.activeName || 'unnamed'} (index ${event.detail.index})`);
  });
</script>
```

### Looping navigation

Add the `loop` attribute to enable looping when using navigation buttons and arrow keys. This will not cause slides to loop when scrolling.

```html {.example}
<ichabod-carousel label="Looping slides" id="carousel__loop" loop>
  <ichabod-carousel-item>Slide 1</ichabod-carousel-item>
  <ichabod-carousel-item>Slide 2</ichabod-carousel-item>
  <ichabod-carousel-item>Slide 3</ichabod-carousel-item>
  <ichabod-carousel-item>Slide 4</ichabod-carousel-item>
  <ichabod-carousel-item>Slide 5</ichabod-carousel-item>
</ichabod-carousel>

<style>
  #carousel__loop ichabod-carousel-item {
    background: var(--ichabod-neutral-fill-softer);
    color: var(--ichabod-text-muted);
    font-size: 2rem;
    font-weight: 500;
  }
</style>
```

### Hiding navigation

You can hide the previous/next buttons by adding the `without-nav` attribute. To hide the pagination dots, use the `without-pagination` attribute.

```html {.example}
<div id="carousel__without">
  <div class="controls">
    <ichabod-switch checked label="With nav"></ichabod-switch><br>
    <ichabod-switch checked label="With pagination"></ichabod-switch>
  </div>
    
  <ichabod-carousel>
    <ichabod-carousel-item>Slide 1</ichabod-carousel-item>
    <ichabod-carousel-item>Slide 2</ichabod-carousel-item>
    <ichabod-carousel-item>Slide 3</ichabod-carousel-item>
    <ichabod-carousel-item>Slide 4</ichabod-carousel-item>
    <ichabod-carousel-item>Slide 5</ichabod-carousel-item>
  </ichabod-carousel>
</div>

<script>
  const container = document.getElementById('carousel__without');
  const carousel = container.querySelector('ichabod-carousel');
  const navSwitch = container.querySelectorAll('ichabod-switch')[0];
  const paginationSwitch = container.querySelectorAll('ichabod-switch')[1];

  navSwitch.addEventListener('input', () => {
    carousel.toggleAttribute('without-nav', !navSwitch.checked);
  });

  paginationSwitch.addEventListener('input', () => {
    carousel.toggleAttribute('without-pagination', !paginationSwitch.checked);
  });
</script>

<style>
  #carousel__without {
    display: flex;
    flex-direction: column;
    gap: 1rem;

    .controls {
      display: flex;
      gap: 1rem; 
      justify-content: center;
    }    

    ichabod-carousel-item {
      background: var(--ichabod-neutral-fill-softer);
      color: var(--ichabod-text-muted);
      font-size: 2rem;
      font-weight: 500;
    }
  }
</style>
```

### Varying widths

You can create carousel items with various widths and max widths by applying the appropriate styles to each item.

```html {.example}
<ichabod-carousel label="Cat nap slideshow" id="carousel__varying">
  <ichabod-carousel-item>Slide 1</ichabod-carousel-item>
  <ichabod-carousel-item style="max-width: 350px;">Slide 2</ichabod-carousel-item>
  <ichabod-carousel-item style="max-width: 200px;">Slide 3</ichabod-carousel-item>
  <ichabod-carousel-item>Slide 4</ichabod-carousel-item>
  <ichabod-carousel-item style="max-width: 450px;">Slide 5</ichabod-carousel-item>
</ichabod-carousel>

<style>
  #carousel__varying {
    ichabod-carousel-item {
      background: var(--ichabod-neutral-fill-softer);
      color: var(--ichabod-text-muted);
      font-size: 2rem;
      font-weight: 500;
    }
  }
</style>
```

### Styling carousels

Carousels come with a simple, minimal appearance. Feel free to customize them with your own styles.

```html {.example}
<ichabod-carousel id="carousel__styling">
  <ichabod-carousel-item>
    <img src="https://images.unsplash.com/photo-1737912031624-e17ba0d7f673?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="A gray and white cat sleeps on a blanket with evening lights in the background">
  </ichabod-carousel-item>
  <ichabod-carousel-item>
    <img src="https://images.unsplash.com/photo-1707520595303-d6b499aa84af?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="A kitten sleeps peacefully on the floor">
  </ichabod-carousel-item>
  <ichabod-carousel-item>
    <img src="https://images.unsplash.com/photo-1626603084013-1bf8c6627707?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="An orange cat sleeps peacefully at the edge of a bed">
  </ichabod-carousel-item>
  <ichabod-carousel-item>
    <img src="https://images.unsplash.com/photo-1664037170371-045dee5604a3?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="A sleepy cat looks up in dim, hazy purple lighting">
  </ichabod-carousel-item>  
  <ichabod-carousel-item>
    <img src="https://images.unsplash.com/photo-1518143099890-1e8a03745563?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="A gray cat curled up but keeping an eye out">
  </ichabod-carousel-item>  
</ichabod-carousel>

<style>
  #carousel__styling {
    --dot-size: .75rem;
    --dot-color: #fff4;
    --dot-active-color: white;

    &::part(items) {
      gap: .5rem;
    }

    /* Previous & next buttons */
    &::part(previous-button),
    &::part(next-button) {
      position: absolute;
      top: calc(50% - 2.5rem);
      width: 5rem;
      height: 5rem;
      border-radius: var(--ichabod-border-radius-md);
      font-size: 1.5rem;
      background: none;
      color: white;
    }

    &::part(previous-button) {
      left: 0;
    }

    &::part(next-button) {
      right: 0;
    }

    &::part(previous-button):disabled,
    &::part(next-button):disabled {
      display: none;
    }

    /* Pagination container */
    &::part(pagination) {
      position: absolute;
      bottom: 3rem;
      width: 100%;
      justify-content: center;
    }

    &::part(pagination-dot):focus-visible {
      outline-width: 1.5px;
      outline-offset: 2px;
      outline-color: var(--ichabod-text-muted);
    }
  }
</style>
```


