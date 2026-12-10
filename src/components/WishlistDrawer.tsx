import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, Trash2, ArrowRight, Star, Clock } from 'lucide-react';
import { TravelPackage } from '../types';
import { SafeImage } from './SafeImage';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistIds: string[];
  packages: TravelPackage[];
  onToggleWishlist: (id: string) => void;
  onSelectPackage: (pkg: TravelPackage) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlistIds,
  packages,
  onToggleWishlist,
  onSelectPackage,
}) => {
  const wishlistedPackages = packages.filter((p) => wishlistIds.includes(p.id));

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="wishlist-modal-backdrop" className="fixed inset-0 z-50 overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/45 backdrop-blur-xs"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              id="wishlist-drawer-panel"
              className="w-screen max-w-md bg-white shadow-2xl flex flex-col"
            >
              {/* Drawer Header */}
              <div className="p-5 bg-[#2874F0] text-white flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-md bg-white/15 text-[#FFE500] flex items-center justify-center">
                    <Heart className="w-4 h-4 fill-[#FFE500]" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold">Saved Wishlist</h3>
                    <p className="text-xs text-blue-100">{wishlistedPackages.length} holiday packages saved</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 rounded-md text-white/80 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F1F3F6]">
                {wishlistedPackages.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-500">
                    <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mb-3 shadow-xs">
                      <Heart className="w-8 h-8 text-slate-300" />
                    </div>
                    <h4 className="text-sm font-bold text-slate-800">Your wishlist is empty</h4>
                    <p className="text-xs text-slate-500 mt-1 max-w-xs leading-relaxed">
                      Tap the heart icon on any holiday package to save it for later comparison.
                    </p>
                  </div>
                ) : (
                  wishlistedPackages.map((pkg) => (
                    <div
                      key={pkg.id}
                      id={`wishlist-item-${pkg.id}`}
                      className="group flex gap-3.5 p-3 rounded-md border border-slate-200 bg-white hover:shadow-md transition-all"
                    >
                      <SafeImage
                        src={pkg.heroImage}
                        alt={pkg.name}
                        className="w-24 h-24 rounded-sm object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-[11px] font-bold text-[#2874F0]">
                              {pkg.destination}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onToggleWishlist(pkg.id);
                              }}
                              className="text-slate-400 hover:text-red-500 p-1 transition-colors cursor-pointer"
                              title="Remove from wishlist"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <h4 className="text-xs font-bold text-slate-900 line-clamp-1 mt-0.5">
                            {pkg.name}
                          </h4>
                          <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-500">
                            <span className="inline-flex items-center gap-0.5 bg-[#388E3C] text-white px-1.5 py-0.5 rounded-sm text-[10px] font-bold tabular-nums">
                              {pkg.rating} <Star className="w-2.5 h-2.5 fill-white" />
                            </span>
                            <span className="flex items-center gap-0.5">
                              <Clock className="w-3 h-3 text-slate-400" /> {pkg.duration}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-2 mt-1 border-t border-slate-100">
                          <div>
                            <span className="text-sm font-extrabold text-slate-900 tabular-nums">
                              {pkg.currency}{pkg.price.toLocaleString('en-IN')}
                            </span>
                            <span className="text-[10px] text-slate-400"> / person</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              onSelectPackage(pkg);
                              onClose();
                            }}
                            className="inline-flex items-center gap-1 text-xs font-bold text-slate-900 bg-[#FFE500] hover:bg-[#f5dc00] px-3 py-1.5 rounded-sm transition-colors cursor-pointer"
                          >
                            <span>View</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {wishlistedPackages.length > 0 && (
                <div className="p-4 border-t border-slate-200 bg-white">
                  <p className="text-xs text-slate-500 text-center">
                    All prices subject to live flight & room availability.
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
