const LoginField = ({
  icon,
  label,
  type = 'text',
  placeholder,
  actionLabel,
  actionHref,
}) => {
  return (
    <label className="flex flex-col gap-1">
      <span className="flex items-center justify-between gap-4 px-1 text-base leading-6 text-mca-muted">
        <span>{label}</span>
        {actionLabel && (
          <a className="text-mca-blue-dark no-underline" href={actionHref}>
            {actionLabel}
          </a>
        )}
      </span>
      <span className="relative block">
        <span
          className="absolute left-[13px] top-1/2 grid h-5 w-[18px] -translate-y-1/2 place-items-center text-[13px] font-extrabold text-mca-blue"
          aria-hidden="true"
        >
          {icon}
        </span>
        <input
          className="h-[50px] w-full rounded-xl border border-black/10 bg-white py-[13px] pl-10 pr-4 text-mca-ink outline-none placeholder:text-gray-500 focus:border-mca-blue focus:shadow-[0_0_0_4px_rgba(24,95,165,0.12)]"
          type={type}
          placeholder={placeholder}
        />
      </span>
    </label>
  )
}

export default LoginField
