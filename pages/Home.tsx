import React, { useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useStudioMotion } from '../components/StudioMotion';
import { SiteContent } from '../types';

interface HomeProps { content: SiteContent }
const serial = (index: number) => String(index + 1).padStart(2, '0');

export function Home({ content }: HomeProps) {
  const services = content.services || [];
  const gallery = (content.galleryImages || []).filter(image => image?.url);
  const slides = [
    ...(content.heroImage ? [{ image: content.heroImage, caption: content.siteTitle }] : []),
    ...[...services.slice(1, 2), ...services.slice(0, 1), ...services.slice(2)]
      .filter(item => item.imageUrl).map(item => ({ image: item.imageUrl, caption: item.title })),
  ];
  if (!slides.length) slides.push(...gallery.map(item => ({ image: item.url, caption: item.caption || '空間作品' })));
  const home = useStudioMotion();
  const [{slide, previous, direction}, setFrame] = useState({slide:0, previous:-1, direction:1});
  const touchStart = useRef<{x:number; y:number} | null>(null);
  const swiped = useRef(false);
  const active = slides[slide % (slides.length || 1)];
  const step = (by: number) => setFrame(frame => ({slide:(frame.slide + by + slides.length) % slides.length, previous:frame.slide, direction:by}));
  const brand = (content.siteTitle || content.logoTitle).trim().split(/\s+/);
  const aboutImage = gallery[4] || gallery[0];
  const settings = content.heroSettings;
  return (
    <div className="atelier" ref={home}>
      <section className="cover ely-wrap" aria-labelledby="cover-title">
        <div className="cover-intro">
          <p className="overline"><i/> 伊萊藝術空間製造所</p>
          <h1 id="cover-title" className="cover-type" aria-label={content.siteTitle || content.logoTitle}>{brand[0]}{' '}<span>{brand.slice(1).join(' ')}</span></h1>
          <p className="cover-cn">藝術岩面・手工塗裝</p>
          <p className="cover-copy" style={{fontSize: settings?.subtitleFontSize}}>{content.heroSubtitle}</p>
          <a className="studio-link" href="#materials" onClick={e => { e.preventDefault(); document.getElementById('materials')?.scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'}); }}>探索岩面系列 <ArrowDown size={16}/></a>
        </div>
        {active && <figure className="cover-frame">
          <div className="cover-image" data-workshop-view={!content.heroImage && active.image === services[1]?.imageUrl ? "monet" : undefined}>
            {slides[previous] && <img className="previous-plate" src={slides[previous].image} alt="" aria-hidden="true"/>}
            <div className="cover-plate" key={active.image} data-direction={direction} data-changing={previous >= 0}>
            <img onLoad={event => { event.currentTarget.parentElement!.dataset.loaded = ''; }} src={active.image} alt={active.caption} fetchPriority="high" style={{objectPosition: (settings?.imagePositionX || '50') + '% ' + (settings?.imagePositionY || '50') + '%',transform: 'scale(' + Math.max(1, Number(settings?.imageScale || 100)/100) + ')'}}/>
            </div>
            {slides.length > 1 && <button type="button" className="cover-step" aria-label="查看下一張工藝照片" data-photo-action="" data-arrow-cursor=""
              onTouchStart={event => { swiped.current = false; touchStart.current = {x:event.touches[0].clientX, y:event.touches[0].clientY}; }}
              onTouchCancel={() => { touchStart.current = null; }}
              onTouchEnd={event => {
                if (!touchStart.current) return;
                const dx = event.changedTouches[0].clientX - touchStart.current.x;
                const dy = event.changedTouches[0].clientY - touchStart.current.y;
                touchStart.current = null;
                if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
                  swiped.current = true;
                  step(dx < 0 ? 1 : -1);
                }
              }}
              onClick={event => { if (!swiped.current || event.detail === 0) step(1); swiped.current = false; }}
              onPointerDown={event => { if (event.pointerType !== 'touch') swiped.current = false; }}
            />}
            {!!Number(settings?.overlayOpacity) && <span className="cover-overlay" style={{opacity: Number(settings.overlayOpacity)/100}}/>}
          </div>
          <figcaption className="cover-caption"><div aria-live="polite"><small>ATELIER VIEW</small><span>{active.caption}</span></div>
          {slides.length > 1 && <div className="slide-controls"><button onClick={() => step(-1)} aria-label="上一張工藝照片"><ChevronLeft size={16}/></button><span>{serial(slide)} / {serial(slides.length-1)}</span><button onClick={() => step(1)} aria-label="下一張工藝照片"><ChevronRight size={16}/></button></div>}</figcaption>
        </figure>}
      </section>
      {services.length > 0 && <section id="materials" className="material-section ely-wrap">
        <div className="section-title"><div><p className="overline"><i/> 材質系列</p><h2>Material library</h2></div><a className="studio-link" href="#services">服務與工法 <ArrowUpRight size={16}/></a></div>
        <div className="material-list">{services.map((service) => {
          const [name,...rest] = service.title.split(' ');
          return <a href={'#services/' + encodeURIComponent(service.id)} className="material-card" key={service.id}>
            <div className="material-image" data-photo-action={name + "　↗"}><img src={service.imageUrl} alt={service.title} loading="lazy"/></div>
            <div className="material-label"><div><span>{rest.join(' ')}</span><h3>{name}</h3></div><ArrowUpRight size={21}/></div>
          </a>
        })}</div>
      </section>}
      <section className="studio-section"><div className="ely-wrap studio-grid">
        {aboutImage && <figure><img src={aboutImage.url} alt={aboutImage.caption || '工作室岩面細節'} loading="lazy"/></figure>}
        <div><p className="overline"><i/> 工作室理念</p><h2>手工留痕，<br/>讓空間說話。</h2><p className="studio-text">{content.aboutText}</p>
          <details><summary>{content.philosophyTitle || '創作理念'} <span>＋</span></summary><p className="studio-text">{content.heroTitle?.trim()}</p><p className="studio-text">{content.heroDescription}</p></details></div>
      </div></section>
      {gallery.length > 0 && <section className="works-section ely-wrap">
        <div className="section-title"><div><p className="overline"><i/> 空間作品</p><h2>Selected works</h2></div><a href="#gallery" className="studio-link">完整作品集 <ArrowRight size={16}/></a></div>
        <div className="work-pair">{gallery.slice(0,2).map((item,i) => <a key={item.url+i} href={'#gallery/'+(i+1)}><img data-photo-action="放大作品　↗" src={item.url} alt={item.caption || '空間作品 '+serial(i)} loading="lazy"/><span>{item.caption || '作品 '+serial(i)} <ArrowUpRight size={15}/></span></a>)}</div>
      </section>}
    </div>
  );
}
