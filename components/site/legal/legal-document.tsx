import type { ReactNode } from "react"

export interface LegalSection {
  /** Anchor id, e.g. "payments" → /terms#payments */
  id: string
  title: string
  content: ReactNode
}

interface LegalDocumentProps {
  title: string
  /** e.g. "11 December 2026" */
  lastUpdated: string
  intro?: ReactNode
  sections: LegalSection[]
}

/** Shared layout for the public legal pages: header, contents list and numbered sections */
export const LegalDocument = ({ title, lastUpdated, intro, sections }: LegalDocumentProps) => (
  <article className="leading-relaxed">
    <header className="p-5 py-10 pt-24 sm:px-16 xl:px-28 bg-secondary-blue text-primary-white">
      <h1 className="text-2xl sm:text-3xl font-bold">{title}</h1>
      <p className="mt-2 flex flex-col text-base sm:text-lg text-hw-primary font-semibold">
        <span>Handwork Expert</span>
        <span>Last updated: {lastUpdated}</span>
      </p>
    </header>

    <div className="w-full py-12 px-4 sm:px-16 xl:px-28 bg-slate-200/10 text-sm sm:text-base">
      <div className="max-w-4xl space-y-8">
        {intro && <div className="space-y-3">{intro}</div>}

        <nav aria-label="Contents" className="rounded-xl border bg-white p-5">
          <h2 className="font-bold mb-3">Contents</h2>
          <ol className="grid gap-x-8 gap-y-1.5 sm:grid-cols-2 list-decimal list-inside">
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="text-hw-secondary hover:underline">
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {sections.map((section, index) => (
          <section key={section.id} id={section.id} className="scroll-mt-28 space-y-3">
            <h2 className="text-lg sm:text-xl font-bold">
              {index + 1}. {section.title}
            </h2>
            {section.content}
          </section>
        ))}
      </div>
    </div>
  </article>
)

/** Bulleted list for legal text */
export const LegalList = ({ items }: { items: ReactNode[] }) => (
  <ul className="ml-5 list-disc space-y-1.5 marker:text-hw-primary">
    {items.map((item, index) => (
      <li key={index}>{item}</li>
    ))}
  </ul>
)

/** A labelled group inside a section, e.g. "Artisans" under "What we collect" */
export const LegalSubsection = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="space-y-2">
    <h3 className="font-semibold">{title}</h3>
    {children}
  </div>
)
