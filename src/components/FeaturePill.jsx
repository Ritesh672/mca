const FeaturePill = ({ icon, label }) => {
  return (
    <div className="inline-flex h-[42px] w-full items-center gap-2 rounded-xl border border-mca-border bg-mca-pill px-4 py-2 text-base leading-6 text-mca-ink sm:w-auto">
      <span
        className="grid size-[18px] place-items-center rounded bg-mca-blue/10 text-[10px] font-extrabold text-mca-blue"
        aria-hidden="true"
      >
        {icon}
      </span>
      <span>{label}</span>
    </div>
  )
}

export default FeaturePill
