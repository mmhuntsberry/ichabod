import { css } from 'lit';

export default css`
  :host {
    display: flex;
    align-items: center;
    width: 100%;
    padding-inline: 1em;
    padding-block: 1em;
    gap: 1em;
    border-width: var(--ichabod-border-width);
    border-style: var(--ichabod-border-style);
    border-radius: var(--ichabod-border-radius-md);
  }

  /* Neutral */
  :host([variant='neutral']) {
    border-color: var(--ichabod-neutral-stroke-softer);
    background-color: var(--ichabod-neutral-fill-softer);
  }

  :host([variant='neutral']) #icon {
    color: var(--ichabod-neutral-text-colorful);
  }

  /* Primary */
  :host([variant='primary']) {
    border-color: var(--ichabod-primary-stroke-softer);
    background-color: var(--ichabod-primary-fill-softer);
  }

  :host([variant='primary']) #icon {
    color: var(--ichabod-primary-text-colorful);
  }

  /* Constructive */
  :host([variant='constructive']) {
    border-color: var(--ichabod-constructive-stroke-softer);
    background-color: var(--ichabod-constructive-fill-softer);
  }

  :host([variant='constructive']) #icon {
    color: var(--ichabod-constructive-text-colorful);
  }

  /* Destructive */
  :host([variant='destructive']) {
    border-color: var(--ichabod-destructive-stroke-softer);
    background-color: var(--ichabod-destructive-fill-softer);
  }

  :host([variant='destructive']) #icon {
    color: var(--ichabod-destructive-text-colorful);
  }

  #icon {
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    align-self: start;
    justify-content: center;
    max-width: 1.5em;
    max-height: 1.5em;
    font-size: 1.5em;
  }
`;
