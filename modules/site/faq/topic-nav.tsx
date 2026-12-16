"use client"

import { useEffect, useState } from "react"
import { cn } from "cn"

interface Topic {
  id: string
  title: string
  count: number
}

/** "Browse by topic" links, highlighting the topic being read */
export const TopicNav = ({ topics }: { topics: Topic[] }) => {
  const [activeId, setActiveId] = useState(topics[0]?.id)

  useEffect(() => {
    // A topic is active while it crosses a thin band in the upper part of the screen
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting)
        if (current) setActiveId(current.target.id)
      },
      { rootMargin: "-30% 0px -69% 0px" },
    )
    topics.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [topics])

  return (
    <nav aria-labelledby="faq-topics" className="flex w-full flex-col gap-5 xl:gap-7">
      <h2 id="faq-topics" className="text-sm font-semibold tracking-[0.12em] text-secondary-orange uppercase sm:text-base">Browse by topic</h2>
      <ol className="flex flex-col">
        {topics.map(({ id, title, count }, index) => {
          const active = id === activeId
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active || undefined}
                className={cn(
                  "flex items-center gap-4 rounded-[14px] border-b-[0.5px] p-4 text-base font-semibold transition-colors outline-none focus-visible:ring-3 focus-visible:ring-secondary-blue/50 min-[90rem]:p-5 min-[90rem]:text-lg",
                  active ? "border-transparent bg-secondary-orange text-white" : "border-site-line text-site-ink hover:bg-site-tint/50",
                )}
              >
                <span aria-hidden className={cn("font-bold", !active && "text-site-muted")}>{String(index + 1).padStart(2, "0")}</span>
                <span className="flex-1">{title}</span>
                <span className={cn("text-sm font-medium", !active && "text-site-muted")}>{count} Qs</span>
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
