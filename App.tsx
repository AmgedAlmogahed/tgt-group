import React, { useState, useEffect } from 'react';
import { Navbar, Footer, SectionWrapper, SectionTitle, Button, CheckItem } from './components/Shared';
import { PageId } from './types';
import { ContentProvider, useContent } from './ContentContext';
import { AdminPanel } from './components/AdminPanel';
import { UnderConstruction } from './components/UnderConstruction';
import {
  ShieldCheck,
  Users,
  Clock,
  Award,
  Briefcase,
  Mail,
  Phone,
  MapPin,
  HardHat,
  Settings,
  ClipboardList,
  CheckCircle2,
  ChevronDown
} from 'lucide-react';

const AppContent: React.FC = () => {
  // Map URL paths to page IDs
  const getPageFromUrl = (): PageId => {
    const path = window.location.pathname.replace(/^\//, '').toLowerCase();
    const validPages: PageId[] = ['home', 'traffic', 'cleaning', 'admin', 'under-construction'];
    if (validPages.includes(path as PageId)) {
      return path as PageId;
    }
    return 'home';
  };

  // Initialize from URL
  const [currentPage, setCurrentPage] = useState<PageId>(getPageFromUrl());
  const { content } = useContent();

  // Custom setPage that also updates URL
  const setPage = (page: PageId) => {
    const url = page === 'home' ? '/' : `/${page}`;
    window.history.pushState({ page }, '', url);
    setCurrentPage(page);
  };

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      if (event.state?.page) {
        setCurrentPage(event.state.page);
      } else {
        setCurrentPage(getPageFromUrl());
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Map icons to list indices locally
  const valuesIcons = [ShieldCheck, Users, Briefcase, Clock, Award];
  const methodIcons = [ClipboardList, Settings, Briefcase, CheckCircle2];

  // Helper for scrolling to contact (which is on every page)
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContent = () => {
    // Scroll to the next section (Section 2)
    const el = document.getElementById('divisions');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  // --- RENDER ADMIN ---
  if (currentPage === 'admin') {
    return <AdminPanel setPage={setPage} />;
  }

  if (currentPage === 'under-construction') {
    return <UnderConstruction />;
  }

  const renderHome = () => (
    <>
      {/* --- SECTION 1: Company Overview (Hero) - Full Image Background --- */}
      <div className="relative w-full h-[90vh] min-h-[600px] flex items-center bg-[#11224E]">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={content.images.homeHero}
            alt="Dutch Infrastructure"
            className="w-full h-full object-cover"
          />
          {/* Gradient Overlay: Solid on left, fading to transparent on right */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#11224E] via-[#11224E]/80 to-transparent"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 lg:px-16 w-full">
          <div className="max-w-3xl animate-fade-in-up">
            <span className="inline-block py-1 px-3 bg-[#F87B1B] text-white font-bold tracking-widest uppercase mb-6 text-xs rounded-sm shadow-md">
              {content.home.tag}
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-sm">
              {content.home.title}
            </h1>
            <p className="text-xl md:text-2xl text-[#CBD99B] font-medium mb-8">
              {content.home.subtitle}
            </p>
            <div className="prose prose-lg text-gray-200 mb-10 border-l-4 border-[#F87B1B] pl-6">
              <p className="mb-4 font-medium text-lg md:text-xl leading-relaxed">
                {content.home.description1}
              </p>
              <p className="text-base text-gray-300 leading-relaxed hidden md:block">
                {content.home.description2}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={scrollToContact} className="shadow-lg transform hover:-translate-y-1 transition-all text-base py-4 px-8">
                {content.home.ctaPrimary}
              </Button>
              <button
                onClick={scrollToContact}
                className="px-8 py-3 font-bold text-sm uppercase tracking-wide transition-all duration-200 border-2 border-white text-white hover:bg-white hover:text-[#11224E]"
              >
                {content.home.ctaSecondary}
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce cursor-pointer opacity-80 hover:opacity-100" onClick={scrollToContent}>
          <ChevronDown size={32} />
        </div>
      </div>

      {/* --- SECTION 2: Divisions Overview --- */}
      <div id="divisions" className="bg-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Card 1: TGT Verkeer */}
            <div className="group bg-[#EEEEEE] p-0 shadow-sm hover:shadow-xl transition-all duration-300 border-t-4 border-[#11224E] transform hover:-translate-y-1">
              <div className="h-64 overflow-hidden relative">
                <img
                  src={content.images.trafficCard}
                  alt="Verkeersmanagement"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale opacity-90 group-hover:opacity-100 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-[#11224E] bg-opacity-10 transition-opacity group-hover:bg-opacity-0"></div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-[#11224E] mb-4 uppercase">{content.divisions.traffic.title}</h3>
                <p className="text-gray-700 leading-relaxed min-h-[5rem]">
                  {content.divisions.traffic.desc}
                </p>
                <button
                  onClick={() => setPage('traffic')}
                  className="inline-block mt-6 text-[#F87B1B] font-bold uppercase text-sm tracking-wider hover:underline bg-transparent border-none p-0 cursor-pointer"
                >
                  {content.divisions.traffic.link} &rarr;
                </button>
              </div>
            </div>

            {/* Card 2: TGT Clean Services */}
            <div className="group bg-[#EEEEEE] p-0 shadow-sm hover:shadow-xl transition-all duration-300 border-t-4 border-[#11224E] transform hover:-translate-y-1">
              <div className="h-64 overflow-hidden relative">
                <img
                  src={content.images.cleaningCard}
                  alt="Schoonmaakdiensten"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale opacity-90 group-hover:opacity-100 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-[#11224E] bg-opacity-10 transition-opacity group-hover:bg-opacity-0"></div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-[#11224E] mb-4 uppercase">{content.divisions.cleaning.title}</h3>
                <p className="text-gray-700 leading-relaxed min-h-[5rem]">
                  {content.divisions.cleaning.desc}
                </p>
                <button
                  onClick={() => setPage('cleaning')}
                  className="inline-block mt-6 text-[#F87B1B] font-bold uppercase text-sm tracking-wider hover:underline bg-transparent border-none p-0 cursor-pointer"
                >
                  {content.divisions.cleaning.link} &rarr;
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* --- SECTION 3: Core Values --- */}
      <SectionWrapper dark>
        <SectionTitle title={content.values.title} light />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mt-12">
          {content.values.labels.map((label, idx) => {
            const Icon = valuesIcons[idx] || ShieldCheck;
            return (
              <div key={idx} className="flex flex-col items-center text-center group">
                <div className="w-16 h-16 rounded-full bg-[#1e3a8a] flex items-center justify-center mb-6 group-hover:bg-[#F87B1B] transition-colors duration-300 shadow-lg border-2 border-[#1e3a8a] group-hover:border-[#F87B1B]">
                  <Icon className="text-[#CBD99B] group-hover:text-white" size={32} />
                </div>
                <h4 className="text-white font-bold uppercase tracking-wider text-sm">{label}</h4>
              </div>
            );
          })}
        </div>
      </SectionWrapper>

      {/* --- SECTION 4: Methodology (Werkwijze) --- */}
      <SectionWrapper id="werkwijze" dark>
        <SectionTitle title={content.method.title} light subtitle={content.method.subtitle} />

        <div className="mt-16 relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-1 bg-[#2a3c69] transform lg:-translate-x-1/2"></div>

          <div className="space-y-12">
            {content.method.steps.map((item, index) => {
              const Icon = methodIcons[index] || ClipboardList;
              return (
                <div key={index} className={`relative flex items-center lg:justify-between ${index % 2 === 0 ? 'flex-row' : 'flex-row lg:flex-row-reverse'}`}>

                  {/* Icon Bubble */}
                  <div className="absolute left-0 lg:left-1/2 w-16 h-16 bg-[#11224E] border-4 border-[#CBD99B] rounded-full flex items-center justify-center z-10 transform lg:-translate-x-1/2 shadow-lg">
                    <Icon className="text-[#CBD99B]" size={28} />
                  </div>

                  {/* Content Box */}
                  <div className="ml-24 lg:ml-0 lg:w-[45%] bg-[#1a2c5b] p-6 rounded-sm shadow-lg border-l-4 border-[#CBD99B] hover:bg-[#1f3366] transition-colors">
                    <span className="text-[#F87B1B] text-xs font-bold uppercase tracking-widest mb-1 block">Stap {index + 1}</span>
                    <h3 className="text-white text-xl font-bold">{item.title}</h3>
                    <p className="text-gray-400 mt-2">{item.desc}</p>
                  </div>

                  {/* Spacer for alternate side */}
                  <div className="hidden lg:block lg:w-[45%]"></div>
                </div>
              );
            })}
          </div>
        </div>
      </SectionWrapper>

      {/* --- SECTION 5: Rates (Tarieven) --- */}
      <SectionWrapper id="tarieven">
        <SectionTitle title={content.rates.title} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Verkeer Pricing */}
          <div className="bg-white p-8 shadow-sm border-t-8 border-[#F87B1B]">
            <div className="flex items-center mb-6">
              <HardHat className="text-[#11224E] mr-3" size={28} />
              <h3 className="text-2xl font-bold text-[#11224E]">{content.rates.traffic.title}</h3>
            </div>
            <div className="bg-[#EEEEEE] p-6 rounded text-center">
              <p className="text-lg font-medium text-gray-700">{content.rates.traffic.price}</p>
              <p className="text-sm text-gray-500 mt-2">{content.rates.traffic.sub}</p>
            </div>
          </div>

          {/* Schoonmaak Pricing */}
          <div className="bg-white p-8 shadow-sm border-t-8 border-[#11224E]">
            <div className="flex items-center mb-6">
              <Settings className="text-[#F87B1B] mr-3" size={28} />
              <h3 className="text-2xl font-bold text-[#11224E]">{content.rates.cleaning.title}</h3>
            </div>
            <ul className="space-y-4">
              {content.rates.cleaning.items.map((item, i) => (
                <li key={i} className="flex justify-between items-center border-b border-gray-100 pb-2 last:border-0">
                  <span className="text-gray-700">{item.l}</span>
                  <span className="font-bold text-[#11224E]">{item.p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-500 italic text-sm border px-4 py-2 inline-block rounded border-gray-300">
            {content.rates.disclaimer}
          </p>
        </div>
      </SectionWrapper>

      {/* --- SECTION 6: CTA --- */}
      <div className="bg-[#CBD99B] py-16 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Button onClick={scrollToContact} className="shadow-lg transform hover:-translate-y-1 transition-all">
              {content.home.ctaPrimary}
            </Button>
            <Button variant="outline" onClick={scrollToContact} className="bg-transparent border-[#11224E] text-[#11224E] hover:bg-[#11224E] hover:text-white shadow-lg transform hover:-translate-y-1 transition-all">
              {content.home.ctaSecondary}
            </Button>
          </div>
        </div>
      </div>
    </>
  );

  const renderTraffic = () => (
    <>
      {/* 1. Hero Section (Updated to Full Screen) */}
      <div className="relative w-full h-[80vh] min-h-[500px] flex items-center bg-[#11224E]">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={content.images.trafficHero}
            alt="Traffic Management Hero"
            className="w-full h-full object-cover"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#11224E] via-[#11224E]/85 to-transparent"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 lg:px-16 w-full">
          <div className="max-w-3xl animate-fade-in-up">
            <div className="flex items-center mb-6">
              <div className="p-3 bg-[#F87B1B] rounded-sm mr-4 shadow-lg border border-[#F87B1B]">
                <HardHat className="text-white" size={32} />
              </div>
              <span className="text-[#F87B1B] font-bold tracking-widest uppercase text-sm bg-[#11224E]/80 px-3 py-1 rounded">TGT Group</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-sm">
              {content.trafficPage.heroTitle}
            </h1>
            <p className="text-xl text-gray-200 font-medium mb-8 leading-relaxed max-w-2xl border-l-4 border-[#F87B1B] pl-6">
              {content.trafficPage.heroDesc}
            </p>
            <Button onClick={scrollToContact} className="shadow-lg hover:shadow-xl">
              {content.home.ctaPrimary}
            </Button>
          </div>
        </div>
      </div>

      {/* 2. Services (Expanded) */}
      <div className="bg-white py-20">
        <SectionWrapper>
          <SectionTitle title={content.trafficPage.servicesTitle} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {content.trafficPage.services.map((item, idx) => (
              <div key={idx} className="bg-[#EEEEEE] shadow-sm hover:shadow-md transition-shadow border-t-4 border-[#11224E] flex flex-col group overflow-hidden">
                {item.image && (
                  <div className="h-48 overflow-hidden">
                     <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                )}
                <div className="p-6 flex-grow">
                  <h4 className="font-bold text-[#11224E] mb-2">{item.title}</h4>
                  <p className="text-sm text-gray-700">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionWrapper>
      </div>

      {/* 3. Compliance */}
      <SectionWrapper dark>
        <div className="max-w-3xl mx-auto text-center">
          <ShieldCheck size={48} className="text-[#F87B1B] mx-auto mb-6" />
          <h3 className="text-2xl font-bold text-white mb-6 uppercase tracking-wider">{content.trafficPage.complianceTitle}</h3>
          <p className="text-xl text-gray-300 italic leading-relaxed">
            {content.trafficPage.complianceText}
          </p>
        </div>
      </SectionWrapper>

      {/* 4. Work in Practice (Visuals) */}
      <SectionWrapper>
        <SectionTitle title={content.trafficPage.galleryTitle} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(content.images.trafficGallery || []).map((img: string, idx: number) => (
            <img
              key={idx}
              src={img}
              alt={`Work Context ${idx + 1}`}
              className="w-full h-64 object-cover rounded-sm hover:opacity-90 transition-opacity"
            />
          ))}
        </div>
      </SectionWrapper>

      {/* 5. Targets */}
      <div className="bg-[#11224E] text-white py-16">
        <SectionWrapper className="bg-transparent" dark>
          <h3 className="text-xl font-bold uppercase tracking-wider mb-8 border-b border-[#F87B1B] inline-block pb-2">{content.trafficPage.targetsTitle}</h3>
          <div className="flex flex-wrap gap-4">
            {content.trafficPage.targets.map(t => (
              <span key={t} className="bg-white text-[#11224E] px-6 py-3 font-bold rounded-sm shadow-lg">
                {t}
              </span>
            ))}
          </div>
        </SectionWrapper>
      </div>
    </>
  );

  const renderCleaning = () => (
    <>
      {/* 1. Hero Section (Updated to Full Screen) */}
      <div className="relative w-full h-[80vh] min-h-[500px] flex items-center bg-[#11224E]">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={content.images.cleaningHero}
            alt="Cleaning Services Hero"
            className="w-full h-full object-cover"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#11224E] via-[#11224E]/85 to-transparent"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 lg:px-16 w-full">
          <div className="max-w-3xl animate-fade-in-up">
            <div className="flex items-center mb-6">
              <div className="p-3 bg-[#F87B1B] rounded-sm mr-4 shadow-lg border border-[#F87B1B]">
                <Settings className="text-white" size={32} />
              </div>
              <span className="text-[#F87B1B] font-bold tracking-widest uppercase text-sm bg-[#11224E]/80 px-3 py-1 rounded">TGT Group</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-sm">
              {content.cleaningPage.heroTitle}
            </h1>
            <p className="text-xl text-gray-200 font-medium mb-8 leading-relaxed max-w-2xl border-l-4 border-[#F87B1B] pl-6">
              {content.cleaningPage.heroDesc}
            </p>
            <Button onClick={scrollToContact} className="shadow-lg hover:shadow-xl">
              {content.home.ctaPrimary}
            </Button>
          </div>
        </div>
      </div>

      {/* 2. Services (Expanded) */}
      <div className="bg-white py-20">
        <SectionWrapper>
          <SectionTitle title={content.cleaningPage.servicesTitle} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {content.cleaningPage.services.map((item, idx) => (
              <div key={idx} className="bg-white shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col group overflow-hidden rounded-sm">
                {item.image && (
                  <div className="h-48 overflow-hidden relative">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-0 left-0 w-full h-1 bg-[#11224E]"></div>
                  </div>
                )}
                <div className="p-6 flex-grow">
                  <div className="flex items-center mb-3">
                    <div className="w-2 h-2 bg-[#CBD99B] rounded-full mr-3 flex-shrink-0"></div>
                    <h4 className="font-bold text-[#11224E]">{item.title}</h4>
                  </div>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionWrapper>
      </div>

      {/* 3. Work in Practice (Visuals) */}
      <SectionWrapper dark>
        <SectionTitle title={content.cleaningPage.galleryTitle} light />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {(content.images.cleaningGallery || []).map((img: string, idx: number) => (
            <img
              key={idx}
              src={img}
              alt={`Cleaning Context ${idx + 1}`}
              className="w-full h-64 object-cover rounded-sm opacity-90 hover:opacity-100 transition-opacity"
            />
          ))}
        </div>
      </SectionWrapper>

      {/* 4. Targets */}
      <div className="bg-[#CBD99B] py-16">
        <SectionWrapper className="bg-transparent">
          <h3 className="text-xl font-bold uppercase tracking-wider mb-8 text-[#11224E]">{content.cleaningPage.targetsTitle}</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {content.cleaningPage.targets.map(t => (
              <li key={t} className="flex items-center text-[#11224E] font-bold">
                <span className="w-4 h-1 bg-[#11224E] mr-3"></span>
                {t}
              </li>
            ))}
          </ul>
        </SectionWrapper>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-[#EEEEEE] flex flex-col font-sans">
      <Navbar currentPage={currentPage} setPage={setPage} />

      <main className="flex-grow pt-20">
        {currentPage === 'home' && renderHome()}
        {currentPage === 'traffic' && renderTraffic()}
        {currentPage === 'cleaning' && renderCleaning()}

        {/* =========================================
            CONTACT (SHARED FOOTER SECTION)
            ========================================= */}
        <div className="bg-[#11224E] text-white">
          <SectionWrapper id="contact" dark className="bg-transparent">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

              <div>
                <SectionTitle title={content.contact.title} light />
                <p className="text-gray-300 mb-8 text-lg">
                  {content.contact.intro}
                </p>

                <div className="space-y-6">
                  <div className="flex items-start">
                    <MapPin className="text-[#F87B1B] mt-1 mr-4" size={24} />
                    <div>
                      <h4 className="font-bold text-white uppercase tracking-wider">{content.contact.labels.address}</h4>
                      <p className="text-gray-300">
                        {content.contact.info.addressLine1}
                        {content.contact.info.addressLine2 && <><br />{content.contact.info.addressLine2}</>}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Phone className="text-[#F87B1B] mt-1 mr-4" size={24} />
                    <div>
                      <h4 className="font-bold text-white uppercase tracking-wider">{content.contact.labels.phone}</h4>
                      <p className="text-gray-300">{content.contact.info.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Mail className="text-[#F87B1B] mt-1 mr-4" size={24} />
                    <div>
                      <h4 className="font-bold text-white uppercase tracking-wider">{content.contact.labels.email}</h4>
                      <p className="text-gray-300">{content.contact.info.email}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-sm shadow-2xl">
                <h3 className="text-[#11224E] text-xl font-bold mb-6">{content.contact.labels.formTitle}</h3>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{content.contact.labels.name}</label>
                    <input type="text" className="w-full bg-[#EEEEEE] border-none p-3 text-gray-900 focus:ring-2 focus:ring-[#F87B1B] rounded-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{content.contact.labels.email}</label>
                    <input type="email" className="w-full bg-[#EEEEEE] border-none p-3 text-gray-900 focus:ring-2 focus:ring-[#F87B1B] rounded-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{content.contact.labels.subject}</label>
                    <select className="w-full bg-[#EEEEEE] border-none p-3 text-gray-900 focus:ring-2 focus:ring-[#F87B1B] rounded-sm">
                      <option>{content.contact.labels.options.offer}</option>
                      <option>{content.contact.labels.options.collab}</option>
                      <option>{content.contact.labels.options.general}</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{content.contact.labels.message}</label>
                    <textarea rows={4} className="w-full bg-[#EEEEEE] border-none p-3 text-gray-900 focus:ring-2 focus:ring-[#F87B1B] rounded-sm"></textarea>
                  </div>
                  <Button className="w-full mt-2">{content.contact.labels.send}</Button>
                </form>
              </div>

            </div>
          </SectionWrapper>
        </div>
      </main>

      <Footer setPage={setPage} />
    </div>
  );
}

const App: React.FC = () => {
  return (
    <ContentProvider>
      <AppContent />
    </ContentProvider>
  );
}

export default App;