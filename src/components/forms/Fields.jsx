import { useRef, useState } from 'react'
import { AlertCircle, UploadCloud, X } from 'lucide-react'
import { cn } from '../../lib/utils'

const describedBy = (name, error, hint) => {
  const ids = []
  if (hint) ids.push(`${name}-hint`)
  if (error) ids.push(`${name}-error`)
  return ids.length ? ids.join(' ') : undefined
}

export function FieldShell({ label, name, required, error, hint, children, className }) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={name} className="text-[0.78rem] font-medium text-ink-800">
        {label}
        {required ? (
          <span aria-hidden="true" className="ml-1 text-brand-700">
            *
          </span>
        ) : (
          <span className="ml-1 font-normal text-steel-400">(optional)</span>
        )}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${name}-hint`} className="text-[0.7rem] leading-5 text-steel-500">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${name}-error`} className="flex items-start gap-1.5 text-[0.72rem] leading-5 text-red-700">
          <AlertCircle aria-hidden="true" className="mt-0.5 h-3 w-3 shrink-0" strokeWidth={2} />
          {error}
        </p>
      ) : null}
    </div>
  )
}

export function TextField({
  label,
  name,
  value,
  onChange,
  error,
  hint,
  required,
  type = 'text',
  placeholder,
  autoComplete,
  className,
  ...props
}) {
  return (
    <FieldShell label={label} name={name} required={required} error={error} hint={hint} className={className}>
      <input
        id={name}
        name={name}
        type={type}
        value={value ?? ''}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required={required}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy(name, error, hint)}
        className={cn('field-base', error && 'field-error')}
        {...props}
      />
    </FieldShell>
  )
}

export function SelectField({
  label,
  name,
  value,
  onChange,
  options = [],
  error,
  hint,
  required,
  placeholder = 'Select an option',
  className,
}) {
  return (
    <FieldShell label={label} name={name} required={required} error={error} hint={hint} className={className}>
      <select
        id={name}
        name={name}
        value={value ?? ''}
        onChange={onChange}
        required={required}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy(name, error, hint)}
        className={cn('field-base select-chevron', error && 'field-error', !value && 'text-steel-400')}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FieldShell>
  )
}

export function TextareaField({
  label,
  name,
  value,
  onChange,
  error,
  hint,
  required,
  rows = 4,
  placeholder,
  className,
}) {
  return (
    <FieldShell label={label} name={name} required={required} error={error} hint={hint} className={className}>
      <textarea
        id={name}
        name={name}
        rows={rows}
        value={value ?? ''}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy(name, error, hint)}
        className={cn('field-base resize-y', error && 'field-error')}
      />
    </FieldShell>
  )
}

const MAX_FILE_MB = 10

export function FileField({ label, name, file, onChange, error, hint, accept, required, className }) {
  const inputRef = useRef(null)
  const [dragging, setDragging] = useState(false)

  const handleFiles = (fileList) => {
    const next = fileList?.[0] || null
    onChange(next)
  }

  return (
    <FieldShell label={label} name={name} required={required} error={error} hint={hint} className={className}>
      <div
        onDragOver={(event) => {
          event.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault()
          setDragging(false)
          handleFiles(event.dataTransfer.files)
        }}
        className={cn(
          'relative flex flex-col items-start gap-2 border border-dashed bg-white p-4 transition-colors',
          dragging ? 'border-brand-500 bg-brand-100/40' : 'border-ink-900/25',
          error && 'border-red-600/70',
        )}
      >
        {file ? (
          <div className="flex w-full items-center justify-between gap-3">
            <span className="truncate text-[0.8rem] text-ink-800">{file.name}</span>
            <button
              type="button"
              onClick={() => {
                onChange(null)
                if (inputRef.current) inputRef.current.value = ''
              }}
              aria-label="Remove attached file"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink-900/15 text-steel-600 hover:border-ink-900/40 hover:text-ink-900"
            >
              <X className="h-3.5 w-3.5" strokeWidth={2} />
            </button>
          </div>
        ) : (
          <>
            <UploadCloud aria-hidden="true" className="h-5 w-5 text-brand-600" strokeWidth={1.7} />
            <p className="text-[0.78rem] leading-5 text-steel-600">
              Drag a file here, or{' '}
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="font-medium text-ink-900 underline decoration-brand-500 decoration-2 underline-offset-2 hover:text-brand-700"
              >
                browse
              </button>
            </p>
            <p className="text-[0.68rem] text-steel-500">PDF, image, spreadsheet or drawing · up to {MAX_FILE_MB} MB</p>
          </>
        )}
        <input
          ref={inputRef}
          id={name}
          name={name}
          type="file"
          accept={accept || '.pdf,.jpg,.jpeg,.png,.dwg,.dxf,.xls,.xlsx,.csv,.doc,.docx'}
          onChange={(event) => handleFiles(event.target.files)}
          className="sr-only"
          aria-describedby={describedBy(name, error, hint)}
        />
      </div>
    </FieldShell>
  )
}

export function CheckboxField({ name, checked, onChange, error, children }) {
  return (
    <div>
      <div className="flex items-start gap-3">
        <input
          id={name}
          name={name}
          type="checkbox"
          checked={Boolean(checked)}
          onChange={onChange}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? `${name}-error` : undefined}
          className="mt-0.5 h-4 w-4 shrink-0 rounded-sm border-ink-900/30 text-brand-600 accent-brand-600"
        />
        <label htmlFor={name} className="text-[0.76rem] leading-5 text-steel-600">
          {children}
        </label>
      </div>
      {error ? (
        <p id={`${name}-error`} className="mt-1.5 flex items-start gap-1.5 text-[0.72rem] text-red-700">
          <AlertCircle aria-hidden="true" className="mt-0.5 h-3 w-3 shrink-0" strokeWidth={2} />
          {error}
        </p>
      ) : null}
    </div>
  )
}

export { MAX_FILE_MB }
