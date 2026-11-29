import { asset } from '../lib/asset'

export function KeycapMark({
  large = false,
  className = '',
}: {
  large?: boolean
  className?: string
}) {
  const size = large ? 68 : 34

  return (
    <img
      src={asset('images/brand/mechkeys-symbol.svg')}
      width={size}
      height={size}
      className={`keycap-mark ${large ? 'keycap-mark--lg' : ''} ${className}`}
      alt=""
      aria-hidden="true"
      draggable={false}
    />
  )
}
