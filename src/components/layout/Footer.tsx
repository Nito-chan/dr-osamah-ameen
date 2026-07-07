'use client';

import { useState, useEffect, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Footer as FooterType, SiteInfo } from '@/types';

interface FooterProps {
  footer: FooterType;
  site: SiteInfo;
  insurance: string[];
}

export function Footer({ footer, site, insurance }: FooterProps) {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const socialIcons: Record<string, ReactNode> = {
    facebook: <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>,
    instagram: <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z" /></svg>,
    twitter: <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231z" /></svg>,
    threads: <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12.23 2.3c-5.39 0-9.76 4.37-9.76 9.77 0 5.39 4.37 9.76 9.76 9.76 5.4 0 9.77-4.37 9.77-9.76 0-5.4-4.37-9.77-9.77-9.77zm4.75 11.36c-.22.48-.54.9-.95 1.24-.4.33-.88.57-1.37.71-.5.14-1.05.2-1.6.18-1.04-.04-1.97-.35-2.7-.9-.06-.05-.11-.05-.14-.02-.04.03-.02.07.01.13.1.17.22.33.35.48.23.26.51.49.83.65.56.29 1.2.45 1.86.46.33.01.66-.02.99-.08.73-.13 1.42-.4 2.06-.74.54-.28 1.05-.62 1.5-1.01.42-.36.78-.78 1.05-1.25.32-.57.5-1.21.52-1.87.01-.73-.15-1.44-.54-2.11-.35-.59-.85-1.09-1.41-1.47-.56-.38-1.22-.64-1.9-.75-.69-.12-1.4-.11-2.1.01-.69.12-1.35.35-1.97.67-.47.25-.9.56-1.29.93-.4.37-.75.79-1.02 1.25-.39.66-.65 1.39-.76 2.15-.11.76-.08 1.53.1 2.27.17.73.5 1.43.97 2.04.43.56.97 1.03 1.59 1.38.62.35 1.32.57 2.04.64.73.07 1.46-.03 2.14-.27.68-.25 1.27-.63 1.75-1.11.24-.24.45-.5.63-.78.06-.09.05-.14 0-.17-.05-.03-.14-.01-.23.04-.27.16-.56.3-.85.41-.5.19-1.04.29-1.58.29-.69 0-1.35-.16-1.95-.46-.46-.23-.85-.56-1.16-.94-.28-.33-.49-.71-.62-1.11-.07-.2-.11-.4-.13-.61-.01-.07.04-.11.1-.11.03 0 .06.01.09.03.35.19.72.34 1.12.44.36.09.73.15 1.1.18.35.03.7.03 1.05 0 .64-.06 1.26-.21 1.85-.53.09-.05.17-.11.26-.17.05-.03.07-.09.04-.14-.03-.06-.1-.07-.17-.06-.36.08-.72.14-1.08.17-.65.06-1.31.03-1.97-.1-.3-.06-.6-.13-.89-.22-.27-.08-.53-.19-.78-.32-.07-.04-.11-.09-.12-.15-.01-.06.02-.12.07-.15.06-.04.13-.04.2-.02.15.04.31.07.46.09.66.1 1.33.08 1.98-.08.38-.09.75-.22 1.09-.38.23-.11.44-.24.65-.38.15-.1.29-.22.42-.35.02-.03.03-.05.02-.07-.01-.02-.04-.03-.07-.03h-.09c-.18 0-.37.02-.55.05-.42.07-.83.19-1.21.36-.2.09-.4.2-.59.32-.16.1-.31.21-.46.33-.06.05-.12.05-.15.02-.04-.03-.04-.09-.01-.14.03-.06.08-.11.13-.16.14-.14.29-.27.45-.39.43-.31.93-.53 1.45-.61.3-.05.61-.04.91.03.2.05.4.13.58.23.15.08.29.18.42.3.08.07.15.15.22.23.09.1.17.21.24.32.02.04.06.05.1.03.04-.02.05-.06.04-.11-.11-.68-.4-1.3-.86-1.79-.43-.46-1-.79-1.64-.93-.29-.07-.59-.1-.89-.07-.33.03-.65.11-.96.25-.5.22-.93.56-1.25.99-.14.19-.25.39-.35.61v.01c-.1.21-.17.44-.22.68-.02.09.02.14.07.16.06.02.14 0 .22-.07.21-.18.45-.31.71-.41.37-.14.76-.22 1.16-.22.37 0 .74.07 1.09.2.32.12.6.3.85.53.22.2.39.44.5.72.07.17.11.35.11.53v.1c-.01.05-.03.09-.06.12-.1.12-.23.19-.36.25-.26.12-.55.18-.84.22-.45.06-.91.05-1.36-.01-.25-.04-.5-.09-.75-.15-.25-.07-.49-.16-.72-.26-.03-.01-.06-.03-.09-.04-.03-.01-.07-.02-.1-.04.01.04.02.08.04.11.15.28.34.53.57.75.3.29.66.5 1.06.62.45.14.93.15 1.4.04.3-.07.59-.19.85-.36.13-.08.25-.18.37-.28.06-.05.11-.1.17-.16.01-.02.03-.03.04-.02.01.01.01.03 0 .06-.02.11-.06.21-.11.31z" /></svg>,
    youtube: <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z" /></svg>,
  };

  return (
    <footer className="bg-[var(--bg-alt)] border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[var(--accent)] flex items-center justify-center text-white font-bold text-sm">AA</div>
              <span className="text-base font-bold text-[var(--text)]">{site.shortName}</span>
              <span className="hidden sm:inline text-[10px] font-arabic text-[var(--accent)] opacity-60 italic leading-none">العزم منا</span>
            </div>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5 max-w-sm">
              {footer.description}
            </p>
            <div className="flex gap-2">
              {Object.entries(site.social).map(([key, url]) => (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-[var(--bg)] border border-[var(--border)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] hover:-translate-y-0.5 transition-all duration-200"
                  aria-label={key}
                >
                  {socialIcons[key]}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-[var(--text)] uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {footer.quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-[var(--text)] uppercase tracking-wider mb-4">Services</h4>
            <ul className="space-y-2.5">
              {footer.serviceLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-[var(--text)] uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-[var(--text-secondary)]">
              <li><a href={`tel:${site.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-[var(--accent)] transition-colors">{site.phone}</a></li>
              <li><a href={`mailto:${site.email}`} className="hover:text-[var(--accent)] transition-colors break-all">{site.email}</a></li>
              <li className="leading-relaxed">{site.address}</li>
              <li className="pt-2">
                <span className="font-semibold text-[var(--text)]">Hours</span><br />
                {site.businessHours.weekdays}<br />
                {site.businessHours.saturday}<br />
                {site.businessHours.sunday}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-[var(--border)]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div>
              <iframe
                src={site.googleMapsEmbedSrc}
                width="100%"
                height="200"
                style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Al Ameen Dental Clinic location"
              />
            </div>
            <div className="flex flex-col justify-center">
              <h4 className="text-sm font-semibold text-[var(--text)] mb-3">We Accept</h4>
              <div className="flex flex-wrap gap-2">
                {(insurance ?? []).map((ins) => (
                  <span key={ins} className="px-3 py-1.5 rounded-lg bg-[var(--bg)] border border-[var(--border)] text-xs font-medium text-[var(--text-secondary)]">
                    {ins}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[var(--border)] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <div>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-[var(--accent)] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[var(--accent)] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[var(--accent)] transition-colors">HIPAA Notice</a>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-24 right-4 md:bottom-6 z-30 w-10 h-10 rounded-full bg-[var(--accent)] text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center"
            aria-label="Back to top"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 15l-6-6-6 6" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
