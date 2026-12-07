import React from 'react';
import { Page, SiteContent } from '../types';
import { ArrowUpRight } from 'lucide-react';
interface FooterProps { setPage: (page: Page) => void; content: SiteContent; }
export const Footer: React.FC<FooterProps> = ({ setPage, content }) => (
  <footer className="ely-footer">
    <div className="ely-wrap">
      <div className="ely-footer-top">
        <div><div className="ely-eyebrow">04 / CONTACT</div><h2 className="ely-display">Let's make<br/>space<span>.</span></h2><p className="ely-body">將藝術帶入日常</p></div>
        <button type="button" className="ely-footer-cta" onClick={() => setPage(Page.CONTACT)}>預約藝術岩面 <ArrowUpRight size={22} aria-hidden="true"/></button>
      </div>
      <div className="ely-footer-links">
        <div><strong>{content.logoTitle}</strong><span>{content.logoSubtitle}</span></div>
        <div><span className="ely-eyebrow">EXPLORE</span><button type="button" onClick={() => setPage(Page.SERVICES)}>服務 Services</button><button type="button" onClick={() => setPage(Page.GALLERY)}>作品 Gallery</button><button type="button" onClick={() => setPage(Page.CONTACT)}>預約 Reservation</button></div>
        <div><span className="ely-eyebrow">CONNECT</span><a href="https://www.facebook.com/Elymuralartstudio" target="_blank" rel="noreferrer">Facebook <ArrowUpRight size={14} aria-hidden="true"/></a><button type="button" onClick={() => setPage(Page.ADMIN)}>Login</button></div>
      </div>
      <div className="ely-footer-bottom"><span>© {new Date().getFullYear()} ELY MURAL ART STUDIO</span><span>ART &amp; MATERIAL / TAIWAN</span></div>
    </div>
  </footer>
);
