import React from 'react';
import { Page, SiteContent } from '../types';
import { ArrowUpRight } from 'lucide-react';
interface FooterProps { setPage: (page: Page) => void; content: SiteContent; }
export const Footer: React.FC<FooterProps> = ({ setPage, content }) => (
  <footer className="ely-footer">
    <div className="ely-wrap">
      <div className="ely-footer-top">
        <div><div className="ely-eyebrow">預約諮詢</div><h2 className="ely-display">Let’s talk.</h2><p className="ely-body">告訴我們牆面的位置、尺寸，以及你喜歡的肌理。</p></div>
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
