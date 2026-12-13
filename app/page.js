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

// Critical components for initial load
import Header from '../components/Header';
import Hero from '@/components/Hero';
import Tutorials from '@/components/Tutorials'; 
import FeaturedBlogs from '@/components/FeaturedBlogs';
import HomeDeferredSections from '@/components/HomeDeferredSections';

export default function Home() {
  return (
    <>
      <div className="bg-slate-950">
        <Header />
        <Hero />
      </div>
      <FeaturedBlogs />
      <HomeDeferredSections>
        <Tutorials />
      </HomeDeferredSections>
    </>
  );
}
