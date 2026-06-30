import React from 'react';
import { Star, CheckCircle } from 'lucide-react';

export default function ReviewCard({ name, rating, comment, date, location }) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-cream-dark shadow-premium hover:shadow-premium-hover hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
      {/* Star Rating */}
      <div className="flex items-center space-x-1 mb-4 text-accent">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className={`h-4 w-4 ${i < rating ? 'fill-accent' : 'text-cream-dark'}`} />
        ))}
      </div>

      {/* Review Comment */}
      <p className="text-sm text-charcoal/80 leading-relaxed font-light mb-6 flex-grow italic">
        "{comment}"
      </p>

      {/* Reviewer Details */}
      <div className="flex items-center justify-between mt-auto border-t border-cream-dark pt-4">
        <div>
          <h4 className="font-heading text-sm font-bold text-charcoal flex items-center">
            {name}
            <span className="ml-1.5 text-primary" title="Verified Purchase">
              <CheckCircle className="h-3.5 w-3.5 fill-primary/10" />
            </span>
          </h4>
          <p className="text-[10px] text-secondary font-light">
            {location}
          </p>
        </div>
        <span className="text-[10px] text-secondary/60 font-light">
          {date}
        </span>
      </div>
    </div>
  );
}
