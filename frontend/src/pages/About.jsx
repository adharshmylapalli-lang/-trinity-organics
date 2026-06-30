import React from 'react';
import { Award, Heart, Shield, Leaf } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-left space-y-16">
      {/* Our Mission */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-primary/10 rounded-full">
            <Leaf className="h-4 w-4 text-primary" />
            <span className="text-[10px] font-semibold uppercase tracking-wider text-primary">Our Roots</span>
          </div>
          <h1 className="text-4xl font-extrabold text-primary font-heading leading-tight">
            Reviving the Ancient Art of Wood-Pressed Extraction
          </h1>
          <div className="h-1 w-20 bg-accent" />
          <p className="text-sm font-light text-charcoal/80 leading-relaxed">
            At **Trinity Organics**, our mission is simple: to make traditional, pure, chemical-free cold-pressed oils accessible to every household in India. We believe that health starts in the kitchen, and the oil you use for daily cooking is the foundation of your family's wellness.
          </p>
          <p className="text-sm font-light text-charcoal/80 leading-relaxed">
            Founded in Coimbatore, the heartland of agricultural innovation in Tamil Nadu, we set out to restore the age-old practice of using wood-pressed Ghani mills. By combining ancient wisdom with strict modern hygiene and quality standards, we deliver oils that are as pure as nature intended.
          </p>
        </div>

        <div className="bg-cream-dark/50 border border-primary/5 p-8 rounded-3xl space-y-6 flex flex-col justify-center items-center text-center">
          <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center">
            <Award className="h-8 w-8" />
          </div>
          <h3 className="font-heading text-xl font-bold text-primary">Our Code of Purity</h3>
          <p className="text-xs text-charcoal/70 leading-relaxed font-light max-w-sm">
            We pledge to never heat, never refine, and never add chemicals or preservatives to our oils. Every drop is 100% raw, cold-pressed, settled naturally, and filtered through clean cotton cloths.
          </p>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="space-y-8">
        <div className="text-center space-y-4 max-w-xl mx-auto">
          <span className="text-accent font-bold uppercase tracking-widest text-xs">Making the Comparison</span>
          <h2 className="text-3xl font-extrabold text-primary font-heading">Refined Oils vs. Trinity Wood-Pressed</h2>
          <div className="h-1 w-20 bg-accent mx-auto" />
          <p className="text-xs text-secondary font-light">Understand why refined oils damage your health and how wood-pressed oils protect it.</p>
        </div>

        <div className="overflow-x-auto shadow-premium border border-cream-dark rounded-2xl bg-white">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-primary text-white font-heading text-sm">
                <th className="p-5 font-semibold">Attribute</th>
                <th className="p-5 font-semibold">Industrial Refined Oils</th>
                <th className="p-5 font-semibold text-accent">Trinity Wood-Pressed Oils</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-dark text-charcoal/90 font-light">
              <tr>
                <td className="p-5 font-bold text-primary bg-cream/30">Extraction Temp</td>
                <td className="p-5">Extremely High Heat (180°C - 220°C)</td>
                <td className="p-5 font-semibold text-primary bg-primary/5">Room Temperature (&lt;35°C)</td>
              </tr>
              <tr>
                <td className="p-5 font-bold text-primary bg-cream/30">Nutrients & Vitamins</td>
                <td className="p-5">Destroyed completely. Synthetic vitamins are often added back artificially.</td>
                <td className="p-5 font-semibold text-primary bg-primary/5">Fully preserved. Rich in original Vitamin E, phytosterols, and healthy fats.</td>
              </tr>
              <tr>
                <td className="p-5 font-bold text-primary bg-cream/30">Solvents & Catalysts</td>
                <td className="p-5">Uses toxic petroleum solvents (Hexane) to extract 99% of oil from seeds.</td>
                <td className="p-5 font-semibold text-primary bg-primary/5">Zero solvents. Mechanical crushing via wood/stone pestle.</td>
              </tr>
              <tr>
                <td className="p-5 font-bold text-primary bg-cream/30">Chemical Refining</td>
                <td className="p-5">Acid degumming, neutralization, bleaching clays, and high-temp deodorization.</td>
                <td className="p-5 font-semibold text-primary bg-primary/5">No chemical processing. Naturally settled and filtered via cotton filters.</td>
              </tr>
              <tr>
                <td className="p-5 font-bold text-primary bg-cream/30">Preservatives</td>
                <td className="p-5">Chemical antioxidants like TBHQ, BHT, or BHA are added to prolong shelf life.</td>
                <td className="p-5 font-semibold text-primary bg-primary/5">Zero additives. Original natural antioxidants protect oil from rancidity.</td>
              </tr>
              <tr>
                <td className="p-5 font-bold text-primary bg-cream/30">Aroma & Flavor</td>
                <td className="p-5">Neutralized, bland taste, odorless.</td>
                <td className="p-5 font-semibold text-primary bg-primary/5">Rich, nutty, fresh aroma and deep, natural traditional taste.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* The Vagai Wood Advantage */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="bg-cream-dark/50 border border-primary/5 p-8 rounded-3xl flex justify-center items-center">
          <svg className="h-64" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Simple vector representation of Vagai wood tree and ghani mill */}
            <circle cx="100" cy="100" r="80" fill="#E8F5E9" />
            <path d="M 60 140 C 60 80, 140 80, 140 140 Z" fill="#A1887F" />
            <path d="M 100 60 C 80 40, 60 40, 60 60 C 60 80, 80 100, 100 100 Z" fill="#0E6E3B" />
            <path d="M 100 60 C 120 40, 140 40, 140 60 C 140 80, 120 100, 100 100 Z" fill="#0C5A30" />
            <rect x="95" y="100" width="10" height="50" fill="#5D4037" />
            <path d="M 70 150 L 130 150" stroke="#8A6D2C" strokeWidth="6" strokeLinecap="round" />
            <circle cx="100" cy="120" r="15" fill="#F7D25E" opacity="0.8" />
          </svg>
        </div>

        <div className="space-y-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-primary/10 rounded-full">
            <Shield className="h-4 w-4 text-primary" />
            <span className="text-[10px] font-semibold uppercase tracking-wider text-primary">Thermal Stability</span>
          </div>
          <h2 className="text-3xl font-extrabold text-primary font-heading">
            The Vagai Wood Advantage
          </h2>
          <div className="h-1 w-20 bg-accent" />
          <p className="text-sm font-light text-charcoal/80 leading-relaxed">
            In traditional Tamil extraction, the wood used for the Ghani mortar is of supreme importance. We use **Vagai Wood** (also known as East Indian Walnut or *Albizia lebbeck*).
          </p>
          <p className="text-sm font-light text-charcoal/80 leading-relaxed">
            Vagai wood is prized for its extreme durability and, most importantly, its **thermal-absorption properties**. As the seeds are crushed, friction generates heat. Metal or stone mills conduct and hold this heat, rising the temperature of the oil. Vagai wood absorbs the friction heat, keeping the oil cool (room temperature) and preserving the oil's fragile biological compounds.
          </p>
        </div>
      </section>
    </div>
  );
}
