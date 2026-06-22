import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Logo } from './components/Logo';

// WhatsApp Link Constant
const WHATSAPP_URL = "https://wa.me/2348147564393";

function App() {
  const [activeCard, setActiveCard] = useState('bio'); // 'video', 'bio', 'rate'
  const [currentView, setCurrentView] = useState('home'); // 'home' or 'folios'
  const [expandedFaq, setExpandedFaq] = useState(null); // Accordion state

  // Pricing plans content
  const pricingPlans = [
    {
      name: "Starter",
      setupPrice: "₦45k",
      monthlyPrice: "+ ₦3k/mo",
      tagline: "For Beginners",
      description: "",
      checkmarkColor: "text-purple-500",
      features: [
        "Custom Subdomain",
        "1 Portfolio Page",
        "Mobile Responsive",
        "Basic Analytics",
        "48hr Delivery"
      ],
      whatsappText: "Hi FolioPro, I want to get started with the Starter package."
    },
    {
      name: "Creator",
      setupPrice: "₦65k",
      monthlyPrice: "+ ₦6k/mo",
      tagline: "Most Popular",
      description: "",
      isPopular: true,
      checkmarkColor: "text-cyan-400",
      features: [
        "Free .com.ng Domain",
        "3 Portfolio Pages",
        "Hidden Rate Card",
        "Advanced Analytics",
        "Priority Support",
        "Custom Contact Form"
      ],
      whatsappText: "Hi FolioPro, I want to get started with the Creator package."
    },
    {
      name: "Mogul",
      setupPrice: "₦105k",
      monthlyPrice: "+ ₦18k/mo",
      tagline: "For Agencies",
      description: "",
      checkmarkColor: "text-purple-500",
      features: [
        "Premium Domain Options",
        "Unlimited Pages",
        "Fully Custom Vibe Code",
        "White-Label Option",
        "Priority Support 24/7",
        "Team Portfolios",
        "API Access"
      ],
      whatsappText: "Hi FolioPro, I want to get started with the Mogul package."
    }
  ];

  // Showcase projects content (Our Folios)
  const showcaseProjects = [
    {
      name: "Merceque Academy",
      domain: "merceque-academy.onrender.com",
      category: "Scientist-Led Tutoring",
      imageUrl: "/merceque_logo.png",
      description: "Scientist-led online learning prep for Chemistry, WAEC, JAMB, and IGCSE excellence. Led by Mrs. Tosin (B.Sc. Biochemist), simplifying complex concepts for high exam scores.",
      previewUrl: "https://merceque-academy.onrender.com"
    },
    {
      name: "Izzytouch Empire",
      domain: "izzytouch.vercel.app",
      category: "Luxury Beauty & Spa",
      imageUrl: "/izzytouch_logo.png",
      description: "Abeokuta's premier hair artistry, spa treatments, wig engineering, and luxury lifestyle boutique. Curating royalty-level beauty experiences.",
      previewUrl: "https://izzytouch.vercel.app/"
    },
    {
      name: "Olygrat Technologies",
      domain: "ollygrat.vercel.app",
      category: "Tech Retail & Repair",
      imageUrl: "/ollygrat_logo.jpg",
      description: "Abeokuta's trusted destination for smartphones, laptops, custom skins, original chargers, and expert repairs with a 24-hour turnaround.",
      previewUrl: "https://ollygrat.vercel.app/"
    },
    {
      name: "Koted Collections",
      domain: "koted-collections.vercel.app",
      category: "Custom Gifts & Printing",
      imageUrl: "/koted_logo.jpg",
      description: "Customized handbags, engraved journals, personalized mugs, custom tees, and complete birthday gift boxes crafted to tell your unique story.",
      previewUrl: "https://koted-collections.vercel.app/"
    },
    {
      name: "Amina Aliyu",
      domain: "aminavaliyu.com.ng",
      category: "Lifestyle & Fashion",
      avatarColor: "from-pink-500 to-rose-500",
      initials: "AA",
      description: "A gorgeous, high-conversion rate card portfolio for Lagos's premier fashion content creator. Features an interactive video reel and private agency rate sheet.",
      previewUrl: "https://foliospro.vercel.app"
    }
  ];

  // FAQ Accordion content
  const faqs = [
    {
      q: "How long does it take to get my portfolio?",
      a: "Just 48 hours! Once you pick a plan and share your bio, rate card, and media links, our team builds and launches your custom site."
    },
    {
      q: "Do I need to buy a domain or hosting separately?",
      a: "No, we handle everything. The Creator and Mogul plans include a free .com.ng domain, and all plans include high-speed hosting and maintenance."
    },
    {
      q: "Can I update my rates or content later?",
      a: "Yes! You can message us on WhatsApp anytime to update your bio, rates, or featured videos. Updates are usually live within a few hours."
    },
    {
      q: "What is a \"Hidden Rate Card\"?",
      a: "It hides your collaboration rates behind a visual block. Brands must tap to enter their details to view it, letting you capture hot leads while keeping your pricing private."
    }
  ];

  return (
    <div className="min-h-screen bg-darkBg text-textWhite font-manrope relative overflow-x-hidden">
      {/* Decorative Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-glow-purple pointer-events-none rounded-full blur-[120px] z-0"></div>
      <div className="absolute top-[400px] right-1/4 w-[400px] h-[400px] bg-glow-cyan pointer-events-none rounded-full blur-[100px] z-0"></div>
      <div className="absolute bottom-[20%] left-[10%] w-[600px] h-[600px] bg-glow-purple pointer-events-none rounded-full blur-[150px] z-0"></div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0 opacity-10"></div>

      {/* Sticky Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-[#050505]/80 border-b border-white/5 py-4 px-6 md:px-12 flex justify-between items-center transition-all duration-300">
        <button onClick={() => setCurrentView('home')} className="group text-left focus:outline-none">
          <Logo />
        </button>

        <div className="flex items-center space-x-5">
          <button 
            onClick={() => setCurrentView(currentView === 'home' ? 'folios' : 'home')}
            className={`font-bold text-sm transition-all duration-200 relative py-2.5 px-4 rounded-full focus:outline-none focus:ring-1 focus:ring-highlightCyan/30 ${
              currentView === 'folios' 
                ? 'text-highlightCyan bg-white/5 border border-white/10' 
                : 'text-textSlate hover:text-white'
            }`}
          >
            Our Folios
          </button>

          <a 
            href={`${WHATSAPP_URL}?text=Hi%20FolioPro%2C%20I%20want%20to%20book%20a%20portfolio!`}
            target="_blank" 
            rel="noopener noreferrer"
            className="relative px-5 py-2.5 rounded-full overflow-hidden group flex items-center space-x-2 font-bold text-sm bg-white/5 border border-white/10 hover:border-highlightCyan/40 text-textWhite transition-all focus:outline-none focus:ring-1 focus:ring-highlightCyan/50"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-accentPurple to-accentBlue opacity-0 group-hover:opacity-20 transition-opacity"></span>
            <span>Book Now</span>
            <i className="fa-brands fa-whatsapp text-emerald-400 group-hover:scale-110 transition-transform"></i>
          </a>
        </div>
      </nav>

      {/* Page Content with SPA transitions */}
      <AnimatePresence mode="wait">
        {currentView === 'home' ? (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
            {/* Hero Section */}
            <section className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-24 md:pt-24 md:pb-32 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              {/* Left Column: Headline & Action */}
              <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
                <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm text-xs font-semibold text-highlightCyan">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Now Creating portfolios for Lagos, Abuja & Beyond</span>
                </div>

                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-textWhite">
                  Stop Sending Screenshots.<br />
                  <span className="bg-gradient-to-r from-accentPurple via-accentBlue to-highlightCyan bg-clip-text text-transparent">
                    Get a Pro Portfolio.
                  </span>
                </h1>

                <p className="text-lg md:text-xl text-textSlate max-w-xl mx-auto lg:mx-0 font-medium">
                  We build stunning <span className="text-textWhite font-semibold">.com.ng</span> portfolios for Nigerian creators, models, and tech talents. Ready in 48 hours.
                </p>

                {/* Core high-conversion CTA */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <a 
                    href={`${WHATSAPP_URL}?text=Hi%20FolioPro%2C%20I%20want%20to%20build%20my%20portfolio%20now!`}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-8 py-4 rounded-xl text-center font-bold text-lg bg-gradient-to-r from-accentPurple to-accentBlue hover:shadow-[0_0_30px_rgba(109,40,217,0.4)] transition-all hover:scale-[1.02] flex items-center justify-center space-x-3 text-white focus:outline-none focus:ring-2 focus:ring-accentBlue"
                  >
                    <span>Chat on WhatsApp to Start</span>
                    <i className="fa-brands fa-whatsapp text-2xl text-white"></i>
                  </a>

                  <button 
                    onClick={() => setCurrentView('folios')}
                    className="w-full sm:w-auto px-8 py-4 rounded-xl text-center font-bold text-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all hover:border-white/20 focus:outline-none focus:ring-2 focus:ring-white/20"
                  >
                    See Our Folios
                  </button>
                </div>

                {/* Social Proof & Trust Badges */}
                <div className="pt-4 space-y-3">
                  <div className="flex items-center justify-center lg:justify-start -space-x-3">
                    {/* Simulated avatars */}
                    <div className="w-10 h-10 rounded-full border-2 border-darkBg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-xs font-bold shadow-md">T</div>
                    <div className="w-10 h-10 rounded-full border-2 border-darkBg bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center text-xs font-bold shadow-md">F</div>
                    <div className="w-10 h-10 rounded-full border-2 border-darkBg bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center text-xs font-bold shadow-md">O</div>
                    <div className="w-10 h-10 rounded-full border-2 border-darkBg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-xs font-bold shadow-md">A</div>
                    <div className="w-10 h-10 rounded-full border-2 border-darkBg bg-[#1e1b4b] flex items-center justify-center text-xs font-bold shadow-md border-dashed text-highlightCyan">+50</div>
                  </div>
                  <p className="text-sm text-textSlate font-medium">
                    Trusted by <span className="text-textWhite font-semibold">50+ Nigerian Creators</span>, influencers, and builders.
                  </p>
                </div>
              </div>

              {/* Right Column: Interactive Logo-Stack Visual */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center">
                <div className="text-center mb-6">
                  <span className="text-xs text-textSlate uppercase tracking-widest font-semibold block mb-2.5">
                    Click a card to expand
                  </span>
                  
                  {/* Sliding Background Capsule Tabs Selector */}
                  <div className="flex justify-center space-x-1.5 bg-white/5 border border-white/5 p-1 rounded-xl relative">
                    {['video', 'bio', 'rate'].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveCard(tab)}
                        className={`relative z-10 px-4 py-1.5 rounded-lg text-xs font-bold transition-colors duration-200 focus:outline-none ${
                          activeCard === tab ? 'text-white' : 'text-textSlate hover:text-white'
                        }`}
                      >
                        {tab === 'video' && 'Video Reel'}
                        {tab === 'bio' && 'Bio Card'}
                        {tab === 'rate' && 'Rate Card'}
                        {activeCard === tab && (
                          <motion.div
                            layoutId="activeTabBackground"
                            className={`absolute inset-0 rounded-lg -z-10 ${
                              tab === 'video' ? 'bg-[#2563EB]' :
                              tab === 'bio' ? 'bg-[#6D28D9]' : 'bg-cyan-500/90'
                            }`}
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Stack Container */}
                <div className="relative w-full max-w-[360px] h-[460px] flex items-center justify-center">
                  
                  {/* Card 1: Video Reel */}
                  <motion.div 
                    onClick={() => setActiveCard('video')}
                    animate={{
                      scale: activeCard === 'video' ? 1.05 : 0.9,
                      x: activeCard === 'video' ? 0 : -35,
                      y: activeCard === 'video' ? 0 : 25,
                      rotate: activeCard === 'video' ? 0 : -6,
                      zIndex: activeCard === 'video' ? 30 : 10,
                    }}
                    transition={{ type: 'spring', stiffness: 260, damping: 25 }}
                    className={`absolute w-full h-[400px] bg-neutral-900 border border-white/10 rounded-2xl p-4 shadow-2xl flex flex-col justify-between cursor-pointer select-none`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold tracking-wider text-textSlate flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-rose-500 rounded-full"></span>
                        REEL_SAMPLE.MP4
                      </span>
                      <i className="fa-solid fa-volume-xmark text-textSlate text-xs"></i>
                    </div>

                    {/* Fake Video Box with Gradient */}
                    <div className="relative flex-grow my-3 bg-gradient-to-tr from-accentPurple/40 via-neutral-800 to-accentBlue/20 rounded-lg flex items-center justify-center overflow-hidden border border-white/5 group">
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                      
                      {/* Play Button Icon */}
                      <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white text-xl shadow-lg transition-transform group-hover:scale-110">
                        <i className="fa-solid fa-play ml-1"></i>
                      </div>

                      {/* Video Info Overlay */}
                      <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
                        <div className="space-y-1">
                          <span className="text-[10px] px-2 py-0.5 rounded bg-black/60 font-semibold backdrop-blur-sm text-highlightCyan">Fashion</span>
                          <h4 className="text-xs font-bold text-white shadow-sm">Lagos Fashion Week 2025</h4>
                        </div>
                        <span className="text-[10px] text-white/80 font-bold bg-black/40 px-1.5 py-0.5 rounded">0:30</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-xs text-textSlate pt-1">
                      <span className="flex items-center gap-1"><i className="fa-regular fa-heart"></i> 14.2k</span>
                      <span className="flex items-center gap-1"><i className="fa-regular fa-comment"></i> 892</span>
                      <span className="flex items-center gap-1"><i className="fa-regular fa-paper-plane"></i> Share</span>
                    </div>
                  </motion.div>

                  {/* Card 2: Bio Card */}
                  <motion.div 
                    onClick={() => setActiveCard('bio')}
                    animate={{
                      scale: activeCard === 'bio' ? 1.05 : 0.9,
                      x: activeCard === 'bio' ? 0 : 0,
                      y: activeCard === 'bio' ? 0 : -15,
                      rotate: activeCard === 'bio' ? 0 : 2,
                      zIndex: activeCard === 'bio' ? 30 : (activeCard === 'video' ? 20 : 20),
                    }}
                    transition={{ type: 'spring', stiffness: 260, damping: 25 }}
                    className={`absolute w-full h-[400px] bg-neutral-900 border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col justify-between cursor-pointer select-none bg-opacity-95 backdrop-blur-md`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-accentPurple to-highlightCyan p-[2px]">
                        <div className="w-full h-full rounded-full bg-neutral-950 flex items-center justify-center text-lg font-bold text-white">
                          AA
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="inline-block text-[10px] bg-highlightCyan/10 border border-highlightCyan/20 text-highlightCyan font-bold px-2 py-0.5 rounded-full">
                          Fashion & Lifestyle
                        </span>
                        <span className="block text-xs font-semibold text-textSlate mt-1">Lagos, NG</span>
                      </div>
                    </div>

                    <div className="space-y-3 my-6">
                      <h3 className="text-2xl font-extrabold text-white">Amina Aliyu</h3>
                      <p className="text-sm text-textSlate leading-relaxed">
                        Creating aesthetics that capture the Lagos vibe. Partnering with top brands to create viral content for fashion, beauty, and tech.
                      </p>

                      {/* Dynamic mini-stats */}
                      <div className="grid grid-cols-3 gap-2 pt-2 text-center">
                        <div className="bg-white/5 p-2 rounded-lg border border-white/5">
                          <span className="block text-xs text-textSlate font-semibold">Reach</span>
                          <span className="text-sm font-extrabold text-white">45k+</span>
                        </div>
                        <div className="bg-white/5 p-2 rounded-lg border border-white/5">
                          <span className="block text-xs text-textSlate font-semibold">ER</span>
                          <span className="text-sm font-extrabold text-highlightCyan">4.8%</span>
                        </div>
                        <div className="bg-white/5 p-2 rounded-lg border border-white/5">
                          <span className="block text-xs text-textSlate font-semibold">Videos</span>
                          <span className="text-sm font-extrabold text-white">120+</span>
                        </div>
                      </div>
                    </div>

                    <div className="w-full py-2.5 bg-gradient-to-r from-accentPurple to-accentBlue rounded-xl text-center text-xs font-bold text-white shadow-md">
                      aminavaliyu.com.ng
                    </div>
                  </motion.div>

                  {/* Card 3: Rate Card */}
                  <motion.div 
                    onClick={() => setActiveCard('rate')}
                    animate={{
                      scale: activeCard === 'rate' ? 1.05 : 0.9,
                      x: activeCard === 'rate' ? 0 : 35,
                      y: activeCard === 'rate' ? 0 : 25,
                      rotate: activeCard === 'rate' ? 0 : 6,
                      zIndex: activeCard === 'rate' ? 30 : 10,
                    }}
                    transition={{ type: 'spring', stiffness: 260, damping: 25 }}
                    className={`absolute w-full h-[400px] bg-neutral-900 border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col justify-between cursor-pointer select-none bg-opacity-95`}
                  >
                    <div className="flex justify-between items-center border-b border-white/5 pb-3">
                      <span className="text-xs font-bold tracking-wider text-textSlate">COLLAB RATES</span>
                      <span className="text-xs font-bold text-highlightCyan">Q2 2025</span>
                    </div>

                    {/* Service pricing list */}
                    <div className="space-y-4 my-auto">
                      <div className="flex justify-between items-center">
                        <div>
                          <h4 className="text-sm font-bold text-white">1x Instagram Reel / TikTok</h4>
                          <p className="text-[10px] text-textSlate">Includes concept, editing, and post</p>
                        </div>
                        <span className="text-sm font-extrabold text-white">₦120,000</span>
                      </div>
                      <div className="flex justify-between items-center border-t border-white/5 pt-3">
                        <div>
                          <h4 className="text-sm font-bold text-white">UGC Video Creation (30s)</h4>
                          <p className="text-[10px] text-textSlate">Rights for ad usage on TikTok/Insta</p>
                        </div>
                        <span className="text-sm font-extrabold text-white">₦85,000</span>
                      </div>
                      <div className="flex justify-between items-center border-t border-white/5 pt-3">
                        <div>
                          <h4 className="text-sm font-bold text-white">Brand Ambassador Package</h4>
                          <p className="text-[10px] text-textSlate">3 posts + stories monthly (3m min)</p>
                        </div>
                        <span className="text-xs font-bold text-highlightCyan">Let's Chat</span>
                      </div>
                    </div>

                    <div className="border-t border-white/5 pt-3">
                      <p className="text-[10px] text-center text-textSlate italic">
                        *Rates are negotiable for long-term campaigns.
                      </p>
                    </div>
                  </motion.div>
                  
                </div>
              </div>
            </section>

            {/* Why FolioPro Section */}
            <section className="relative z-10 max-w-7xl mx-auto px-6 py-20 border-t border-white/5">
              <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
                <span className="text-sm text-highlightCyan font-bold uppercase tracking-wider">The Problem</span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-white">Screenshots and PDFs Don't Close High-Paying Deals</h2>
                <p className="text-lg text-textSlate">
                  Still sending messy PDFs, Google Drive folders, or screenshot galleries of your work? Premium brands want to see premium presentations.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Feature 1 */}
                <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-accentPurple/50 hover:bg-white/[0.07] hover:shadow-[0_0_20px_rgba(109,40,217,0.05)] transition-all duration-300 space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-accentPurple/20 border border-accentPurple/30 flex items-center justify-center text-accentPurple text-xl">
                    <i className="fa-solid fa-bolt"></i>
                  </div>
                  <h3 className="text-xl font-bold text-white">Ready in 48 Hours</h3>
                  <p className="text-textSlate text-sm leading-relaxed">
                    Fastest setup time in the game. Send us your content, choose your style, and see your live portfolio within two days.
                  </p>
                </div>

                {/* Feature 2 */}
                <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-accentBlue/50 hover:bg-white/[0.07] hover:shadow-[0_0_20px_rgba(37,99,235,0.05)] transition-all duration-300 space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-accentBlue/20 border border-accentBlue/30 flex items-center justify-center text-accentBlue text-xl">
                    <i className="fa-solid fa-mobile-screen-button"></i>
                  </div>
                  <h3 className="text-xl font-bold text-white">Mobile-First UI</h3>
                  <p className="text-textSlate text-sm leading-relaxed">
                    90% of brands look at portfolios on their phones. Our responsive web app makes sure you look sleek on every viewport.
                  </p>
                </div>

                {/* Feature 3 */}
                <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-highlightCyan/50 hover:bg-white/[0.07] hover:shadow-[0_0_20px_rgba(34,211,238,0.05)] transition-all duration-300 space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-highlightCyan/20 border border-highlightCyan/30 flex items-center justify-center text-highlightCyan text-xl">
                    <i className="fa-solid fa-lock"></i>
                  </div>
                  <h3 className="text-xl font-bold text-white">Hidden Rate Cards</h3>
                  <p className="text-textSlate text-sm leading-relaxed">
                    Protect your pricing. Hide your rates behind an authentication block, making them visible only to verified brands.
                  </p>
                </div>
              </div>
            </section>

            {/* Pricing Tiers Section */}
            <section id="pricing" className="relative z-10 max-w-7xl mx-auto px-6 py-20 border-t border-white/5 bg-glow-cyan/5">
              <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
                <span className="text-sm text-highlightCyan font-bold uppercase tracking-wider">Simple Pricing</span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-white">Simple, Transparent Pricing</h2>
                <p className="text-lg text-textSlate">
                  Choose the layout that matches your level. Upgrade or modify your domain settings at any time.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                {pricingPlans.map((plan, idx) => (
                  <div 
                    key={idx}
                    className={`relative p-8 rounded-3xl flex flex-col justify-between h-full bg-neutral-900/60 backdrop-blur-sm border transition-all duration-300 ${
                      plan.isPopular 
                        ? 'border-blue-600 shadow-[0_0_35px_rgba(37,99,235,0.2)] lg:scale-105 z-10' 
                        : 'border-white/10 hover:border-white/20 hover:shadow-[0_0_25px_rgba(255,255,255,0.02)]'
                    }`}
                  >
                    {plan.isPopular && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-black bg-[#22D3EE] text-darkBg shadow-md uppercase tracking-wider">
                        Most Popular
                      </span>
                    )}

                    <div>
                      {/* Header (Centered) */}
                      <div className="text-center mb-6">
                        <h3 className="text-2xl font-extrabold text-white">{plan.name}</h3>
                        <p className="text-xs text-textSlate mt-1 font-semibold">{plan.tagline}</p>
                      </div>

                      {/* Price block (Centered) */}
                      <div className="mb-6 text-center space-y-1.5">
                        <div className="flex items-baseline justify-center space-x-1">
                          <span className="text-4xl md:text-5xl font-black bg-gradient-to-r from-accentPurple via-accentBlue to-highlightCyan bg-clip-text text-transparent">
                            {plan.setupPrice}
                          </span>
                          <span className="text-xs text-textSlate font-medium">setup</span>
                        </div>
                        <div className="text-sm text-textSlate font-medium">
                          + {plan.monthlyPrice}
                        </div>
                      </div>

                      {/* Features Checklist */}
                      <ul className="space-y-4 mb-8 max-w-[220px] mx-auto text-left">
                        {plan.features.map((feature, fIdx) => (
                          <li key={fIdx} className="flex items-start space-x-3 text-sm">
                            <span className={`${plan.checkmarkColor} mt-0.5 flex-shrink-0`}>
                              <i className="fa-solid fa-circle-check"></i>
                            </span>
                            <span className="text-white/90 font-medium">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Conversion CTA */}
                    <a 
                      href={`${WHATSAPP_URL}?text=${encodeURIComponent(plan.whatsappText)}`}
                      target="_blank" 
                      rel="noopener noreferrer"
                      className={`w-full py-3.5 rounded-xl text-center font-bold text-base flex items-center justify-center transition-all duration-300 focus:outline-none focus:ring-2 ${
                        plan.isPopular
                          ? 'bg-[#2563EB] hover:bg-[#1d4ed8] hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] text-white hover:scale-[1.01] focus:ring-blue-400'
                          : 'bg-[#1e1e24] hover:bg-[#272730] border border-white/5 text-zinc-300 hover:text-white focus:ring-white/20'
                      }`}
                    >
                      <span>Get Started</span>
                    </a>
                  </div>
                ))}
              </div>
            </section>

            {/* Interactive FAQ Accordion Section */}
            <section className="relative z-10 max-w-4xl mx-auto px-6 py-20 border-t border-white/5">
              <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
                <span className="text-sm text-highlightCyan font-bold uppercase tracking-wider">FAQ</span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-white">Frequently Asked Questions</h2>
                <p className="text-lg text-textSlate">
                  Got questions about domains, delivery, or custom layouts? We've got answers.
                </p>
              </div>

              {/* Accordion List */}
              <div className="space-y-4 bg-white/[0.02] border border-white/5 p-6 md:p-8 rounded-3xl">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="border-b border-white/5 last:border-b-0 pb-4 last:pb-0">
                    <button 
                      onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                      className="w-full flex justify-between items-center text-left py-4 text-white font-bold hover:text-highlightCyan transition-colors focus:outline-none group text-base md:text-lg"
                    >
                      <span>{faq.q}</span>
                      <motion.span
                        animate={{ rotate: expandedFaq === idx ? 180 : 0 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className="text-textSlate group-hover:text-white transition-colors"
                      >
                        <i className="fa-solid fa-chevron-down text-sm"></i>
                      </motion.span>
                    </button>
                    
                    <AnimatePresence initial={false}>
                      {expandedFaq === idx && (
                        <motion.div
                          key="faq-content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                          <p className="text-sm md:text-base text-textSlate pb-4 leading-relaxed max-w-3xl">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>

              {/* Action Box */}
              <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-accentPurple/10 to-accentBlue/10 border border-accentPurple/20 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
                <div className="space-y-1">
                  <h4 className="text-lg font-bold text-white">Have a unique question?</h4>
                  <p className="text-sm text-textSlate">We're online on WhatsApp to answer details in real time.</p>
                </div>
                <a 
                  href={`${WHATSAPP_URL}?text=Hi%20FolioPro%2C%20I%20have%20some%20questions%20about%20your%20portfolios.`}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl font-bold text-sm bg-white text-darkBg hover:bg-white/90 transition-all flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-white"
                >
                  <span>Ask Us Anything</span>
                  <i className="fa-brands fa-whatsapp text-lg text-emerald-600"></i>
                </a>
              </div>
            </section>
          </motion.div>
        ) : (
          <motion.div
            key="folios"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 max-w-7xl mx-auto px-6 py-16 md:py-24"
          >
            {/* Title & Header */}
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
              <span className="text-sm text-highlightCyan font-bold uppercase tracking-wider">
                Showcase
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold text-white">
                Our Showcase Portfolios
              </h1>
              <p className="text-lg text-textSlate">
                Explore the premium, custom-designed .com.ng sites we've built for creators, photographers, and agencies.
              </p>
            </div>

            {/* Grid list of cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {showcaseProjects.map((project, idx) => (
                <div 
                  key={idx}
                  className="bg-neutral-900/60 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col justify-between hover:border-accentBlue/40 hover:shadow-[0_0_30px_rgba(37,99,235,0.08)] transition-all duration-300 group hover:translate-y-[-2px]"
                >
                  <div>
                    {/* Header: Avatar/Logo + Name */}
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-tr ${project.imageUrl ? 'from-accentPurple to-highlightCyan' : project.avatarColor} p-[2px] overflow-hidden flex-shrink-0`}>
                        <div className="w-full h-full rounded-full bg-neutral-950 flex items-center justify-center overflow-hidden">
                          {project.imageUrl ? (
                            <img src={project.imageUrl} alt={project.name} className="w-full h-full object-contain p-1.5 bg-white" />
                          ) : (
                            <span className="text-sm font-extrabold text-white">{project.initials}</span>
                          )}
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white group-hover:text-highlightCyan transition-colors">
                          {project.name}
                        </h3>
                        <span className="text-xs text-textSlate font-medium">
                          {project.domain}
                        </span>
                      </div>
                    </div>

                    {/* Category tag */}
                    <div className="mt-4">
                      <span className="text-[10px] font-bold text-highlightCyan bg-highlightCyan/10 border border-highlightCyan/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
                        {project.category}
                      </span>
                    </div>

                    {/* Short Description */}
                    <p className="text-sm text-textSlate mt-4 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Preview Button */}
                  <a 
                    href={project.previewUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="mt-6 w-full py-2.5 rounded-xl text-center text-xs font-bold bg-white/5 border border-white/10 text-zinc-300 hover:text-white hover:bg-gradient-to-r hover:from-accentPurple hover:to-accentBlue hover:border-transparent transition-all flex items-center justify-center space-x-2 focus:outline-none focus:ring-1 focus:ring-white/20"
                  >
                    <span>Preview Site</span>
                    <i className="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                  </a>
                </div>
              ))}
            </div>

            {/* Quick conversion callout */}
            <div className="mt-20 p-8 rounded-2xl bg-gradient-to-r from-accentPurple/10 to-accentBlue/10 border border-accentPurple/20 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
              <div className="space-y-1">
                <h4 className="text-lg font-bold text-white">Want your own professional portfolio?</h4>
                <p className="text-sm text-textSlate">Ready in 48 hours. Custom domains, hidden rate cards, and video reels.</p>
              </div>
              <a 
                href={`${WHATSAPP_URL}?text=Hi%20FolioPro%2C%20I%20saw%20your%20showcase%20and%20want%20to%20build%20my%20portfolio!`}
                target="_blank" 
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl font-bold text-sm bg-white text-darkBg hover:bg-white/90 transition-all flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-white"
              >
                <span>Chat on WhatsApp</span>
                <i className="fa-brands fa-whatsapp text-lg text-emerald-600"></i>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 bg-[#050505] py-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Brand Info */}
          <div className="flex flex-col items-center md:items-start space-y-2">
            <div className="flex items-center space-x-2 group">
              <Logo />
              <span className="text-[10px] bg-white/5 border border-white/15 px-2 py-0.5 rounded text-textSlate">
                v1.0
              </span>
            </div>
            <p className="text-xs text-textSlate">
              © 2025 FolioPro.ng. Made in Lagos.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-6 text-xl">
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-textSlate hover:text-white transition-colors focus:outline-none"
              aria-label="Instagram"
            >
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-textSlate hover:text-white transition-colors focus:outline-none"
              aria-label="Twitter"
            >
              <i className="fa-brands fa-x-twitter"></i>
            </a>
            <a 
              href={`${WHATSAPP_URL}?text=Hi%20FolioPro%2C%20I%27d%20like%20to%20learn%20more.`}
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-textSlate hover:text-emerald-400 transition-colors focus:outline-none"
              aria-label="WhatsApp"
            >
              <i className="fa-brands fa-whatsapp"></i>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
