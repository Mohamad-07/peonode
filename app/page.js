import { createMetadata } from '@/lib/seo';

export const metadata = createMetadata({
  title: 'Technology Resources, Hosting Reviews & Free Online Tools',
  description:
    'PeoNode brings together hosting reviews, domain research, developer tutorials, technical SEO guides, and free online tools for site owners and developers.',
  path: '/',
  keywords: [
    'technology resources',
    'web hosting reviews',
    'free online tools',
    'technical SEO',
    'domain research',
  ],
});

import Header from '../components/Header';
import Hero from '@/components/Hero';
import Capabilities from '@/components/home/Capabilities';
import Platforms from '@/components/home/Platforms';
import SelectedWork from '@/components/home/SelectedWork';
import Process from '@/components/home/Process';
import Resources from '@/components/home/Resources';
import ContactCta from '@/components/home/ContactCta';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <div className="bg-brand-ink">
        <Header />
        <Hero />
      </div>
      <main>
        <Capabilities />
        <Platforms />
        <SelectedWork />
        <Process />
        <Resources />
        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
