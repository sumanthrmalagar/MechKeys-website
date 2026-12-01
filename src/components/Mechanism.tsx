import { Container } from './Container'
import { SectionLabel } from './SectionLabel'
import { asset } from '../lib/asset'

const steps = [
  {
    n: 'i.',
    title: 'Capture',
    body: 'A keyboard-only Raw Input worker on Windows; evdev on Linux. The worker ignores software-injected keys, and the typed character is discarded before it can be stored.',
    fact: 'Raw Input · evdev · X11 + Wayland',
  },
  {
    n: 'ii.',
    title: 'Route',
    body: 'Each key becomes a category - regular, editing, modifiers, navigation, function, media, numpad, mouse, and locks. Nine groups, per-group gain, hold-repeat, and device filters.',
    fact: 'Nine key groups · category gain',
  },
  {
    n: 'iii.',
    title: 'Mix',
    body: 'A 48-voice PortAudio mixer overlaps fast typing instead of cutting it off. Pitch drift and stereo variation keep every hit from sounding stamped out.',
    fact: 'WASAPI · PipeWire · PulseAudio · ALSA',
  },
]

export function Mechanism() {
  return (
    <section
      id="mechanism"
      aria-labelledby="mechanism-heading"
      className="border-t border-line py-[clamp(78px,9vw,126px)]"
    >
      <Container>
        <div className="grid gap-9 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-24">
          <div>
            <h2
              id="mechanism-heading"
              className="text-balance font-serif text-[clamp(2.5rem,5.4vw,3.75rem)] font-normal leading-[0.98] tracking-[-0.02em]"
            >
              A keypress,
              <br />
              <em className="italic text-rust">end to end.</em>
            </h2>
            <SectionLabel number="01">The mechanism</SectionLabel>
            <p className="mt-5 max-w-[38ch] text-[13.5px] leading-[1.68] text-muted text-pretty">
              MechKeys is a tray app, not a driver. It listens system-wide,
              routes each key to a category, and plays a sample from the active
              pack. The character never leaves the hook.
            </p>
          </div>

          <ol className="border-t border-line-strong">
            {steps.map((step) => (
              <li
                className="grid grid-cols-[38px_minmax(0,1fr)] gap-[18px] border-b border-line py-[22px]"
                key={step.n}
              >
                <span className="font-serif text-[24px] italic leading-[1.1] text-rust">
                  {step.n}
                </span>
                <div>
                  <h3 className="mb-1.5 font-serif text-[24px] font-normal leading-[1.1]">
                    {step.title}
                  </h3>
                  <p className="text-[13px] leading-[1.65] text-muted">
                    {step.body}
                  </p>
                  <span className="mt-2 block font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    {step.fact}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <figure className="mt-[clamp(44px,6vw,68px)] border border-line bg-paper p-[clamp(8px,1.6vw,16px)]">
          <img
            src={asset('images/signal-path.svg')}
            alt="Signal path diagram: keyboard, key router, sound pack, PortAudio mixer, audio output."
            width={880}
            height={220}
            loading="lazy"
            decoding="async"
            className="theme-light-image w-full"
          />
          <img
            src={asset('images/signal-path-dark.svg')}
            alt="Signal path diagram: keyboard, key router, sound pack, PortAudio mixer, audio output."
            width={880}
            height={220}
            loading="lazy"
            decoding="async"
            className="theme-dark-image w-full"
          />
          <figcaption className="mt-2.5 flex flex-col gap-1 border-t border-line pt-2.5 font-mono text-[9.5px] tracking-[0.06em] text-faint sm:flex-row sm:items-center sm:justify-between sm:gap-5">
            <span>
              <b className="font-medium tracking-[0.1em] text-muted">Fig. 02</b>{' '}
              — Capture → route → pack → mix → output.
            </span>
            <span>One key event, five quiet steps.</span>
          </figcaption>
        </figure>
      </Container>
    </section>
  )
}
