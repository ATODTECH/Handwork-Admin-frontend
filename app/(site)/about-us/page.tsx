import AboutUsIndex from '@/modules/site/about-us';
import { siteMetadata } from '@/lib/site-metadata';

export const metadata = siteMetadata({
  title: "About Us",
  description: "Learn about Handwork Expert: a Nigerian marketplace connecting customers with skilled artisans for services and custom-made products, and helping artisans grow their businesses.",
  path: "/about-us",
});

export default function AboutUs() {
  return <AboutUsIndex />
}
