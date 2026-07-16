import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/common/SEO';
import OptimizedImage from '../components/common/OptimizedImage';

export default function ManufacturingIndustry() {
  return (
    <main className="bg-white overflow-hidden font-sans text-slate-900">
      <SEO 
        title="Digital Manufacturing of India" 
        description="Automate operations. Trace inventory. Scale globally." 
        url="/manufacturing-industry" 
      />

      {/* Hero - Premium Blue Gradient Top, Massive Bottom Image */}
      <section className="bg-gradient-to-br from-[#0a1e3f] via-[#0d2a59] to-[#15438c] pt-32 pb-20 flex flex-col items-center overflow-hidden">
        
        {/* Top Typography & Stats Section */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16 relative z-10">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-blue-100 text-xs font-bold tracking-wider uppercase mb-6 shadow-xl">
            The Industry Standard
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-[80px] font-black text-white leading-[1.05] tracking-tighter mb-12 drop-shadow-lg">
            Digital Manufacturing <br className="hidden sm:block" /> of India.
          </h1>
          
          {/* Stats Grid */}
          <div className="flex flex-wrap justify-center gap-8 sm:gap-16">
            <div>
              <div className="text-4xl sm:text-5xl font-black text-white mb-1 drop-shadow-md">98+</div>
              <div className="text-xs sm:text-sm font-bold text-blue-200 uppercase tracking-widest">Websites</div>
            </div>
            <div className="hidden sm:block w-px bg-white/20 shadow-[0_0_10px_rgba(255,255,255,0.1)]" />
            <div>
              <div className="text-4xl sm:text-5xl font-black text-white mb-1 drop-shadow-md">56+</div>
              <div className="text-xs sm:text-sm font-bold text-blue-200 uppercase tracking-widest">Dashboards</div>
            </div>
            <div className="hidden sm:block w-px bg-white/20 shadow-[0_0_10px_rgba(255,255,255,0.1)]" />
            <div>
              <div className="text-4xl sm:text-5xl font-black text-white mb-1 drop-shadow-md">78+</div>
              <div className="text-xs sm:text-sm font-bold text-blue-200 uppercase tracking-widest">Marketing Campaigns</div>
            </div>
          </div>
        </div>

        {/* Massive 100% Visible Image Section */}
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 h-[50vh] lg:h-[65vh]">
          <div className="w-full h-full rounded-[32px] overflow-hidden shadow-2xl relative ring-1 ring-white/10">
            <OptimizedImage 
              src="/images/real_mfg_hero.png" 
              alt="Digital Manufacturing of India" 
              className="w-full h-full object-cover"
              width={1920}
              height={1080}
              loading="eager"
              sizes="100vw"
            />
            {/* Zero gradients, zero overlays. Pure image visibility. */}
          </div>
        </div>
        
      </section>

      {/* Editorial Sticky Sections */}
      <div className="relative bg-white">

        {/* Section 1: Pan India Digital Visibility (Dynamic Layout) */}
        <section className="py-24 sm:py-32 bg-white border-b border-slate-100 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-20 lg:gap-12 items-center">
              
              {/* Text Side */}
              <div className="relative z-10 lg:pr-8 py-8">

                {/* Main Typography */}
                <h2 className="text-5xl sm:text-6xl lg:text-[56px] xl:text-[64px] whitespace-nowrap font-black text-brand-primary leading-[1.1] mb-2 tracking-normal">
                  Company <span className="relative inline-block">
                    Website
                    <svg className="absolute -bottom-1 sm:-bottom-2 left-0 w-full h-3 sm:h-4 text-blue-500/80" viewBox="0 0 100 20" preserveAspectRatio="none">
                      <path d="M2,15 Q40,5 98,12" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                    </svg>
                  </span>
                </h2>
                
                <h3 className="text-4xl sm:text-5xl lg:text-[48px] xl:text-[56px] font-black text-slate-900 leading-[1.2] tracking-normal mb-12">
                  Attract Customers <br /> 
                  Online.
                </h3>
                
                {/* Omnichannel Integration Logos */}
                <div className="mt-8 pt-8 border-t border-slate-200">
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-5">
                    Integrated Lead Generation Across
                  </div>
                  <div className="flex flex-wrap items-center gap-6 opacity-70">
                    {/* Google Icon Only */}
                    <svg className="w-7 h-7 hover:scale-110 transition-transform cursor-pointer" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                    
                    {/* WhatsApp Icon Only */}
                    <svg className="w-7 h-7 fill-[#25D366] hover:scale-110 transition-transform cursor-pointer" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    
                    {/* Facebook Icon Only */}
                    <svg className="w-7 h-7 fill-[#1877F2] hover:scale-110 transition-transform cursor-pointer" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                    
                    {/* Instagram Icon Only */}
                    <svg className="w-7 h-7 fill-[#E4405F] hover:scale-110 transition-transform cursor-pointer" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                  </div>
                </div>
              </div>

              {/* Dynamic Visual Side */}
              <div className="relative mt-12 lg:mt-0 px-4 sm:px-10 lg:px-0">
                
                {/* Main Website Image */}
                <div className="relative rounded-[32px] overflow-hidden z-10 ring-1 ring-slate-200 bg-white">
                  <OptimizedImage 
                    src="/images/pan_india_owner.png" 
                    alt="Manufacturing Owner Reviewing Website Analytics on Devices" 
                    className="w-full h-auto object-cover" 
                    loading="lazy" 
                  />
                </div>

                {/* Floating Traffic Card (Lower-Mid Left) */}
                <div className="absolute bottom-32 sm:bottom-40 -left-8 sm:-left-16 z-20 bg-white rounded-2xl px-4 py-3 sm:px-5 sm:py-4 ring-1 ring-slate-100 flex items-center gap-3 sm:gap-4 animate-bounce" style={{animationDuration: '4s'}}>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-widest mb-0.5">Live Visitors</div>
                    <div className="text-xl sm:text-2xl font-black text-slate-900">+3,492</div>
                  </div>
                </div>

                {/* Floating Google Trust Card (Top Right) */}
                <div className="absolute -top-6 -right-4 sm:-top-10 sm:-right-10 z-20 bg-white rounded-2xl p-4 sm:p-5 ring-1 ring-slate-100 flex items-center gap-3 sm:gap-4">
                  <svg className="w-6 h-6 sm:w-8 sm:h-8" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                  <div className="text-sm sm:text-base font-black text-slate-800">Page 1 Ranking</div>
                </div>
                
              </div>

            </div>
          </div>
        </section>

        {/* Section 2: E-Commerce Platform (Dynamic Layout) */}
        <section className="py-24 sm:py-32 bg-slate-50 border-b border-slate-100 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-20 lg:gap-12 items-center">
              
              {/* Visual Side (Left) - Image Mockup & Floating Cards */}
              <div className="relative order-2 lg:order-1 mt-12 lg:mt-0 flex justify-center">
                
                {/* Real Image Smartphone Mockup */}
                <div className="relative w-full max-w-[320px] z-10 rounded-[32px] overflow-hidden shadow-2xl ring-1 ring-slate-200 bg-white">
                  <img 
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80" 
                    alt="E-commerce Mobile Platform" 
                    className="w-full h-auto object-cover aspect-[9/19]" 
                    loading="lazy" 
                  />
                </div>

                {/* Floating Orders Cards */}
                <div className="absolute top-20 -right-4 sm:-right-12 z-20 bg-white rounded-xl p-3 sm:p-4 ring-1 ring-slate-100 flex items-center gap-3 animate-bounce shadow-[0_20px_50px_rgba(0,0,0,0.1)]" style={{animationDuration: '3s', animationDelay: '0.5s'}}>
                   <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                     <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/></svg>
                   </div>
                   <div>
                     <div className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider">New Order</div>
                     <div className="text-sm sm:text-base font-black text-slate-900">₹45,000</div>
                   </div>
                </div>
                
                <div className="absolute bottom-40 -left-4 sm:-left-12 z-20 bg-white rounded-xl p-3 sm:p-4 ring-1 ring-slate-100 flex items-center gap-3 animate-bounce shadow-[0_20px_50px_rgba(0,0,0,0.1)]" style={{animationDuration: '4s', animationDelay: '1s'}}>
                   <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                     <svg className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
                   </div>
                   <div>
                     <div className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider">Checkout</div>
                     <div className="text-sm sm:text-base font-black text-slate-900">+12 Items</div>
                   </div>
                </div>

              </div>

              {/* Text Side (Right) */}
              <div className="relative z-10 order-1 lg:order-2 lg:pl-12 py-8">
                
                {/* Main Typography */}
                <h2 className="text-4xl sm:text-5xl lg:text-[48px] font-black text-brand-primary leading-[1.1] mb-4 tracking-normal">
                  E-Commerce <span className="relative inline-block">
                    Platform
                    <svg className="absolute -bottom-1 sm:-bottom-2 left-0 w-full h-3 sm:h-4 text-green-500/80" viewBox="0 0 100 20" preserveAspectRatio="none">
                      <path d="M2,15 Q40,5 98,12" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                    </svg>
                  </span>
                </h2>
                
                <h3 className="text-3xl sm:text-4xl lg:text-[40px] font-black text-slate-900 leading-[1.2] tracking-normal mb-8">
                  Get Orders from <br /> 
                  Pan India.
                </h3>
                
                {/* Graphical Representations */}
                <div className="space-y-6">
                  {/* Card 1 */}
                  <div className="flex items-start gap-4 p-5 rounded-2xl bg-white ring-1 ring-slate-100 shadow-sm transition-all hover:shadow-md">
                     <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                       <svg className="w-6 h-6 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                       </svg>
                     </div>
                     <div>
                       <h4 className="text-lg font-bold text-slate-900 mb-1">All Orders Managed Easily</h4>
                       <p className="text-slate-600 text-sm leading-relaxed">A centralized visual dashboard tracks every single order, shipment status, and customer detail across the country.</p>
                     </div>
                  </div>
                  {/* Card 2 */}
                  <div className="flex items-start gap-4 p-5 rounded-2xl bg-white ring-1 ring-slate-100 shadow-sm transition-all hover:shadow-md">
                     <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center shrink-0">
                       <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                       </svg>
                     </div>
                     <div>
                       <h4 className="text-lg font-bold text-slate-900 mb-1">Scale Revenue Nationwide</h4>
                       <p className="text-slate-600 text-sm leading-relaxed">Break geographic barriers. Accept B2B payments instantly and deliver your manufactured products to any state in India.</p>
                     </div>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* Section 3: Dashboards */}
        <section className="relative h-screen flex flex-col md:flex-row-reverse items-center justify-center border-b border-slate-100">
          <div className="w-full md:w-1/2 h-1/2 md:h-full relative overflow-hidden">
            <OptimizedImage 
              src="/images/real_mfg_dashboard.png" 
              alt="Control Dashboards" 
              className="absolute inset-0 w-full h-full object-cover" 
              loading="lazy" 
            />
          </div>
          <div className="w-full md:w-1/2 h-1/2 md:h-full flex items-center p-8 md:p-24 bg-slate-50">
            <div>
              <h2 className="text-5xl sm:text-6xl lg:text-[100px] font-black tracking-tighter leading-none mb-8 text-slate-900">
                We Develop <br/> Dashboards.
              </h2>
              <p className="text-2xl sm:text-4xl font-bold leading-tight text-slate-700">
                Custom interfaces to monitor machine uptime in real-time and eliminate manual guesswork.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Custom ERPs */}
        <section className="relative h-screen flex flex-col md:flex-row items-center justify-center border-b border-slate-100">
          <div className="w-full md:w-1/2 h-1/2 md:h-full relative overflow-hidden">
            <OptimizedImage 
              src="/images/real_mfg_erp.png" 
              alt="Custom ERPs" 
              className="absolute inset-0 w-full h-full object-cover" 
              loading="lazy" 
            />
          </div>
          <div className="w-full md:w-1/2 h-1/2 md:h-full flex items-center p-8 md:p-24 bg-white">
            <div>
              <h2 className="text-5xl sm:text-6xl lg:text-[100px] font-black tracking-tighter leading-none mb-8 text-brand-primary">
                We Engineer <br/> Custom ERPs.
              </h2>
              <p className="text-2xl sm:text-4xl font-bold leading-tight text-slate-900">
                Software built for your factory to track raw materials and eradicate supply chain waste.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: AI Automation */}
        <section className="relative h-screen flex flex-col md:flex-row-reverse items-center justify-center border-b border-slate-100">
          <div className="w-full md:w-1/2 h-1/2 md:h-full relative overflow-hidden">
            <OptimizedImage 
              src="/images/real_mfg_automation.png" 
              alt="AI Automation" 
              className="absolute inset-0 w-full h-full object-cover" 
              loading="lazy" 
            />
          </div>
          <div className="w-full md:w-1/2 h-1/2 md:h-full flex items-center p-8 md:p-24 bg-slate-50">
            <div>
              <h2 className="text-5xl sm:text-6xl lg:text-[100px] font-black tracking-tighter leading-none mb-8 text-slate-900">
                We Implement <br/> AI Workflows.
              </h2>
              <p className="text-2xl sm:text-4xl font-bold leading-tight text-slate-700">
                Automated processes that cut your administrative overhead and remove human error.
              </p>
            </div>
          </div>
        </section>

      </div>

      {/* Massive CTA */}
      <section className="py-40 bg-white text-center px-4 border-t border-slate-200">
        <h2 className="text-5xl sm:text-7xl lg:text-[100px] font-black tracking-tighter leading-none text-slate-900 mb-16">
          Digitize your floor today.
        </h2>
        <Link
          to="/contact"
          className="inline-flex items-center justify-center px-16 py-8 bg-brand-primary text-white text-2xl font-black tracking-wide rounded-full hover:scale-105 transition-transform duration-300 shadow-2xl hover:bg-brand-dark"
        >
          Schedule a Strategy Call
          <svg className="w-8 h-8 ml-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </section>

    </main>
  );
}
