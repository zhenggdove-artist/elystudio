
import React, { useState } from 'react';
import { SiteContent, Booking } from '../types';
import { addBooking } from '../services/storageService';
import { Send, ArrowUpRight } from 'lucide-react';

interface ContactProps {
  content: SiteContent;
}

export const Contact: React.FC<ContactProps> = ({ content }) => {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    location: '',
    date: '',
    surfaceType: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const headerSize = content.globalTypography?.sectionTitleSize || '24px';
  const bodySize = content.globalTypography?.bodyTextSize || '16px';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      // 如果有設定 Formspree ID，使用 Formspree 發送
      if (content.formspreeId) {
        const response = await fetch(`https://formspree.io/f/${content.formspreeId}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            名稱: formData.name,
            聯絡方式: formData.contact,
            地點: formData.location,
            預計日期: formData.date,
            服務類型: formData.surfaceType,
            備註: formData.message,
            _subject: `新預約：${formData.name} - ${formData.surfaceType}`
          })
        });

        if (!response.ok) {
          throw new Error('發送失敗，請稍後再試');
        }
      }

      // 同時儲存到 localStorage（供後台查看）
      const newBooking: Booking = {
        id: Date.now().toString(),
        ...formData,
        status: 'pending',
        timestamp: Date.now()
      };
      addBooking(newBooking);

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : '發送失敗，請稍後再試');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  if (submitted) {
    return (
      <div className="h-[80vh] flex flex-col items-center justify-center space-y-8 animate-fade-in px-6">
        <h2 className="font-display text-3xl md:text-4xl text-primary tracking-widest">THANK YOU</h2>
        <p className="font-serif text-secondary">預約已送出，我們將盡快與您聯繫。</p>
        <button 
          onClick={() => setSubmitted(false)} 
          className="text-xs tracking-widest border-b border-primary pb-1 hover:text-accent transition-colors"
        >
          填寫另一筆需求
        </button>
      </div>
    );
  }

  return (
    <div className="ely-inner-page w-full pt-32 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto animate-fade-in">
      <div className="grid md:grid-cols-12 gap-16 md:gap-24">
        
        {/* Info */}
        <div className="md:col-span-5 space-y-12">
          <div>
            <h1 
              className="ely-page-title font-display text-primary mb-8"
              style={{ fontSize: headerSize }}
            >
              Contact
            </h1>
            <p className="overline mb-4"><i/> 預約藝術岩面諮詢</p>
            <div className="w-12 h-px bg-primary mb-8"></div>
            <p 
              className="font-serif text-secondary leading-loose whitespace-pre-wrap"
              style={{ fontSize: bodySize }}
            >
              {content.contactInfo}
            </p>
          </div>

          <div className="space-y-4">
             <h3 className="font-bold text-primary font-sans text-xs tracking-widest uppercase">預約流程</h3>
             <ul className="space-y-4 font-serif text-secondary leading-relaxed" style={{ fontSize: bodySize }}>
               <li>01. 填寫預約表單</li>
               <li>02. 提供現場牆面照片與尺寸 (Line/Email)</li>
               <li>03. 初步報價與工期確認</li>
             </ul>
          </div>
        </div>

        {/* Form */}
        <div className="md:col-span-7">
          <form onSubmit={handleSubmit} className="ely-reservation-form space-y-12">
            
            <div className="grid md:grid-cols-2 gap-12">
              <div className="group relative">
                <input 
                  required
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  type="text" 
                  className="w-full bg-transparent border-b border-line py-4 text-primary outline-none focus:border-primary transition-colors font-serif placeholder-transparent"
                  id="name"
                />
                <label htmlFor="name" className={`absolute left-0 transition-all duration-300 pointer-events-none text-secondary ${formData.name ? '-top-4 text-xs tracking-widest' : 'top-4 font-serif'}`}>
                  聯絡人姓名 Name
                </label>
              </div>

              <div className="group relative">
                <input 
                  required
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  type="text" 
                  className="w-full bg-transparent border-b border-line py-4 text-primary outline-none focus:border-primary transition-colors font-serif placeholder-transparent"
                  id="contact"
                />
                <label htmlFor="contact" className={`absolute left-0 transition-all duration-300 pointer-events-none text-secondary ${formData.contact ? '-top-4 text-xs tracking-widest' : 'top-4 font-serif'}`}>
                  電話 / Line ID
                </label>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div className="group relative">
                <input 
                  required
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  type="text" 
                  className="w-full bg-transparent border-b border-line py-4 text-primary outline-none focus:border-primary transition-colors font-serif placeholder-transparent"
                  id="location"
                />
                <label htmlFor="location" className={`absolute left-0 transition-all duration-300 pointer-events-none text-secondary ${formData.location ? '-top-4 text-xs tracking-widest' : 'top-4 font-serif'}`}>
                  案場地點 Location
                </label>
              </div>

              <div className="group relative">
                <input 
                  required
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  type="text" 
                  className="w-full bg-transparent border-b border-line py-4 text-primary outline-none focus:border-primary transition-colors font-serif placeholder-transparent"
                  id="date"
                />
                <label htmlFor="date" className={`absolute left-0 transition-all duration-300 pointer-events-none text-secondary ${formData.date ? '-top-4 text-xs tracking-widest' : 'top-4 font-serif'}`}>
                  預計進場 Date
                </label>
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-xs tracking-widest text-secondary uppercase">
                希望施作的岩面系列
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                 {['Marble', 'Monet', 'Vermeer', 'Other'].map((type) => (
                   <button
                     key={type}
                     aria-pressed={formData.surfaceType === type}
                     type="button"
                     onClick={() => setFormData(prev => ({ ...prev, surfaceType: type }))}
                     className={`py-3 text-sm border font-serif transition-all duration-300 ${formData.surfaceType === type ? 'border-primary bg-primary text-white' : 'border-line text-secondary hover:border-primary'}`}
                   >
                     {type}
                   </button>
                 ))}
              </div>
            </div>

            <div className="group relative pt-4">
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full bg-transparent border-b border-line py-4 text-primary outline-none focus:border-primary transition-colors font-serif resize-none placeholder-transparent"
                id="message"
              />
              <label htmlFor="message" className={`absolute left-0 transition-all duration-300 pointer-events-none text-secondary ${formData.message ? 'top-0 text-xs tracking-widest' : 'top-8 font-serif'}`}>
                備註 / 牆面狀況簡述 Message
              </label>
            </div>

            {error && (
              <div className="p-4 bg-red-50 border border-red-200 text-red-800 text-sm font-serif">
                {error}
              </div>
            )}

            <div className="pt-8">
               <button
                type="submit"
                disabled={isSubmitting}
                className="group flex items-center gap-4 bg-primary text-white px-12 py-4 tracking-widest text-xs hover:bg-accent transition-colors duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>{isSubmitting ? '送出中…' : '送出預約需求'}</span>
                {!isSubmitting && (
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                )}
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};