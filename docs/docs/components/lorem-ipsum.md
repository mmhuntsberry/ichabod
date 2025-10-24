---
title: Lorem Ipsum
layout: component
---

Placeholder text, commonly referred to as [lorem ipsum](https://en.wikipedia.org/wiki/Lorem_ipsum), is useful for displaying the visual form of a document without using actual content. You can use this component instead of copying and pasting large quantities of text from online generators.

Unless you [provide a seed](#seeding-the-generator), each refresh will yield unique content, allowing you to test the flexibility of your designs. The default behavior outputs a few sentences.

```html {.example}
<ichabod-lorem-ipsum></ichabod-lorem-ipsum>
```

## Examples

### Titles & headings

Set the `type` attribute to `title` to generate text suitable for a title or heading. The `length` attribute controls how many words will be output.

```html {.example}
<h4><ichabod-lorem-ipsum type="title" length="2-6"></ichabod-lorem-ipsum></h4>
```

:::info
Some attributes herein allow you to specify a minimum and maximum range using the `{min}-{max}` syntax, e.g. `length="2-6"`.
:::

### Sentences

Set the `type` attribute to `sentence` to generate sentences. The `length` attribute controls how many sentences are generated. You can specify how many words are in each sentence with the `words-per-sentence` attribute.

```html {.example}
<ichabod-lorem-ipsum type="sentence" length="2-3"></ichabod-lorem-ipsum>
```

### Paragraphs

Set the `type` attribute to `paragraph` to generate HTML paragraphs. The `length` attribute controls how many paragraphs are generated. Additional fine tuning can be done with the `words-per-sentence` and `sentences-per-paragraph` attributes.

```html {.example}
<ichabod-lorem-ipsum type="paragraph" length="2-4"></ichabod-lorem-ipsum>
```

### Lists

Set the `type` attribute to `ol` or `ul` to generate HTML lists. The `length` attribute controls how many list items are generated. The number of words in each list item can be controlled with the `words-per-sentence` attribute.

```html {.example}
<ichabod-lorem-ipsum type="ol" length="3-6" words-per-sentence="2-3"></ichabod-lorem-ipsum>
<br>
<ichabod-lorem-ipsum type="ul" length="3-6" words-per-sentence="2-3"></ichabod-lorem-ipsum>
```

### Seeding the generator

By default, the generator will produce random content every time it runs. If you want to force the output to be the same every time, provide a non-zero seed number using the `seed` attribute.

```html {.example}
<ichabod-slider 
  label="Seed" 
  min="1" 
  max="5"
  value="3" 
  with-markers 
  with-tooltip 
  style="margin-block-end: 2rem;"
></ichabod-slider>
<ichabod-lorem-ipsum seed="3" id="lorem-ipsum__seed"></ichabod-lorem-ipsum>

<script>
  const loremIpsum = document.getElementById('lorem-ipsum__seed');
  const slider = loremIpsum.previousElementSibling;

  slider.addEventListener('ichabod-input', () => loremIpsum.seed = slider.value);
</script>
```

<style>
  /* For the demos */
  ichabod-lorem-ipsum :last-child {
    margin-block-end: 0;
  }
</style>