import React, { useEffect, useState } from 'react';
import { RollingLabel } from './StudioMotion';
import { Page, SiteContent } from '../types';
import { ArrowUpRight, Menu, X } from 'lucide-react';

interface NavBarProps { currentPage: Page; setPage: (page: Page) => void; content: SiteContent; }

export const NavBar: React.FC<NavBarProps> = ({ currentPage, setPage, content }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navItems = [
    { label: 'Home', sub: '首頁', value: Page.HOME },
    { label: 'Services', sub: '服務', value: Page.SERVICES },
    { label: 'Gallery', sub: '作品', value: Page.GALLERY },
    { label: 'Reservation', sub: '預約', value: Page.CONTACT },
  ];
  const handleNav = (page: Page) => { setPage(page); setIsOpen(false); window.scrollTo(0, 0); };
  useEffect(() => {
    if (!isOpen) return;
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') setIsOpen(false); };
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, [isOpen]);
  useEffect(() => {
    if (!isOpen) return;
    const media = window.matchMedia('(min-width: 768px)');
    const close = () => { if (media.matches) setIsOpen(false); };
    media.addEventListener('change', close);
    return () => media.removeEventListener('change', close);
  }, [isOpen]);
  const renderLink = (item: typeof navItems[number], mobile = false) => (
    <button key={item.value} type="button" className={'ely-nav-link' + (item.value === Page.CONTACT ? ' ely-nav-cta' : '')} aria-current={currentPage === item.value ? 'page' : undefined} onClick={() => handleNav(item.value)}>
      <span className="ely-nav-label" style={{fontSize: mobile ? 'max(20px, ' + (content.mobileTypography?.navMenuSize || '20px') + ')' : 'max(12px, ' + (content.globalTypography?.navMenuSize || '12px') + ')'}}><RollingLabel text={item.label}/></span>
      <span className="ely-nav-sub" style={{fontSize: mobile ? 'max(12px, ' + (content.mobileTypography?.navSubtitleSize || '12px') + ')' : 'max(11px, ' + (content.globalTypography?.navSubtitleSize || '11px') + ')'}}>{item.sub}</span>
      {item.value === Page.CONTACT && <ArrowUpRight size={16} aria-hidden="true"/>}
    </button>
  );
  return (
    <header className="ely-header">
      <nav className="ely-nav ely-wrap" aria-label="主要導覽">
        <button type="button" className="ely-brand" onClick={() => handleNav(Page.HOME)} aria-label="返回首頁"><span>{content.logoTitle}</span><small>{content.logoSubtitle}</small></button>
        <div className="ely-desktop-nav">{navItems.map(item => renderLink(item))}</div>
        <button className="ely-menu-toggle" type="button" aria-expanded={isOpen} aria-controls="ely-mobile-menu" aria-label={isOpen ? '關閉選單' : '開啟選單'} onClick={() => setIsOpen(open => !open)}><span>{isOpen ? 'Close' : 'Menu'}</span>{isOpen ? <X size={22}/> : <Menu size={22}/>}</button>
      </nav>
      {isOpen && <div id="ely-mobile-menu" className="ely-mobile-menu ely-wrap">{navItems.map(item => renderLink(item, true))}</div>}
    </header>
  );
};
