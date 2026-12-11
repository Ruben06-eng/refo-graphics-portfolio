import React, { useState, useEffect } from 'react';
import {
  PenTool,
  Printer,
  Send,
  ArrowRight,
  X,
  Layers,
  Sun,
  Moon,
  Globe,
  PlusCircle,
  MessageCircle,
  Star
} from 'lucide-react';

// ============================================================================
// 1. STUDIO CONFIGURATION (Update your WhatsApp number here)
// ============================================================================
const STUDIO_NAME = 'REFO GRAPHICS';
const WHATSAPP_NUMBER = '255766364383'; // Replace with your number e.g. 255712345678 (no +)

// ============================================================================
// 2. PERMANENT ARTWORKS LIST
// To publish new work permanently: save image in public/images/ & add it here!
// ============================================================================
const INITIAL_ARTWORKS = [
  {
    id: 1,
    category: 'Branding & Logos',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80',
    client: 'PawaLishe Foods',
    title: {
      sw: 'Utambulisho wa Biashara — PawaLishe',
      en: 'PawaLishe Nutritional Brand Identity'
    },
    description: {
      sw: 'Ubunifu wa logo, vifungashio vya unga wa lishe, na mpangilio wa rangi za chapa.',
      en: 'Complete visual identity, nutritional flour packaging labels, and brand color system.'
    },
    deliverables: {
      sw: 'Logo Kuu, Lebo za Vifungashio, na Mwongozo wa Rangi',
      en: 'Primary Logo, Packaging Labels & Color Palette'
    }
  },
  {
    id: 2,
    category: 'Posters & Flyers',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80',
    client: 'Agnes Shop',
    title: {
      sw: 'Mabango ya Matangazo ya Biashara',
      en: 'Retail & Boutique Promo Posters'
    },
    description: {
      sw: 'Mabango ya kuvutia kwa ajili ya mitandao ya kijamii (WhatsApp/Instagram) na dukani.',
      en: 'High-contrast promotional posters designed for social media ads and storefront displays.'
    },
    deliverables: {
      sw: 'Bango la Kuchapisha, Status Banner & Tangazo la Instagram',
      en: 'Print Flyer, WhatsApp Status Banner & Social Ad'
    }
  },
  {
    id: 3,
    category: 'Packaging & Print',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=800&q=80',
    client: 'Kilimanjaro Roast',
    title: {
      sw: 'Ubunifu na Uchapishaji wa Vifungashio',
      en: 'Artisan Product Packaging & Print'
    },
    description: {
      sw: 'Lebo na mifuko ya bidhaa iliyoandaliwa kwa vipimo sahihi vya kiwandani (CMYK).',
      en: 'Print-ready pouch and box packaging engineered with accurate CMYK die-lines.'
    },
    deliverables: {
      sw: 'Die-line ya Mfuko, Stika za Bidhaa & Mockup ya 3D',
      en: 'Pouch Die-line, Product Stickers & 3D Mockup'
    }
  },
  {
    id: 4,
    category: 'Social Media',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80',
    client: 'NovaPay Africa',
    title: {
      sw: 'Seti ya Matangazo ya Mitandaoni',
      en: 'Digital Campaign Social Media Kit'
    },
    description: {
      sw: 'Mpangilio wa kisasa wa picha za Instagram na Facebook kuongeza mauzo ya kila siku.',
      en: 'Cohesive Instagram carousel and story templates built for high daily engagement.'
    },
    deliverables: {
      sw: 'Posti 12 za Instagram & Violezo vya Stories',
      en: '12 Instagram Carousels & Story Templates'
    }
  }
];

// ============================================================================
// 3. BILINGUAL DICTIONARY (Swahili Default + English)
// ============================================================================
const TEXT = {
  sw: {
    tagline: 'Ubunifu na Usahihi',
    navWork: 'Kazi Zetu',
    navDesign: 'Oda Design',
    navPrint: 'Oda Printing',
    navCta: 'Weka Oda',
    heroBadge: 'Ubunifu wa Chapa (Branding) & Uchapishaji (Printing)',
    heroTitle1: 'Tunatengeneza Chapa za ',
    heroBlue: 'Kibunifu',
    heroTitle2: ' kwa ',
    heroRed: 'Usahihi wa Hali ya Juu.',
    heroSub:
      'Kuanzia logo za kisasa, mabango, na vifungashio hadi uchapishaji wa T-shirt, business cards na banners—tazama kazi zetu na uweke oda moja kwa moja WhatsApp.',
    btnExplore: 'Tazama Kazi Zetu',
    btnOrderNow: 'Anza Oda Yako',
    step1Title: '1. Chagua Huduma',
    step1Desc: 'Chagua kama unahitaji Ubunifu (Design) au Uchapishaji (Printing).',
    step2Title: '2. Jaza Maelezo',
    step2Desc: 'Weka jina la biashara, ukubwa, idadi, na maelezo mafupi.',
    step3Title: '3. Tuma WhatsApp',
    step3Desc: 'Oda yako inatufikia moja kwa moja na tunaanza kazi mara moja.',
    workTag: 'Kazi Zilizokamilika',
    workTitle: 'Maonyesho ya Kazi Zetu (Portfolio)',
    workSub: 'Chagua aina ya kazi au bofya picha kuona maelezo kamili ya mradi.',
    btnPostArt: '+ Weka Kazi Mpya',
    orderTag: 'Weka Oda Mtandaoni',
    orderTitle: 'Chagua Aina ya Oda Unayohitaji',
    orderSub: 'Tumetenganisha oda za Ubunifu (Design) na Uchapishaji (Printing) ili kukuhudumia kwa haraka.',
    tabDesign: 'Oda ya Ubunifu (Graphic Design)',
    tabPrint: 'Oda ya Uchapishaji (Printing)',
    // Design Form
    dName: 'Jina Lako *',
    dBusiness: 'Jina la Biashara / Kampuni',
    dService: 'Unahitaji Tukubunie Nini? *',
    dDeadline: 'Muda Unaohitaji Kazi',
    dHasContent: 'Je, una maneno/picha tayari?',
    dDetails: 'Maelezo ya Kazi, Rangi Unazopenda & Kauli Mbiu *',
    dPlaceholder: 'Mfano: Nahitaji logo ya duka la nafaka, rangi ya kijani na dhahabu...',
    dSubmit: 'Tuma Oda ya Design WhatsApp',
    // Print Form
    pName: 'Jina Lako *',
    pPhone: 'Namba ya Simu / Eneo Ulipo *',
    pItem: 'Bidhaa ya Kuchapisha (Print Item) *',
    pQuantity: 'Idadi (Quantity) *',
    pSize: 'Ukubwa / Vipimo (Size)',
    pArtworkReady: 'Hali ya File / Design',
    pDetails: 'Maelezo ya Ziada (Rangi ya T-shirt, aina ya karatasi, n.k.) *',
    pPlaceholder: 'Mfano: T-shirt 20 za rangi nyeupe zenye logo mbele na nyuma...',
    pSubmit: 'Tuma Oda ya Printing WhatsApp',
    // Modal & Post Form
    clientLabel: 'Mteja:',
    deliverablesLabel: 'Vilivyotolewa:',
    orderSimilar: 'Oda Kazi Kama Hii',
    postModalTitle: 'Pakia Kazi Mpya Kwenye Portfolio',
    postTitleLabel: 'Kichwa cha Kazi *',
    postClientLabel: 'Jina la Mteja *',
    postCatLabel: 'Kundi la Kazi',
    postImgLabel: 'Chagua Picha ya Kazi *',
    postDescLabel: 'Maelezo Mafupi *',
    postSaveBtn: 'Hifadhi Kwenye Portfolio',
    testimonialsTag: 'Maoni ya Wateja',
    testimonialsTitle: 'Wateja Wetu Wanasema Nini',
    footerRights: 'Haki zote zimehifadhiwa.'
  },
  en: {
    tagline: 'Creative & Precision',
    navWork: 'Portfolio',
    navDesign: 'Order Design',
    navPrint: 'Order Printing',
    navCta: 'Place Order',
    heroBadge: 'Brand Identity Design & Commercial Printing',
    heroTitle1: 'Crafting ',
    heroBlue: 'Creative',
    heroTitle2: ' Brands With ',
    heroRed: 'Precision.',
    heroSub:
      'From distinctive vector logos, posters, and packaging to high-quality printing of business cards, banners, and apparel—browse our work and order directly via WhatsApp.',
    btnExplore: 'Explore Artworks',
    btnOrderNow: 'Start an Order',
    step1Title: '1. Choose Service',
    step1Desc: 'Switch between Graphic Design or Commercial Printing.',
    step2Title: '2. Fill Details',
    step2Desc: 'Enter your brand specs, sizes, quantities, and notes.',
    step3Title: '3. Send to WhatsApp',
    step3Desc: 'Your structured order opens in WhatsApp for instant confirmation.',
    workTag: 'Selected Artworks',
    workTitle: 'Our Design & Print Showcase',
    workSub: 'Filter by category or click any artwork to inspect deliverables.',
    btnPostArt: '+ Post Artwork',
    orderTag: 'Direct Ordering',
    orderTitle: 'Select Your Order Department',
    orderSub: 'Design and Printing orders are separated so we capture the exact specs you need.',
    tabDesign: 'Order Graphic Design',
    tabPrint: 'Order Printing Services',
    // Design Form
    dName: 'Your Name *',
    dBusiness: 'Business / Brand Name',
    dService: 'What Do You Need Designed? *',
    dDeadline: 'Preferred Turnaround',
    dHasContent: 'Do you have text/photos ready?',
    dDetails: 'Design Brief, Brand Colors & Slogan *',
    dPlaceholder: 'e.g. Need a modern logo for my food brand, royal blue and gold colors...',
    dSubmit: 'Send Design Order via WhatsApp',
    // Print Form
    pName: 'Your Name *',
    pPhone: 'Phone & Delivery Location *',
    pItem: 'Item to Print *',
    pQuantity: 'Quantity *',
    pSize: 'Dimensions / Size',
    pArtworkReady: 'Artwork File Status',
    pDetails: 'Printing Notes (Paper type, shirt colors, finishing, etc.) *',
    pPlaceholder: 'e.g. 20 white cotton T-shirts printed front and back, or 500 glossy business cards...',
    pSubmit: 'Send Print Order via WhatsApp',
    // Modal & Post Form
    clientLabel: 'Client:',
    deliverablesLabel: 'Deliverables:',
    orderSimilar: 'Order Similar Design',
    postModalTitle: 'Post New Artwork to Portfolio',
    postTitleLabel: 'Artwork Title *',
    postClientLabel: 'Client Name *',
    postCatLabel: 'Category',
    postImgLabel: 'Select Artwork Image *',
    postDescLabel: 'Short Description *',
    postSaveBtn: 'Publish to Portfolio',
    testimonialsTag: 'Client Feedback',
    testimonialsTitle: 'Trusted by Growing Businesses',
    footerRights: 'All rights reserved.'
  }
};

const CATEGORIES = ['All', 'Branding & Logos', 'Posters & Flyers', 'Packaging & Print', 'Social Media'];

export default function App() {
  // Default language: Swahili ('sw'), Default theme: Light ('light')
  const [lang, setLang] = useState('sw');
  const [theme, setTheme] = useState('light');
  const t = TEXT[lang];

  // Apply theme attribute to document root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Artworks state (loads initial artworks + any newly posted ones saved in browser)
  const [artworks, setArtworks] = useState(() => {
    const saved = localStorage.getItem('refo_custom_artworks');
    return saved ? [...JSON.parse(saved), ...INITIAL_ARTWORKS] : INITIAL_ARTWORKS;
  });

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const [showPostModal, setShowPostModal] = useState(false);

  // New Artwork Upload Form State
  const [newArt, setNewArt] = useState({
    title: '',
    client: '',
    category: 'Branding & Logos',
    description: '',
    imagePreview: ''
  });

  // Order Mode: 'design' OR 'print'
  const [orderMode, setOrderMode] = useState('design');

  // Separate State for Graphic Design Order
  const [designOrder, setDesignOrder] = useState({
    name: '',
    business: '',
    service: 'Logo & Brand Identity',
    deadline: 'Siku 2 - 3 (2-3 Days)',
    hasContent: 'Ndiyo, ninayo (Yes, ready)',
    details: ''
  });

  // Separate State for Printing Order
  const [printOrder, setPrintOrder] = useState({
    name: '',
    location: '',
    item: 'Business Cards (Kadi za Biashara)',
    quantity: '100',
    size: 'Standard / A4',
    fileStatus: 'Ninayo Design Tayari (Print-Ready File)',
    details: ''
  });

  const filteredArtworks =
    selectedCategory === 'All'
      ? artworks
      : artworks.filter((item) => item.category === selectedCategory);

  // Handle local image upload preview in "+ Post Artwork"
  const handleImageFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setNewArt((prev) => ({ ...prev, imagePreview: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleAddArtwork = (e) => {
    e.preventDefault();
    if (!newArt.imagePreview) return;

    const createdItem = {
      id: Date.now(),
      category: newArt.category,
      image: newArt.imagePreview,
      client: newArt.client,
      title: { sw: newArt.title, en: newArt.title },
      description: { sw: newArt.description, en: newArt.description },
      deliverables: { sw: newArt.category, en: newArt.category }
    };

    const existingCustom = JSON.parse(localStorage.getItem('refo_custom_artworks') || '[]');
    const updatedCustom = [createdItem, ...existingCustom];
    localStorage.setItem('refo_custom_artworks', JSON.stringify(updatedCustom));

    setArtworks([createdItem, ...artworks]);
    setNewArt({ title: '', client: '', category: 'Branding & Logos', description: '', imagePreview: '' });
    setShowPostModal(false);
  };

  // Submit DESIGN Order to WhatsApp
  const submitDesignWhatsApp = (e) => {
    e.preventDefault();
    const lines =
      lang === 'sw'
        ? [
            `Habari *${STUDIO_NAME}*, nahitaji kuweka *ODA YA UBUNIFU (DESIGN)*:`,
            ``,
            `*Jina:* ${designOrder.name}`,
            `*Biashara/Brand:* ${designOrder.business || '-'}`,
            `*Huduma:* ${designOrder.service}`,
            `*Muda:* ${designOrder.deadline}`,
            `*Maudhui/Picha:* ${designOrder.hasContent}`,
            `*Maelezo:* ${designOrder.details}`
          ]
        : [
            `Hello *${STUDIO_NAME}*, I would like to place a *GRAPHIC DESIGN ORDER*:`,
            ``,
            `*Name:* ${designOrder.name}`,
            `*Business/Brand:* ${designOrder.business || '-'}`,
            `*Service:* ${designOrder.service}`,
            `*Timeline:* ${designOrder.deadline}`,
            `*Content Status:* ${designOrder.hasContent}`,
            `*Brief:* ${designOrder.details}`
          ];

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank');
  };

  // Submit PRINTING Order to WhatsApp
  const submitPrintWhatsApp = (e) => {
    e.preventDefault();
    const lines =
      lang === 'sw'
        ? [
            `Habari *${STUDIO_NAME}*, nahitaji kuweka *ODA YA UCHAPISHAJI (PRINTING)*:`,
            ``,
            `*Jina:* ${printOrder.name}`,
            `*Simu / Eneo:* ${printOrder.location}`,
            `*Bidhaa ya Printing:* ${printOrder.item}`,
            `*Idadi (Quantity):* ${printOrder.quantity}`,
            `*Ukubwa (Size):* ${printOrder.size}`,
            `*Hali ya Design:* ${printOrder.fileStatus}`,
            `*Maelezo ya Ziada:* ${printOrder.details}`
          ]
        : [
            `Hello *${STUDIO_NAME}*, I would like to place a *PRINTING ORDER*:`,
            ``,
            `*Name:* ${printOrder.name}`,
            `*Phone / Location:* ${printOrder.location}`,
            `*Print Item:* ${printOrder.item}`,
            `*Quantity:* ${printOrder.quantity}`,
            `*Size / Dimensions:* ${printOrder.size}`,
            `*Artwork Status:* ${printOrder.fileStatus}`,
            `*Printing Notes:* ${printOrder.details}`
          ];

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank');
  };

  return (
    <div>
      {/* Sticky Navigation Bar */}
      <nav className="navbar">
        <div className="nav-container">
          <a href="#" className="brand-logo">
            <img src="/images/logo.png" alt="REFO GRAPHICS" />
            <div className="brand-text">
              <span className="brand-name">
                REFO <span>GRAPHICS</span>
              </span>
              <span className="brand-tagline">{t.tagline}</span>
            </div>
          </a>

          <div className="nav-actions">
            <div className="nav-links">
              <a href="#work">{t.navWork}</a>
              <a
                href="#order"
                onClick={() => setOrderMode('design')}
              >
                {t.navDesign}
              </a>
              <a
                href="#order"
                onClick={() => setOrderMode('print')}
              >
                {t.navPrint}
              </a>
            </div>

            {/* Swahili / English Switcher */}
            <button
              className="icon-toggle"
              onClick={() => setLang(lang === 'sw' ? 'en' : 'sw')}
              title="Switch Language / Badili Lugha"
            >
              <Globe size={15} /> {lang === 'sw' ? 'EN' : 'SW'}
            </button>

            {/* Light / Dark Theme Switcher */}
            <button
              className="icon-toggle"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              title="Toggle Light/Dark Mode"
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>

            <a href="#order" className="btn-primary">
              {t.navCta} <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <div className="hero-badge">
          <PenTool size={15} /> {t.heroBadge}
        </div>
        <h1>
          {t.heroTitle1}
          <span className="highlight-blue">{t.heroBlue}</span>
          {t.heroTitle2}
          <span className="highlight-red">{t.heroRed}</span>
        </h1>
        <p>{t.heroSub}</p>
        <div className="hero-actions">
          <a href="#work" className="btn-primary">
            {t.btnExplore} <Layers size={17} />
          </a>
          <a href="#order" className="btn-secondary">
            {t.btnOrderNow}
          </a>
        </div>
      </header>

      {/* 3-Step Workflow Strip */}
      <div className="process-strip">
        <div className="process-card">
          <span className="step-num">1</span>
          <div>
            <strong>{t.step1Title}</strong>
            <p className="project-desc">{t.step1Desc}</p>
          </div>
        </div>
        <div className="process-card">
          <span className="step-num">2</span>
          <div>
            <strong>{t.step2Title}</strong>
            <p className="project-desc">{t.step2Desc}</p>
          </div>
        </div>
        <div className="process-card">
          <span className="step-num">3</span>
          <div>
            <strong>{t.step3Title}</strong>
            <p className="project-desc">{t.step3Desc}</p>
          </div>
        </div>
      </div>

      {/* Portfolio Showcase Section */}
      <section id="work" className="section">
        <div className="section-header">
          <span className="section-tag">{t.workTag}</span>
          <h2 className="section-title">{t.workTitle}</h2>
          <p className="section-subtitle">{t.workSub}</p>
        </div>

        {/* Category Filters + Post Artwork Button */}
        <div className="portfolio-toolbar">
          <div className="filter-bar">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <button className="btn-secondary" onClick={() => setShowPostModal(true)}>
            <PlusCircle size={17} /> {t.btnPostArt}
          </button>
        </div>

        {/* Artworks Grid */}
        <div className="portfolio-grid">
          {filteredArtworks.map((project) => (
            <article
              key={project.id}
              className="project-card"
              onClick={() => setActiveProject(project)}
            >
              <img src={project.image} alt={project.title[lang]} className="project-thumb" />
              <div className="project-info">
                <span className="project-category">{project.category}</span>
                <h3 className="project-title">{project.title[lang]}</h3>
                <p className="project-desc">{project.description[lang]}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Separate Design & Printing Order Section */}
      <section id="order" className="section">
        <div className="section-header">
          <span className="section-tag">{t.orderTag}</span>
          <h2 className="section-title">{t.orderTitle}</h2>
          <p className="section-subtitle">{t.orderSub}</p>
        </div>

        {/* Department Switcher Buttons */}
        <div className="order-tabs">
          <button
            type="button"
            className={`order-tab-btn ${orderMode === 'design' ? 'active-design' : ''}`}
            onClick={() => setOrderMode('design')}
          >
            <PenTool size={18} /> {t.tabDesign}
          </button>

          <button
            type="button"
            className={`order-tab-btn ${orderMode === 'print' ? 'active-print' : ''}`}
            onClick={() => setOrderMode('print')}
          >
            <Printer size={18} /> {t.tabPrint}
          </button>
        </div>

        {/* FORM 1: GRAPHIC DESIGN ORDERING */}
        {orderMode === 'design' ? (
          <form className="order-wrapper" onSubmit={submitDesignWhatsApp}>
            <div className="form-grid">
              <div className="form-group">
                <label>{t.dName}</label>
                <input
                  type="text"
                  required
                  className="form-control"
                  placeholder="e.g. Gozibert Paul"
                  value={designOrder.name}
                  onChange={(e) => setDesignOrder({ ...designOrder, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>{t.dBusiness}</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. PawaLishe"
                  value={designOrder.business}
                  onChange={(e) => setDesignOrder({ ...designOrder, business: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>{t.dService}</label>
                <select
                  className="form-control"
                  value={designOrder.service}
                  onChange={(e) => setDesignOrder({ ...designOrder, service: e.target.value })}
                >
                  <option value="Logo & Brand Identity">Logo &amp; Brand Identity</option>
                  <option value="Poster / Flyer / Social Media Ad">Poster / Flyer / Social Media Ad</option>
                  <option value="Product Packaging & Label Design">Product Packaging &amp; Label Design</option>
                  <option value="Business Card & Stationery">Business Card &amp; Stationery</option>
                  <option value="Banner / Billboard Design">Banner / Billboard Design</option>
                </select>
              </div>

              <div className="form-group">
                <label>{t.dDeadline}</label>
                <select
                  className="form-control"
                  value={designOrder.deadline}
                  onChange={(e) => setDesignOrder({ ...designOrder, deadline: e.target.value })}
                >
                  <option value="Haraka (Masaa 24 - 48)">Haraka / Urgent (24 – 48 Hours)</option>
                  <option value="Siku 2 - 3">Siku 2 – 3 (2 – 3 Days)</option>
                  <option value="Ndani ya Wiki 1">Ndani ya Wiki 1 (Within 1 Week)</option>
                </select>
              </div>

              <div className="form-group full-width">
                <label>{t.dHasContent}</label>
                <select
                  className="form-control"
                  value={designOrder.hasContent}
                  onChange={(e) => setDesignOrder({ ...designOrder, hasContent: e.target.value })}
                >
                  <option value="Ndiyo, nina maneno na picha">
                    {lang === 'sw' ? 'Ndiyo, nina maneno na picha tayari' : 'Yes, I have text & photos ready'}
                  </option>
                  <option value="Ninahitaji msaada wa kuandika maudhui">
                    {lang === 'sw' ? 'Ninahitaji msaada wa kupanga maneno' : 'I need help writing the copy/slogan'}
                  </option>
                </select>
              </div>

              <div className="form-group full-width">
                <label>{t.dDetails}</label>
                <textarea
                  rows="4"
                  required
                  className="form-control"
                  placeholder={t.dPlaceholder}
                  value={designOrder.details}
                  onChange={(e) => setDesignOrder({ ...designOrder, details: e.target.value })}
                />
              </div>
            </div>

            <button type="submit" className="btn-whatsapp">
              <Send size={18} /> {t.dSubmit}
            </button>
          </form>
        ) : (
          /* FORM 2: PRINTING ORDERING (SEPARATE WORKFLOW) */
          <form className="order-wrapper print-mode" onSubmit={submitPrintWhatsApp}>
            <div className="form-grid">
              <div className="form-group">
                <label>{t.pName}</label>
                <input
                  type="text"
                  required
                  className="form-control"
                  placeholder="e.g. Agnes"
                  value={printOrder.name}
                  onChange={(e) => setPrintOrder({ ...printOrder, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>{t.pPhone}</label>
                <input
                  type="text"
                  required
                  className="form-control"
                  placeholder="e.g. 0712... / Dar es Salaam"
                  value={printOrder.location}
                  onChange={(e) => setPrintOrder({ ...printOrder, location: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>{t.pItem}</label>
                <select
                  className="form-control"
                  value={printOrder.item}
                  onChange={(e) => setPrintOrder({ ...printOrder, item: e.target.value })}
                >
                  <option value="Business Cards">Business Cards (Kadi za Biashara)</option>
                  <option value="Flyers / Brochures">Flyers / Brochures (Vipeperushi)</option>
                  <option value="Product Labels & Stickers">Product Labels &amp; Stickers (Stika)</option>
                  <option value="Roll-up Banner / Tarpaulin">Roll-up Banner / Bango Kubwa</option>
                  <option value="T-Shirts / Caps / Uniform Branding">T-Shirts / Caps / Sare</option>
                  <option value="Packaging Boxes / Pouches">Packaging Boxes / Mifuko</option>
                </select>
              </div>

              <div className="form-group">
                <label>{t.pQuantity}</label>
                <input
                  type="number"
                  min="1"
                  required
                  className="form-control"
                  placeholder="e.g. 100"
                  value={printOrder.quantity}
                  onChange={(e) => setPrintOrder({ ...printOrder, quantity: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>{t.pSize}</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. A4, A5, 85x200cm, Large..."
                  value={printOrder.size}
                  onChange={(e) => setPrintOrder({ ...printOrder, size: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>{t.pArtworkReady}</label>
                <select
                  className="form-control"
                  value={printOrder.fileStatus}
                  onChange={(e) => setPrintOrder({ ...printOrder, fileStatus: e.target.value })}
                >
                  <option value="Ninayo Design Tayari">
                    {lang === 'sw' ? 'Ninayo Design Tayari (Print-Ready)' : 'I already have a Print-Ready Design'}
                  </option>
                  <option value="Nahitaji REFO GRAPHICS wanibunie kwanza">
                    {lang === 'sw' ? 'Nahitaji mnibunie kwanza kabla ya kuprint' : 'Need REFO GRAPHICS to design it first'}
                  </option>
                </select>
              </div>

              <div className="form-group full-width">
                <label>{t.pDetails}</label>
                <textarea
                  rows="4"
                  required
                  className="form-control"
                  placeholder={t.pPlaceholder}
                  value={printOrder.details}
                  onChange={(e) => setPrintOrder({ ...printOrder, details: e.target.value })}
                />
              </div>
            </div>

            <button type="submit" className="btn-whatsapp">
              <Send size={18} /> {t.pSubmit}
            </button>
          </form>
        )}
      </section>

      {/* Client Testimonials Section */}
      <section className="section">
        <div className="section-header">
          <span className="section-tag">{t.testimonialsTag}</span>
          <h2 className="section-title">{t.testimonialsTitle}</h2>
        </div>

        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div style={{ color: '#f59e0b', marginBottom: '0.5rem' }}>
              <Star size={16} fill="#f59e0b" style={{ display: 'inline' }} />
              <Star size={16} fill="#f59e0b" style={{ display: 'inline' }} />
              <Star size={16} fill="#f59e0b" style={{ display: 'inline' }} />
              <Star size={16} fill="#f59e0b" style={{ display: 'inline' }} />
              <Star size={16} fill="#f59e0b" style={{ display: 'inline' }} />
            </div>
            <p className="project-desc" style={{ marginBottom: '0.85rem' }}>
              {lang === 'sw'
                ? '“REFO GRAPHICS walitubunia logo na vifungashio vya PawaLishe kwa ubora wa hali ya juu. Wateja wanavutiwa sana na muonekano wa bidhaa zetu.”'
                : '“REFO GRAPHICS crafted the PawaLishe logo and packaging with outstanding precision. Customers love the shelf appeal of our products.”'}
            </p>
            <strong>Gozibert Paul — PawaLishe</strong>
          </div>

          <div className="testimonial-card">
            <div style={{ color: '#f59e0b', marginBottom: '0.5rem' }}>
              <Star size={16} fill="#f59e0b" style={{ display: 'inline' }} />
              <Star size={16} fill="#f59e0b" style={{ display: 'inline' }} />
              <Star size={16} fill="#f59e0b" style={{ display: 'inline' }} />
              <Star size={16} fill="#f59e0b" style={{ display: 'inline' }} />
              <Star size={16} fill="#f59e0b" style={{ display: 'inline' }} />
            </div>
            <p className="project-desc" style={{ marginBottom: '0.85rem' }}>
              {lang === 'sw'
                ? '“Mabango ya matangazo ya duka letu yalitoka vizuri na kwa wakati. Huduma ya haraka na mawasiliano mazuri.”'
                : '“Our promotional shop posters came out sharp and right on schedule. Fast turnaround and great communication.”'}
            </p>
            <strong>Agnes — Agnes Shop</strong>
          </div>
        </div>
      </section>

      {/* Artwork Inspection Modal */}
      {activeProject && (
        <div className="modal-backdrop" onClick={() => setActiveProject(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setActiveProject(null)}>
              <X size={18} />
            </button>
            <img src={activeProject.image} alt={activeProject.title[lang]} className="modal-img" />
            <div className="modal-body">
              <span className="project-category">{activeProject.category}</span>
              <h3 style={{ fontSize: '1.45rem', margin: '0.25rem 0 0.75rem' }}>
                {activeProject.title[lang]}
              </h3>
              <p className="project-desc" style={{ marginBottom: '1rem' }}>
                {activeProject.description[lang]}
              </p>
              <p style={{ fontSize: '0.9rem', marginBottom: '1.4rem' }}>
                <strong>{t.clientLabel}</strong> {activeProject.client} <br />
                <strong>{t.deliverablesLabel}</strong> {activeProject.deliverables[lang]}
              </p>
              <button
                className="btn-primary"
                onClick={() => {
                  setActiveProject(null);
                  setOrderMode('design');
                  document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {t.orderSimilar} <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* "+ Post Artwork" Modal */}
      {showPostModal && (
        <div className="modal-backdrop" onClick={() => setShowPostModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowPostModal(false)}>
              <X size={18} />
            </button>
            <form className="modal-body" onSubmit={handleAddArtwork}>
              <h3 style={{ marginBottom: '1rem' }}>{t.postModalTitle}</h3>

              <div className="form-group">
                <label>{t.postTitleLabel}</label>
                <input
                  type="text"
                  required
                  className="form-control"
                  value={newArt.title}
                  onChange={(e) => setNewArt({ ...newArt, title: e.target.value })}
                />
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label>{t.postClientLabel}</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    value={newArt.client}
                    onChange={(e) => setNewArt({ ...newArt, client: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>{t.postCatLabel}</label>
                  <select
                    className="form-control"
                    value={newArt.category}
                    onChange={(e) => setNewArt({ ...newArt, category: e.target.value })}
                  >
                    {CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>{t.postImgLabel}</label>
                <input
                  type="file"
                  accept="image/*"
                  required
                  className="form-control"
                  onChange={handleImageFileChange}
                />
              </div>

              <div className="form-group">
                <label>{t.postDescLabel}</label>
                <textarea
                  rows="3"
                  required
                  className="form-control"
                  value={newArt.description}
                  onChange={(e) => setNewArt({ ...newArt, description: e.target.value })}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                {t.postSaveBtn}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Floating WhatsApp Direct Chat Button */}
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noreferrer"
        className="floating-wa"
        title="Chat on WhatsApp"
      >
        <MessageCircle size={28} />
      </a>

      {/* Footer */}
      <footer className="footer">
        <p>
          &copy; {new Date().getFullYear()} <strong>{STUDIO_NAME}</strong> — {t.tagline}. {t.footerRights}
        </p>
      </footer>
    </div>
  );
}
