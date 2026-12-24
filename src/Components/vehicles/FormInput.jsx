function FormInput({
  name,
  register,
  error,
  placeholder,
  type = "text",
  options = [],
  registerOptions = {},
}) {
  const listId = `options-${name}`;

  return (
    <div className="min-w-0">
      <input
        id={name}
        type={type}
        list={options.length > 0 ? listId : undefined}
        placeholder={placeholder}
        autoComplete="off"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        {...register(name, registerOptions)}
        className={`
          h-12 w-full rounded-xl border bg-white px-4
          text-sm text-slate-800 outline-none
          ${error ? "border-red-500" : "border-slate-200"}
        `}
      />

      {options.length > 0 && (
        <datalist id={listId}>
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              label={option.label}
            />
          ))}
        </datalist>
      )}
      {error && (
        <p
          id={`${name}-error`}
          role="alert"
          className="mt-2 text-xs font-medium text-red-500"
        >
          {error.message}
        </p>
      )}
    </div>
  );
}

export default FormInput;
