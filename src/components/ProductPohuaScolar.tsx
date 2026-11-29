import { useState } from 'react';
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
import ProductAsciiBg from './ProductAsciiBg';
import ProductShowcaseCarousel from './ProductShowcaseCarousel';
import './ProductPohuaScolar.css';

const ProductPohuaScolar = () => {
  const { t } = useTranslation();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const mediaSlides = [
    { src: "/assets/pohuascolar/screenshot1_login.png", alt: t('pohuascolar.slide_captions.0'), caption: t('pohuascolar.slide_captions.0') },
    { src: "/assets/pohuascolar/screenshot2_dashboard.png", alt: t('pohuascolar.slide_captions.1'), caption: t('pohuascolar.slide_captions.1') },
    { src: "/assets/pohuascolar/screenshot3_onboarding.png", alt: t('pohuascolar.slide_captions.2'), caption: t('pohuascolar.slide_captions.2') },
    { src: "/assets/pohuascolar/screenshot4_attendance.png", alt: t('pohuascolar.slide_captions.3'), caption: t('pohuascolar.slide_captions.3') },
    { src: "/assets/pohuascolar/screenshot5_grades.png", alt: t('pohuascolar.slide_captions.4'), caption: t('pohuascolar.slide_captions.4') },
    { src: "/assets/pohuascolar/screenshot6_weights_activity.png", alt: t('pohuascolar.slide_captions.5'), caption: t('pohuascolar.slide_captions.5') },
    { src: "/assets/pohuascolar/screenshot7_weights_eval.png", alt: t('pohuascolar.slide_captions.6'), caption: t('pohuascolar.slide_captions.6') },
  ];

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
      {/* Product Hero: Unified architectural grid with AROS PACS, bare SVG logo & line-art school illustration */}
      <section className="pohua-hero-centered">
        <div className="container text-center">
          <div className="hero-centered-content pohua-hero-content animate-fade-in">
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
                className="btn btn-pohua-primary btn-large"
              >
                {t('pohuascolar.cta_platform')} <ExternalLink size={20} />
              </a>
              <button 
                type="button" 
                onClick={scrollToPricing}
                className="btn btn-pohua-secondary btn-large"
              >
                {t('pohuascolar.cta_view_plans')} <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive School Supplies ASCII Art */}
        <ProductAsciiBg variant="pohua" />
      </section>

      {/* Media Showcase: 3D Perspective Carousel */}
      <ProductShowcaseCarousel
        accent="pohua"
        slides={mediaSlides}
        header={{
          badge: t('pohuascolar.showcase_badge'),
          title: t('pohuascolar.showcase_title'),
          subtitle: t('pohuascolar.showcase_subtitle'),
        }}
      />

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

      {/* Spotlight Deep-Dive: Flexible Weighting (Unified Grid with AROS PACS Portal) */}
      <section className="pohua-spotlight-section">
        <div className="container">
          <div className="pohua-spotlight-layout">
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
        </div>
      </section>

      {/* Pricing Section (Unified Container & Clean Architectural Styling) */}
      <section id="pricing" className="pohua-pricing-section">
        <div className="container">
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

            {/* Quadrimestral (4-Month) Plan */}
            <div className="pohua-pricing-card glass-panel">
              <h3 className="pohua-card-plan-title">{t('pohuascolar.plan_quadrimestral_title')}</h3>
              <div className="pohua-price-wrapper">
                <span className="pohua-price-amount">{t('pohuascolar.plan_quadrimestral_price')}</span>
                <span className="pohua-price-period">{t('pohuascolar.plan_quadrimestral_period')}</span>
              </div>
              <span className="pohua-price-subtext">{t('pohuascolar.plan_quadrimestral_sub')}</span>
              <p className="pohua-card-desc">{t('pohuascolar.plan_quadrimestral_desc')}</p>

              <a
                href={t('pohuascolar.platform_url')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-pohua-secondary pohua-card-cta"
              >
                {t('pohuascolar.plan_quadrimestral_cta')} <ExternalLink size={18} />
              </a>
            </div>

            {/* Semestral (6-Month) Plan (Highlighted) */}
            <div className="pohua-pricing-card highlighted glass-panel">
              <div className="pohua-popular-tag">{t('pohuascolar.plan_semestral_badge')}</div>
              <h3 className="pohua-card-plan-title">{t('pohuascolar.plan_semestral_title')}</h3>
              <div className="pohua-price-wrapper">
                <span className="pohua-price-amount">{t('pohuascolar.plan_semestral_price')}</span>
                <span className="pohua-price-period">{t('pohuascolar.plan_semestral_period')}</span>
              </div>
              <span className="pohua-price-subtext">{t('pohuascolar.plan_semestral_sub')}</span>
              <p className="pohua-card-desc">{t('pohuascolar.plan_semestral_desc')}</p>

              <a
                href={t('pohuascolar.platform_url')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-pohua-primary pohua-card-cta"
              >
                {t('pohuascolar.plan_semestral_cta')} <ExternalLink size={18} />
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

      {/* Massive CTA Section (Exact Match to AROS PACS) */}
      <section className="pohua-cta-section">
        <div className="container text-center">
          <h2 className="massive-title pohua-gradient-text mb-md">
            {t('pohuascolar.cta_massive_title')}
          </h2>
          <p className="lead-text mb-lg" style={{ maxWidth: '750px', margin: '0 auto var(--space-lg) auto', color: 'var(--text-secondary)' }}>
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
