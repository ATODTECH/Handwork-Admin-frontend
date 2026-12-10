const STEPS = [
  { title: "Artisans see your request", text: "Your request is shown to artisans who offer the service you picked." },
  { title: "Offers arrive in My requests", text: "Compare the suggested price and timing." },
  { title: "You choose who to hire", text: "Nothing is agreed until you accept an offer." },
]

/** Beside the request form: what happens after publishing, and how to get better offers */
const RequestGuidance = ({ providerName }: { providerName?: string }) => {
  const steps = providerName
    ? [
      { title: `${providerName} sees your request`, text: "No other artisan does." },
      { title: "Their offer arrives in My requests", text: "Check the price, timing and what's included." },
      STEPS[2],
    ]
    : STEPS

  return (
    <aside className="flex flex-col gap-4 lg:sticky lg:top-24">
      <section className="flex flex-col gap-4 rounded-[14px] bg-[#FCE9E1] p-5">
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-bold tracking-[0.11em] text-[#763721] uppercase">How it works</span>
          <h2 className="text-xl font-semibold text-secondary-blue">After you {providerName ? "send" : "publish"}</h2>
        </div>
        <ol className="flex flex-col gap-4">
          {steps.map(({ title, text }, index) => (
            <li key={title} className="flex gap-2.5">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-white text-[11px] font-bold text-[#763721]">{index + 1}</span>
              <span className="flex flex-col gap-0.5 text-[13px] leading-[19px]">
                <span className="font-semibold text-secondary-blue">{title}</span>
                <span className="text-[#594C56]">{text}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>
      <section className="flex flex-col gap-2.5 rounded-[14px] border border-[#E0E5F0] bg-white px-5 py-4">
        <h2 className="text-[15px] font-bold text-secondary-blue">Get more accurate offers</h2>
        <p className="text-[13px] leading-5 text-[#535E77]">Include measurements, what you&apos;ve already tried, or anything that could affect the work.</p>
      </section>
    </aside>
  )
}

export default RequestGuidance
