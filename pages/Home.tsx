import React, { useEffect, useState } from 'react';
import { Page, SiteContent } from '../types';
import { ArrowUpRight, ArrowDown } from 'lucide-react';

interface HomeProps {
  content: SiteContent;
  setPage: (page: Page) => void;
}

export const Home: React.FC<HomeProps> = ({ content, setPage }) => {
  const settings = content.heroSettings;
  const gallery = (content.galleryImages || []).filter(item => item?.url);
  const services = content.services || [];
  const candidates = [...new Set([content.heroImage, gallery[0]?.url, services[0]?.imageUrl, content.globalBackgroundImage].filter(Boolean))];
  const [imageIndex, setImageIndex] = useState(0);
  const firstImage = candidates[0];
  useEffect(() => { setImageIndex(0); }, [firstImage]);
  const heroImage = candidates[imageIndex];
  const number = (index: number) => String(index + 1).padStart(2, '0');
  const titleSize = settings?.titleFontSize || '24px';
  const subtitleSize = settings?.subtitleFontSize || '14px';
  const bodySize = content.globalTypography?.bodyTextSize || '16px';
  return (
    <div className="ely-home">
      <section className="ely-hero ely-wrap" aria-labelledby="ely-hero-title">
        <div className="ely-hero-top">
          <div className="ely-hero-kicker ely-reveal"><span>ART &amp; MATERIAL</span><span>藝術岩面・空間塗裝</span></div>
          <h1 id="ely-hero-title" className="ely-wordmark ely-reveal">{content.siteTitle || content.logoTitle}</h1>
          <div className="ely-hero-intro ely-reveal">
            <p className="ely-hero-subtitle" style={{fontSize: 'max(13px, ' + subtitleSize + ')', marginTop: settings?.subtitleVerticalOffset}}>{content.heroSubtitle}</p>
            <div>
              <p className="ely-hero-statement" style={{fontSize: 'clamp(16px, ' + titleSize + ', 40px)', marginTop: settings?.titleVerticalOffset}}>{content.heroTitle?.trim()}</p>
              <p className="ely-body ely-description" style={{fontSize: 'max(14px, ' + bodySize + ')'}}>{content.heroDescription}</p>
            </div>
          </div>
          <div className="ely-hero-actions" style={{marginTop: settings?.buttonVerticalOffset || '24px'}}>
            <button type="button" className="ely-link" onClick={() => setPage(Page.SERVICES)}>探索岩面 <ArrowUpRight size={17} aria-hidden="true"/></button>
            <a className="ely-scroll" href="#ely-collections">SCROLL TO EXPLORE <ArrowDown size={15} aria-hidden="true"/></a>
          </div>
        </div>
        <figure className="ely-hero-figure">
          <div className="ely-hero-photo">
            {heroImage && <img key={heroImage} src={heroImage} alt="ELY MURAL 藝術岩面作品" fetchPriority="high" decoding="async" onError={() => setImageIndex(i => i + 1)} style={{objectPosition: (settings?.imagePositionX || '50') + '% ' + (settings?.imagePositionY || '50') + '%', transform: 'scale(' + Math.max(1, (parseFloat(settings?.imageScale || '100') || 100) / 100) + ')'}}/>}
            {heroImage && <div className="ely-photo-overlay" style={{opacity: Math.min(1, Math.max(0, (parseFloat(settings?.overlayOpacity || '0') || 0) / 100))}}/>}
          </div>
          <figcaption className="ely-photo-caption"><span>ELY MURAL ART STUDIO</span><span>01 / MATERIAL STUDIES</span></figcaption>
        </figure>
      </section>

      <section id="ely-collections" className="ely-wrap ely-section">
        <div className="ely-section-heading">
          <div><div className="ely-eyebrow">01 / COLLECTIONS</div><h2 className="ely-display">Surfaces<span>.</span></h2></div>
          <div className="ely-section-aside"><p className="ely-body">藝術岩面系列</p><button type="button" className="ely-link" onClick={() => setPage(Page.SERVICES)}>完整服務 <ArrowUpRight size={17} aria-hidden="true"/></button></div>
        </div>
        <div className="ely-collections">
          {services.map((service, index) => (
            <button type="button" key={service.id} className="ely-collection" onClick={() => setPage(Page.SERVICES)}>
              <span className="ely-collection-photo"><img src={service.imageUrl} alt={service.title} loading="lazy" decoding="async"/></span>
              <span className="ely-collection-meta"><span className="ely-eyebrow">{number(index)} / MATERIAL</span><ArrowUpRight size={22} aria-hidden="true"/></span>
              <span className="ely-collection-title">{service.title}</span>
              <span className="ely-body ely-collection-copy">{service.description}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="ely-wrap ely-section ely-about">
        <div className="ely-about-copy">
          <div className="ely-eyebrow">02 / {content.philosophyTitle}</div>
          <h2 className="ely-display">Art in<br/>everyday life<span>.</span></h2>
          <p className="ely-body" style={{fontSize: 'max(15px, ' + bodySize + ')'}}>{content.aboutText}</p>
          <button type="button" className="ely-link" onClick={() => setPage(Page.SERVICES)}>了解工藝與流程 <ArrowUpRight size={17} aria-hidden="true"/></button>
        </div>
        {(gallery[1] || gallery[0]) && <figure className="ely-about-photo"><img src={(gallery[1] || gallery[0]).url} alt={(gallery[1] || gallery[0]).caption || '藝術岩面與空間細節'} loading="lazy" decoding="async"/><figcaption className="ely-photo-caption"><span>ART IN SPACE</span><span>02</span></figcaption></figure>}
      </section>

      {gallery.length > 0 && <section className="ely-wrap ely-section">
        <div className="ely-section-heading"><div><div className="ely-eyebrow">03 / PORTFOLIO</div><h2 className="ely-display">Selected works<span>.</span></h2></div><button type="button" className="ely-link" onClick={() => setPage(Page.GALLERY)}>瀏覽所有作品 <ArrowUpRight size={17} aria-hidden="true"/></button></div>
        <div className="ely-work-grid">
          {gallery.slice(0, 4).map((item, index) => <button type="button" key={item.url + index} className="ely-work" onClick={() => setPage(Page.GALLERY)}><span className="ely-work-photo"><img src={item.url} alt={item.caption || '藝術岩面作品 ' + number(index)} loading="lazy" decoding="async"/></span><span className="ely-photo-caption"><span>{item.caption || 'SELECTED WORK / ' + number(index)}</span><ArrowUpRight size={15} aria-hidden="true"/></span></button>)}
        </div>
      </section>}
    </div>
  );
};
