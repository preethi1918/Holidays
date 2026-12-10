import React from 'react';
import { Heart, Star, Clock, MapPin } from 'lucide-react';
import { TravelPackage } from '../types';
import { SafeImage } from './SafeImage';

interface PackageCardProps {
  pkg: TravelPackage;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onSelectPackage: (pkg: TravelPackage) => void;
  onBookPackage: (pkg: TravelPackage) => void;
}

export const PackageCard: React.FC<PackageCardProps> = ({
  pkg,
  isWishlisted,
  onToggleWishlist,
  onSelectPackage,
  onBookPackage,
}) => {
  const originalPrice = pkg.originalPrice && pkg.originalPrice > pkg.price
    ? pkg.originalPrice
    : Math.round(pkg.price * 1.22);

  const discountPercent = Math.round(((originalPrice - pkg.price) / originalPrice) * 100);

  return (
    <div
      id={`package-card-${pkg.id}`}
      className="group bg-white rounded-md border border-slate-200/90 hover:border-[#2874F0]/40 hover:shadow-lg transition-all duration-200 flex flex-col overflow-hidden"
    >
      {/* Image Area (4:3) */}
      <div
        onClick={() => onSelectPackage(pkg)}
        className="relative aspect-[4/3] bg-slate-100 overflow-hidden cursor-pointer"
      >
        <SafeImage
          src={pkg.heroImage}
          alt={pkg.name}
          fallbackTitle={pkg.destination}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Subtle Single Text Tag (Top Left) */}
        {pkg.badge && (
          <span className="absolute top-2.5 left-2.5 bg-slate-900/80 backdrop-blur-xs text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-sm">
            {pkg.badge}
          </span>
        )}

        {/* Wishlist Heart Toggle (Top Right) */}
        <button
          type="button"
          id={`wishlist-toggle-${pkg.id}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(pkg.id);
          }}
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-600 flex items-center justify-center shadow-sm transition-colors cursor-pointer"
          aria-label={isWishlisted ? `Remove ${pkg.name} from wishlist` : `Save ${pkg.name} to wishlist`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-slate-500'}`} />
        </button>
      </div>

      {/* Card Content */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-1.5">
          {/* Destination + Duration */}
          <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1 font-semibold text-[#2874F0] truncate">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{pkg.destination}, {pkg.country}</span>
            </span>
            <span className="inline-flex items-center gap-1 font-medium text-slate-600 shrink-0">
              <Clock className="w-3 h-3 text-slate-400" />
              <span>{pkg.duration}</span>
            </span>
          </div>

          {/* Package Title */}
          <h3
            onClick={() => onSelectPackage(pkg)}
            className="text-[15px] font-bold text-slate-900 group-hover:text-[#2874F0] transition-colors line-clamp-2 leading-snug cursor-pointer"
          >
            {pkg.name}
          </h3>

          {/* Short Description */}
          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
            {pkg.tagline}
          </p>

          {/* Flipkart-style Rating Chip + Review Count */}
          <div className="flex items-center gap-2 pt-0.5">
            <span className="inline-flex items-center gap-0.5 bg-[#388E3C] text-white text-[11px] font-bold px-1.5 py-0.5 rounded-sm tabular-nums">
              <span>{pkg.rating.toFixed(1)}</span>
              <Star className="w-2.5 h-2.5 fill-white" />
            </span>
            <span className="text-xs text-slate-500 font-medium tabular-nums">
              ({pkg.reviewsCount.toLocaleString()} reviews)
            </span>
          </div>
        </div>

        {/* Pricing & Action Buttons */}
        <div className="pt-3 border-t border-slate-100 space-y-3">
          {/* Price Row */}
          <div className="flex items-baseline flex-wrap gap-2 tabular-nums">
            <span className="text-lg font-extrabold text-slate-900">
              {pkg.currency}{pkg.price.toLocaleString('en-IN')}
            </span>
            <span className="text-xs text-slate-400 line-through">
              {pkg.currency}{originalPrice.toLocaleString('en-IN')}
            </span>
            <span className="text-xs font-bold text-[#388E3C]">
              {discountPercent}% off
            </span>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              id={`view-package-${pkg.id}`}
              onClick={() => onSelectPackage(pkg)}
              className="py-2 px-3 rounded-sm border border-[#2874F0] text-[#2874F0] hover:bg-blue-50 font-bold text-xs transition-colors cursor-pointer whitespace-nowrap"
            >
              View Details
            </button>
            <button
              type="button"
              id={`book-package-${pkg.id}`}
              onClick={() => onBookPackage(pkg)}
              className="py-2 px-3 rounded-sm bg-[#FFE500] hover:bg-[#f5dc00] text-slate-900 font-bold text-xs transition-colors shadow-xs cursor-pointer whitespace-nowrap"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
