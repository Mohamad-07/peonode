'use client';

import { useState } from 'react';
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import RelatedResources from "@/components/RelatedResources";
import IpDetails from "@/components/IpDetails";
import PrivacyScore from "@/components/PrivacyScore";
import TechnicalSpecs from "@/components/TechnicalSpecs";
import GeolocationPrivacyMap from "@/components/Geolocation";
import IPv4IPv6Guide from "@/components/IPv4vsIPv6";
import useNetworkData from "@/hooks/useNetworkData";
import { ErrorNotice, MetricCard, ScanControls, ToolCrossLinks, formatDiagnosticErrors } from "@/components/NetworkToolUI";
import { ToolHelpSection } from "@/components/ToolContent";
import { 
  GlobeAltIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline';

const RESULT_GUIDE = [
  {
    term: 'Public IP address',
    detail: 'The address websites see when you connect. It identifies your network, not your device or identity.',
  },
  {
    term: 'IPv4 / IPv6 format',
    detail: 'IPv4 looks like 203.0.113.8. IPv6 is longer, uses colons, and lets modern networks assign many more addresses.',
  },
  {
    term: 'Approximate location',
    detail: 'City and region are inferred from the registered network area, so they can be off by tens of kilometres.',
  },
  {
    term: 'Proxy and crawler flags',
    detail: 'These indicate routing or automated-client signals. They are useful context, not definitive proof of intent.',
  },
  {
    term: 'Lookup source',
    detail: 'IP geolocation is instant. Live GPS appears only after you grant permission and produces a more precise comparison.',
  },
];

const TROUBLESHOOTING = [
  {
    title: 'The city looks wrong',
    detail: 'Check whether a VPN, proxy, or mobile carrier is routing your traffic. Those networks often register in a different region.',
  },
  {
    title: 'The address changed unexpectedly',
    detail: 'Reconnect to your router or mobile network, then re-scan. DHCP leases and carrier NAT can rotate public addresses.',
  },
  {
    title: 'You need an address for allowlisting',
    detail: 'Copy the public IP shown here, then confirm it on the network that will actually connect to the service you are configuring.',
  },
  {
    title: 'You want less location exposure',
    detail: 'Keep location permission set to Ask or Block. IP geolocation will still show a broad region, which is expected for every site.',
  },
];

const FAQS = [
  {
    question: 'What is my IP address and why does it change?',
    answer:
      'Your IP address is the public address your network uses on the internet. It can change when you switch networks, restart a router, reconnect through a VPN, or when your provider rotates addresses.',
  },
  {
    question: 'How does this IP address lookup work?',
    answer:
      'Your browser performs the lookup directly over HTTPS. The response is displayed to you and cached only in this browser tab for fifteen minutes. PeoNode servers never receive or log the lookup.',
  },
  {
    question: 'Why does the IP location differ from my real location?',
    answer:
      'IP geolocation maps an address to the registered network region of the provider, not your street address. VPNs, mobile carriers, and large ISP routing areas often make the estimated city differ from where you are.',
  },
  {
    question: 'What is the difference between an IPv4 and IPv6 checker?',
    answer:
      'IPv4 uses 32-bit addresses such as 203.0.113.8, while IPv6 uses 128-bit addresses such as 2001:db8::8a2e. A modern connection may use either or both; this tool shows the public address your browser actually presents.',
  },
  {
    question: 'Is it safe to check my public IP here?',
    answer:
      'Yes. The check needs no sign-in, runs client-side, and is not used to build a browsing profile. You can optionally refine with live GPS, but that happens only after you grant browser permission.',
  },
  {
    question: 'How can I find my IP address?',
    answer:
      'The fastest way is to run the check at the top of this page — it shows your public IP number immediately. On a computer you can also find it manually: on Windows run ipconfig in Command Prompt, on macOS open System Settings > Network, and on a phone open the details of your current Wi-Fi network. Your public IP is what websites see; the same screens show your local IP for the router network.',
  },
  {
    question: 'What is my local IP address and how is it different from my public IP?',
    answer:
      'Your local IP (for example 192.168.1.24) is the address your router assigns to your device inside your home or office network. Your public IP is the single address your whole network presents to the internet. Websites see the public IP; devices on your network communicate using the local IP. Check the local address in your network settings or with ipconfig (Windows) and ifconfig or ipconfig getifaddr en0 (macOS).',
  },
  {
    question: 'How do I trace an IP address?',
    answer:
      'Copy the IP address you want to trace, paste it into PeoNode’s IP lookup tool, and read the country, region, city estimate, ISP, and network type it returns. Tracing shows the registered network area of the address — not the person using it and not a street-level location. Treat the result as a starting point for investigation, never as proof of identity.',
  },
  {
    question: 'Can an IP address tracker find someone’s exact location?',
    answer:
      'No. IP geolocation maps an address to the registered network region of its provider, so the city can be off by tens of kilometres and the result describes the network, not a person. Exact location would require device-level data such as GPS permission, which no third party can obtain from an IP address alone.',
  },
  {
    question: 'What IP address does Google see for me?',
    answer:
      'Google sees the same public IP address that every website sees — your network’s egress address, which may be your ISP’s or your VPN provider’s. Search “what is my ip” or run the check above to see that number yourself. If you use a VPN or mobile carrier NAT, the address Google logs may be shared with many other users.',
  },
  {
    question: 'How do I find the IP address of www.google.com?',
    answer:
      'Resolve it with the DNS tools on your computer: run nslookup www.google.com in Command Prompt or Terminal, or dig www.google.com on macOS and Linux. PeoNode’s DNS propagation checker also shows the A records a domain resolves to from multiple locations. Note that www.google.com is served from many addresses that can vary by region.',
  },
  {
    question: 'How do I check whether my IP address is in Great Britain?',
    answer:
      'Run the check above and read the country field. If it shows United Kingdom, your connection currently exits through a British network — either your ISP or a VPN endpoint. The region and city fields narrow it further, and the ISP field tells you which network is announcing the address.',
  },
];

// Device-by-device steps for the "How to find my IP address" guide section.
const FIND_IP_STEPS = [
  {
    os: 'Windows',
    detail:
      'Settings > Network & Internet > Ethernet (or Wi-Fi) > your connection shows the IPv4 address. In Command Prompt, ipconfig prints the same values.',
  },
  {
    os: 'macOS',
    detail:
      'System Settings > Network shows the address next to your active connection. In Terminal, ipconfig getifaddr en0 returns the Wi-Fi address directly.',
  },
  {
    os: 'iPhone & Android',
    detail:
      'On iPhone: Settings > Wi-Fi, then tap the connected network. On Android: Settings > Network & internet > internet, then tap the connected network.',
  },
  {
    os: 'Router & other devices',
    detail:
      'Your router’s admin page (often 192.168.1.1) lists every device lease on the network. For the public address, use the check at the top of this page.',
  },
];

export default function IPCheckerPage() {
  const {
    loading,
    error,
    data,
    errors,
    rescan,
    refineWithGps,
    gpsLoading,
    gpsError,
    hasGps,
  } = useNetworkData();
  const [copyStatus, setCopyStatus] = useState('Copy IP');

  // JSON-LD: Tool schema (Upgraded to WebApplication)
  const toolSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "IP Address Lookup & IPv4/IPv6 Checker",
    operatingSystem: "Any",
    applicationCategory: "NetworkApplication",
    browserRequirements: "Requires JavaScript. Compatible with all major browsers.",
    description: "Free IP address checker: find my IP address, see IPv4 and IPv6 details, review approximate location, and learn how to trace any IP address.",
    url: "https://peonode.com/free-tools/ipchecker",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    publisher: {
      "@type": "Organization",
      name: "PeoNode",
      url: "https://peonode.com",
      logo: {
        "@type": "ImageObject",
        url: "https://peonode.com/peonode-logo.png",
      },
    },
    featureList: "Public IP detection, local IP vs public IP guide, ISP Lookup, Geolocation finding, IPv4/IPv6 check, how to trace an IP address guide",
  };

  // JSON-LD: FAQ schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  // JSON-LD: Breadcrumb schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://peonode.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Free Tools",
        item: "https://peonode.com/free-tools",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "What Is My IP",
        item: "https://peonode.com/free-tools/ipchecker",
      },
    ],
  };

  const handleCopyIP = () => {
    if (data?.ip) {
      navigator.clipboard.writeText(data.ip);
      setCopyStatus('Copied!');
      setTimeout(() => {
        setCopyStatus('Copy IP');
      }, 2000);
    }
  };

  const yesNo = (value) => (value ? 'Yes' : 'No');
  const joinLanguages = (languages) =>
    Array.isArray(languages) && languages.length ? languages.join(', ') : 'Not available';

  const profileFields = [
    ['Public IP', data?.ipString],
    ['Numeric IP', data?.ipNumeric],
    ['IP type', data?.ipType],
    ['Proxy detected', yesNo(data?.isBehindProxy)],
    ['Proxy IP', data?.proxyIp],
    ['Country', data?.countryName],
    ['Country code', data?.countryCode],
    ['Region', data?.principalSubdivision],
    ['City', data?.city],
    ['Locality', data?.locality],
    ['Postcode', data?.postcode],
    ['Plus Code', data?.plusCode],
    ['Lookup source', data?.lookupSource === 'gps' ? 'Live GPS' : 'IP geolocation'],
    ['Device', data?.device],
    ['Operating system', data?.os],
    ['Browser', data?.userAgentDisplay],
    ['Mobile device', yesNo(data?.isMobile)],
    ['Crawler', yesNo(data?.isSpider)],
    ['Languages', joinLanguages(data?.userLanguages)],
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Header */}
      <Header />

      <main>
        <PageHero
          eyebrow="Free tool"
          title="What is my IP address?"
          description="Get my IP instantly: see your public IP number, IPv4/IPv6 details, and approximate location — then learn how to find your local IP or trace any IP address. No account or setup."
          actions={<a href="#diagnostic-tool" className="btn-primary">Check my IP now</a>}
          breadcrumb={[
            { label: "Home", href: "/" },
            { label: "Free Tools", href: "/free-tools" },
            { label: "What Is My IP" },
          ]}
        />

        <section id="diagnostic-tool" className="section bg-white">
          <div className="shell">
        {/* Combined IP Display and Privacy Score Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Main IP Card (2/3 width) */}
          <div className="lg:col-span-2">
            {loading ? (
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl shadow-xl overflow-hidden">
                <div className="p-8 text-white">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">Your Public IP Address</h2>
                      <p className="text-blue-100 opacity-90">This is how websites identify you online</p>
                    </div>
                    <div className="flex items-center bg-white/20 px-4 py-2 rounded-full">
                      <UserGroupIcon className="h-5 w-5 mr-2" />
                      <span>Detecting...</span>
                    </div>
                  </div>
                  
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-6">
                    <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between">
                      <div>
                        <div className="text-sm text-blue-200 mb-2">IPv4 Address</div>
                        <div className="text-4xl font-bold font-mono tracking-wider break-all">
                          <div className="animate-pulse bg-white/20 h-10 w-64 rounded"></div>
                        </div>
                      </div>
                      <button 
                        disabled
                        className="mt-4 lg:mt-0 px-6 py-3 bg-white/50 text-blue-600 font-semibold rounded-lg transition-colors duration-200 flex items-center shadow-md opacity-50 cursor-not-allowed"
                      >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        Loading...
                      </button>
                    </div>
                  </div>

                  {/* Loading state for location */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[1, 2, 3].map((item) => (
                      <div key={item} className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                        <div className="flex items-center mb-2">
                          <div className="p-2 bg-white/20 rounded-lg mr-3">
                            <div className="animate-pulse bg-white/30 h-6 w-6 rounded"></div>
                          </div>
                          <div>
                            <div className="text-sm text-blue-200 mb-1">
                              <div className="animate-pulse bg-white/20 h-4 w-16 rounded"></div>
                            </div>
                            <div className="text-xl font-bold">
                              <div className="animate-pulse bg-white/20 h-6 w-24 rounded"></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : error ? (
              <div className="bg-gradient-to-br from-red-600 to-pink-700 rounded-2xl shadow-xl overflow-hidden">
                <div className="p-8 text-white">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">Error Loading IP Address</h2>
                      <p className="text-red-100 opacity-90">Failed to fetch IP details</p>
                    </div>
                  </div>
                  
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-6">
                    <div className="text-center py-8">
                      <p className="text-xl mb-4">Unable to retrieve IP information.</p>
                      <p className="text-sm text-white/70">Error: {error}</p>
                      <button 
                        onClick={() => window.location.reload()}
                        className="mt-4 px-6 py-3 bg-white text-red-600 font-semibold rounded-lg hover:bg-red-50 transition-colors duration-200 flex items-center shadow-md mx-auto"
                      >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        Try Again
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl shadow-xl overflow-hidden">
                <div className="p-8 text-white">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">Your Public IP Address</h2>
                      <p className="text-blue-100 opacity-90">This is how websites identify you online</p>
                    </div>
                    <div className="flex items-center bg-white/20 px-4 py-2 rounded-full">
                      <UserGroupIcon className="h-5 w-5 mr-2" />
                      <span>Live Detection</span>
                    </div>
                  </div>
                  
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-6">
                    <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between">
                      <div>
                        <div className="text-sm text-blue-200 mb-2">IPv4 Address</div>
                        <div className="text-4xl font-bold font-mono tracking-wider break-all">
                          {data?.ip || 'Not available'}
                        </div>
                      </div>
                      <button 
                        onClick={handleCopyIP}
                        className="mt-4 lg:mt-0 px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors duration-200 flex items-center shadow-md"
                      >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        {copyStatus}
                      </button>
                    </div>
                  </div>

                  {/* Location Information */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                      <div className="flex items-center mb-2">
                        <div className="p-2 bg-white/20 rounded-lg mr-3">
                          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                        </div>
                        <div>
                          <div className="text-sm text-blue-200">City</div>
                          <div className="text-xl font-bold">{data?.city || 'Unknown'}</div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                      <div className="flex items-center mb-2">
                        <div className="p-2 bg-white/20 rounded-lg mr-3">
                          <GlobeAltIcon className="h-6 w-6" />
                        </div>
                        <div>
                          <div className="text-sm text-blue-200">Country</div>
                          <div className="text-xl font-bold">{data?.country || 'Unknown'}</div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                      <div className="flex items-center mb-2">
                        <div className="p-2 bg-white/20 rounded-lg mr-3">
                          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                          </svg>
                        </div>
                        <div>
                          <div className="text-sm text-blue-200">Region</div>
                          <div className="text-xl font-bold">{data?.region || 'Unknown'}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Privacy Score Sidebar (1/3 width) */}
          <div className="lg:col-span-1">
            <PrivacyScore data={data} loading={loading} />
          </div>
        </div>

        {!loading && !error && data ? (
          <div className="card mb-12 p-6 sm:p-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-2xl font-bold text-gray-900">Complete network profile</h2>
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                    {data.lookupSource === 'gps' ? 'Live GPS reverse geocode' : 'IP geolocation'}
                  </span>
                </div>
                <p className="mt-2 text-sm text-gray-600">
                  Lookups run directly from your browser through our client-side diagnostic engine and are cached only for this tab.
                </p>
              </div>
              <ScanControls
                onRescan={rescan}
                loading={loading}
                onGps={refineWithGps}
                gpsLoading={gpsLoading}
                hasGps={hasGps}
                note="GPS is optional and only used after you grant permission."
              />
            </div>

            <ErrorNotice error={gpsError} title="Live GPS could not be used" />
            {Object.keys(errors || {}).length ? (
              <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
                Some sources were unavailable: {formatDiagnosticErrors(errors)}
              </div>
            ) : null}

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {profileFields.map(([label, value]) => (
                <MetricCard key={label} label={label} value={value} mono={label === 'Public IP' || label === 'Plus Code' || label === 'Proxy IP'} />
              ))}
            </div>
          </div>
        ) : null}

        {!loading && !error ? (
          <div className="mb-12">
            <ToolCrossLinks heading="Go deeper with these diagnostics" exclude="/free-tools/ipchecker" />
          </div>
        ) : null}

        {/* Detailed Information Grid */}
        <div className="mb-12">
          <IpDetails data={data} loading={loading} />
        </div>

        {/* Network Technical Specifications */}
        <div className="mb-16">
          <TechnicalSpecs data={data} loading={loading} />
        </div>
        {/* Geo Location Map */}
        <div className="mb-16">
          <GeolocationPrivacyMap data={data} loading={loading} />
        </div>

        {/* Ip4 & IP6 Map */}
        <div className="mb-16">
          <IPv4IPv6Guide />
        </div>


        {/* ------------------------------------------------- How to find my IP */}
        <section className="mb-16">
          <div className="card p-6 sm:p-8">
            <span className="eyebrow">Find my IP</span>
            <h2 className="mt-4 text-2xl font-bold text-[#141414] sm:text-3xl">
              How to find my IP address
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#555555] sm:text-base">
              Your public IP is the number every website records when you connect — and it is
              what this page shows at the top. The check needs no account and appears in
              seconds. If you would rather find the address manually, or you need the local IP
              your router assigned to your device, follow the steps below.
            </p>

            <h3 className="mt-8 text-lg font-bold text-[#141414] sm:text-xl">
              Local IP vs public IP
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[#E5E5E5] bg-[#F8F8F8] p-4">
                <div className="text-sm font-semibold text-[#141414]">Public IP address</div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#555555]">
                  The single address your whole network presents to the internet. Websites
                  record it when you connect, your ISP assigns it, and it can change when you
                  reconnect or switch networks.
                </p>
              </div>
              <div className="rounded-xl border border-[#E5E5E5] bg-[#F8F8F8] p-4">
                <div className="text-sm font-semibold text-[#141414]">Local IP address</div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#555555]">
                  The private address your router hands out inside your home or office network —
                  usually starting with 192.168. Only devices on the same network see it, and
                  websites never do.
                </p>
              </div>
            </div>

            <h3 className="mt-8 text-lg font-bold text-[#141414] sm:text-xl">
              Find your IP address on any device
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {FIND_IP_STEPS.map((step) => (
                <div
                  key={step.os}
                  className="rounded-xl border border-[#E5E5E5] bg-[#F8F8F8] p-4"
                >
                  <div className="text-sm font-semibold text-[#141414]">{step.os}</div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#555555]">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-6 text-sm leading-relaxed text-[#555555]">
              Want the number your connection presents to the internet?{" "}
              <a href="#diagnostic-tool" className="link-inline">
                Run the IP check at the top of the page
              </a>{" "}
              — it is the same address a site such as Google would log for you.
            </p>
          </div>
        </section>

        {/* ------------------------------------------------------- Trace an IP */}
        <section className="mb-16">
          <div className="card p-6 sm:p-8">
            <span className="eyebrow">Trace an IP</span>
            <h2 className="mt-4 text-2xl font-bold text-[#141414] sm:text-3xl">
              How to trace an IP address
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#555555] sm:text-base">
              A trace answers one question: which registered network does this address belong
              to? It takes three steps, and it has honest limits — an IP address never points
              at a person or a street.
            </p>
            <ol className="mt-6 grid gap-4 sm:grid-cols-3">
              <li className="rounded-xl border border-[#E5E5E5] bg-[#F8F8F8] p-4">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E50914] text-xs font-bold text-white">
                  1
                </span>
                <div className="mt-3 text-sm font-semibold text-[#141414]">
                  Copy the IP address
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#555555]">
                  Take it from a server log, a comment, a game chat, or anywhere else the
                  address was recorded.
                </p>
              </li>
              <li className="rounded-xl border border-[#E5E5E5] bg-[#F8F8F8] p-4">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E50914] text-xs font-bold text-white">
                  2
                </span>
                <div className="mt-3 text-sm font-semibold text-[#141414]">
                  Run it through an IP lookup
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#555555]">
                  PeoNode&rsquo;s{" "}
                  <a href="/free-tools/iplookup" className="link-inline">
                    free IP lookup tool
                  </a>{" "}
                  returns the country, region, city estimate, ISP, and network type for any
                  address you paste in.
                </p>
              </li>
              <li className="rounded-xl border border-[#E5E5E5] bg-[#F8F8F8] p-4">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E50914] text-xs font-bold text-white">
                  3
                </span>
                <div className="mt-3 text-sm font-semibold text-[#141414]">
                  Read it as a network, not a person
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#555555]">
                  The result describes where the provider registered the block — useful as a
                  starting clue, never as proof of who is behind it.
                </p>
              </li>
            </ol>
            <div className="mt-6 rounded-xl border border-[#E5E5E5] bg-[#F8F8F8] p-4">
              <div className="text-sm font-semibold text-[#141414]">
                Why an IP tracker cannot give an exact location
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#555555]">
                IP geolocation maps an address to the registered network region of its
                provider, so the estimated city can be off by tens of kilometres. No service
                can derive a street address, a device, or GPS coordinates from an IP alone —
                that would require data only the device itself can grant. Treat every location
                result as an estimate and combine it with other evidence before drawing
                conclusions.
              </p>
            </div>
          </div>
        </section>

        {/* ----------------------------------------- Why this tool / how it works */}
        <section className="mb-16">
          <div className="card p-6 sm:p-8">
            <span className="eyebrow">Why this tool</span>
            <h2 className="mt-4 text-2xl font-bold text-[#141414] sm:text-3xl">
              Why use this IP checker
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-[#E5E5E5] bg-[#F8F8F8] p-4">
                <div className="text-sm font-semibold text-[#141414]">
                  Runs in your browser
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#555555]">
                  The lookup happens directly from your device over HTTPS — PeoNode servers
                  never receive or log the result.
                </p>
              </div>
              <div className="rounded-xl border border-[#E5E5E5] bg-[#F8F8F8] p-4">
                <div className="text-sm font-semibold text-[#141414]">Free, no signup</div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#555555]">
                  No account, no daily limit, no credit card — run the check as often as you
                  need.
                </p>
              </div>
              <div className="rounded-xl border border-[#E5E5E5] bg-[#F8F8F8] p-4">
                <div className="text-sm font-semibold text-[#141414]">
                  Full network profile
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#555555]">
                  IPv4 and IPv6, ISP, proxy flags, location estimate, device, and browser —
                  one scan, one screen.
                </p>
              </div>
              <div className="rounded-xl border border-[#E5E5E5] bg-[#F8F8F8] p-4">
                <div className="text-sm font-semibold text-[#141414]">Optional GPS refine</div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#555555]">
                  Compare the IP estimate with your real position — only after you grant
                  browser permission, and only for this tab.
                </p>
              </div>
            </div>

            <h3 className="mt-8 text-lg font-bold text-[#141414] sm:text-xl">
              How this IP lookup works
            </h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#555555] sm:text-base">
              When you open this page, your browser already knows the address it is using. It
              requests the matching network and location details over HTTPS, and the response
              is rendered straight into the result cards above. Nothing is written to PeoNode
              servers — the data lives in this browser tab only, which is why leaving the tab
              clears it.
            </p>
          </div>
        </section>
          </div>
        </section>
      </main>

      <ToolHelpSection
        intro={{
          title: 'Understand the IP address lookup before you act on it',
          description: 'These short guides explain the public IP, location estimate, and privacy decisions behind the result you just saw.',
        }}
        results={RESULT_GUIDE}
        troubleshooting={TROUBLESHOOTING}
        faqs={FAQS}
      />

      <section className="section bg-slate-50">
        <div className="shell max-w-6xl">
        <RelatedResources context="/free-tools/ipchecker" />
        </div>
      </section>

      <Footer />
    </>
  );
}