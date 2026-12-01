import type { CSSProperties } from 'react'
import { KEY_ROWS } from '../data/keyboard'

export function Keyboard({
  pressed,
  onPress,
  onRelease,
  onArm,
}: {
  pressed: ReadonlySet<string>
  onPress: (code: string, arm?: boolean) => void
  onRelease: (code: string) => void
  onArm: () => void
}) {
  return (
    <div
      className="mk-board"
      role="group"
      tabIndex={0}
      aria-label="Interactive 65 percent keyboard demo. Focus or click the board, then type anywhere."
      onFocus={onArm}
    >
      {KEY_ROWS.map((row, rowIndex) => (
        <div className="mk-row" key={rowIndex}>
          {row.map((key) => (
            <button
              key={key.code}
              type="button"
              tabIndex={-1}
              aria-label={key.aria}
              data-code={key.code}
              className={`mk-key ${key.width > 1 ? 'mk-key--wide' : ''} ${
                pressed.has(key.code) ? 'is-pressed' : ''
              }`}
              style={{ '--span': Math.round(key.width * 4) } as CSSProperties}
              onPointerDown={() => onPress(key.code, true)}
              onPointerUp={() => onRelease(key.code)}
              onPointerLeave={() => onRelease(key.code)}
              onPointerCancel={() => onRelease(key.code)}
              onClick={(event) => {
                if (event.detail === 0) onPress(key.code, true)
              }}
            >
              <span className="mk-cap">
                <span className="mk-legend">{key.label}</span>
              </span>
            </button>
          ))}
        </div>
      ))}
    </div>
  )
}
