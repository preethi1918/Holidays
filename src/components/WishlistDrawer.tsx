import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, Trash2, ArrowRight, Star, Clock } from 'lucide-react';
import { TravelPackage } from '../types';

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
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-neutral-950/40 backdrop-blur-xs"
          />

          {/* Drawer Panel */}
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
              <div className="p-5 border-b border-neutral-100 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <Heart className="w-4 h-4 fill-emerald-500" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-neutral-900">Saved Wishlist</h3>
                    <p className="text-xs text-neutral-500">{wishlistedPackages.length} adventures saved</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-xl text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {wishlistedPackages.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-6 text-neutral-500">
                    <div className="w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center mb-3">
                      <Heart className="w-8 h-8 text-neutral-300" />
                    </div>
                    <h4 className="text-sm font-bold text-neutral-800">Your wishlist is empty</h4>
                    <p className="text-xs text-neutral-500 mt-1 max-w-xs leading-relaxed">
                      Tap the heart icon on any package or destination to save it for later comparison.
                    </p>
                  </div>
                ) : (
                  wishlistedPackages.map((pkg) => (
                    <div
                      key={pkg.id}
                      id={`wishlist-item-${pkg.id}`}
                      className="group flex gap-3.5 p-3 rounded-2xl border border-neutral-100 hover:border-neutral-200 bg-white hover:shadow-md transition-all"
                    >
                      <img
                        src={pkg.heroImage}
                        alt={pkg.name}
                        className="w-24 h-24 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                              {pkg.destination}
                            </span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onToggleWishlist(pkg.id);
                              }}
                              className="text-neutral-400 hover:text-red-500 p-1 transition-colors"
                              title="Remove from wishlist"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <h4 className="text-xs font-bold text-neutral-900 line-clamp-1 mt-1">
                            {pkg.name}
                          </h4>
                          <div className="flex items-center gap-2 mt-1 text-[11px] text-neutral-500">
                            <span className="flex items-center gap-0.5 text-amber-500 font-semibold">
                              <Star className="w-3 h-3 fill-amber-400" /> {pkg.rating}
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-0.5">
                              <Clock className="w-3 h-3 text-neutral-400" /> {pkg.duration}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-2 mt-1 border-t border-neutral-50">
                          <div>
                            <span className="text-xs font-extrabold text-neutral-900">
                              {pkg.currency}{pkg.price.toLocaleString()}
                            </span>
                            <span className="text-[10px] text-neutral-400"> / person</span>
                          </div>
                          <button
                            onClick={() => {
                              onSelectPackage(pkg);
                              onClose();
                            }}
                            className="inline-flex items-center gap-1 text-xs font-bold text-neutral-900 bg-amber-400 hover:bg-amber-500 px-2.5 py-1.5 rounded-lg transition-colors"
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

              {/* Drawer Footer */}
              {wishlistedPackages.length > 0 && (
                <div className="p-4 border-t border-neutral-100 bg-neutral-50/50">
                  <p className="text-xs text-neutral-500 text-center">
                    All prices subject to real-time seat & room availability.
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
