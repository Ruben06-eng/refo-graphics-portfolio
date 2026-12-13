import React, { useState, useEffect, useRef } from 'react';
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
  Star,
  Lock,
  LogOut,
  Trash2
} from 'lucide-react';
import { supabase, uploadToCloudinary } from './lib/clients';

const STUDIO_NAME = 'REFO GRAPHICS';
const WHATSAPP_NUMBER = '255766364383';

const STORAGE_KEYS = {
  lang: 'refo_lang',
  theme: 'refo_theme',
  orderMode: 'refo_order_mode'
};

function readStoredPreference(key, allowedValues, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return allowedValues.includes(raw) ? raw : fallback;
  } catch {
    return fallback;
  }
}

function writeStoredPreference(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota or private-mode errors safely
  }
}

const FALLBACK_ARTWORKS = [
  {
    id: 'demo-1',
    category: 'Branding & Logos',
    image_url: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80',
    client: 'PawaLishe Foods',
    title_sw: 'Utambulisho wa Biashara — PawaLishe',
    title_en: 'PawaLishe Nutritional Brand Identity',
    description_sw: 'Ubunifu wa logo, vifungashio vya unga wa lishe, na mpangilio wa rangi za chapa.',
    description_en: 'Complete visual identity, nutritional flour packaging labels, and brand color system.',
    deliverables_sw: 'Logo Kuu, Lebo za Vifungashio, na Mwongozo wa Rangi',
    deliverables_en: 'Primary Logo, Packaging Labels & Color Palette'
  },
  {
    id: 'demo-2',
    category: 'Posters & Flyers',
    image_url: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80',
    client: 'Agnes Shop',
    title_sw: 'Mabango ya Matangazo ya Biashara',
    title_en: 'Retail & Boutique Promo Posters',
    description_sw: 'Mabango ya kuvutia kwa ajili ya mitandao ya kijamii (WhatsApp/Instagram) na dukani.',
    description_en: 'High-contrast promotional posters designed for social media ads and storefront displays.',
    deliverables_sw: 'Bango la Kuchapisha, Status Banner & Tangazo la Instagram',
    deliverables_en: 'Print Flyer, WhatsApp Status Banner & Social Ad'
  }
];

const TEXT = {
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
    btnAdminPost: 'Post Artwork (Admin)',
    btnLogout: 'Logout',
    loadingArt: 'Loading artworks...',
    orderTag: 'Direct Ordering',
    orderTitle: 'Select Your Order Department',
    orderSub: 'Design and Printing orders are separated so we capture the exact specs you need.',
    tabDesign: 'Order Graphic Design',
    tabPrint: 'Order Printing Services',
    dName: 'Your Name *',
    dBusiness: 'Business / Brand Name',
    dService: 'What Do You Need Designed? *',
    dDeadline: 'Preferred Turnaround',
    dHasContent: 'Do you have text/photos ready?',
    dDetails: 'Design Brief, Brand Colors & Slogan *',
    dPlaceholder: 'e.g. Need a modern logo for my food brand, royal blue and gold colors...',
    dSubmit: 'Send Design Order via WhatsApp',
    pName: 'Your Name *',
    pPhone: 'Phone & Delivery Location *',
    pItem: 'Item to Print *',
    pQuantity: 'Quantity *',
    pSize: 'Dimensions / Size',
    pArtworkReady: 'Artwork File Status',
    pDetails: 'Printing Notes (Paper type, shirt colors, finishing, etc.) *',
    pPlaceholder: 'e.g. 20 white cotton T-shirts printed front and back, or 500 glossy business cards...',
    pSubmit: 'Send Print Order via WhatsApp',
    clientLabel: 'Client:',
    deliverablesLabel: 'Deliverables:',
    orderSimilar: 'Order Similar Design',
    loginTitle: 'Admin Sign In (REFO GRAPHICS)',
    emailLabel: 'Admin Email *',
    passwordLabel: 'Password *',
    loginBtn: 'Sign In',
    postModalTitle: 'Publish New Artwork (Cloudinary + Supabase)',
    postTitleLabel: 'Artwork Title *',
    postClientLabel: 'Client Name *',
    postCatLabel: 'Category',
    postImgLabel: 'Select Artwork Image *',
    postDescLabel: 'Short Description *',
    postDeliverablesLabel: 'Deliverables',
    postSaveBtn: 'Publish Live to Customers',
    uploadingBtn: 'Uploading...',
    testimonialsTag: 'Client Feedback',
    testimonialsTitle: 'Trusted by Growing Businesses',
    footerRights: 'All rights reserved.'
  },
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
    btnAdminPost: 'Pakia Kazi (Admin)',
    btnLogout: 'Toka Admin',
    loadingArt: 'Inapakia kazi...',
    orderTag: 'Weka Oda Mtandaoni',
    orderTitle: 'Chagua Aina ya Oda Unayohitaji',
    orderSub: 'Tumetenganisha oda za Ubunifu (Design) na Uchapishaji (Printing) ili kukuhudumia kwa haraka.',
    tabDesign: 'Oda ya Ubunifu (Graphic Design)',
    tabPrint: 'Oda ya Uchapishaji (Printing)',
    dName: 'Jina Lako *',
    dBusiness: 'Jina la Biashara / Kampuni',
    dService: 'Unahitaji Tukubunie Nini? *',
    dDeadline: 'Muda Unaohitaji Kazi',
    dHasContent: 'Je, una maneno/picha tayari?',
    dDetails: 'Maelezo ya Kazi, Rangi Unazopenda & Kauli Mbiu *',
    dPlaceholder: 'Mfano: Nahitaji logo ya duka la nafaka, rangi ya kijani na dhahabu...',
    dSubmit: 'Tuma Oda ya Design WhatsApp',
    pName: 'Jina Lako *',
    pPhone: 'Namba ya Simu / Eneo Ulipo *',
    pItem: 'Bidhaa ya Kuchapisha (Print Item) *',
    pQuantity: 'Idadi (Quantity) *',
    pSize: 'Ukubwa / Vipimo (Size)',
    pArtworkReady: 'Hali ya File / Design',
    pDetails: 'Maelezo ya Ziada (Rangi ya T-shirt, aina ya karatasi, n.k.) *',
    pPlaceholder: 'Mfano: T-shirt 20 za rangi nyeupe zenye logo mbele na nyuma...',
    pSubmit: 'Tuma Oda ya Printing WhatsApp',
    clientLabel: 'Mteja:',
    deliverablesLabel: 'Vilivyotolewa:',
    orderSimilar: 'Oda Kazi Kama Hii',
    loginTitle: 'Ingia Kama Admin (REFO GRAPHICS)',
    emailLabel: 'Barua Pepe ya Admin *',
    passwordLabel: 'Nywila (Password) *',
    loginBtn: 'Ingia',
    postModalTitle: 'Pakia Kazi Mpya (Cloudinary + Supabase)',
    postTitleLabel: 'Kichwa cha Kazi *',
    postClientLabel: 'Jina la Mteja *',
    postCatLabel: 'Kundi la Kazi',
    postImgLabel: 'Chagua Picha ya Kazi *',
    postDescLabel: 'Maelezo Mafupi *',
    postDeliverablesLabel: 'Vilivyotolewa (Deliverables)',
    postSaveBtn: 'Chapisha Kwa Wateja Wote',
    uploadingBtn: 'Inapakia...',
    testimonialsTag: 'Maoni ya Wateja',
    testimonialsTitle: 'Wateja Wetu Wanasema Nini',
    footerRights: 'Haki zote zimehifadhiwa.'
  }
};

const CATEGORIES = ['All', 'Branding & Logos', 'Posters & Flyers', 'Packaging & Print', 'Social Media'];

export default function App() {
  // Default language: English ('en'), Default theme: Light ('light')
  const [lang, setLang] = useState(() => readStoredPreference(STORAGE_KEYS.lang, ['en', 'sw'], 'en'));
  const [theme, setTheme] = useState(() =>
    readStoredPreference(STORAGE_KEYS.theme, ['light', 'dark'], 'light')
  );
  const [orderMode, setOrderMode] = useState(() =>
    readStoredPreference(STORAGE_KEYS.orderMode, ['design', 'print'], 'design')
  );

  const t = TEXT[lang] || TEXT.en;
  const rootRef = useRef(null);

  const [session, setSession] = useState(null);
  const [artworks, setArtworks] = useState([]);
  const [loadingArtworks, setLoadingArtworks] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showPostModal, setShowPostModal] = useState(false);

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [newArt, setNewArt] = useState({
    title: '',
    client: '',
    category: 'Branding & Logos',
    description: '',
    deliverables: '',
    file: null
  });
  const [uploading, setUploading] = useState(false);

  const [designOrder, setDesignOrder] = useState({
    name: '',
    business: '',
    service: 'Logo & Brand Identity',
    deadline: '2 - 3 Days',
    hasContent: 'Yes, text & photos ready',
    details: ''
  });
  const [printOrder, setPrintOrder] = useState({
    name: '',
    location: '',
    item: 'Business Cards',
    quantity: '100',
    size: 'Standard / A4',
    fileStatus: 'Print-Ready Design File',
    details: ''
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    writeStoredPreference(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    writeStoredPreference(STORAGE_KEYS.lang, lang);
  }, [lang]);

  useEffect(() => {
    writeStoredPreference(STORAGE_KEYS.orderMode, orderMode);
  }, [orderMode]);

  // Scroll-triggered reveal animations (respecting reduced motion)
  useEffect(() => {
    const container = rootRef.current;
    if (!container) return;

    const elements = Array.from(container.querySelectorAll('.reveal'));
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [loadingArtworks, selectedCategory]);

  // Fetch artworks from Supabase & listen to Auth state
  useEffect(() => {
    let active = true;

    async function loadInitial() {
      try {
        const { data: sessionData } = await supabase.auth.getSession();
        if (active) setSession(sessionData?.session ?? null);

        const { data, error } = await supabase
          .from('artworks')
          .select('*')
          .order('created_at', { ascending: false });

        if (active) {
          if (error) {
            setArtworks(FALLBACK_ARTWORKS);
          } else {
            setArtworks(data && data.length > 0 ? data : FALLBACK_ARTWORKS);
          }
          setLoadingArtworks(false);
        }
      } catch {
        if (active) {
          setArtworks(FALLBACK_ARTWORKS);
          setLoadingArtworks(false);
        }
      }
    }

    loadInitial();

    let subscription;
    try {
      const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
        if (active) setSession(nextSession);
      });
      subscription = listener?.subscription;
    } catch {
      // Ignore if client is unconfigured
    }

    return () => {
      active = false;
      subscription?.unsubscribe();
    };
  }, []);

  const refreshArtworks = async () => {
    const { data, error } = await supabase
      .from('artworks')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setArtworks(data.length > 0 ? data : FALLBACK_ARTWORKS);
    }
  };

  const handleAdminButtonClick = () => {
    setAuthError('');
    if (session) {
      setShowPostModal(true);
    } else {
      setShowLoginModal(true);
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email: loginForm.email.trim(),
      password: loginForm.password
    });

    setAuthLoading(false);
    if (error) {
      setAuthError(error.message);
      return;
    }

    setLoginForm({ email: '', password: '' });
    setShowLoginModal(false);
    setShowPostModal(true);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setShowPostModal(false);
  };

  const handlePublishArtwork = async (e) => {
    e.preventDefault();
    if (!session || !newArt.file) return;

    setUploading(true);
    try {
      const imageUrl = await uploadToCloudinary(newArt.file);

      const { error } = await supabase.from('artworks').insert({
        category: newArt.category,
        image_url: imageUrl,
        client: newArt.client.trim(),
        title_sw: newArt.title.trim(),
        title_en: newArt.title.trim(),
        description_sw: newArt.description.trim(),
        description_en: newArt.description.trim(),
        deliverables_sw: newArt.deliverables.trim() || newArt.category,
        deliverables_en: newArt.deliverables.trim() || newArt.category
      });

      if (error) throw error;

      await refreshArtworks();
      setNewArt({
        title: '',
        client: '',
        category: 'Branding & Logos',
        description: '',
        deliverables: '',
        file: null
      });
      setShowPostModal(false);
    } catch (err) {
      alert(err.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteArtwork = async (item) => {
    if (!session || typeof item.id === 'string') return;
    const confirmed = window.confirm(
      lang === 'sw' ? 'Futa kazi hii kabisa?' : 'Delete this artwork permanently?'
    );
    if (!confirmed) return;

    const { error } = await supabase.from('artworks').delete().eq('id', item.id);
    if (!error) {
      setActiveProject(null);
      await refreshArtworks();
    }
  };

  const filteredArtworks =
    selectedCategory === 'All'
      ? artworks
      : artworks.filter((item) => item.category === selectedCategory);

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
    <div ref={rootRef}>
      <nav className="navbar" aria-label="Primary Navigation">
        <div className="nav-container">
          <a href="#" className="brand-logo">
            <img src="./images/logo.png" alt="REFO GRAPHICS" />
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
              <a href="#order" onClick={() => setOrderMode('design')}>
                {t.navDesign}
              </a>
              <a href="#order" onClick={() => setOrderMode('print')}>
                {t.navPrint}
              </a>
            </div>

            <button
              type="button"
              className="icon-toggle"
              onClick={() => setLang(lang === 'en' ? 'sw' : 'en')}
              title="Switch Language / Badili Lugha"
              aria-label="Switch Language"
            >
              <Globe size={15} /> {lang === 'en' ? 'SW' : 'EN'}
            </button>

            <button
              type="button"
              className="icon-toggle"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              title="Toggle Light/Dark Mode"
              aria-label="Toggle Light or Dark Mode"
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>

            <a href="#order" className="btn-primary">
              {t.navCta} <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </nav>

      <header className="hero hero-animate">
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

      <div className="process-strip reveal">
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

      <section id="work" className="section reveal">
        <div className="section-header">
          <span className="section-tag">{t.workTag}</span>
          <h2 className="section-title">{t.workTitle}</h2>
          <p className="section-subtitle">{t.workSub}</p>
        </div>

        <div className="portfolio-toolbar">
          <div className="filter-bar" role="group" aria-label="Portfolio Categories">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn-secondary" onClick={handleAdminButtonClick}>
              {session ? <PlusCircle size={17} /> : <Lock size={16} />} {t.btnAdminPost}
            </button>
            {session && (
              <button type="button" className="icon-toggle" onClick={handleLogout}>
                <LogOut size={15} /> {t.btnLogout}
              </button>
            )}
          </div>
        </div>

        {loadingArtworks ? (
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>{t.loadingArt}</p>
        ) : (
          <div className="portfolio-grid">
            {filteredArtworks.map((project) => (
              <article
                key={project.id}
                className="project-card"
                onClick={() => setActiveProject(project)}
              >
                <img
                  src={project.image_url}
                  alt={lang === 'sw' ? project.title_sw : project.title_en}
                  className="project-thumb"
                  loading="lazy"
                />
                <div className="project-info">
                  <span className="project-category">{project.category}</span>
                  <h3 className="project-title">
                    {lang === 'sw' ? project.title_sw : project.title_en}
                  </h3>
                  <p className="project-desc">
                    {lang === 'sw' ? project.description_sw : project.description_en}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section id="order" className="section reveal">
        <div className="section-header">
          <span className="section-tag">{t.orderTag}</span>
          <h2 className="section-title">{t.orderTitle}</h2>
          <p className="section-subtitle">{t.orderSub}</p>
        </div>

        <div className="order-tabs" role="tablist" aria-label="Order Department">
          <button
            type="button"
            role="tab"
            aria-selected={orderMode === 'design'}
            className={`order-tab-btn ${orderMode === 'design' ? 'active-design' : ''}`}
            onClick={() => setOrderMode('design')}
          >
            <PenTool size={18} /> {t.tabDesign}
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={orderMode === 'print'}
            className={`order-tab-btn ${orderMode === 'print' ? 'active-print' : ''}`}
            onClick={() => setOrderMode('print')}
          >
            <Printer size={18} /> {t.tabPrint}
          </button>
        </div>

        {orderMode === 'design' ? (
          <form className="order-wrapper" onSubmit={submitDesignWhatsApp}>
            <div className="form-grid">
              <div className="form-group">
                <label>{t.dName}</label>
                <input
                  type="text"
                  required
                  className="form-control"
                  value={designOrder.name}
                  onChange={(e) => setDesignOrder({ ...designOrder, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>{t.dBusiness}</label>
                <input
                  type="text"
                  className="form-control"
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
                  <option value="Urgent (24 - 48 Hours)">Urgent (24 – 48 Hours)</option>
                  <option value="2 - 3 Days">2 – 3 Days</option>
                  <option value="Within 1 Week">Within 1 Week</option>
                </select>
              </div>

              <div className="form-group full-width">
                <label>{t.dHasContent}</label>
                <select
                  className="form-control"
                  value={designOrder.hasContent}
                  onChange={(e) => setDesignOrder({ ...designOrder, hasContent: e.target.value })}
                >
                  <option value="Yes, text & photos ready">
                    {lang === 'sw' ? 'Ndiyo, nina maneno na picha tayari' : 'Yes, I have text & photos ready'}
                  </option>
                  <option value="Need help writing copy/slogan">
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
          <form className="order-wrapper print-mode" onSubmit={submitPrintWhatsApp}>
            <div className="form-grid">
              <div className="form-group">
                <label>{t.pName}</label>
                <input
                  type="text"
                  required
                  className="form-control"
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
                  value={printOrder.quantity}
                  onChange={(e) => setPrintOrder({ ...printOrder, quantity: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>{t.pSize}</label>
                <input
                  type="text"
                  className="form-control"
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
                  <option value="Print-Ready Design File">
                    {lang === 'sw' ? 'Ninayo Design Tayari (Print-Ready)' : 'I already have a Print-Ready Design'}
                  </option>
                  <option value="Need REFO GRAPHICS to design first">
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

      <section className="section reveal">
        <div className="section-header">
          <span className="section-tag">{t.testimonialsTag}</span>
          <h2 className="section-title">{t.testimonialsTitle}</h2>
        </div>

        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div style={{ color: '#f59e0b', marginBottom: '0.5rem' }}>
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={16} fill="#f59e0b" style={{ display: 'inline' }} />
              ))}
            </div>
            <p className="project-desc" style={{ marginBottom: '0.85rem' }}>
              {lang === 'sw'
                ? '“REFO GRAPHICS walitubunia logo na vifungashio vya PawaLishe kwa ubora wa hali ya juu.”'
                : '“REFO GRAPHICS crafted the PawaLishe logo and packaging with outstanding precision.”'}
            </p>
            <strong>Gozibert Paul — PawaLishe</strong>
          </div>

          <div className="testimonial-card">
            <div style={{ color: '#f59e0b', marginBottom: '0.5rem' }}>
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={16} fill="#f59e0b" style={{ display: 'inline' }} />
              ))}
            </div>
            <p className="project-desc" style={{ marginBottom: '0.85rem' }}>
              {lang === 'sw'
                ? '“Mabango ya matangazo ya duka letu yalitoka vizuri na kwa wakati.”'
                : '“Our promotional shop posters came out sharp and right on schedule.”'}
            </p>
            <strong>Agnes — Agnes Shop</strong>
          </div>
        </div>
      </section>

      {activeProject && (
        <div className="modal-backdrop" onClick={() => setActiveProject(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setActiveProject(null)}>
              <X size={18} />
            </button>
            <img
              src={activeProject.image_url}
              alt={lang === 'sw' ? activeProject.title_sw : activeProject.title_en}
              className="modal-img"
            />
            <div className="modal-body">
              <span className="project-category">{activeProject.category}</span>
              <h3 style={{ fontSize: '1.45rem', margin: '0.25rem 0 0.75rem' }}>
                {lang === 'sw' ? activeProject.title_sw : activeProject.title_en}
              </h3>
              <p className="project-desc" style={{ marginBottom: '1rem' }}>
                {lang === 'sw' ? activeProject.description_sw : activeProject.description_en}
              </p>
              <p style={{ fontSize: '0.9rem', marginBottom: '1.4rem' }}>
                <strong>{t.clientLabel}</strong> {activeProject.client} <br />
                <strong>{t.deliverablesLabel}</strong>{' '}
                {lang === 'sw' ? activeProject.deliverables_sw : activeProject.deliverables_en}
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    setActiveProject(null);
                    setOrderMode('design');
                    document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {t.orderSimilar} <ArrowRight size={16} />
                </button>
                {session && typeof activeProject.id !== 'string' && (
                  <button type="button" className="btn-secondary" onClick={() => handleDeleteArtwork(activeProject)}>
                    <Trash2 size={16} /> Delete
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {showLoginModal && (
        <div className="modal-backdrop" onClick={() => setShowLoginModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setShowLoginModal(false)}>
              <X size={18} />
            </button>
            <form className="modal-body" onSubmit={handleLoginSubmit}>
              <h3 style={{ marginBottom: '1rem' }}>{t.loginTitle}</h3>
              {authError && (
                <p style={{ color: 'var(--brand-red)', fontSize: '0.88rem', marginBottom: '0.9rem' }}>
                  {authError}
                </p>
              )}
              <div className="form-group">
                <label>{t.emailLabel}</label>
                <input
                  type="email"
                  required
                  className="form-control"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>{t.passwordLabel}</label>
                <input
                  type="password"
                  required
                  className="form-control"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                />
              </div>
              <button
                type="submit"
                disabled={authLoading}
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                {authLoading ? t.uploadingBtn : t.loginBtn}
              </button>
            </form>
          </div>
        </div>
      )}

      {showPostModal && session && (
        <div className="modal-backdrop" onClick={() => setShowPostModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setShowPostModal(false)}>
              <X size={18} />
            </button>
            <form className="modal-body" onSubmit={handlePublishArtwork}>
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
                  onChange={(e) => setNewArt({ ...newArt, file: e.target.files?.[0] || null })}
                />
              </div>

              <div className="form-group">
                <label>{t.postDeliverablesLabel}</label>
                <input
                  type="text"
                  className="form-control"
                  value={newArt.deliverables}
                  onChange={(e) => setNewArt({ ...newArt, deliverables: e.target.value })}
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

              <button
                type="submit"
                disabled={uploading}
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                {uploading ? t.uploadingBtn : t.postSaveBtn}
              </button>
            </form>
          </div>
        </div>
      )}

      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noreferrer"
        className="floating-wa"
        title="Chat on WhatsApp"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={28} />
      </a>

      <footer className="footer">
        <p>
          &copy; {new Date().getFullYear()} <strong>{STUDIO_NAME}</strong> — {t.tagline}. {t.footerRights}
        </p>
      </footer>
    </div>
  );
}
