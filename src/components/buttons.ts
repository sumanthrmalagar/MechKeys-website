export type ButtonVariant = 'ink' | 'outline'
export type ButtonSize = 'md' | 'sm'

export function buttonClass(
  variant: ButtonVariant = 'ink',
  size: ButtonSize = 'md',
  className = '',
): string {
  const base =
    'inline-flex items-center justify-center gap-2.5 rounded-[3px] border font-medium transition-[background-color,border-color,color,transform] duration-150 active:scale-[.98] disabled:pointer-events-none disabled:opacity-50'

  const variants: Record<ButtonVariant, string> = {
    ink: 'border-ink bg-ink text-paper hover:border-ink hover:bg-ink/90',
    outline:
      'border-line-strong bg-transparent text-ink hover:border-ink hover:bg-ink/5',
  }

  const sizes: Record<ButtonSize, string> = {
    md: 'h-12 px-5 text-[13.5px]',
    sm: 'h-11 px-3.5 text-[12.5px]',
  }

  return `${base} ${variants[variant]} ${sizes[size]} ${className}`
}
