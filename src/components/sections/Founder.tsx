'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import type { Founder as FounderType, SiteInfo } from '@/types';

interface FounderProps {
  founder: FounderType;
  phone: string;
}

export function Founder({ founder, phone }: FounderProps) {
  return (
    <section id="founder" className="section-padding bg-[var(--bg-alt)]">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-2 relative motto-watermark"
          >
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-[var(--border)] shadow-xl">
              <Image
                src={founder.photo}
                alt={founder.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority
              />
            </div>
            <div className="absolute -bottom-3 -right-3 bg-[var(--accent)] text-white rounded-2xl px-4 py-3 shadow-lg">
              <div className="text-2xl font-bold">4+</div>
              <div className="text-xs opacity-90">Years Experience</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent)]/10 border border-[var(--accent)]/15 text-xs font-semibold text-[var(--accent)] mb-4">
              Founder & Lead Surgeon
            </span>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display text-[var(--text)] leading-[1.1] mb-1">
              {founder.name}
            </h2>
            <p className="text-lg font-arabic text-[var(--text-secondary)] mb-3" dir="rtl">
              {founder.nameAr}
            </p>

            <p className="text-base text-[var(--accent)] font-semibold mb-1">
              {founder.title}
            </p>
            <p className="text-sm font-arabic text-[var(--text-muted)] mb-4" dir="rtl">
              {founder.titleAr}
            </p>

            <div className="flex flex-wrap gap-2 mb-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--accent)]/10 border border-[var(--accent)]/20 text-xs font-medium text-[var(--accent)]">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                {founder.credentials}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--accent)]/10 border border-[var(--accent)]/20 text-xs font-medium text-[var(--accent)]">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                {founder.since}
              </span>
            </div>

            <div className="mb-5 px-4 py-3 rounded-xl bg-[var(--accent)]/5 border border-[var(--accent)]/10 inline-block">
              <p className="text-base font-arabic text-[var(--accent-dark)] dark:text-[var(--accent)]" dir="rtl">
                {founder.motto}
              </p>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">— {founder.mottoTranslation}</p>
            </div>

            <p className="text-base text-[var(--text-secondary)] leading-relaxed mb-3">
              {founder.bio}
            </p>
            <p className="text-base font-arabic text-[var(--text-secondary)] leading-relaxed mb-6" dir="rtl">
              {founder.bioAr}
            </p>

            <Button href="#booking" variant="primary" size="md">
              Book a Consultation
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
