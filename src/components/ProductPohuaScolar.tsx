import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  ArrowRight, 
  ExternalLink, 
  Check, 
  Sliders, 
  Calendar, 
  Award, 
  Sparkles, 
  ChevronDown, 
  ChevronUp, 
  ShieldCheck, 
  Clock 
} from 'lucide-react';
import './ProductPohuaScolar.css';

const ProductPohuaScolar = () => {
  const { t } = useTranslation();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const [currentSlide, setCurrentSlide] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const mediaImages = [
    { src: "/assets/pohuascolar/screenshot1_login.png", caption: t('pohuascolar.slide_captions.0') },
    { src: "/assets/pohuascolar/screenshot2_dashboard.png", caption: t('pohuascolar.slide_captions.1') },
    { src: "/assets/pohuascolar/screenshot3_onboarding.png", caption: t('pohuascolar.slide_captions.2') },
    { src: "/assets/pohuascolar/screenshot4_attendance.png", caption: t('pohuascolar.slide_captions.3') },
    { src: "/assets/pohuascolar/screenshot5_grades.png", caption: t('pohuascolar.slide_captions.4') },
    { src: "/assets/pohuascolar/screenshot6_weights_activity.png", caption: t('pohuascolar.slide_captions.5') },
    { src: "/assets/pohuascolar/screenshot7_weights_eval.png", caption: t('pohuascolar.slide_captions.6') }
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      const next = currentSlide === mediaImages.length - 1 ? 0 : currentSlide + 1;
      if (carouselRef.current) {
        const slideWidth = carouselRef.current.children[0]?.clientWidth || carouselRef.current.offsetWidth * 0.75;
        carouselRef.current.scrollTo({
          left: next * slideWidth,
          behavior: 'smooth'
        });
      }
      setCurrentSlide(next);
    }, 5500);
    return () => clearTimeout(timer);
  }, [currentSlide, mediaImages.length]);

  const handleCarouselScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (!carouselRef.current) return;
    const scrollLeft = e.currentTarget.scrollLeft;
    const slideWidth = carouselRef.current.children[0]?.clientWidth || e.currentTarget.offsetWidth * 0.75;
    const newSlide = Math.round(scrollLeft / slideWidth);
    if (newSlide !== currentSlide && newSlide >= 0 && newSlide < mediaImages.length) {
      setCurrentSlide(newSlide);
    }
  };

  const scrollToSlide = (idx: number) => {
    setCurrentSlide(idx);
    if (carouselRef.current) {
      const slideWidth = carouselRef.current.children[0]?.clientWidth || carouselRef.current.offsetWidth * 0.75;
      carouselRef.current.scrollTo({
        left: idx * slideWidth,
        behavior: 'smooth'
      });
    }
  };

  const scrollToPricing = () => {
    const element = document.getElementById('pricing');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const features = [
    { title: t('pohuascolar.feat1_title'), desc: t('pohuascolar.feat1_desc'), icon: <Calendar size={32} /> },
    { title: t('pohuascolar.feat2_title'), desc: t('pohuascolar.feat2_desc'), icon: <Sliders size={32} /> },
    { title: t('pohuascolar.feat3_title'), desc: t('pohuascolar.feat3_desc'), icon: <Sparkles size={32} /> },
  ];

  const benefits = [
    { title: t('pohuascolar.benefit1_title'), desc: t('pohuascolar.benefit1_desc'), icon: <Clock size={32} /> },
    { title: t('pohuascolar.benefit2_title'), desc: t('pohuascolar.benefit2_desc'), icon: <Sparkles size={32} /> },
    { title: t('pohuascolar.benefit3_title'), desc: t('pohuascolar.benefit3_desc'), icon: <ShieldCheck size={32} /> },
  ];

  const includedPerks = [
    t('pohuascolar.plan_f1'),
    t('pohuascolar.plan_f2'),
    t('pohuascolar.plan_f3'),
    t('pohuascolar.plan_f4'),
    t('pohuascolar.plan_f5'),
    t('pohuascolar.plan_f6'),
    t('pohuascolar.plan_f7'),
    t('pohuascolar.plan_f8'),
  ];

  return (
    <div className="product-page-pohua">
      {/* Product Hero: Clean solid background, full viewport height, bare SVG logo & line-art school illustration */}
      <section className="pohua-hero-centered">
        <div className="pohua-hero-content animate-fade-in">
          {/* Category badge */}
          <span className="pohua-badge">{t('pohuascolar.badge')}</span>

          {/* Bare SVG Logo as centerpiece (No bounding box) */}
          <div className="pohua-hero-logo-wrapper">
            <h1 className="sr-only">PohuaScolar</h1>
            <img 
              src="/assets/pohuascolar/BigLogoPohuaScolar.svg" 
              alt="PohuaScolar" 
              className="pohua-hero-logo-svg" 
            />
          </div>

          <p className="pohua-hero-desc">
            {t('pohuascolar.description')}
          </p>

          <div className="pohua-actions-centered">
            <a 
              href={t('pohuascolar.platform_url')} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-pohua-primary"
            >
              {t('pohuascolar.cta_platform')} <ExternalLink size={20} />
            </a>
            <button 
              type="button" 
              onClick={scrollToPricing}
              className="btn btn-pohua-secondary"
            >
              {t('pohuascolar.cta_view_plans')} <ArrowRight size={20} />
            </button>
          </div>
        </div>

        {/* School Supplies Outline Line-Art Illustration (Restored, Refined & Elegantly Positioned) */}
        <div className="pohua-school-illustration-wrapper" aria-hidden="true">
          <svg 
            className="pohua-school-lineart"
            viewBox="0 0 1600 220" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYBottom meet"
          >
            {/* Horizon baseline */}
            <line x1="0" y1="210" x2="1600" y2="210" />

            {/* --- 1. Laptop (Left) --- */}
            <polygon points="110,195 140,75 290,75 260,195" />
            <polygon points="122,185 148,88 280,88 252,185" />
            <line x1="158" y1="108" x2="225" y2="108" />
            <line x1="158" y1="126" x2="265" y2="126" />
            <line x1="158" y1="144" x2="245" y2="144" />
            <line x1="158" y1="162" x2="210" y2="162" />
            <polygon points="80,210 110,195 260,195 290,210" />
            <line x1="160" y1="204" x2="210" y2="204" />

            {/* --- 2. Graduation Cap (Mortarboard) --- */}
            <polygon points="395,95 485,132 395,168 305,132" />
            <path d="M 340 148 C 340 192, 450 192, 450 148" />
            <line x1="395" y1="168" x2="395" y2="195" />
            <circle cx="395" cy="132" r="4.5" />
            <path d="M 395 132 Q 460 142 465 180" />
            <polygon points="458,180 472,180 475,206 455,206" />

            {/* --- 3. Open Book --- */}
            <path d="M 510 200 C 538 178, 574 182, 585 190 L 585 130 C 574 122, 538 118, 510 140 Z" />
            <path d="M 660 200 C 632 178, 596 182, 585 190 L 585 130 C 596 122, 632 118, 660 140 Z" />
            <path d="M 585 190 L 585 210" />
            <path d="M 585 130 Q 572 160 580 188" />
            <line x1="524" y1="150" x2="568" y2="145" />
            <line x1="524" y1="165" x2="568" y2="160" />
            <line x1="524" y1="180" x2="565" y2="175" />
            <line x1="602" y1="145" x2="646" y2="150" />
            <line x1="602" y1="160" x2="646" y2="165" />
            <line x1="602" y1="175" x2="646" y2="180" />

            {/* --- 4. School Backpack --- */}
            <path d="M 740 68 C 740 45, 780 45, 780 68" />
            <path d="M 700 210 L 700 115 C 700 62, 820 62, 820 115 L 820 210" />
            <path d="M 715 110 C 735 90, 785 90, 805 110" />
            <path d="M 715 210 L 715 145 C 715 132, 805 132, 805 145 L 805 210" />
            <line x1="725" y1="150" x2="795" y2="150" />
            <circle cx="750" cy="150" r="3" />
            <line x1="750" y1="153" x2="750" y2="162" />
            <path d="M 700 155 C 686 155, 686 202, 700 207" />
            <path d="M 820 155 C 834 155, 834 202, 820 207" />

            {/* --- 5. Spiral Notebook --- */}
            <rect x="875" y="80" width="92" height="130" rx="4" />
            <path d="M 870 92 C 862 92, 862 100, 876 100" />
            <path d="M 870 112 C 862 112, 862 120, 876 120" />
            <path d="M 870 132 C 862 132, 862 140, 876 140" />
            <path d="M 870 152 C 862 152, 862 160, 876 160" />
            <path d="M 870 172 C 862 172, 862 180, 876 180" />
            <path d="M 870 192 C 862 192, 862 200, 876 200" />
            <line x1="895" y1="112" x2="948" y2="112" />
            <line x1="895" y1="132" x2="948" y2="132" />
            <line x1="895" y1="152" x2="948" y2="152" />
            <line x1="895" y1="172" x2="940" y2="172" />

            {/* --- 6. Pencil Pot & Tools --- */}
            <polygon points="1015,135 1075,135 1065,210 1025,210" />
            <line x1="1018" y1="148" x2="1072" y2="148" />
            <polygon points="1025,80 1040,80 1040,135 1025,135" />
            <line x1="1025" y1="90" x2="1033" y2="90" />
            <line x1="1025" y1="100" x2="1030" y2="100" />
            <line x1="1025" y1="110" x2="1033" y2="110" />
            <line x1="1025" y1="120" x2="1030" y2="120" />
            <polygon points="1045,70 1056,70 1056,135 1045,135" />
            <polygon points="1045,70 1056,70 1050,50" />
            <polygon points="1048,58 1053,58 1050,50" />
            <polygon points="1062,135 1080,78 1089,81 1071,135" />
            <path d="M 1080 78 L 1084 66 L 1092 69 L 1089 81 Z" />

            {/* --- 7. Desk Globe --- */}
            <ellipse cx="1195" cy="210" rx="38" ry="8" />
            <path d="M 1195 202 L 1195 180" />
            <path d="M 1195 180 C 1125 180, 1125 78, 1195 78" />
            <line x1="1195" y1="72" x2="1195" y2="84" />
            <line x1="1195" y1="174" x2="1195" y2="186" />
            <circle cx="1200" cy="130" r="46" />
            <ellipse cx="1200" cy="130" rx="46" ry="16" />
            <ellipse cx="1200" cy="130" rx="17" ry="46" />
            <line x1="1200" y1="84" x2="1200" y2="176" />

            {/* --- 8. Calculator & Scissors --- */}
            <rect x="1305" y="105" width="70" height="105" rx="6" />
            <rect x="1316" y="116" width="48" height="20" rx="2" />
            <line x1="1322" y1="126" x2="1356" y2="126" />
            <circle cx="1324" cy="150" r="3.5" />
            <circle cx="1340" cy="150" r="3.5" />
            <circle cx="1356" cy="150" r="3.5" />
            <circle cx="1324" cy="168" r="3.5" />
            <circle cx="1340" cy="168" r="3.5" />
            <circle cx="1356" cy="168" r="3.5" />
            <circle cx="1324" cy="186" r="3.5" />
            <circle cx="1340" cy="186" r="3.5" />
            <circle cx="1356" cy="186" r="3.5" />
            <ellipse cx="1402" cy="198" rx="9" ry="13" transform="rotate(-20 1402 198)" />
            <ellipse cx="1420" cy="194" rx="9" ry="13" transform="rotate(20 1420 194)" />
            <line x1="1402" y1="186" x2="1424" y2="120" />
            <line x1="1420" y1="182" x2="1392" y2="125" />
            <circle cx="1409" cy="154" r="2.5" />

            {/* --- Floating Doodles --- */}
            <polygon points="210,40 213,47 220,47 214,52 216,59 210,54 204,59 206,52 200,47 207,47" />
            <polygon points="480,48 483,55 490,55 484,60 486,67 480,62 474,67 476,60 470,55 477,55" />
            <polygon points="760,32 763,39 770,39 764,44 766,51 760,46 754,51 756,44 750,39 757,39" />
            <polygon points="960,42 963,49 970,49 964,54 966,61 960,56 954,61 956,54 950,49 957,49" />
            <polygon points="1280,42 1283,49 1290,49 1284,54 1286,61 1280,56 1274,61 1276,54 1270,49 1277,49" />
            <polygon points="1460,55 1463,62 1470,62 1464,67 1466,74 1460,69 1454,74 1456,67 1450,62 1457,62" />
          </svg>
        </div>
      </section>

      {/* Media Showcase: Carousel of real app screens */}
      <section className="pohua-media-showcase">
        <div className="pohua-carousel-container">
          <div className="pohua-carousel-header">
            <span className="pohua-badge">{t('pohuascolar.showcase_badge')}</span>
            <h2 className="section-title pohua-gradient-text">{t('pohuascolar.showcase_title')}</h2>
            <p className="section-subtitle">{t('pohuascolar.showcase_subtitle')}</p>
          </div>

          <div 
            className="pohua-carousel" 
            ref={carouselRef}
            onScroll={handleCarouselScroll}
          >
            {mediaImages.map((item, idx) => (
              <div 
                key={idx} 
                className={`pohua-slide-wrapper ${idx === currentSlide ? 'active-slide' : 'inactive-slide'}`}
                onClick={() => scrollToSlide(idx)}
                style={{ cursor: 'pointer' }}
              >
                <img 
                  src={item.src} 
                  alt={item.caption} 
                  className="pohua-carousel-img"
                />
                <div className="pohua-slide-caption">
                  {item.caption}
                </div>
              </div>
            ))}
          </div>

          <div className="pohua-carousel-dots">
            {mediaImages.map((_, idx) => (
              <button 
                key={idx} 
                className={`pohua-carousel-dot ${currentSlide === idx ? 'active' : ''}`}
                onClick={() => scrollToSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Features & Key Objectives Section (Unified AROS PACS Card Grid) */}
      <section className="pohua-features-section">
        <div className="container">
          <div className="pohua-section-header">
            <h2 className="section-title pohua-gradient-text">{t('pohuascolar.features_title')}</h2>
            <p className="section-subtitle">
              {t('pohuascolar.features_intro')}
            </p>
          </div>

          <div className="pohua-cards-grid">
            {features.map((feature, index) => (
              <div key={index} className="pohua-card glass-panel">
                <div className="pohua-card-icon-wrapper">
                  {feature.icon}
                </div>
                <div className="pohua-card-content">
                  <h3 className="pohua-card-title">{feature.title}</h3>
                  <p className="pohua-card-desc">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Spotlight Deep-Dive: Flexible Weighting (Flex) */}
      <section className="pohua-spotlight-section">
        <div className="pohua-spotlight-flex">
          <div className="pohua-spotlight-text-col">
            <span className="pohua-badge">{t('pohuascolar.highlight_badge')}</span>
            <h2 className="section-title pohua-gradient-text" style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', marginBottom: '1.25rem' }}>
              {t('pohuascolar.highlight_title')}
            </h2>
            <p className="lead-text" style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.7' }}>
              {t('pohuascolar.highlight_desc')}
            </p>

            <div className="pohua-spotlight-item glass-panel">
              <div className="pohua-spotlight-icon"><Sliders size={26} /></div>
              <div className="pohua-spotlight-item-text">
                <h4>{t('pohuascolar.highlight_point1_title')}</h4>
                <p>{t('pohuascolar.highlight_point1_desc')}</p>
              </div>
            </div>

            <div className="pohua-spotlight-item glass-panel">
              <div className="pohua-spotlight-icon"><Award size={26} /></div>
              <div className="pohua-spotlight-item-text">
                <h4>{t('pohuascolar.highlight_point2_title')}</h4>
                <p>{t('pohuascolar.highlight_point2_desc')}</p>
              </div>
            </div>

            <div style={{ marginTop: '1.5rem' }}>
              <a 
                href={t('pohuascolar.platform_url')} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-pohua-primary"
              >
                {t('pohuascolar.cta_platform')} <ExternalLink size={18} />
              </a>
            </div>
          </div>

          <div className="pohua-spotlight-image-col">
            <div className="pohua-spotlight-frame">
              <img 
                src="/assets/pohuascolar/screenshot7_weights_eval.png" 
                alt="Ponderación de Evaluaciones PohuaScolar" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section (Pure Flex & Centered) */}
      <section id="pricing" className="pohua-pricing-section">
        <div className="pohua-pricing-wrapper">
          <div className="pohua-section-header">
            <h2 className="section-title pohua-gradient-text" style={{ fontSize: 'clamp(2.2rem, 4vw, 2.75rem)' }}>
              {t('pohuascolar.pricing_title')}
            </h2>
            <p className="section-subtitle">
              {t('pohuascolar.pricing_subtitle')}
            </p>
          </div>

          {/* 1 Month Free Trial Banner */}
          <div className="pohua-trial-banner">
            <span className="pohua-trial-banner-badge">{t('pohuascolar.trial_badge')}</span>
            <h3>{t('pohuascolar.trial_banner_title')}</h3>
            <p>{t('pohuascolar.trial_banner_desc')}</p>
          </div>

          {/* Pricing Cards Flex Container in Mexican Pesos (MXN) */}
          <div className="pohua-pricing-flex">
            {/* Monthly Plan */}
            <div className="pohua-pricing-card glass-panel">
              <h3 className="pohua-card-plan-title">{t('pohuascolar.plan_monthly_title')}</h3>
              <div className="pohua-price-wrapper">
                <span className="pohua-price-amount">{t('pohuascolar.plan_monthly_price')}</span>
                <span className="pohua-price-period">{t('pohuascolar.plan_monthly_period')}</span>
              </div>
              <p className="pohua-card-desc">{t('pohuascolar.plan_monthly_desc')}</p>
              
              <a 
                href={t('pohuascolar.platform_url')} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-pohua-secondary pohua-card-cta"
              >
                {t('pohuascolar.plan_monthly_cta')} <ExternalLink size={18} />
              </a>
            </div>

            {/* Quarterly Plan (Highlighted) */}
            <div className="pohua-pricing-card highlighted glass-panel">
              <div className="pohua-popular-tag">{t('pohuascolar.plan_quarterly_badge')}</div>
              <h3 className="pohua-card-plan-title">{t('pohuascolar.plan_quarterly_title')}</h3>
              <div className="pohua-price-wrapper">
                <span className="pohua-price-amount">{t('pohuascolar.plan_quarterly_price')}</span>
                <span className="pohua-price-period">{t('pohuascolar.plan_quarterly_period')}</span>
              </div>
              <span className="pohua-price-subtext">{t('pohuascolar.plan_quarterly_sub')}</span>
              <p className="pohua-card-desc">{t('pohuascolar.plan_quarterly_desc')}</p>
              
              <a 
                href={t('pohuascolar.platform_url')} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-pohua-primary pohua-card-cta"
              >
                {t('pohuascolar.plan_quarterly_cta')} <ExternalLink size={18} />
              </a>
            </div>
          </div>

          {/* Included Features Box */}
          <div className="pohua-features-included-box glass-panel">
            <h4 className="pohua-features-included-title">{t('pohuascolar.plans_features_title')}</h4>
            <div className="pohua-features-included-list">
              {includedPerks.map((perk, idx) => (
                <div key={idx} className="pohua-feature-line">
                  <Check size={18} />
                  <span>{perk}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pohua-pricing-disclaimer">
            {t('pohuascolar.pricing_disclaimer')}
          </div>
          <div className="pohua-platform-link-note">
            Link: <a href="https://www.pohuascolar.com" target="_blank" rel="noopener noreferrer">www.pohuascolar.com</a>
          </div>
        </div>
      </section>

      {/* Why Teachers Choose PohuaScolar (Unified AROS PACS Card Grid) */}
      <section className="pohua-benefits-section">
        <div className="container">
          <div className="pohua-section-header">
            <h2 className="section-title pohua-gradient-text">{t('pohuascolar.benefits_title')}</h2>
          </div>

          <div className="pohua-cards-grid">
            {benefits.map((benefit, index) => (
              <div key={index} className="pohua-card glass-panel">
                <div className="pohua-card-icon-wrapper">
                  {benefit.icon}
                </div>
                <div className="pohua-card-content">
                  <h3 className="pohua-card-title">{benefit.title}</h3>
                  <p className="pohua-card-desc">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section (Exact Match to AROS PACS) */}
      <section className="pohua-faq-section">
        <div className="container">
          <div className="section-header text-center mb-xl">
            <h2 className="section-title pohua-gradient-text">{t('pohuascolar.faq_title')}</h2>
          </div>
          <div className="faq-container">
            {[1, 2, 3, 4].map((num, idx) => (
              <div 
                key={idx} 
                className={`faq-item glass-panel ${openFaq === idx ? 'open' : ''}`}
                onClick={() => toggleFaq(idx)}
              >
                <div className="faq-question">
                  <h4>{t(`pohuascolar.faq${num}_q`)}</h4>
                  {openFaq === idx ? <ChevronUp size={20} className="faq-icon" /> : <ChevronDown size={20} className="faq-icon" />}
                </div>
                <div className="faq-answer">
                  <p>{t(`pohuascolar.faq${num}_a`)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Massive CTA Section (Flex) */}
      <section className="pohua-cta-section text-center">
        <div className="pohua-cta-wrapper">
          <h2 className="section-title pohua-gradient-text" style={{ fontSize: 'clamp(2.4rem, 4.5vw, 3.8rem)', marginBottom: '1.25rem' }}>
            {t('pohuascolar.cta_massive_title')}
          </h2>
          <p className="lead-text" style={{ maxWidth: '750px', margin: '0 auto 2.5rem auto', color: 'var(--text-secondary)' }}>
            {t('pohuascolar.cta_massive_subtitle')}
          </p>
          <a 
            href={t('pohuascolar.platform_url')} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-pohua-primary btn-large"
          >
            {t('pohuascolar.cta_massive_button')} <ExternalLink size={20} />
          </a>
        </div>
      </section>
    </div>
  );
};

export default ProductPohuaScolar;
