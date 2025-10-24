/**
 * Emitted when the joystick is about to start being interacted with. Calling `event.preventDefault` will prevent the
 * joystick from activating.
 */
export class IchabodJoystickBeforeStartEvent extends Event {
  readonly detail: IchabodJoystickEventDetails;

  constructor(detail: IchabodJoystickEventDetails, options = { cancelable: true }) {
    super('ichabod-joystick-before-start', { bubbles: true, cancelable: options.cancelable, composed: true });
    this.detail = detail;
  }
}

/**
 * Emitted after the joystick has started being interacted with.
 */
export class IchabodJoystickStartEvent extends Event {
  readonly detail: IchabodJoystickEventDetails;

  constructor(detail: IchabodJoystickEventDetails) {
    super('ichabod-joystick-start', { bubbles: true, cancelable: false, composed: true });
    this.detail = detail;
  }
}

/**
 * Emitted continuously while the joystick is being moved.
 */
export class IchabodJoystickMoveEvent extends Event {
  readonly detail: IchabodJoystickEventDetails;

  constructor(detail: IchabodJoystickEventDetails) {
    super('ichabod-joystick-move', { bubbles: true, cancelable: false, composed: true });
    this.detail = detail;
  }
}

/**
 * Emitted when the joystick is about to stop being interacted with. Calling `event.preventDefault` will prevent the
 * joystick from stopping.
 */
export class IchabodJoystickBeforeStopEvent extends Event {
  readonly detail: IchabodJoystickEventDetails;

  constructor(detail: IchabodJoystickEventDetails, options = { cancelable: true }) {
    super('ichabod-joystick-before-stop', { bubbles: true, cancelable: options.cancelable, composed: true });
    this.detail = detail;
  }
}

/**
 * Emitted after the joystick has stopped being interacted with.
 */
export class IchabodJoystickStopEvent extends Event {
  readonly detail: IchabodJoystickEventDetails;

  constructor(detail: IchabodJoystickEventDetails) {
    super('ichabod-joystick-stop', { bubbles: true, cancelable: false, composed: true });
    this.detail = detail;
  }
}

/**
 * Interface defining the details payload for joystick events.
 */
interface IchabodJoystickEventDetails {
  /** The angle of the joystick in degrees (0° at top, clockwise). */
  angle: number;
  /** The normalized distance from the center (0-1). */
  distance: number;
  /** The normalized x-coordinate (-1 to 1). */
  x: number;
  /** The normalized y-coordinate (-1 to 1). */
  y: number;
}

declare global {
  interface GlobalEventHandlersEventMap {
    'ichabod-joystick-before-start': IchabodJoystickBeforeStartEvent;
    'ichabod-joystick-start': IchabodJoystickStartEvent;
    'ichabod-joystick-move': IchabodJoystickMoveEvent;
    'ichabod-joystick-before-stop': IchabodJoystickBeforeStopEvent;
    'ichabod-joystick-stop': IchabodJoystickStopEvent;
  }
}
