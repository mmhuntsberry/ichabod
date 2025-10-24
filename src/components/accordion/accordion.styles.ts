import { css } from 'lit';

export default css`
  :host {
    --duration: 200ms;
    --easing: ease;
    --border-color: var(--ichabod-neutral-stroke-softer);
    --border-width: var(--ichabod-border-width);
    --border-style: var(--ichabod-border-style);
    --border-radius: var(--ichabod-border-radius-md);

    display: flex;
    flex-direction: column;
    width: 100%;
  }

  /* Contained appearance */
  :host([appearance='contained']) {
    border: var(--border-style) var(--border-width) var(--border-color);
    border-radius: var(--ichabod-border-radius-md);
    background-color: var(--ichabod-paper-color);
    box-shadow: var(--ichabod-shadow-softer);
  }

  /* Separated appearance */
  :host([appearance='separated']) {
    gap: 1em;
  }
`;
