export interface KeyDef {
  code: string
  label: string
  width: number
  aria: string
}

export const KEY_ROWS: KeyDef[][] = [
  [
    { code: 'Escape', label: 'esc', width: 1, aria: 'Escape' },
    { code: 'Digit1', label: '1', width: 1, aria: '1' },
    { code: 'Digit2', label: '2', width: 1, aria: '2' },
    { code: 'Digit3', label: '3', width: 1, aria: '3' },
    { code: 'Digit4', label: '4', width: 1, aria: '4' },
    { code: 'Digit5', label: '5', width: 1, aria: '5' },
    { code: 'Digit6', label: '6', width: 1, aria: '6' },
    { code: 'Digit7', label: '7', width: 1, aria: '7' },
    { code: 'Digit8', label: '8', width: 1, aria: '8' },
    { code: 'Digit9', label: '9', width: 1, aria: '9' },
    { code: 'Digit0', label: '0', width: 1, aria: '0' },
    { code: 'Minus', label: '−', width: 1, aria: 'Minus' },
    { code: 'Equal', label: '=', width: 1, aria: 'Equals' },
    { code: 'Backspace', label: 'bksp', width: 2, aria: 'Backspace' },
  ],
  [
    { code: 'Tab', label: 'tab', width: 1.5, aria: 'Tab' },
    { code: 'KeyQ', label: 'Q', width: 1, aria: 'Q' },
    { code: 'KeyW', label: 'W', width: 1, aria: 'W' },
    { code: 'KeyE', label: 'E', width: 1, aria: 'E' },
    { code: 'KeyR', label: 'R', width: 1, aria: 'R' },
    { code: 'KeyT', label: 'T', width: 1, aria: 'T' },
    { code: 'KeyY', label: 'Y', width: 1, aria: 'Y' },
    { code: 'KeyU', label: 'U', width: 1, aria: 'U' },
    { code: 'KeyI', label: 'I', width: 1, aria: 'I' },
    { code: 'KeyO', label: 'O', width: 1, aria: 'O' },
    { code: 'KeyP', label: 'P', width: 1, aria: 'P' },
    { code: 'BracketLeft', label: '[', width: 1, aria: 'Left bracket' },
    { code: 'BracketRight', label: ']', width: 1, aria: 'Right bracket' },
    { code: 'Backslash', label: '\\', width: 1.5, aria: 'Backslash' },
  ],
  [
    { code: 'CapsLock', label: 'caps', width: 1.75, aria: 'Caps Lock' },
    { code: 'KeyA', label: 'A', width: 1, aria: 'A' },
    { code: 'KeyS', label: 'S', width: 1, aria: 'S' },
    { code: 'KeyD', label: 'D', width: 1, aria: 'D' },
    { code: 'KeyF', label: 'F', width: 1, aria: 'F' },
    { code: 'KeyG', label: 'G', width: 1, aria: 'G' },
    { code: 'KeyH', label: 'H', width: 1, aria: 'H' },
    { code: 'KeyJ', label: 'J', width: 1, aria: 'J' },
    { code: 'KeyK', label: 'K', width: 1, aria: 'K' },
    { code: 'KeyL', label: 'L', width: 1, aria: 'L' },
    { code: 'Semicolon', label: ';', width: 1, aria: 'Semicolon' },
    { code: 'Quote', label: "'", width: 1, aria: 'Quote' },
    { code: 'Enter', label: 'enter', width: 2.25, aria: 'Enter' },
  ],
  [
    { code: 'ShiftLeft', label: 'shift', width: 2.25, aria: 'Left Shift' },
    { code: 'KeyZ', label: 'Z', width: 1, aria: 'Z' },
    { code: 'KeyX', label: 'X', width: 1, aria: 'X' },
    { code: 'KeyC', label: 'C', width: 1, aria: 'C' },
    { code: 'KeyV', label: 'V', width: 1, aria: 'V' },
    { code: 'KeyB', label: 'B', width: 1, aria: 'B' },
    { code: 'KeyN', label: 'N', width: 1, aria: 'N' },
    { code: 'KeyM', label: 'M', width: 1, aria: 'M' },
    { code: 'Comma', label: ',', width: 1, aria: 'Comma' },
    { code: 'Period', label: '.', width: 1, aria: 'Period' },
    { code: 'Slash', label: '/', width: 1, aria: 'Slash' },
    { code: 'ShiftRight', label: 'shift', width: 1.75, aria: 'Right Shift' },
    { code: 'ArrowUp', label: '↑', width: 1, aria: 'Up arrow' },
  ],
  [
    { code: 'ControlLeft', label: 'ctrl', width: 1.25, aria: 'Left Control' },
    { code: 'MetaLeft', label: 'win', width: 1.25, aria: 'Windows or Super key' },
    { code: 'AltLeft', label: 'alt', width: 1.25, aria: 'Left Alt' },
    { code: 'Space', label: '', width: 7, aria: 'Space' },
    { code: 'AltRight', label: 'alt', width: 1.25, aria: 'Right Alt' },
    { code: 'ArrowLeft', label: '←', width: 1, aria: 'Left arrow' },
    { code: 'ArrowDown', label: '↓', width: 1, aria: 'Down arrow' },
    { code: 'ArrowRight', label: '→', width: 1, aria: 'Right arrow' },
  ],
]

export const ALL_KEY_CODES = KEY_ROWS.flat().map((key) => key.code)

export const KEY_CODE_SET = new Set(ALL_KEY_CODES)

export const NAV_CODES = new Set([
  'Space',
  'Enter',
  'Backspace',
  'ArrowUp',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'Tab',
  'Escape',
])

export const NAV_PREVENT_CODES = new Set([
  'Space',
  'Enter',
  'Backspace',
  'ArrowUp',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
])
