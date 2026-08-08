export default function FormField({
  label,
  name,
  register,
  type = "text",
  placeholder,
  error,
  touched,
  autoComplete,
  rightAdornment,
}) {
  const stateClass = error
    ? "field__input--error"
    : touched
    ? "field__input--valid"
    : "";

  return (
    <div className="field">
      <label className="field__label" htmlFor={name}>
        {label}
      </label>
      <div className="field__control">
        <input
          id={name}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className={`field__input ${stateClass}`}
          aria-invalid={!!error}
          aria-describedby={error ? `${name}-error` : undefined}
          {...register(name)}
        />
        {rightAdornment}
      </div>
      {error && (
        <p className="field__error" id={`${name}-error`} role="alert">
          <span aria-hidden="true">&#10007;</span>
          {error.message}
        </p>
      )}
    </div>
  );
}
