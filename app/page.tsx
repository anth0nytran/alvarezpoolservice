'use client';

import { useMemo, useState, useEffect, useRef, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, ShieldCheck, Star, Menu, X, Award, Clock, Check, ClipboardList, Hammer, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import NextImage from 'next/image';

import { ProjectCard } from './components/ProjectCard';

// Inline configuration for standalone usage
const config = {
  businessName: 'Alvarez Pool Service',
  businessOwner: 'Juan Alvarez',
  city: 'Houston',
  address: 'Houston, TX — Serving Memorial, Bellaire, Pearland & Surrounding Areas',
  phone: '(832) 489-8941',
  email: 'jalvarez5500@gmail.com',
  primaryService: 'Pool Maintenance & Repair',
  services: ['Pool Maintenance', 'Pool Repair'],
  rating: 5.0,
  reviewCount: 20,
  yearsInBusiness: 12,
  ctaPrimary: 'Call Now',

  // Theme: Clean & Premium Pool Service (White / Blue)
  theme: {
    isDark: false,
    colors: {
      pageBg: '#ffffff',
      cardBg: '#ffffff',
      surfaceBg: '#f0f7ff',
      textPrimary: '#111827',
      textSecondary: '#4b5563',
      textMuted: '#9ca3af',
      border: '#e0e7ef',
      borderLight: '#f0f7ff',
      darkBg: '#0c1829',
      darkText: '#f9fafb',
      darkTextMuted: '#d1d5db',
    }
  },

  // Primary: Deep Blue (Trust, Reliability)
  accent: {
    name: 'Pool Blue',
    hex: '#0369a1',
    hoverHex: '#075985'
  },

  // Action: Sky Blue (Fresh, Water, CTA)
  action: {
    hex: '#0ea5e9',
    hoverHex: '#0284c7'
  },

  // Secondary Color for headers (Dark Navy)
  secondary: {
    hex: '#0c1829',
  },

  imagePlaceholders: [
    { label: 'Pool Photo', hint: 'Crystal-clear pool after maintenance' },
    { label: 'Equipment Photo', hint: 'Pool pump and filter system' },
    { label: 'Team Photo', hint: 'Alvarez Pool Service team on the job' },
  ],

  testimonials: [
    {
      quote: "They are a reliable pool service that shows consistency. They come every week, if they cannot come one day, they come the next day to make sure the service is provided. Responsive to concerns, questions, or inquiries regarding service. They also do pool repairs and have done so expertly, and at a reasonable cost. They are a good pool service, with great customer service and responsiveness and I would recommend them to anyone!",
      name: "Anne K.",
      highlight: "Reliable pool service that shows consistency.",
      reviewCount: 14,
      localGuide: true,
    },
    {
      quote: "When I needed a one month pool service to cover a vacation Alvarez Pool Service was the first company to respond. Most pool service companies prefer longer commitments. Alvarez was always very fast to respond to any questions I had. When we returned from vacation the pool looked great.",
      name: "Bruce D.",
      highlight: "The pool looked great.",
      reviewCount: 6,
      localGuide: false,
    },
    {
      quote: "Juan is responsive via text. He converted our pool to salt water and came back twice to check on it. His pricing for parts & labor was very fair & competitive. We have also hired him to do weekly pool maintenance where his fees are also very competitive.",
      name: "Valerie L.",
      highlight: "Pricing for parts & labor was very fair.",
      reviewCount: 9,
      localGuide: false,
    },
    {
      quote: "They did an excellent work with pool equipment cleaning and service. They are very knowledgeable and provided good recommendations. Their price and punctuality are a plus as well.",
      name: "Manuel R.",
      highlight: "Excellent work with pool equipment.",
      reviewCount: 3,
      localGuide: false,
    },
    {
      quote: "Great job. Came with all right tools for electrical and plumbing of the pump. Knowledgeable, courteous. In and out in an hour.",
      name: "John C.",
      highlight: "Knowledgeable, courteous. In and out in an hour.",
      reviewCount: 12,
      localGuide: true,
    },
    {
      quote: "Juan has been very accommodating. He explained every steps and sent me updates regularly. He was proactive in regards to pool maintenance.",
      name: "Mohsen M.",
      highlight: "Proactive in regards to pool maintenance.",
      reviewCount: 5,
      localGuide: false,
    },
    {
      quote: "They responded the first day and had my pool cleaned immediately! Reasonably priced and friendly service.",
      name: "Brenda W.",
      highlight: "Reasonably priced and friendly service.",
      reviewCount: 2,
      localGuide: false,
    },
    {
      quote: "Reliable, knowledgeable, and highly efficient pool maintenance. The owner is exceptionally responsive to communication and always makes sure our pool equipment is running in top shape.",
      name: "Amy R.",
      highlight: "Highly efficient pool maintenance.",
      reviewCount: 8,
      localGuide: true,
    },
    {
      quote: "He was very quick to respond and answer all my questions. His rate was competitive and he was able to start the next week, transforming our pool immediately.",
      name: "Stephanie R.",
      highlight: "Quick to respond and competitive rates.",
      reviewCount: 1,
      localGuide: false,
    },
    {
      quote: "Reliable and hardworking guys. They show up exactly when promised, do a meticulous job cleaning and balancing the chemicals, and always leave the pool looking perfect.",
      name: "Leo P.",
      highlight: "Reliable and hardworking.",
      reviewCount: 4,
      localGuide: false,
    },
    {
      quote: "Good job! Consistent weekly maintenance that keeps the pool clear, plus they always check the heating and cleaning systems so everything runs perfectly. Very happy with the service.",
      name: "Ohireime B.",
      highlight: "Consistent weekly maintenance.",
      reviewCount: 11,
      localGuide: true,
    },
    {
      quote: "Juan is very professional and knowledgeable about pools and equipment. He always ensures our saltwater pool is perfectly clear and ready to use.",
      name: "Rashon M.",
      highlight: "Professional and knowledgeable.",
      reviewCount: 2,
      localGuide: false,
    },
    {
      quote: "Excellent service! They quickly cleared up our green pool and provided great advice on keeping it balanced. Highly recommended for anyone needing reliable pool care.",
      name: "Ana F.",
      highlight: "Highly recommended for reliable pool care.",
      reviewCount: 7,
      localGuide: false,
    },
    {
      quote: "He did a great job on our pool! He managed to turn our cloudy water sparkling clear in no time. I would definitely recommend this pool service to anyone in the area! Thank you!",
      name: "Kaye F.",
      highlight: "Turned our cloudy water sparkling clear.",
      reviewCount: 4,
      localGuide: false,
    },
    {
      quote: "Quick response, timely and knowledgeable! They did a fantastic job treating the algae and getting our pool ready for summer. Will definitely use for future pool needs!",
      name: "Megan C.",
      highlight: "Quick response, timely and knowledgeable!",
      reviewCount: 6,
      localGuide: true,
    },
    {
      quote: "Professional and amazing work! Juan is always on time, incredibly thorough in his maintenance routine, and leaves our pool looking pristine every week.",
      name: "Ruby D.",
      highlight: "Professional and amazing work!",
      reviewCount: 3,
      localGuide: false,
    },
    {
      quote: "Pool looks incredibly clean and the vacuum is moving perfectly again after they fixed the plumbing. Thanks for a great job and fast response!",
      name: "Jenny W.",
      highlight: "Great job and fast response!",
      reviewCount: 5,
      localGuide: false,
    },
    {
      quote: "Very Responsive! They did a great job treating our algae problem and setting up a regular maintenance schedule. It's so nice to have a zero-stress pool.",
      name: "Ann K.",
      highlight: "Very Responsive!",
      reviewCount: 10,
      localGuide: true,
    },
    {
      quote: "Awesome service! Fast, reliable, and exactly what we needed to get our pool swim-ready for the season. I highly recommend Alvarez Pool Service!",
      name: "Stephanie G.",
      highlight: "Awesome service! Fast, reliable.",
      reviewCount: 2,
      localGuide: false,
    }
  ],

  faqs: [
    {
      q: 'Do you offer free estimates?',
      a: 'Yes! We provide 100% free estimates for all pool maintenance and repair services. No obligation and no hidden fees.',
    },
    {
      q: 'What areas do you serve?',
      a: 'We serve Houston, Bellaire, Pearland, and surrounding zip codes including 77024, 77081, 77009, 77071, 77025, 77401, 77581, 77584, 77096, and 77008.',
    },
    {
      q: 'Are you insured?',
      a: 'Absolutely. Alvarez Pool Service is fully insured for your protection and ours. Safety and quality are our top priorities on every job.',
    },
    {
      q: 'What pool services do you offer?',
      a: 'We offer weekly and monthly pool maintenance, pool repairs (pumps, filters, plumbing), equipment installation, green pool recovery, resurfacing, and more. If you are unsure, just ask!',
    },
    {
      q: 'How quickly can you come out?',
      a: 'We pride ourselves on fast response and quick scheduling. In most cases we can get you on the schedule within 1-2 business days. Call us and we will do our best to accommodate your timeline.',
    },
    {
      q: 'What are your hours?',
      a: 'Our regular hours are 9 AM to 6 PM, Monday through Sunday. Feel free to call or text anytime and we will get back to you as quickly as possible.',
    },
  ],
};

const GoogleLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

const fadeInUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};
const fadeInSoft = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};
const staggerSoft = {
  animate: { transition: { staggerChildren: 0.08 } },
};

// Clean pool-water wave divider
function WaveDivider({ topColor = '#ffffff', bottomColor = '#f8fafc', flip = false }: { topColor?: string; bottomColor?: string; flip?: boolean }) {
  return (
    <div className={`relative w-full overflow-hidden leading-[0] ${flip ? 'rotate-180' : ''}`} style={{ backgroundColor: topColor }}>
      <svg viewBox="0 0 1440 56" preserveAspectRatio="none" className="relative block w-full h-[40px] md:h-[56px]">
        <path d="M0,28 C240,56 480,0 720,28 C960,56 1200,0 1440,28 L1440,56 L0,56 Z" fill={bottomColor} />
      </svg>
    </div>
  );
}

// Extending config type implicitly for this file.

export default function AlvarezPoolServicePage() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = direction === 'left' ? -carouselRef.current.clientWidth : carouselRef.current.clientWidth;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const accent = config.accent.hex;
  const action = config.action.hex;
  const t = config.theme.colors;
  const isDark = config.theme.isDark;
  const cleanPhone = useMemo(() => config.phone.replace(/\D/g, ''), []);
  const services = config.services;
  const ratingText = config.rating ? config.rating.toFixed(1) : '5.0';
  const reviewCount = config.reviewCount ?? 50;
  const years = config.yearsInBusiness ?? 15;
  const shellClass = 'mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10 xl:px-12 2xl:max-w-[1400px] 2xl:px-16';
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [reviewPage, setReviewPage] = useState(0);
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [formError, setFormError] = useState('');
  const [formTimestamp] = useState(() => Date.now().toString());
  const [phoneValue, setPhoneValue] = useState('');
  const pageUrl = typeof window !== 'undefined' ? window.location.href : '';
  // Format phone as (XXX) XXX-XXXX
  const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 10);
    if (digits.length === 0) return '';
    if (digits.length <= 3) return `(${digits}`;
    if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  };

  // Smooth scroll to the quote form in the hero section
  const scrollToQuote = () => {
    const quoteSection = document.getElementById('quote-form');
    if (quoteSection) {
      const yOffset = -100; // Offset to account for sticky header if needed, or just breathing room
      const y = quoteSection.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
    setMobileMenuOpen(false); // Close mobile menu if open
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLeadSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError('');
    setFormStatus('sending');

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const phone = String(formData.get('phone') || '').trim();
    const address = String(formData.get('address') || '').trim();
    const zipCode = String(formData.get('zipCode') || '').trim();
    const service = String(formData.get('service') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const honeypot = String(formData.get('website') || '').trim();

    if (honeypot) {
      form.reset();
      setPhoneValue('');
      setFormStatus('success');
      return;
    }

    if (!name || !phone || !address || !zipCode || !service) {
      setFormStatus('error');
      setFormError('Please provide your name, phone, address, zip code, and service needed.');
      return;
    }

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok || !payload?.ok) {
        setFormStatus('error');
        setFormError(payload?.error || 'Something went wrong. Please try again.');
        return;
      }

      form.reset();
      setPhoneValue('');
      setFormStatus('success');
    } catch (error) {
      setFormStatus('error');
      setFormError('Something went wrong. Please try again.');
    }
  };

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'Our Work', href: '#work' },
    { label: 'Reviews', href: '#proof' },
    { label: 'FAQ', href: '#faq' },
  ];

  const benefits = [
    'Fast response & quick scheduling — 9 AM to 6 PM daily',
    'Free estimates — transparent, fair pricing',
    '12 years of residential pool care experience',
    'Fully insured & Thumbtack Top Pro certified',
  ];
  const recentJobs: Array<{ title: string; location: string; beforeImage: string; alt: string }> = [
    {
      title: 'Filter Repair & Installation',
      location: 'Houston 77024',
      beforeImage: '/pool/1366 (10).jpg',
      alt: 'Professional pool filter system repair and installation service in Houston TX'
    },
    {
      title: 'Custom Stone Coping Pool',
      location: 'Bellaire',
      beforeImage: '/pool/1366 (1).webp',
      alt: 'Beautiful backyard pool with dark stone coping and lounge chairs after cleaning in Bellaire TX'
    },
    {
      title: 'Backyard Pool Cleaning',
      location: 'Pearland',
      beforeImage: '/pool/1366 (2).webp',
      alt: 'Crystal clear swimming pool with landscaping after weekly pool maintenance in Pearland TX'
    },
    {
      title: 'Geometric Pool Maintenance',
      location: 'Houston 77009',
      beforeImage: '/pool/1366 (3).webp',
      alt: 'Clean geometric swimming pool with stone walls and basketball hoop in Houston TX'
    },
    {
      title: 'Robotic Pool Vacuuming',
      location: 'Houston 77025',
      beforeImage: '/pool/1366 (4).webp',
      alt: 'Robotic pool cleaner vacuuming a residential swimming pool in Houston TX'
    },
    {
      title: 'Curved Pool Balancing',
      location: 'Memorial',
      beforeImage: '/pool/1366 (5).webp',
      alt: 'Perfectly chemically balanced curved swimming pool in Memorial TX'
    },
    {
      title: 'Filter Cartridge Replacement',
      location: 'The Heights',
      beforeImage: '/pool/1366 (6).webp',
      alt: 'Pool filter cartridge replacement and maintenance in The Heights Houston'
    },
    {
      title: 'Filter Grid Deep Cleaning',
      location: 'Meyerland',
      beforeImage: '/pool/1366 (7).webp',
      alt: 'DE Pool filter grids removed for deep cleaning and service in Meyerland TX'
    },
    {
      title: 'D.E. Filter Reassembly',
      location: 'Houston 77081',
      beforeImage: '/pool/1366 (8).webp',
      alt: 'Reassembling a cleaned and serviced DE pool filter system in Houston TX'
    },
    {
      title: 'Pool Pump Motor Repair',
      location: 'Houston 77071',
      beforeImage: '/pool/1366 (9).webp',
      alt: 'Residential pool pump motor and plumbing repair service in Houston TX'
    },
    {
      title: 'Sparkling Swim-Ready Pool',
      location: 'Houston 77401',
      beforeImage: '/pool/1366.webp',
      alt: 'Sparkling clean residential swimming pool with a rubber duck ready for summer in Houston TX'
    }
  ];

  const mainServices = [
    {
      name: 'Pool Maintenance',
      tagline: 'Keep Your Pool Crystal Clear',
      image: '/pool/pool_before_after_main.png',
      desc: 'Regular, professional pool care that keeps your water sparkling and your equipment running smoothly. We handle everything so you can just enjoy your pool.',
      subServices: [
        { title: 'Weekly Cleaning', detail: 'Skimming, vacuuming, brushing walls and tile line' },
        { title: 'Chemical Balancing', detail: 'pH, chlorine, alkalinity, and stabilizer testing & adjustment' },
        { title: 'Filter Cleaning', detail: 'Cartridge cleaning, DE filter maintenance, sand filter service' },
        { title: 'Equipment Checks', detail: 'Pump, motor, heater, and salt system inspection on every visit' },
        { title: 'Monthly Maintenance Plans', detail: 'Affordable scheduled service to keep your pool swim-ready year-round' },
      ],
      alt: 'Professional pool maintenance service in Houston TX',
    },
    {
      name: 'Pool Repair',
      tagline: 'Fast Fixes. Done Right.',
      image: '/pool/1366 (10).jpg',
      desc: 'From leaking pipes to burned-out motors, we diagnose and fix pool problems fast. 12 years of experience means we get it right the first time — with honest pricing.',
      subServices: [
        { title: 'Pump & Motor Repair', detail: 'Variable-speed pump issues, motor replacement, priming problems' },
        { title: 'Filter Repair & Replacement', detail: 'Cartridge, DE, and sand filter diagnostics and replacement' },
        { title: 'Plumbing & Leak Repair', detail: 'Underground leaks, pipe repair, valve replacement' },
        { title: 'Equipment Installation', detail: 'New pumps, heaters, salt chlorine generators, and automation' },
        { title: 'Green Pool Recovery', detail: 'Algae treatment, chemical restoration, and deep clean — swim-ready in 2-5 days' },
      ],
      alt: 'Pool repair service in Houston TX',
    },
  ];

  const steps = [
    { title: 'Quick Call or Text', body: 'Tell us about your pool. Send photos if you can — we\'ll give you a fast, free estimate and get you on the schedule.' },
    { title: 'Fast Scheduling', body: 'We respond quickly and schedule your service within 1-2 business days. No waiting weeks, no runaround.' },
    { title: 'Expert Pool Care', body: 'Our experienced team handles the work professionally and efficiently. Your pool stays clean, clear, and swim-ready.' },
  ];

  const serviceAreaCities = [
    'Houston',
    'Bellaire',
    'Pearland',
    'Memorial',
    'The Heights',
    'Meyerland',
  ];
  const businessPhoneE164 = '+18324898941';
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Pool Maintenance & Repair Services Houston TX',
    serviceType: 'Pool maintenance, pool repair, equipment installation, green pool recovery, pool resurfacing, filter and pump service',
    description: 'Alvarez Pool Service provides professional pool maintenance, repair, and equipment services for residential clients in Houston TX and surrounding areas. Fast response. Free estimates.',
    provider: {
      '@type': 'LocalBusiness',
      name: config.businessName,
      telephone: businessPhoneE164,
      url: 'https://alvarezpoolservice.com',
    },
    areaServed: serviceAreaCities.map((city) => ({ '@type': 'City', name: city })),
    availableChannel: {
      '@type': 'ServiceChannel',
      servicePhone: {
        '@type': 'ContactPoint',
        telephone: businessPhoneE164,
        contactType: 'customer service',
        availableLanguage: ['English', 'Spanish'],
      },
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      description: 'Free pool service estimate',
    },
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://alvarezpoolservice.com/',
      },
    ],
  };
  const gallerySchema = {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name: 'Alvarez Pool Service Project Gallery',
    description: 'Recent pool maintenance and repair projects in Houston, Bellaire, and Pearland, TX.',
    image: recentJobs.map((job) => ({
      '@type': 'ImageObject',
      contentUrl: `https://alvarezpoolservice.com${job.beforeImage}`,
      name: `${job.title} | Alvarez Pool Service`,
      description: `${job.title} project in ${job.location}.`,
      caption: job.alt,
    })),
  };

  const reviewCardBg = isDark ? t.cardBg : 'rgba(255,255,255,0.95)';
  const reviewCardBorder = isDark ? t.border : 'rgba(255,255,255,0.3)';
  const promiseBg = isDark ? t.surfaceBg : t.cardBg;
  const promiseDivider = isDark ? t.borderLight : t.border;

  return (
    <div id="top" className="alvarez-site relative" style={{ backgroundColor: t.pageBg, color: t.textPrimary }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gallerySchema) }}
      />
      {/* ═══════════════════════════════════════════════════════════════════════
          HEADER - Sticky Announcement Bar + Nav
      ═══════════════════════════════════════════════════════════════════════ */}
      <header className="fixed top-0 w-full z-50 flex flex-col font-sans transition-all duration-300">

        {/* Scrolling Announcement Bar */}
        <div className="relative overflow-hidden py-2" style={{ background: 'linear-gradient(90deg, #0c1829 0%, #0369a1 50%, #0c1829 100%)' }}>
          <div className="flex animate-marquee whitespace-nowrap">
            {/* Content Container 1 */}
            <div className="flex items-center gap-12 px-8">
              {[...Array(2)].flatMap(() => [
                `PROFESSIONAL POOL MAINTENANCE & REPAIR`,
                `FREE ESTIMATES ON ALL SERVICES`,
                `CALL NOW: (832) 489-8941`,
                `FAST RESPONSE — QUICK SCHEDULING`,
                `12 YEARS IN BUSINESS — THUMBTACK TOP PRO`
              ]).map((text, i) => (
                <div key={i} className="flex items-center gap-3 text-[12px] font-bold uppercase tracking-wider text-white/95">
                  <span className="w-1 h-1 rounded-full bg-white/60" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
            {/* Content Container 2 (Duplicate for loop) */}
            <div className="flex items-center gap-12 px-8">
              {[...Array(2)].flatMap(() => [
                `PROFESSIONAL POOL MAINTENANCE & REPAIR`,
                `FREE ESTIMATES ON ALL SERVICES`,
                `CALL NOW: (832) 489-8941`,
                `FAST RESPONSE — QUICK SCHEDULING`,
                `12 YEARS IN BUSINESS — THUMBTACK TOP PRO`
              ]).map((text, i) => (
                <div key={`dup-${i}`} className="flex items-center gap-3 text-[12px] font-bold uppercase tracking-wider text-white/95">
                  <span className="w-1 h-1 rounded-full bg-white/60" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav
          className="w-full transition-all duration-300"
          style={{
            backgroundColor: scrolled ? `${t.cardBg}f8` : 'transparent',
            backdropFilter: scrolled ? 'blur(12px)' : 'none',
            borderBottom: scrolled ? `1px solid ${t.border}` : 'none',
          }}
        >
          <div className={`${shellClass} flex items-center justify-between py-2`}>
            <a href="#top" className="flex items-center gap-2 md:gap-3">
              <NextImage
                src="/pool/alvarez_pool_logo.svg"
                alt="Alvarez Pool Service Logo"
                width={1255}
                height={955}
                priority
                unoptimized
                className="h-16 w-auto object-contain"
              />
              <div>
                <div className="brand-display text-lg font-black uppercase tracking-tight leading-none">
                  <span style={{ color: scrolled ? accent : 'white' }}>ALVAREZ</span>
                  <span className="ml-1.5" style={{ color: scrolled ? action : 'white' }}>POOL SERVICE</span>
                </div>
                <div className="text-[10px] font-bold uppercase tracking-widest mt-0.5" style={{ color: scrolled ? t.textMuted : 'rgba(255,255,255,0.7)' }}>Pool Maintenance &amp; Repair</div>
              </div>
            </a>

            <div className="hidden items-center gap-8 md:flex">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="text-sm font-semibold transition-colors" style={{ color: scrolled ? t.textSecondary : 'rgba(255,255,255,0.85)' }}>{link.label}</a>
              ))}
            </div>

            <div className="hidden items-center gap-4 md:flex">
              <a href={`tel:${cleanPhone}`} className="flex items-center gap-2 text-sm font-bold" style={{ color: scrolled ? t.textPrimary : 'white' }}><Phone className="h-4 w-4" />{config.phone}</a>
              <button onClick={scrollToQuote} className="px-5 py-2.5 text-sm font-bold text-white rounded transition-colors hover:shadow-[2px_2px_0_rgba(0,0,0,0.1)] hover:brightness-110" style={{ backgroundColor: action }}>{config.ctaPrimary}</button>
            </div>

            <button className="md:hidden" style={{ color: scrolled ? t.textPrimary : 'white' }} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden border-t px-6 py-4" style={{ backgroundColor: t.cardBg, borderColor: t.border }}>
                <div className="flex flex-col gap-3">
                  {navLinks.map(l => <a key={l.href} href={l.href} className="py-2 font-semibold" style={{ color: t.textPrimary }} onClick={() => setMobileMenuOpen(false)}>{l.label}</a>)}
                  <button onClick={() => { scrollToQuote(); setMobileMenuOpen(false); }} className="mt-2 py-3 text-white font-bold rounded hover:brightness-110" style={{ backgroundColor: action }}>{config.ctaPrimary}</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </header>

      {/* ═══════════════════════════════════════════════════════════════════════
          HERO - Full Background with Quote Form
      ═══════════════════════════════════════════════════════════════════════ */}
      <section className="relative min-h-[105vh] flex flex-col overflow-hidden -mt-[72px] pt-[120px]" style={{ minHeight: '108vh' }}>
        {/* Changed background to something more fence/construction related or generic structure */}
        <div className="absolute inset-0" aria-hidden="true">
          <NextImage
            src="/pool/home_hero.jpg"
            alt="Pool maintenance and repair service in Houston TX by Alvarez Pool Service"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.85) 50%, rgba(0,0,0,0.75) 100%)' }} />
        <div className="absolute inset-0 bg-grid-white opacity-[0.03]" />

        <div className={`${shellClass} relative z-10 pt-32 pb-12 lg:py-0 flex-1 lg:flex lg:items-center`}>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center w-full pb-20 lg:pb-0">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
              {/* Top Rated Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full" style={{ backgroundColor: accent }}>
                <div className="flex">{[1, 2, 3, 4, 5].map(n => <Star key={n} className="h-4 w-4 fill-amber-400 text-amber-400 drop-shadow-sm" />)}</div>
                <span className="text-[11px] font-bold uppercase tracking-widest font-mono text-white">Top Rated in {config.city}</span>
              </div>

              {/* Headline */}
              <div className="space-y-5">
                <h1 className="text-3xl font-black leading-[1.1] tracking-tight text-white md:text-4xl lg:text-6xl uppercase">
                  Houston&apos;s Trusted Pool Service
                </h1>
                <p className="text-lg font-bold uppercase tracking-widest" style={{ color: action }}>
                  Fast Response. Expert Care. Crystal Clear Pools.
                </p>
                <p className="text-base leading-relaxed text-neutral-300 max-w-lg">
                  <span className="font-semibold text-white">{config.businessName}</span> provides professional pool maintenance, repair, and equipment services for residential clients across Houston.
                </p>
                <p className="font-bold text-white uppercase tracking-wide text-sm">
                  Free estimates. Fast response. 9 AM – 6 PM daily.
                </p>
              </div>

              {/* Trust Stats */}
              <div className="flex flex-wrap gap-10 pt-2">
                <div><div className="text-3xl font-black text-white tracking-wide">12+</div><div className="text-[11px] font-bold uppercase tracking-widest font-mono text-neutral-400">Years in Business</div></div>
                <div><div className="text-3xl font-black tracking-wide" style={{ color: action }}>{ratingText}</div><div className="text-[11px] font-bold uppercase tracking-widest font-mono text-neutral-400">Star Rating</div></div>
                <div><div className="text-3xl font-black text-white tracking-wide">{reviewCount}+</div><div className="text-[11px] font-bold uppercase tracking-widest font-mono text-neutral-400">Happy Clients</div></div>
              </div>
            </motion.div>

            {/* Quote Form */}
            <motion.div id="quote-form" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="rounded-sm p-8 shadow-[2px_2px_0_rgba(0,0,0,0.1)] bg-white border-t-4" style={{ borderColor: action }}>
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-xl font-bold text-neutral-900">Get Your Free Estimate</h2>
                <ShieldCheck className="h-5 w-5 text-emerald-500" />
              </div>
              <p className="text-sm text-neutral-500 mb-6 font-medium">No obligation. 100% Secure.</p>
              <form className="space-y-4" action="/api/lead" method="POST" onSubmit={handleLeadSubmit}>
                {/* Honeypot fields - invisible to users, bots fill these */}
                <input type="text" name="website" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <input type="text" name="company_url" style={{ position: 'absolute', left: '-9999px', top: '-9999px' }} tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <input type="text" name="fax" style={{ opacity: 0, height: 0, width: 0, position: 'absolute' }} tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <input type="text" name="address2" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                {/* Time-based validation - timestamp when form rendered */}
                <input type="hidden" name="_ts" value={formTimestamp} />
                <input type="hidden" name="page" value={pageUrl} />
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">Name *</label>
                    <input
                      required
                      name="name"
                      type="text"
                      placeholder="Your Name"
                      pattern="[A-Za-z\s\-']{2,50}"
                      title="Letters, spaces, and hyphens only (2-50 characters)"
                      className="w-full rounded-sm border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 invalid:border-red-300 focus:invalid:border-red-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">Phone *</label>
                    <input
                      required
                      name="phone"
                      type="tel"
                      placeholder="(832) 555-0123"
                      value={phoneValue}
                      onChange={(e) => setPhoneValue(formatPhone(e.target.value))}
                      pattern="\(\d{3}\) \d{3}-\d{4}"
                      title="Please enter a valid 10-digit phone number"
                      className="w-full rounded-sm border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 invalid:border-red-300 focus:invalid:border-red-400"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">Address *</label>
                    <input
                      required
                      name="address"
                      type="text"
                      placeholder="Street Address"
                      className="w-full rounded-sm border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 invalid:border-red-300 focus:invalid:border-red-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">Zip Code *</label>
                    <input
                      required
                      name="zipCode"
                      type="text"
                      placeholder="e.g. 77502"
                      pattern="\d{5}"
                      title="Please enter a valid 5-digit zip code"
                      className="w-full rounded-sm border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 invalid:border-red-300 focus:invalid:border-red-400"
                    />
                  </div>
                </div>
                <div><label className="block text-xs font-semibold text-neutral-700 mb-1">Service Needed *</label><select required name="service" className="w-full rounded-sm border border-neutral-200 px-4 py-3 text-sm bg-white text-neutral-900"><option value="">Select a service...</option>{[config.primaryService, ...services].map(s => <option key={s} value={s}>{s}</option>)}</select></div>
                <div><label className="block text-xs font-semibold text-neutral-700 mb-1">Project Details</label><textarea name="message" rows={3} placeholder="Tell us about your pool (e.g. needs weekly cleaning, pump is broken, pool turned green...)" className="w-full rounded-sm border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 resize-none" /></div>
                <button type="submit" disabled={formStatus === 'sending'} className="w-full rounded-sm py-4 text-base font-bold text-white shadow-[2px_2px_0_rgba(0,0,0,0.1)] disabled:opacity-70 transition-all hover:scale-[1.02] hover:shadow-orange-500/20" style={{ backgroundColor: action }}>
                  {formStatus === 'sending' ? 'Sending...' : 'Request Free Estimate'}
                </button>
                {formStatus === 'success' && (
                  <div role="status" className="rounded-sm border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
                    Thanks! We received your request and will reach out shortly.
                  </div>
                )}
                {formStatus === 'error' && (
                  <div role="alert" className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                    {formError || 'Something went wrong. Please try again.'}
                  </div>
                )}
              </form>
              <div className="mt-6 flex items-center justify-center gap-3 pt-4 border-t border-neutral-100">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" /></svg>
                <div className="flex">{[1, 2, 3, 4, 5].map(n => <Star key={n} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />)}</div>
                <span className="text-sm font-bold text-neutral-900">{ratingText}</span><span className="text-neutral-300">|</span><span className="text-sm font-medium text-neutral-500">{reviewCount}+ Google Reviews</span>
              </div>
              <p className="mt-3 text-center text-[10px] text-neutral-400 leading-relaxed">
                By submitting this form, you consent to being contacted by Alvarez Pool Service
                via phone, email, or text regarding your inquiry. We respect your privacy and will never share your information.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Scrolling Reviews Ticker - Liquid Glass Effect */}
        <div className="absolute bottom-0 left-0 right-0 z-20 w-full py-3 overflow-hidden" style={{ backgroundColor: '#111111' }}>

          <div className="flex animate-marquee whitespace-nowrap relative z-10">
            {config.testimonials.concat(config.testimonials).map((review, i) => (
              <div key={i} className="mx-8 flex items-center gap-3">
                <div className="flex">{[1, 2, 3, 4, 5].map(n => <Star key={n} className="h-3 w-3 fill-yellow-400 text-yellow-400" />)}</div>
                <span className="text-sm font-medium text-white">&ldquo;{review.highlight || review.quote}&rdquo;</span>
                <span className="text-sm font-medium" style={{ color: action }}>- {review.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* marquee animation defined in globals.css */}

      {/* ═══════════════════════════════════════════════════════════════════════
          ORIGINAL SECTIONS BELOW (Stats, Why Us, Services, etc.)
      ═══════════════════════════════════════════════════════════════════════ */}

      {/* Official Certification Badges */}
      <section className="py-16 border-b" style={{ backgroundColor: '#f8fafc', borderColor: t.border }}>
        <div className={`${shellClass} flex flex-wrap items-start justify-center gap-10 md:gap-14 lg:gap-20`}>
          {[
            {
              icon: <Award className="h-9 w-9" />,
              title: 'Top Pro 2025',
              sub: 'Thumbtack Certified',
              color: '#0369a1',
            },
            {
              icon: <ShieldCheck className="h-9 w-9" />,
              title: '12+ Years',
              sub: 'Proven Experience',
              color: '#0369a1',
            },
            {
              icon: <Star className="h-9 w-9" />,
              title: `${ratingText} ★ Rating`,
              sub: `${reviewCount}+ Google Reviews`,
              color: '#d97706',
            },
            {
              icon: <ShieldCheck className="h-9 w-9" />,
              title: 'Licensed',
              sub: 'Insured & Bonded',
              color: '#059669',
            },
            {
              icon: <ClipboardList className="h-9 w-9" />,
              title: 'Free Estimates',
              sub: 'No Obligation',
              color: '#0369a1',
            },
          ].map((badge, i) => (
            <div key={i} className="flex flex-col items-center text-center group w-28">
              {/* Badge Circle */}
              <div
                className="relative flex items-center justify-center w-20 h-20 mb-3 rounded-full border-[2.5px] transition-transform duration-300 group-hover:scale-110 shadow-sm"
                style={{ borderColor: badge.color, backgroundColor: `${badge.color}0a`, color: badge.color }}
              >
                {badge.icon}
                {/* Verified checkmark */}
                <div className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-white flex items-center justify-center shadow" style={{ border: `2.5px solid ${badge.color}` }}>
                  <Check className="h-3 w-3" style={{ color: badge.color }} />
                </div>
              </div>
              <span className="text-sm font-black uppercase tracking-wide leading-tight" style={{ color: '#0f172a' }}>{badge.title}</span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400 mt-0.5">{badge.sub}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Info Section */}
      <section className="py-12" style={{ backgroundColor: t.surfaceBg }}>
        <div className={shellClass}>
          {/* New Info Row - Clean Typography & Bullet Points */}
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center lg:items-start w-full">
            {/* Left — SEO-rich description and lists */}
            <div className="flex-1 w-full">
              <h2 className="text-2xl md:text-3xl font-black tracking-tight uppercase mb-5" style={{ color: t.textPrimary }}>
                Houston&apos;s Trusted Pool Service
              </h2>
              <p className="text-base leading-relaxed mb-10 max-w-2xl" style={{ color: t.textSecondary }}>
                Alvarez Pool Service is your trusted, local expert for professional pool maintenance, repair, and equipment services in Houston and surrounding areas. From weekly cleanings to pump replacements and green pool recoveries, we keep your pool crystal clear, safe, and swim-ready with fast response and transparent pricing.
              </p>

              <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                {/* Services Column */}
                <div>
                  <h3 className="text-sm font-black uppercase tracking-widest mb-4 flex items-center gap-2 pb-3 border-b" style={{ color: t.textPrimary, borderColor: t.border }}>
                    <Hammer className="h-4 w-4" style={{ color: accent }} /> Core Services
                  </h3>
                  <ul className="space-y-3.5">
                    {['Pool Maintenance', 'Pool Repair'].map(svc => (
                      <li key={svc} className="flex items-center gap-3 text-sm font-bold text-neutral-700">
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" style={{ color: action }} />
                        {svc}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Areas Column */}
                <div>
                  <h3 className="text-sm font-black uppercase tracking-widest mb-4 flex items-center gap-2 pb-3 border-b" style={{ color: t.textPrimary, borderColor: t.border }}>
                    <ShieldCheck className="h-4 w-4" style={{ color: accent }} /> Areas Served
                  </h3>
                  <ul className="grid grid-cols-2 gap-y-3.5 gap-x-4">
                    {serviceAreaCities.map(city => (
                      <li key={city} className="flex items-center gap-2.5 text-sm font-semibold text-neutral-600">
                        <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: action }} />
                        {city}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Right — Impactful CTA Module */}
            <div className="w-full lg:w-[380px] shrink-0">
              <div className="rounded-xl overflow-hidden relative shadow-[0_8px_30px_rgb(0,0,0,0.08)] bg-white border" style={{ borderColor: t.border }}>
                <div className="h-1.5 w-full" style={{ backgroundColor: accent }} />
                <div className="p-8 pb-6 flex flex-col items-center text-center">
                  <div className="h-14 w-14 rounded-full flex items-center justify-center mb-5" style={{ backgroundColor: `${action}15` }}>
                    <Phone className="h-6 w-6" style={{ color: accent }} />
                  </div>
                  <h3 className="text-xl font-black uppercase tracking-tight text-neutral-900 mb-3">Need Service Now?</h3>
                  <p className="text-sm text-neutral-500 font-medium mb-8">Call directly for an instant, free estimate. Same-day service available in most areas.</p>

                  <a href={`tel:${cleanPhone}`} className="w-full relative group overflow-hidden rounded-sm text-white font-black text-lg py-4 px-6 flex items-center justify-center gap-3 transition-transform hover:scale-[1.02] shadow-[2px_2px_0_rgba(0,0,0,0.1)] active:scale-95" style={{ backgroundColor: accent }}>
                    <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                    <Phone className="h-5 w-5 fill-white" />
                    {config.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* SEO keyword footer */}
          <p className="mt-6 text-[9px] leading-relaxed font-mono uppercase tracking-wider" style={{ color: t.textMuted, opacity: 0.5 }}>
            Pool Maintenance Houston TX • Pool Repair Near Me • Pool Pump Repair Houston • Green Pool Recovery Houston TX • Pool Equipment Installation Houston • Pool Cleaning Service Houston • Pool Service Bellaire TX • Pool Service Pearland TX • Pool Maintenance Memorial Houston • Pool Service The Heights Houston • Pool Resurfacing Houston • Monthly Pool Maintenance • Swimming Pool Repair Near Me • Pool Filter Service Houston TX
          </p>
        </div>
      </section>

      {/* Wave: Info → Services */}
      <WaveDivider topColor={t.surfaceBg} bottomColor="#fafafa" />

      {/* Services */}
      <section id="services" className="relative pt-20 pb-28 scroll-mt-20 overflow-hidden" style={{ backgroundColor: '#fafafa' }}>
        <div className={`${shellClass} relative z-10`}>
          <div className="text-center mb-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] font-mono mb-4" style={{ color: accent }}>Our Expertise</p>
            <h2 className="text-3xl font-black md:text-4xl lg:text-5xl tracking-tight" style={{ color: t.textPrimary }}>Professional Pool Services</h2>
            <p className="mt-4 text-base md:text-lg max-w-3xl mx-auto" style={{ color: t.textSecondary }}>
              Trusted pool care experts serving {config.city}, Bellaire, Pearland and surrounding areas. Fast response. Free estimates on every job.
            </p>
          </div>

          <motion.div variants={staggerSoft} initial="initial" whileInView="animate" viewport={{ once: true, amount: 0.15 }} className="grid gap-10 lg:grid-cols-2">
            {mainServices.map((service) => (
              <motion.article key={service.name} variants={fadeInUp} className="group flex flex-col overflow-hidden rounded-sm bg-white shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1" style={{ borderTop: `4px solid ${accent}` }}>
                <div className="aspect-[16/9] w-full relative overflow-hidden">
                  <NextImage
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                  <div className="absolute bottom-5 left-6 right-6">
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] mb-1" style={{ color: action }}>{service.tagline}</p>
                    <h3 className="text-2xl md:text-3xl font-black text-white leading-tight">{service.name}</h3>
                  </div>
                </div>
                <div className="p-6 md:p-8 flex flex-col gap-5 flex-1">
                  <p className="text-base leading-relaxed" style={{ color: t.textSecondary }}>{service.desc}</p>
                  <div className="space-y-3">
                    {service.subServices.map((sub) => (
                      <div key={sub.title} className="flex items-start gap-3 p-3 rounded-sm transition-colors hover:bg-sky-50/50" style={{ borderLeft: `3px solid ${accent}` }}>
                        <Check className="h-4 w-4 mt-0.5 shrink-0" style={{ color: accent }} />
                        <div>
                          <p className="text-sm font-bold" style={{ color: t.textPrimary }}>{sub.title}</p>
                          <p className="text-xs mt-0.5" style={{ color: t.textMuted }}>{sub.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-auto pt-4 border-t flex items-center justify-between" style={{ borderColor: t.border }}>
                    <p className="text-xs font-bold uppercase tracking-wider" style={{ color: t.textMuted }}>Free on-site assessment</p>
                    <button type="button" onClick={scrollToQuote} className="text-xs font-black uppercase tracking-wide px-4 py-2 rounded-sm transition-all hover:scale-105" style={{ backgroundColor: accent, color: 'white' }}>
                      Get Estimate
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>

          {/* Not Sure? Just Call! */}
          <div className="mt-10 rounded-sm p-8 md:p-10 relative overflow-hidden" style={{ backgroundColor: '#0c1829' }}>
            <div className="absolute top-0 left-0 right-0 h-1" style={{ backgroundColor: action }} />
            <div className="absolute bottom-0 left-0 right-0 h-1" style={{ backgroundColor: action }} />

            <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm font-black uppercase tracking-widest mb-2" style={{ color: accent }}>Not Sure What You Need?</p>
                <p className="text-lg font-medium text-white max-w-xl leading-relaxed">Just give us a call! Describe your pool problem and we&apos;ll recommend the right service at a fair price.</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center shrink-0">
                <button type="button" className="px-8 py-4 rounded-sm text-sm font-black uppercase tracking-wide flex items-center justify-center gap-2 transition-all hover:scale-105" style={{ backgroundColor: accent, color: 'white' }} onClick={scrollToQuote}>
                  Request Estimate
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href={`tel:${cleanPhone}`}
                  className="px-8 py-4 rounded-sm text-sm font-black uppercase tracking-wide flex items-center justify-center gap-2 transition-all border-2 border-white/30 hover:bg-white/10 text-white"
                >
                  <Phone className="h-4 w-4" />
                  {config.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wave: Services → Why Us */}
      <WaveDivider topColor="#fafafa" bottomColor="#0f172a" />

      <section id="why-us" className="relative scroll-mt-20 py-28 overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0" aria-hidden="true">
          <NextImage src="/alvarez/pool_background.png" alt="" fill sizes="100vw" className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-black/85" />
        <div className="absolute inset-0 bg-grid-white opacity-[0.03]" />

        <div className={`${shellClass} relative z-10`}>
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Left - Image */}
            <div className="relative">
              <div className="rounded-sm overflow-hidden shadow-[4px_4px_0_rgba(0,0,0,0.1)]">
                <div className="aspect-[4/3] relative">
                  <NextImage
                    src="/pool/maintain.jpg"
                    alt="Alvarez Pool Service team working"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                {/* Stats overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                  <div className="flex gap-8">
                    <div>
                      <div className="text-3xl font-black text-white">30+</div>
                      <div className="text-xs text-gray-300 font-medium line-clamp-2">5-Star<br />Google Reviews</div>
                    </div>
                    <div>
                      <div className="text-3xl font-black text-white">24/7</div>
                      <div className="text-xs text-gray-300 font-medium">Available Daily</div>
                    </div>
                    <div>
                      <div className="text-3xl font-black text-white">{config.rating}</div>
                      <div className="text-xs text-gray-300 font-medium flex items-center gap-1">
                        <Star className="h-3 w-3 fill-orange-400 text-orange-400" /> Google Rating
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Decorative accent behind image */}
              <div className="absolute -bottom-4 -right-4 w-full h-full rounded-sm -z-10" style={{ border: `2px solid ${action}`, opacity: 0.2 }} />
            </div>

            {/* Right - Content */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] font-mono mb-4" style={{ color: action }}>Why Alvarez Pool Service</p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight mb-4 text-white">
                Affordable. Reliable.
              </h2>
              <h3 className="text-2xl md:text-3xl font-black tracking-tight mb-6 text-neutral-400 uppercase">
                Fair Pricing Always.
              </h3>
              <div className="text-base mb-10 leading-relaxed max-w-lg text-neutral-300 border-l-4 border-sky-500 pl-5 py-3 bg-sky-500/10 rounded-sm">
                <p className="italic font-medium mb-3 text-neutral-200">
                  &ldquo;I take pride in every pool I work on. My customers know they can count on me for honest service, fair pricing, and a pool that&apos;s always swim-ready. That&apos;s the Alvarez difference.&rdquo;
                </p>
                <div className="font-bold text-white uppercase tracking-widest text-[11px] font-mono">
                  — Juan Alvarez, Owner
                </div>
              </div>

              <div className="space-y-3">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-4 p-4 rounded-sm backdrop-blur-sm transition-all hover:bg-white/15" style={{ backgroundColor: 'rgba(255,255,255,0.08)', borderLeft: `4px solid ${action}` }}>
                    <Check className="h-5 w-5 shrink-0" style={{ color: accent }} />
                    <span className="text-sm font-semibold text-white">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex flex-col sm:flex-row gap-4 items-start">
                <button type="button" onClick={scrollToQuote} className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-sm text-black font-black uppercase tracking-wide text-sm transition-all hover:-translate-y-0.5 shadow-[2px_2px_0_rgba(0,0,0,0.1)] hover:shadow-yellow-500/30 w-full sm:w-auto" style={{ backgroundColor: action }}>
                  Request Free Estimate
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a href={`tel:${cleanPhone}`} className="inline-flex items-center justify-center gap-2 rounded-sm px-8 py-4 text-sm font-black uppercase tracking-wide text-white border-2 border-neutral-600 hover:border-sky-500 hover:text-sky-400 transition-all w-full sm:w-auto">
                  <Phone className="h-4 w-4" />
                  {config.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Promise Bar - Construction Zone */}
      <section className="py-10 relative z-20" style={{ backgroundColor: '#111111' }}>
        <div className="absolute top-0 left-0 right-0 h-1" style={{ backgroundColor: action }} />
        <div className="absolute bottom-0 left-0 right-0 h-1" style={{ backgroundColor: action }} />
        <div className={shellClass}>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-center">
            <ShieldCheck className="h-10 w-10 shrink-0" style={{ color: accent }} />
            <p className="text-xl md:text-2xl font-black text-white uppercase tracking-tight leading-none">
              We never overcharge. You get honest, <span style={{ color: accent }}>upfront pricing</span> before we start any job.
            </p>
          </div>
        </div>
      </section>

      {/* Process - Professional Steps */}
      <section className="relative overflow-hidden pt-24 pb-28" style={{ backgroundColor: '#ffffff' }}>
        <div className="absolute inset-x-0 top-0 h-16" style={{ background: 'linear-gradient(180deg, rgba(17,17,17,0.06) 0%, rgba(255,255,255,0) 100%)' }} />
        <div className="absolute top-0 left-0 w-[520px] h-[520px] opacity-[0.18] pointer-events-none -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
          <svg viewBox="0 0 400 400" fill="none" stroke="#cbd5e1" strokeWidth="1">
            <circle cx="200" cy="200" r="45" /><circle cx="200" cy="200" r="85" /><circle cx="200" cy="200" r="130" /><circle cx="200" cy="200" r="180" />
          </svg>
        </div>

        <div className={`${shellClass} relative z-10`}>
          <div className="mb-14 text-center">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] font-mono" style={{ color: accent }}>How It Works</p>
            <h2 className="text-4xl font-black md:text-5xl tracking-tight" style={{ color: t.textPrimary }}>Simple Process. Clean Results.</h2>
            <p className="mt-4 text-base md:text-lg font-medium max-w-2xl mx-auto leading-relaxed" style={{ color: t.textSecondary }}>
              From your first call to a sparkling clean pool, every step is designed to make pool care simple and hassle-free.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = [ClipboardList, Hammer, Check][index];
              return (
                <article key={step.title} className="group rounded-sm border bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[2px_2px_0_rgba(0,0,0,0.1)]" style={{ borderColor: t.border }}>
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-sm border transition-colors" style={{ borderColor: `${accent}44`, backgroundColor: `${accent}12`, color: accent }}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: t.textMuted }}>Step 0{index + 1}</span>
                  </div>
                  <h3 className="text-xl font-black tracking-tight" style={{ color: t.textPrimary }}>{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: t.textSecondary }}>{step.body}</p>
                </article>
              );
            })}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="h-full w-full">
            <path d="M0,70 C180,120 360,10 540,52 C720,94 900,14 1080,52 C1260,90 1360,65 1440,78 L1440,120 L0,120 Z" fill="#faf8f5" />
          </svg>
        </div>
      </section>



      {/* Project Showcase */}
      <section id="work" className="pb-32 pt-16 overflow-hidden relative" style={{ backgroundColor: '#ffffff' }}>
        <div className="absolute inset-0 bg-grid-neutral-900 opacity-[0.02]" />
        <div className={`${shellClass} relative z-10`}>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] font-mono mb-2" style={{ color: accent }}>Our Portfolio</p>
              <h2 className="text-4xl font-black md:text-5xl uppercase tracking-tight" style={{ color: t.textPrimary }}>Recent Pool Projects</h2>
            </div>

            {/* Desktop Navigation Arrows */}
            <div className="hidden md:flex gap-4">
              <button
                onClick={() => scrollCarousel('left')}
                className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-slate-200 text-slate-400 hover:border-sky-500 hover:text-sky-500 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500"
                aria-label="Previous projects"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollCarousel('right')}
                className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-slate-200 text-slate-400 hover:border-sky-500 hover:text-sky-500 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500"
                aria-label="Next projects"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Swipeable Carousel */}
          <div
            ref={carouselRef}
            className="flex overflow-x-auto pb-8 -mx-4 px-4 gap-6 snap-x snap-mandatory scroll-smooth"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none'
            }}
          >
            <style jsx>{`
              div::-webkit-scrollbar {
                display: none;
              }
            `}</style>

            {recentJobs.map((job, i) => (
              <div
                key={`${job.title}-${i}`}
                className="snap-start shrink-0 w-[85vw] md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                <ProjectCard
                  {...job}
                  accentColor={accent}
                  actionColor={action}
                />
              </div>
            ))}
          </div>

          {/* Mobile Swipe Indicator */}
          <div className="flex justify-center mt-2 md:hidden">
            <div className="flex gap-2">
              <div className="h-1.5 w-8 rounded-full bg-sky-500" />
              <div className="h-1.5 w-2 rounded-full bg-slate-200" />
              <div className="h-1.5 w-2 rounded-full bg-slate-200" />
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="proof" className="relative py-24 overflow-hidden" style={{ borderTop: 'none', borderBottom: 'none' }}>
        <div className="absolute top-0 left-0 right-0 h-1.5 z-20" style={{ backgroundColor: action }} />
        <div className="absolute bottom-0 left-0 right-0 h-1.5 z-20" style={{ backgroundColor: action }} />
        <div className="absolute inset-0" aria-hidden="true">
          <NextImage
            src="/alvarez/pool_background.png"
            alt="Customer Reviews Background"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-black/85" />
        <div className="absolute inset-0 bg-grid-white opacity-[0.03]" />

        <div className={`${shellClass} relative z-10`}>
          <div className="flex flex-col items-center justify-center text-center mb-16">
            <div className="flex items-center gap-3 mb-4 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/10">
              <GoogleLogo className="h-5 w-5" />
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map(n => <Star key={n} className="h-5 w-5 fill-yellow-400 text-yellow-400" />)}
              </div>
              <span className="text-white font-bold ml-1.5 pt-0.5">5.0</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">Customer Reviews</h2>
            <p className="text-neutral-400 text-lg max-w-2xl">See what residential and commercial clients in {config.city} and nearby areas are saying about our affordable pricing and reliable service.</p>
          </div>

          <div className="relative">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {(() => {
                const currentReviews = config.testimonials.slice(reviewPage * 6, (reviewPage + 1) * 6);
                const paddedReviews: (typeof currentReviews[0] | null)[] = [...currentReviews];
                while (paddedReviews.length < 6) {
                  paddedReviews.push(null);
                }
                return paddedReviews.map((testimonial, idx) => {
                  if (!testimonial) {
                    return <div key={`empty-${idx}`} className="hidden md:block opacity-0 pointer-events-none min-h-[220px] invisible" />;
                  }
                  return (
                    <div key={`${testimonial.name}-${idx}`} className="flex flex-col h-full bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md p-6 rounded-sm shadow-[4px_4px_0_rgba(0,0,0,0.1)] border-t-4 hover:-translate-y-1 transition-transform duration-300 border-x border-b border-white/5 relative group" style={{ borderTopColor: ['#4285F4', '#34A853', '#FBBC05', '#EA4335'][idx % 4] }}>
                      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-sm pointer-events-none" />
                      <div className="flex items-start justify-between mb-4 relative z-10">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full flex items-center justify-center font-bold text-white text-lg shadow-[2px_2px_0_rgba(0,0,0,0.1)]" style={{ backgroundColor: ['#EF4444', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6'][idx % 5] }}>
                            {testimonial.name.charAt(0)}
                          </div>
                          <div>
                            <div className="font-bold text-white text-sm">{testimonial.name}</div>
                            <div className="text-xs text-white/60">
                              {testimonial.localGuide && 'Local Guide \u00B7 '}
                              {testimonial.reviewCount || 1} {testimonial.reviewCount === 1 ? 'review' : 'reviews'}
                            </div>
                          </div>
                        </div>
                        <GoogleLogo className="h-5 w-5 opacity-80" />
                      </div>
                      <div className="flex gap-1 mb-3 relative z-10">
                        {[0, 1, 2, 3, 4].map(i => (
                          <Star key={i} className="h-4 w-4 drop-shadow-sm text-[#FBBC05] fill-[#FBBC05]" />
                        ))}
                      </div>
                      <p className="text-sm text-neutral-200 leading-relaxed font-medium relative z-10">
                        &ldquo;{testimonial.quote}&rdquo;
                      </p>
                    </div>
                  );
                });
              })()}
            </div>

            {config.testimonials.length > 6 && (
              <div className="flex items-center justify-center gap-6 mt-14">
                <button
                  onClick={() => setReviewPage(p => Math.max(0, p - 1))}
                  disabled={reviewPage === 0}
                  className="p-3 rounded-full bg-white/10 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/20 transition-all focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  aria-label="Previous Reviews"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="flex gap-2">
                  {Array.from({ length: Math.ceil(config.testimonials.length / 6) }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setReviewPage(i)}
                      className={`h-2.5 rounded-full transition-all duration-300 ${i === reviewPage ? 'w-8 bg-yellow-400' : 'w-2.5 bg-white/30 hover:bg-white/50'}`}
                      aria-label={`Go to review page ${i + 1}`}
                    />
                  ))}
                </div>
                <button
                  onClick={() => setReviewPage(p => Math.min(Math.ceil(config.testimonials.length / 6) - 1, p + 1))}
                  disabled={reviewPage === Math.ceil(config.testimonials.length / 6) - 1}
                  className="p-3 rounded-full bg-white/10 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/20 transition-all focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  aria-label="Next Reviews"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 scroll-mt-20" style={{ borderTop: `3px solid ${t.border}`, backgroundColor: '#fff' }}>
        <div className={shellClass}>
          <div className="grid gap-10 md:grid-cols-[0.4fr_0.6fr] md:items-start">
            <div className="md:sticky md:top-24">
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] mb-3" style={{ color: accent }}>FAQ</p>
              <h2 className="text-2xl font-bold md:text-3xl" style={{ color: t.textPrimary }}>Common Questions</h2>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: t.textMuted }}>Still have questions? Call us directly.</p>
              <a href={`tel:${cleanPhone}`} className="mt-5 inline-flex items-center gap-2 rounded-sm px-5 py-2.5 text-sm font-semibold text-white shadow-none transition-all hover:shadow-[2px_2px_0_rgba(0,0,0,0.1)] hover:scale-[1.02]" style={{ backgroundColor: action, boxShadow: `0 4px 12px ${action}30` }}><Phone className="h-4 w-4" />{config.phone}</a>
            </div>
            <div className="space-y-3">
              {config.faqs.map((faq, i) => (
                <details key={faq.q} className="group rounded-sm transition-all open:shadow-none" style={{ backgroundColor: '#f8fafc', border: `1px solid ${t.border}` }} open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between p-5 text-sm font-semibold transition-colors" style={{ color: t.textPrimary }}>
                    {faq.q}
                    <span className="ml-3 flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-200 group-open:rotate-45" style={{ backgroundColor: `${accent}15`, color: accent }}><span className="text-base leading-none font-medium">+</span></span>
                  </summary>
                  <div className="px-5 pb-5 text-sm leading-relaxed" style={{ color: t.textSecondary }}>{faq.a}</div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Construction Zone */}
      <section id="home-cta" className="py-16 relative" style={{ backgroundColor: '#0c1829' }}>
        <div className="absolute top-0 left-0 right-0 h-1.5" style={{ backgroundColor: action }} />
        <div className={`${shellClass} flex flex-col gap-6 md:flex-row md:items-center md:justify-between`}>
          <div>
            <h2 className="text-3xl font-black tracking-tight text-white md:text-5xl uppercase">
              Get Your <span style={{ color: accent }}>Free</span> Pool Service Estimate
            </h2>
            <p className="mt-3 text-lg font-semibold text-white/95">
              Pool maintenance, repairs, equipment installation — expert care at fair prices.
            </p>
            <p className="mt-2 text-sm font-mono tracking-widest uppercase text-white/70">
              Serving Houston, Bellaire, Pearland, Memorial, The Heights & Meyerland.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-shrink-0">
            <button
              type="button"
              className="rounded-sm px-8 py-4 text-base font-black uppercase tracking-wide transition-all hover:scale-[1.02]"
              style={{ backgroundColor: accent, color: 'white' }}
              onClick={scrollToQuote}
            >
              {config.ctaPrimary}
            </button>
            <a
              href={`tel:${cleanPhone}`}
              className="inline-flex items-center justify-center gap-2 rounded-sm px-8 py-4 text-base font-black uppercase tracking-wide text-white transition-all hover:bg-white/10"
              style={{ border: '2px solid white' }}
            >
              <Phone className="h-5 w-5" />
              {config.phone}
            </a>
          </div>
        </div>
      </section>

      <footer className="relative z-10 font-sans text-neutral-300" style={{ backgroundColor: '#111111' }}>
        {/* Top accent stripe */}
        <div className="h-1" style={{ backgroundColor: action }} />

        {/* Main footer content */}
        <div className={`${shellClass} py-16`}>
          <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr_1fr]">

            {/* LEFT: Brand & Description */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <NextImage
                  src="/pool/alvarez_pool_logo.svg"
                  alt="Alvarez Pool Service Logo"
                  width={1255}
                  height={955}
                  unoptimized
                  className="h-14 w-auto object-contain"
                />
                <div>
                  <div className="text-lg font-black uppercase tracking-tight leading-none text-white">ALVAREZ</div>
                  <div className="text-lg font-black uppercase tracking-tight leading-none" style={{ color: action }}>POOL SERVICE</div>
                </div>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-neutral-400">
                Houston&apos;s trusted pool service company. Reliable maintenance, fast repairs, and a commitment to keeping your water clean, clear, and swim-ready.
              </p>
              <div className="flex items-center gap-5 pt-1">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                  <ShieldCheck className="h-4 w-4 text-sky-500" />
                  <span>Licensed &amp; Insured</span>
                </div>
                <span className="h-3 w-px bg-neutral-700" />
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>Top Rated</span>
                </div>
              </div>
            </div>

            {/* MIDDLE: Services & Areas side by side */}
            <div className="grid grid-cols-2 gap-8 lg:gap-10">
              {/* Services */}
              <div>
                <h4 className="mb-5 text-[11px] font-black uppercase tracking-[0.15em] text-white">Services</h4>
                <ul className="space-y-3 text-sm text-neutral-400">
                  {[
                    'Pool Maintenance',
                    'Pool Repair',
                    'Green Pool Recovery',
                    'Pump & Filter Service',
                    'Equipment Installation',
                    'Chemical Balancing',
                  ].map(item => (
                    <li key={item}>
                      <a href="#services" className="transition-colors hover:text-white">{item}</a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Service Areas */}
              <div>
                <h4 className="mb-5 text-[11px] font-black uppercase tracking-[0.15em] text-white">Areas We Serve</h4>
                <ul className="space-y-3 text-sm text-neutral-400">
                  {[
                    'Houston',
                    'Bellaire',
                    'Pearland',
                    'Memorial',
                    'The Heights',
                    'Meyerland',
                  ].map(area => (
                    <li key={area} className="transition-colors hover:text-white">{area}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* RIGHT: Contact */}
            <div className="space-y-5">
              <h4 className="text-[11px] font-black uppercase tracking-[0.15em] text-white">Get In Touch</h4>

              <a href={`tel:${cleanPhone}`} className="flex items-center gap-3 group">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-600 shrink-0">
                  <Phone className="h-4 w-4 text-white" />
                </div>
                <div>
                  <div className="text-xl font-black text-white group-hover:text-sky-400 transition-colors">{config.phone}</div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">Mon–Sun 9 AM – 6 PM</div>
                </div>
              </a>

              <a href={`mailto:${config.email}`} className="flex items-center gap-3 group">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10 shrink-0">
                  <svg className="h-4 w-4 text-neutral-400 group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
                </div>
                <div>
                  <div className="text-sm font-semibold text-neutral-300 group-hover:text-white transition-colors">{config.email}</div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">Email us anytime</div>
                </div>
              </a>

              <button
                onClick={scrollToQuote}
                className="group mt-2 w-full flex items-center justify-center gap-2 rounded py-3.5 text-xs font-black uppercase tracking-widest text-black transition-all hover:brightness-110"
                style={{ backgroundColor: action }}
              >
                Request Free Estimate
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5">
          <div className={`${shellClass} py-5 flex flex-col items-center justify-between gap-3 text-[11px] text-neutral-600 md:flex-row`}>
            <p>&copy; {new Date().getFullYear()} {config.businessName}. All rights reserved.</p>
            <span className="flex items-center gap-1.5">
              Website by <a href="https://quicklaunchweb.us" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-yellow-400 transition-colors font-semibold">QuickLaunchWeb</a>
            </span>
          </div>
        </div>
      </footer>

      <div className="fixed bottom-4 left-0 right-0 z-40 px-4 md:hidden">
        <div className="mx-auto flex max-w-md gap-3 rounded-sm p-3 shadow-[4px_4px_0_rgba(0,0,0,0.1)] backdrop-blur-md" style={{ backgroundColor: '#111111', border: `1px solid ${accent}` }}>
          <a href={`tel:${cleanPhone}`} className="flex flex-1 items-center justify-center gap-2 rounded px-3 py-3 text-sm font-black uppercase tracking-wide transition-all hover:bg-white/5 text-white"><Phone className="h-4 w-4 text-sky-400" />Call</a>
          <button type="button" className="flex-1 rounded px-3 py-3 text-sm font-black text-white uppercase tracking-wide shadow-[2px_2px_0_rgba(0,0,0,0.1)] transition-all" style={{ backgroundColor: accent }} onClick={scrollToQuote}>Get Quote</button>
        </div>
      </div>

      {/* Lightbox Modal - Optimized */}


    </div>
  );
}



