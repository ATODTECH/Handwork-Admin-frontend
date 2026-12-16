import Link from "next/link"
import { cn } from "cn"
import { faqHero } from "@/assets/site"
import { ctaVariants, IconTile, Section } from "@/components/site/landing"
import { PhotoHero } from "@/components/site/photo-hero"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { WHATSAPP_URL } from "@/lib/site-contact"
import { faqTopics } from "./questions"
import { TopicNav } from "./topic-nav"

const topicLinks = faqTopics.map(({ id, title, items }) => ({ id, title, count: items.length }))

const FAQIndex = () => (
  <>
    <PhotoHero
      image={faqHero}
      eyebrow="Handwork Expert Help Centre"
      title="Frequently Asked Questions"
      intro="Everything you need to know about our services."
    />

    <Section className="bg-site-cream">
      <div className="flex flex-col gap-10 lg:grid lg:grid-cols-[18rem_minmax(0,1fr)] lg:items-start min-[90rem]:grid-cols-[25rem_minmax(0,1fr)] min-[90rem]:gap-16 min-[90rem]:px-10">
        {/* Beside the questions from lg up, staying in view while scrolling; on smaller screens the help card drops below them */}
        <div className="contents lg:sticky lg:top-24 lg:flex lg:max-h-[calc(100dvh-7rem)] lg:flex-col lg:gap-7 lg:overflow-y-auto lg:[scrollbar-width:none] *:lg:shrink-0">
          <TopicNav topics={topicLinks} />
          <StillHaveQuestions className="order-last lg:order-none" />
        </div>

        {/* One accordion across every topic, so a single answer is open at a time; closed answers stay findable with the browser's search */}
        <Accordion defaultValue={[faqTopics[0].items[0].question]} hiddenUntilFound className="gap-8">
          {faqTopics.map(({ id, icon, title, items }) => (
            <section key={id} id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-24 flex-col gap-5 rounded-[28px] bg-white p-5 sm:p-8 xl:p-11">
              <div className="flex items-center gap-3 sm:gap-4.5">
                <IconTile icon={icon} className="size-12 sm:size-15 [&_svg]:size-6 sm:[&_svg]:size-7.5" />
                <h2 id={`${id}-title`} className="flex-1 text-2xl leading-[1.1] font-bold tracking-[-0.01em] text-site-ink sm:text-3xl xl:text-[40px]">{title}</h2>
                <span className="shrink-0 rounded-full bg-site-tint px-3 py-1.5 text-xs font-semibold text-secondary-orange sm:px-4 sm:py-2 sm:text-sm">{items.length} questions</span>
              </div>
              <div>
                {items.map(({ question, answer }) => (
                  <AccordionItem
                    key={question}
                    value={question}
                    className="border-t-[0.5px] border-site-line px-1 transition-[background-color,padding] data-open:rounded-[18px] data-open:border-transparent data-open:bg-[#F8F1EB] data-open:px-4 sm:data-open:px-7"
                  >
                    <AccordionTrigger className="gap-4 py-5 text-lg leading-[1.25] tracking-[-0.005em] text-site-ink data-panel-open:pb-3.5 data-panel-open:font-bold sm:gap-6 sm:py-6.5 sm:data-panel-open:pb-3.5 sm:text-xl xl:text-[26px] [&_[data-slot=accordion-trigger-icon]]:border-site-chip-line">
                      {question}
                    </AccordionTrigger>
                    <AccordionContent className="pb-6 text-base leading-[1.6] text-secondary-orange sm:pb-7 sm:text-lg">{answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </div>
            </section>
          ))}
        </Accordion>
      </div>
    </Section>
  </>
)

const StillHaveQuestions = ({ className }: { className?: string }) => (
  <div className={cn("flex w-full flex-col items-start gap-4 rounded-3xl bg-secondary-blue p-6 min-[90rem]:p-8", className)}>
    <h2 className="text-2xl leading-[1.13] font-bold tracking-[-0.01em] text-white min-[90rem]:text-[30px]">Still Have Questions?</h2>
    <p className="text-base leading-6.25 text-site-cream">
      Chat with our team on WhatsApp or <Link href="/contact#report" className="underline underline-offset-4 hover:text-white">send us a message</Link>.
    </p>
    <Button className={cn(ctaVariants({ tone: "orange" }), "h-13")} render={<a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" />} nativeButton={false}>
      Chat on WhatsApp
    </Button>
  </div>
)

export default FAQIndex
