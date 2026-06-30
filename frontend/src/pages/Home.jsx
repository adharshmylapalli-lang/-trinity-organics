import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf } from 'lucide-react';


export default function Home() {
  return (
    <div className="bg-cream min-h-screen">
      <section className="bg-white border-b border-cream-dark py-16 px-4 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="max-w-3xl mx-auto bg-[#1A2920] border-4 border-primary/20 rounded-3xl p-6 md:p-8 shadow-xl text-center relative overflow-hidden select-none">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 md:gap-8">
              <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-white flex items-center justify-center border-4 border-primary/10 shadow-md flex-shrink-0">
                <Leaf className="h-10 w-10 sm:h-12 sm:w-12 text-primary" />
              </div>

              <div className="flex flex-col items-center justify-center flex-grow space-y-2">
                <div className="flex items-baseline font-heading font-bold text-white tracking-widest leading-none select-none">
                  <span className="text-4xl sm:text-6xl font-serif">T</span>
                  <span className="text-lg sm:text-2xl font-serif tracking-[0.2em] mx-1">RINIT</span>
                  <span className="text-4xl sm:text-6xl font-serif">Y</span>
                </div>

                <div className="bg-[#0C5A30] border border-white/20 px-6 py-1.5 rounded-xl text-xs sm:text-sm font-extrabold uppercase tracking-[0.25em] text-white leading-none shadow-md">
                  ORGANICS
                </div>

                <div className="bg-[#063C1D] px-4 py-1 rounded-full border border-white/5 text-[9px] sm:text-[10px] text-accent font-semibold tracking-wider italic">
                  Quality — Healthy — Tasty
                </div>
              </div>

              <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-[#1AA260] flex items-center justify-center border-4 border-primary/10 shadow-md flex-shrink-0 relative overflow-hidden">
                <svg className="h-[80%] w-[80%]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 50 15 C 38 25, 38 45, 50 55 C 62 45, 62 25, 50 15 Z" fill="#ffffff" opacity="0.9" />
                  <circle cx="50" cy="30" r="12" fill="#ffffff" opacity="0.3" />
                  <circle cx="40" cy="35" r="10" fill="#ffffff" opacity="0.3" />
                  <circle cx="60" cy="35" r="10" fill="#ffffff" opacity="0.3" />
                  <circle cx="45" cy="22" r="10" fill="#ffffff" opacity="0.3" />
                  <circle cx="55" cy="22" r="10" fill="#ffffff" opacity="0.3" />
                  <circle cx="50" cy="32" r="4" fill="#ffffff" />
                  <circle cx="42" cy="35" r="4" fill="#ffffff" />
                  <circle cx="58" cy="35" r="4" fill="#ffffff" />
                  <circle cx="45" cy="25" r="4" fill="#ffffff" />
                  <circle cx="55" cy="25" r="4" fill="#ffffff" />
                  <circle cx="50" cy="20" r="4" fill="#ffffff" />
                  <circle cx="36" cy="42" r="3.5" fill="#ffffff" />
                  <circle cx="64" cy="42" r="3.5" fill="#ffffff" />
                  <circle cx="44" cy="44" r="3.5" fill="#ffffff" />
                  <circle cx="56" cy="44" r="3.5" fill="#ffffff" />
                  <path d="M 45 48 L 55 48 L 55 52 L 52 52 L 52 75 L 56 75 L 56 79 L 44 79 L 44 75 L 48 75 L 48 52 L 45 52 Z" fill="#F7D25E" />
                </svg>
              </div>
            </div>

            <div className="flex justify-center gap-4 mt-6 pt-4 border-t border-white/10">
              <div className="bg-white border border-cream-dark px-4 py-1.5 rounded-lg shadow-sm text-center min-w-[120px] sm:min-w-[160px]">
                <div className="text-[10px] sm:text-xs font-bold text-charcoal tracking-wide leading-none">COLD PRESSED OILS</div>
                <div className="text-[7px] sm:text-[8px] text-secondary font-medium mt-1 leading-none uppercase tracking-wider">Pure • Healthy • Genuine</div>
              </div>
              <div className="bg-white border border-cream-dark px-4 py-1.5 rounded-lg shadow-sm text-center min-w-[120px] sm:min-w-[160px]">
                <div className="text-[10px] sm:text-xs font-bold text-charcoal tracking-wide leading-none">MILLETS</div>
                <div className="text-[7px] sm:text-[8px] text-secondary font-medium mt-1 leading-none uppercase tracking-wider">Healthy Food</div>
              </div>
            </div>
          </div>

          <p className="text-sm sm:text-base text-charcoal/80 font-light max-w-xl mx-auto leading-relaxed">
            Crafting pure, wood-pressed oils with a heritage-led process that celebrates sustainable farming, natural extraction, and quiet luxury.
          </p>
          <div className="pt-2">
            <Link
              to="/gallery"
              className="inline-flex justify-center items-center px-6 py-3 bg-primary hover:bg-accent text-white hover:text-primary-dark font-bold text-xs uppercase tracking-wider rounded-full transition-all shadow-sm"
            >
              Gallery Showcase
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <p className="text-xs uppercase tracking-[0.45em] text-secondary font-bold">Brand Narrative</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-primary">A premium story of purity, craft, and slow modern luxury.</h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <article className="rounded-[2rem] bg-white border border-cream-dark p-8 shadow-xl transition-transform duration-300 hover:-translate-y-1">
            <span className="inline-flex rounded-full bg-accent/15 px-3 py-1 text-[10px] uppercase tracking-[0.35em] font-bold text-accent">Heritage Craft</span>
            <h3 className="mt-6 text-xl font-semibold text-primary">Traditional extraction, honored.</h3>
            <p className="mt-4 text-sm leading-relaxed text-charcoal/80">
              Every bottle begins with age-old wooden ghani pressing, preserved in a calm modern context for an authentic oil experience.
            </p>
          </article>

          <article className="rounded-[2rem] bg-white border border-cream-dark p-8 shadow-xl transition-transform duration-300 hover:-translate-y-1">
            <span className="inline-flex rounded-full bg-accent/15 px-3 py-1 text-[10px] uppercase tracking-[0.35em] font-bold text-accent">Intentional Sourcing</span>
            <h3 className="mt-6 text-xl font-semibold text-primary">From seed to glass.</h3>
            <p className="mt-4 text-sm leading-relaxed text-charcoal/80">
              Each harvest is selected for aroma, nutritional depth, and the subtle earthiness that defines the Trinity Organics palette.
            </p>
          </article>

          <article className="rounded-[2rem] bg-white border border-cream-dark p-8 shadow-xl transition-transform duration-300 hover:-translate-y-1">
            <span className="inline-flex rounded-full bg-accent/15 px-3 py-1 text-[10px] uppercase tracking-[0.35em] font-bold text-accent">Modern Poise</span>
            <h3 className="mt-6 text-xl font-semibold text-primary">Elegant sensory design.</h3>
            <p className="mt-4 text-sm leading-relaxed text-charcoal/80">
              Refined texture, muted tone, and premium spacing guide visitors through our narrative.
            </p>
          </article>
        </div>
      </section>

      <section className="bg-white border-t border-cream-dark py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-center">
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.45em] text-secondary font-bold">Crafted Experience</p>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-primary">A gallery of ingredients, rituals and quiet luxury.</h2>
            <p className="text-sm text-charcoal/80 leading-relaxed">
              Trinity Organics is not only about the oils themselves. It is about how each moment is shaped by the light, texture and sensory richness of natural craft.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-cream-dark bg-cream/70 p-6">
                <p className="text-[11px] uppercase tracking-[0.35em] text-secondary font-semibold mb-2">Visual storytelling</p>
                <p className="text-sm text-charcoal/80 leading-relaxed">A calm composition of ingredients, palms, and harvest that elevates the brand.</p>
              </div>
              <div className="rounded-3xl border border-cream-dark bg-cream/70 p-6">
                <p className="text-[11px] uppercase tracking-[0.35em] text-secondary font-semibold mb-2">Sensory details</p>
                <p className="text-sm text-charcoal/80 leading-relaxed">Soft contrast, premium spacing, and natural textures bring an editorial quality to every frame.</p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-primary-dark p-10 shadow-[0_45px_80px_rgba(16,29,20,0.12)] relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/15 via-transparent to-white/10" />
            <div className="relative space-y-4 text-white">
              <p className="text-[10px] uppercase tracking-[0.45em] text-accent font-bold">Gallery Preview</p>
              <h3 className="text-2xl font-semibold">A calm collection of natural moments.</h3>
              <p className="text-sm leading-relaxed text-white/80">
                Discover how the gallery page brings together light, curved shapes and organic rhythm for a premium brand showcase.
              </p>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 rounded-full bg-white/95 px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-primary shadow-lg transition-all hover:scale-[1.01]"
              >
                Enter Gallery Showcase
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

