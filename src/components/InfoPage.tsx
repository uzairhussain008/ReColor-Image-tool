import React, { useState } from 'react';
import { ArrowRight, Sparkles, Mail, ShieldCheck } from 'lucide-react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { LegalModals, LegalModalType } from './LegalModals';
import { ToolOrTrustPage, ALL_SUBPAGES } from '../data/pages';

interface InfoPageProps {
  page: ToolOrTrustPage;
}

export const InfoPage: React.FC<InfoPageProps> = ({ page }) => {
  const [activeLegalModal, setActiveLegalModal] = useState<LegalModalType>(null);

  const relatedPages = (page.relatedPaths || [])
    .map((p) => ALL_SUBPAGES.find((item) => item.path === p))
    .filter((item): item is ToolOrTrustPage => Boolean(item));

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 flex flex-col font-sans selection:bg-neutral-900 selection:text-white">
      <Navbar />

      <main className="flex-1 py-10 sm:py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-xs text-neutral-500 flex items-center gap-2">
            <a href="/" className="hover:text-neutral-900 font-medium">
              Home
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-neutral-800 font-semibold">{page.breadcrumbName}</span>
          </nav>

          {/* Hero / Article Header */}
          <header className="space-y-4">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight leading-tight text-balance">
              {page.h1}
            </h1>
            {page.lastUpdated && (
              <p className="text-xs font-semibold text-neutral-500">
                Last updated: {page.lastUpdated}
              </p>
            )}
            <div className="space-y-3 text-sm sm:text-base text-neutral-600 leading-relaxed">
              {page.intro.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="/#editor"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-neutral-900 rounded-xl hover:bg-neutral-800 transition-colors shadow-xs"
              >
                <Sparkles className="w-4 h-4 text-sky-400" />
                <span>{page.ctaLabel || 'Open ReColor Image Editor'}</span>
              </a>

              {page.contactEmail && (
                <a
                  href={`mailto:${page.contactEmail}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-neutral-900 bg-white border border-neutral-300 rounded-xl hover:border-neutral-900 transition-colors"
                >
                  <Mail className="w-4 h-4 text-sky-600" />
                  <span>{page.contactEmail}</span>
                </a>
              )}
            </div>
          </header>

          {/* Tool Page Structured Content */}
          {page.steps && page.steps.length > 0 && (
            <section className="bg-white rounded-2xl border border-neutral-200 p-6 sm:p-8 space-y-5 shadow-2xs">
              <h2 className="text-xl sm:text-2xl font-extrabold text-neutral-900 tracking-tight">
                Step-by-Step Guide
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {page.steps.map((step) => (
                  <div
                    key={step.title}
                    className="rounded-xl border border-neutral-200/90 bg-neutral-50/70 p-4"
                  >
                    <h3 className="text-sm font-bold text-neutral-900 mb-1.5">{step.title}</h3>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {page.tips && page.tips.length > 0 && (
            <section className="bg-white rounded-2xl border border-neutral-200 p-6 sm:p-8 space-y-5 shadow-2xs">
              <h2 className="text-xl sm:text-2xl font-extrabold text-neutral-900 tracking-tight">
                Practical Tips for Cleaner Results
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {page.tips.map((tip) => (
                  <div
                    key={tip.title}
                    className="rounded-xl border border-neutral-200/90 bg-neutral-50/70 p-4"
                  >
                    <h3 className="text-sm font-bold text-neutral-900 mb-1.5">{tip.title}</h3>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                      {tip.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {page.faqs && page.faqs.length > 0 && (
            <section className="bg-white rounded-2xl border border-neutral-200 p-6 sm:p-8 space-y-5 shadow-2xs">
              <h2 className="text-xl sm:text-2xl font-extrabold text-neutral-900 tracking-tight">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {page.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-xl border border-neutral-200/90 bg-neutral-50/70 p-4"
                  >
                    <h3 className="text-sm sm:text-base font-bold text-neutral-900 mb-1.5">
                      {faq.question}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Trust Page Sections */}
          {page.sections && page.sections.length > 0 && (
            <div className="space-y-6">
              {page.sections.map((section) => (
                <section
                  key={section.heading}
                  className="bg-white rounded-2xl border border-neutral-200 p-6 sm:p-8 space-y-3 shadow-2xs"
                >
                  <h2 className="text-lg sm:text-xl font-extrabold text-neutral-900 tracking-tight">
                    {section.heading}
                  </h2>
                  <div className="space-y-3 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    {section.paragraphs.map((p, i) => (
                      <p key={i}>
                        {p.includes('recolorimage.support@gmail.com') ? (
                          <>
                            {p.split('recolorimage.support@gmail.com')[0]}
                            <a
                              href="mailto:recolorimage.support@gmail.com"
                              className="text-sky-700 font-semibold underline hover:text-sky-800"
                            >
                              recolorimage.support@gmail.com
                            </a>
                            {p.split('recolorimage.support@gmail.com')[1]}
                          </>
                        ) : (
                          p
                        )}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}

          {/* Privacy Guarantee Banner */}
          <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-5 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
              <strong className="text-neutral-900">100% Browser-Based Processing:</strong> All color
              editing runs locally via HTML5 Canvas. No account required, no photo uploads, and zero
              watermarks.
            </div>
          </div>

          {/* Related Tools / Related Pages */}
          {relatedPages.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-lg sm:text-xl font-extrabold text-neutral-900 tracking-tight">
                {page.kind === 'tool' ? 'Related Tools' : 'Related Pages'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedPages.map((rel) => (
                  <div
                    key={rel.path}
                    className="bg-white rounded-2xl border border-neutral-200 hover:border-neutral-900 p-5 flex items-center justify-between gap-3 transition-all shadow-2xs"
                  >
                    <div>
                      <a
                        href={rel.path}
                        className="text-sm font-bold text-neutral-900 hover:text-sky-700 transition-colors"
                      >
                        {rel.anchorLabel || rel.breadcrumbName}
                      </a>
                      <p className="text-xs text-neutral-500 mt-1 line-clamp-2">{rel.description}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-neutral-400 shrink-0" />
                  </div>
                ))}
                {page.kind === 'tool' && (
                  <div className="bg-white rounded-2xl border border-neutral-200 hover:border-neutral-900 p-5 flex items-center justify-between gap-3 transition-all shadow-2xs">
                    <div>
                      <a
                        href="/"
                        className="text-sm font-bold text-neutral-900 hover:text-sky-700 transition-colors"
                      >
                        Recolor image online free
                      </a>
                      <p className="text-xs text-neutral-500 mt-1 line-clamp-2">
                        Return to the main browser workspace with presets, sliders, duotone, and brush tools.
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-neutral-400 shrink-0" />
                  </div>
                )}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer onOpenLegal={(type) => setActiveLegalModal(type)} />
      <LegalModals activeModal={activeLegalModal} onClose={() => setActiveLegalModal(null)} />
    </div>
  );
};
