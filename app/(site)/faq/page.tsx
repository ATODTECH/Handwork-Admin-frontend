import FAQIndex from '@/modules/site/faq';
import { siteMetadata } from '@/lib/site-metadata';

export const metadata = siteMetadata({
  title: "Frequently Asked Questions",
  description: "Answers to common questions about Handwork Expert: posting requests and comparing offers, booking verified artisans, payments held until the job is done, refunds, and getting paid as an artisan.",
  path: "/faq",
});

export default function FAQ() {
  return <FAQIndex />
}
