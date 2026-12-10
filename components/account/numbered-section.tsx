interface NumberedSectionProps {
  /** Shown as "01", "02", ... */
  step: number
  title: string
  description?: string
  optional?: boolean
  children: React.ReactNode
}

/** One numbered part of a long form, e.g. "01 Job details" */
const NumberedSection = ({ step, title, description, optional, children }: NumberedSectionProps) => (
  <section className="flex flex-col gap-4 rounded-[14px] border border-[#E0E5F0] bg-white px-5 py-5 sm:px-6" aria-labelledby={`section-${step}`}>
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-3">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-[9px] bg-[#F3F5FF] text-xs font-semibold text-secondary-blue tabular-nums">
          {String(step).padStart(2, "0")}
        </span>
        <h2 id={`section-${step}`} className="flex-1 text-lg font-semibold text-secondary-blue sm:text-xl">
          {title}
        </h2>
        {optional && <span className="rounded-full bg-[#F3F5FF] px-2 py-0.5 text-[11px] font-semibold text-[#535E77]">Optional</span>}
      </div>
      {description && <p className="text-xs leading-[18px] text-[#535E77]">{description}</p>}
    </div>
    {children}
  </section>
)

export default NumberedSection
