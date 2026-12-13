import React from 'react';
import { createMetadata } from '@/lib/seo';
import Image from 'next/image';
import Card from '@/constant/Card';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Content from '@/components/Content';
import PageHero from '@/components/PageHero';
import Link from 'next/link';

// ✅ Your existing imports remain the same
import img01 from '@/public/misshosting.webp';
import img02 from '@/public/Untitled-design-3-1024x1024.webp';
import img03 from '@/public/atsspace.webp';
import img04 from '@/public/chemi.webp';
import img05 from '@/public/shopifyy.webp';
import img06 from '@/public/Scala-Hosting-1024x1024.webp';
import img07 from '@/public/fastcome.webp';
import img08 from '@/public/interserver2000.webp';
import img09 from '@/public/hostinger.webp';
import img10 from '@/public/bluehost-logo-square.webp';

import contentImage01 from '@/public/scalahosting banner.webp';
import contentImage02 from '@/public/blue-host-1.webp';
import contentImage03 from '@/public/mhostingbanner.jpg';
import contentImage04 from '@/public/Hostinger-Banner-1140x570-2.webp';
import contentImage05 from '@/public/Top-Web-Hosting-Provider.webp';
import contentImage06 from '@/public/atsspacebanner.jpg';
import contentImage07 from '@/public/Migrating-Web-Hosting-To-Shopify-ColorWhistle.webp';
import contentImage08 from '@/public/interserver.webp';
import contentImage09 from '@/public/fastcomet.webp';
import contentImage10 from '@/public/chemicloud-review-2022.webp';
import { getAffiliateUrl, getAffiliateVariantUrl } from "@/lib/affiliates";


export const metadata = createMetadata({
  title: 'Best Web Hosting Providers & Reviews',
  description:
    'Compare top web hosting providers by speed, uptime, support, and pricing. Read PeoNode reviews of Bluehost, Hostinger, Scala Hosting, FastComet, and more.',
  path: '/hosting',
  keywords: [
    'best web hosting',
    'web hosting reviews',
    'Bluehost review',
    'Hostinger review',
    'Scala Hosting',
    'FastComet review',
  ],
  image: 'https://res.cloudinary.com/dpgspconw/image/upload/v1759154339/web-hosting-for-bloggers_cbnl6u.avif',
  imageAlt: 'Web hosting provider comparison',
});

const Hosting = () => {
  // Your data arrays (unchanged)
  const dataOne = [
    { img: img06, link: getAffiliateUrl("scalahosting"), description: 'High-performance and reliable services for your website. Experience unmatched uptime and security with our hosting solutions.' },
    { img: img10, link: getAffiliateVariantUrl("bluehost", "deep-link-1376228"), description: 'Trusted by millions worldwide, Bluehost offers 24/7 support and a seamless hosting experience.' },
    { img: img04, link: getAffiliateUrl("chemicloud"), description: 'Secure hosting with great uptime and excellent customer service. Perfect for businesses of all sizes.' },
  ];

  const dataTwo = [
    { img: img03, link: getAffiliateUrl("ats-space-web-hosting"), description: 'Fast servers and top-notch support for your business. Ensure your website runs smoothly with ATS Space web hosting.' },
    { img: img02, link: getAffiliateUrl("inmotion-hosting"), description: 'Affordable plans and excellent service. InMotion Hosting provides reliable hosting solutions for everyone.' },
    { img: img01, link: getAffiliateVariantUrl("miss-hosting", "deep-link-shga"), description: 'Scalable solutions with free SSL and great performance. Misshosting is your go-to hosting provider.' },
  ];

  const dataThree = [
    { img: img05, link: getAffiliateUrl("shopify"), description: 'E-commerce hosting made easy. Get your online store up and running with Shopify.' },
    { img: img07, link: getAffiliateUrl("fastcomet"), description: 'Global reach with secure infrastructure. FastComet ensures your website is always online.' },
    { img: img08, link: getAffiliateUrl("interserver"), description: 'Flexible plans with unlimited storage. InterServer provides everything you need for your website.' },
    { img: img09, link: getAffiliateUrl("hostinger"), description: 'High-speed and user-friendly hosting solutions. Hostinger makes website management a breeze.' },
  ];

  const contentData = [
    {
      title: "Scala Hosting",
      imageUrl: contentImage01,
      content: "Scala Hosting offers a range of hosting solutions with excellent customer support and performance. Their unique SPanel simplifies server management, providing an alternative to cPanel. VPS plans are known for high speed and reliability, backed by strong security for business sites.",
      btnText: "Visit Scala Hosting",
      btnLink: getAffiliateUrl("scalahosting")
    },
    {
      title: "Bluehost: Is it Worth It?",
      imageUrl: contentImage02,
      content: "Bluehost, recommended by WordPress, offers great performance, free domain, SSL, and reliable support. Ideal for beginners and small businesses looking for easy setup and strong uptime.",
      btnText: "Visit Bluehost",
      btnLink: getAffiliateVariantUrl("bluehost", "deep-link-1376228")
    },
    {
      title: "Miss Hosting: A New Player in Hosting",
      imageUrl: contentImage03,
      content: "Miss Hosting is known for fast servers and excellent customer support. With daily backups, free migration, and free domain, it’s ideal for businesses seeking reliable hosting with great value.",
      btnText: "Visit Miss Hosting",
      btnLink: getAffiliateVariantUrl("miss-hosting", "deep-link-shga")
    },
    {
      title: "Hostinger: Affordable and Reliable",
      imageUrl: contentImage04,
      content: "Hostinger delivers affordable, reliable, and fast hosting. Their interface is intuitive, support is excellent, and their uptime is impressive — perfect for beginners and pros alike.",
      btnText: "Visit Hostinger",
      btnLink: getAffiliateUrl("hostinger")
    },
    {
      title: "Top Web Hosting Providers",
      imageUrl: contentImage05,
      content: "PeoNode compares the best web hosting providers — Bluehost, Hostinger, Scala Hosting, and more. Find balanced performance, security, and pricing for your website needs.",
      btnText: "Visit Inmotion",
      btnLink: getAffiliateUrl("inmotion-hosting")
    },
    {
      title: "What is ATS Space Hosting?",
      imageUrl: contentImage06,
      content: "ATS Space offers managed hosting with enterprise-grade reliability. Ideal for critical business websites requiring speed, scalability, and expert 24/7 support.",
      btnText: "Visit ATS Space Web Hosting",
      btnLink: getAffiliateUrl("ats-space-web-hosting")
    },
    {
      title: "Migrating to Shopify",
      imageUrl: contentImage07,
      content: "Shopify powers millions of online stores with fast, secure hosting and powerful commerce tools. Easily migrate your business to Shopify’s ecosystem.",
      btnText: "Visit Shopify",
      btnLink: getAffiliateUrl("shopify")
    },
    {
      title: "InterServer: Consistent and Affordable",
      imageUrl: contentImage08,
      content: "InterServer delivers dependable hosting at locked-in pricing. Great for long-term users looking for stability, free migration, and excellent support.",
      btnText: "Visit InterServer",
      btnLink: getAffiliateUrl("interserver")
    },
    {
      title: "FastComet: Speed and Reliability",
      imageUrl: contentImage09,
      content: "FastComet offers high-speed global hosting with SSD storage, free daily backups, and unmatched support — perfect for global businesses.",
      btnText: "Visit FastComet",
      btnLink: getAffiliateUrl("fastcomet")
    },
    {
      title: "ChemiCloud: Reliable and Fast Hosting",
      imageUrl: contentImage10,
      content: "ChemiCloud stands out with its ultra-fast, SSD-powered hosting and exceptional customer support, perfect for WordPress and business websites.",
      btnText: "Visit ChemiCloud",
      btnLink: getAffiliateUrl("chemicloud")
    }
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://peonode.com" },
              { "@type": "ListItem", position: 2, name: "Web Hosting", item: "https://peonode.com/hosting" },
            ],
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Top Web Hosting Providers 2025",
            itemListElement: dataOne.concat(dataTwo, dataThree).map((item, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: item.description.split('.')[0],
              url: item.link,
            })),
          }),
        }}
      />

      <Header />

      <main role="main">
        <PageHero
          eyebrow="Web hosting"
          title="Best web hosting providers, reviewed with real tests"
          description="Compare leading hosting services by speed, uptime, support, and pricing. Every recommendation is based on hands-on testing, not marketing copy."
          breadcrumb={[
            { label: "Home", href: "/" },
            { label: "Web Hosting" },
          ]}
          actions={
            <Link href="/free-tools/hosting-recommender" className="btn-primary">
              Find my hosting match
            </Link>
          }
        />

        <section className="section bg-white">
          <div className="shell">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[...dataOne, ...dataTwo, ...dataThree].map((item, index) => (
                <article
                  key={`${item.link}-${index}`}
                  className="card card-hover flex h-full flex-col p-5"
                >
                  <Card link={item.link}>
                    <Image
                      src={item.img}
                      alt={`${item.description.split(".")[0]} logo`}
                      fill
                      loading="lazy"
                      className="object-contain p-2"
                    />
                  </Card>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                  <Link
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="btn-secondary mt-5 w-full"
                  >
                    Visit provider
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section bg-slate-50">
          <div className="shell">
            <div className="mx-auto max-w-2xl text-center">
              <span className="eyebrow">In-depth reviews</span>
              <h2 className="section-title mt-4">Compare the details before you commit</h2>
              <p className="section-copy mt-4">
                Features, performance notes, and renewal pricing for the
                providers we test most often.
              </p>
            </div>

            <div className="mt-12 space-y-14 lg:space-y-20">
              {contentData.map((item, index) => (
                <Content
                  key={index}
                  index={index}
                  title={item.title}
                  imageUrl={item.imageUrl}
                  content={item.content}
                  btnText={item.btnText}
                  btnLink={item.btnLink}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Hosting;
