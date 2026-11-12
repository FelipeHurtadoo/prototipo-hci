import { useId, useState } from 'react'
import { AlertCircle, Check, Eye, EyeOff } from 'lucide-react'

/**
 * Campo de texto con etiqueta persistente, mensaje de ayuda y error.
 * El error se comunica con icono + texto + color (nunca solo color).
 */
export function TextField({
  label,
  hint,
  error,
  valid = false,
  icon: Icon,
  type = 'text',
  className = '',
  ...rest
}) {
  const id = useId()
  const isPassword = type === 'password'
  const [reveal, setReveal] = useState(false)
  const inputType = isPassword && reveal ? 'text' : type
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-semibold text-ink-soft">
        {label}
      </label>

      <div
        className={[
          'flex items-center gap-2 rounded-xl border bg-white px-3.5 transition-colors',
          'min-h-[52px]',
          error
            ? 'border-danger bg-danger/[0.03]'
            : valid
              ? 'border-pine-400'
              : 'border-ink-line focus-within:border-pine-500',
        ].join(' ')}
      >
        {Icon ? <Icon size={18} className={error ? 'text-danger' : 'text-ink-mute'} aria-hidden="true" /> : null}

        <input
          id={id}
          type={inputType}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className="peer h-[52px] w-full bg-transparent text-[15px] text-ink outline-none placeholder:text-ink-mute/70"
          {...rest}
        />

        {isPassword ? (
          <button
            type="button"
            onClick={() => setReveal((v) => !v)}
            aria-label={reveal ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            aria-pressed={reveal}
            className="-mr-1 grid h-11 w-11 shrink-0 place-items-center rounded-lg text-ink-mute transition-colors hover:bg-paper hover:text-ink"
          >
            {/* El icono refleja el estado actual: ojo tachado = oculta, ojo abierto = visible */}
            {reveal ? <Eye size={18} /> : <EyeOff size={18} />}
          </button>
        ) : null}

        {valid && !isPassword && !error ? (
          <Check size={18} className="shrink-0 text-pine-500" aria-hidden="true" />
        ) : null}
      </div>

      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-start gap-1.5 text-[13px] font-medium text-danger">
          <AlertCircle size={15} className="mt-px shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-[12.5px] text-ink-mute">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

export function SelectField({ label, error, options = [], className = '', ...rest }) {
  const id = useId()
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-semibold text-ink-soft">
        {label}
      </label>
      <select
        id={id}
        aria-invalid={Boolean(error) || undefined}
        className={[
          'min-h-[52px] w-full rounded-xl border bg-white px-3.5 text-[15px] text-ink outline-none transition-colors',
          error ? 'border-danger' : 'border-ink-line focus:border-pine-500',
        ].join(' ')}
        {...rest}
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      {error ? (
        <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium text-danger">
          <AlertCircle size={15} aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  )
}

export function TextAreaField({ label, hint, counter, maxLength, className = '', value = '', ...rest }) {
  const id = useId()
  return (
    <div className={className}>
      <div className="mb-1.5 flex items-baseline justify-between">
        <label htmlFor={id} className="text-[13px] font-semibold text-ink-soft">
          {label}
        </label>
        {counter && maxLength ? (
          <span className="text-[12px] tabular-nums text-ink-mute">
            {value.length}/{maxLength}
          </span>
        ) : null}
      </div>
      <textarea
        id={id}
        value={value}
        maxLength={maxLength}
        className="w-full resize-none rounded-xl border border-ink-line bg-white p-3.5 text-[15px] leading-relaxed text-ink outline-none transition-colors placeholder:text-ink-mute/70 focus:border-pine-500"
        {...rest}
      />
      {hint ? <p className="mt-1.5 text-[12.5px] text-ink-mute">{hint}</p> : null}
    </div>
  )
}

export function CheckboxField({ label, checked, onChange, error, id: providedId }) {
  const generated = useId()
  const id = providedId || generated
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 py-1">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={Boolean(error) || undefined}
          className={[
            'mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded-[6px] accent-pine-600',
            error ? 'outline outline-1 outline-danger' : '',
          ].join(' ')}
        />
        <span className="text-[13.5px] leading-snug text-ink-soft">{label}</span>
      </label>
      {error ? (
        <p role="alert" className="ml-8 mt-1 flex items-center gap-1.5 text-[13px] font-medium text-danger">
          <AlertCircle size={15} aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  )
}
