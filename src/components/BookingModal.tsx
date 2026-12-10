import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, CreditCard, Shield, Plane, Building2, Package, User, Calendar, Lock, QrCode, Sparkles, Download, ArrowRight } from 'lucide-react';
import { Flight, Hotel, TravelPackage, TripBooking } from '../types';
import { api } from '../services/api';

export type BookingTarget =
  | { type: 'flight'; data: Flight }
  | { type: 'hotel'; data: Hotel }
  | { type: 'package'; data: TravelPackage }
  | { type: 'ai-plan'; data: any };

interface BookingModalProps {
  isOpen: boolean;
  target: BookingTarget | null;
  onClose: () => void;
  onBookingConfirmed: (booking: TripBooking) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  target,
  onClose,
  onBookingConfirmed,
}) => {
  const [step, setStep] = useState<'details' | 'addons' | 'payment' | 'success'>('details');
  const [loading, setLoading] = useState(false);

  // Traveler info
  const [leadPassenger, setLeadPassenger] = useState('Preethi Ravi');
  const [email, setEmail] = useState('preethiravi981@gmail.com');
  const [phone, setPhone] = useState('+91 98450 12345');
  const [passport, setPassport] = useState('N8942103');
  const [travelersCount, setTravelersCount] = useState(1);

  // Add-ons
  const [addInsurance, setAddInsurance] = useState(true);
  const [addLoungePass, setAddLoungePass] = useState(false);
  const [seatPreference, setSeatPreference] = useState<'window' | 'aisle' | 'standard'>('window');

  // Payment
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'wallet'>('card');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8842');
  const [cardExp, setCardExp] = useState('08/29');
  const [cardCvv, setCardCvv] = useState('892');
  const [confirmedBooking, setConfirmedBooking] = useState<TripBooking | null>(null);

  React.useEffect(() => {
    if (isOpen) {
      setStep('details');
      setConfirmedBooking(null);
      setLoading(false);
    }
  }, [isOpen, target]);

  if (!isOpen || !target) return null;

  // Calculate pricing
  const basePrice =
    target.type === 'flight'
      ? target.data.price
      : target.type === 'hotel'
      ? target.data.pricePerNight * 3
      : target.type === 'package'
      ? target.data.price
      : 45000;

  const insuranceFee = addInsurance ? 1499 * travelersCount : 0;
  const loungeFee = addLoungePass ? 999 * travelersCount : 0;
  const taxes = Math.round(basePrice * 0.08);
  const totalPrice = (basePrice * travelersCount) + insuranceFee + loungeFee + taxes;

  const handleConfirmPayment = async () => {
    setLoading(true);

    let bookingPayload: Partial<TripBooking> = {
      bookingType: target.type === 'ai-plan' ? 'custom_ai' : target.type,
      totalAmount: totalPrice,
      currency: '₹',
      passengers: Array.from({ length: travelersCount }).map((_, i) => ({
        name: i === 0 ? leadPassenger : `Guest ${i + 1}`,
        type: 'adult'
      }))
    };

    if (target.type === 'flight') {
      const f = target.data;
      bookingPayload = {
        ...bookingPayload,
        tripName: `Flight to ${f.toCity} (${f.airline})`,
        destination: `${f.toCity}, ${f.toAirport}`,
        destinationImage: '/src/assets/images/hero_adventure_banner_1796909574192.jpg',
        travelDates: '15 Sep 2026',
        indicators: { flight: true, hotel: false, itinerary: false },
        flightDetails: {
          airline: `${f.airline} (${f.flightNumber})`,
          flightNumber: f.flightNumber,
          route: `${f.fromCode} → ${f.toCode}`,
          departure: `${f.departureTime}`
        }
      };
    } else if (target.type === 'hotel') {
      const h = target.data;
      bookingPayload = {
        ...bookingPayload,
        tripName: `Stay at ${h.name}`,
        destination: `${h.city}, ${h.country}`,
        destinationImage: h.thumbnail,
        travelDates: '18 Sep – 21 Sep 2026 (3 Nights)',
        indicators: { flight: false, hotel: true, itinerary: false },
        hotelDetails: {
          hotelName: h.name,
          roomType: h.roomType,
          nights: 3
        }
      };
    } else if (target.type === 'package') {
      const p = target.data;
      bookingPayload = {
        ...bookingPayload,
        tripName: p.name,
        destination: `${p.destination}, ${p.country}`,
        destinationImage: p.heroImage,
        travelDates: '15 Sep – 20 Sep 2026',
        indicators: { flight: true, hotel: true, itinerary: true },
        itinerarySummary: {
          days: p.daysCount,
          highlights: p.highlights.slice(0, 3)
        }
      };
    } else {
      // AI plan
      const plan = target.data;
      bookingPayload = {
        ...bookingPayload,
        tripName: plan.title || 'AI Curated Travel Escape',
        destination: `${plan.destination || 'Dream Journey'}, ${plan.country || ''}`,
        destinationImage: '/src/assets/images/pkg_dubai_skyline_1796909575066.jpg',
        travelDates: '10 Oct – 15 Oct 2026',
        indicators: { flight: true, hotel: true, itinerary: true },
        itinerarySummary: {
          days: plan.itinerary?.length || 5,
          highlights: plan.travelTips || ['Curated activities', 'Guided transfers']
        }
      };
    }

    try {
      const confirmed = await api.createBooking(bookingPayload);
      setConfirmedBooking(confirmed);
      setStep('success');
      onBookingConfirmed(confirmed);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="booking-modal-overlay" className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={step === 'success' ? onClose : undefined}
        className="fixed inset-0 bg-neutral-950/60 backdrop-blur-xs"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 15 }}
        id="booking-modal-card"
        className="relative w-full max-w-2xl bg-white rounded-md shadow-2xl border border-slate-200 overflow-hidden z-10 my-8"
      >
        {/* Header Steps */}
        <div className="bg-[#2874F0] text-white p-5 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-[#FFE500] uppercase tracking-wider">
              Friendly Holidays · {target.type === 'flight' ? 'Flight Checkout' : target.type === 'hotel' ? 'Hotel Reservation' : 'Package Booking'}
            </span>
            <h3 className="text-base font-extrabold truncate max-w-md mt-0.5">
              {target.type === 'flight'
                ? `${target.data.airline} · ${target.data.fromCode} → ${target.data.toCode}`
                : target.type === 'hotel'
                ? target.data.name
                : target.type === 'package'
                ? target.data.name
                : 'AI Custom Journey'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-sm bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Multi-step progress bar */}
        {step !== 'success' && (
          <div className="flex border-b border-slate-200 bg-[#F1F3F6] px-6 py-3 text-xs font-semibold text-slate-500">
            <span className={step === 'details' ? 'text-[#2874F0] font-bold' : ''}>1. Traveler Details</span>
            <span className="mx-2">→</span>
            <span className={step === 'addons' ? 'text-[#2874F0] font-bold' : ''}>2. Add-ons</span>
            <span className="mx-2">→</span>
            <span className={step === 'payment' ? 'text-[#2874F0] font-bold' : ''}>3. Payment</span>
          </div>
        )}

        <div className="p-6">
          {/* STEP 1: Traveler Details */}
          {step === 'details' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Lead Passenger Name</label>
                  <input
                    type="text"
                    value={leadPassenger}
                    onChange={(e) => setLeadPassenger(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-sm border border-slate-200 focus:border-[#2874F0] focus:ring-2 focus:ring-[#2874F0]/15 text-sm font-medium outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email for Tickets & Invoice</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-sm border border-slate-200 focus:border-[#2874F0] focus:ring-2 focus:ring-[#2874F0]/15 text-sm font-medium outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number (SMS Updates)</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-sm border border-slate-200 focus:border-[#2874F0] focus:ring-2 focus:ring-[#2874F0]/15 text-sm font-medium outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Passport / Government ID No.</label>
                  <input
                    type="text"
                    value={passport}
                    onChange={(e) => setPassport(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-sm border border-slate-200 focus:border-[#2874F0] focus:ring-2 focus:ring-[#2874F0]/15 text-sm font-medium outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Number of Travelers</label>
                <div className="flex items-center gap-2.5">
                  {[1, 2, 3, 4].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setTravelersCount(num)}
                      className={`px-4 py-2 rounded-sm text-xs font-bold transition-all cursor-pointer ${
                        travelersCount === num
                          ? 'bg-[#2874F0] text-white'
                          : 'bg-[#F1F3F6] text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {num} {num === 1 ? 'Adult' : 'Adults'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Summary Preview */}
              <div className="p-4 rounded-md bg-[#F1F3F6] border border-slate-200 flex items-center justify-between mt-4">
                <div>
                  <span className="text-xs text-slate-500">Base Fare ({travelersCount} Pax)</span>
                  <p className="text-base font-extrabold text-slate-900 tabular-nums">
                    ₹{(basePrice * travelersCount).toLocaleString('en-IN')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep('addons')}
                  className="px-6 py-2.5 rounded-sm bg-[#FFE500] hover:bg-[#f5dc00] text-slate-900 font-extrabold text-xs flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
                >
                  <span>Continue to Add-ons</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Add-ons */}
          {step === 'addons' && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-neutral-900">Customise Your Journey Experience</h4>

              {/* Travel Insurance */}
              <div
                onClick={() => setAddInsurance(!addInsurance)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start justify-between ${
                  addInsurance ? 'border-emerald-500 bg-emerald-50/40' : 'border-neutral-200 hover:border-neutral-300'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-5 h-5 rounded-md flex items-center justify-center mt-0.5 ${
                    addInsurance ? 'bg-emerald-500 text-white' : 'border border-neutral-300'
                  }`}>
                    {addInsurance && <CheckCircle2 className="w-4 h-4" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-emerald-600" />
                      <h5 className="text-xs font-bold text-neutral-900">Comprehensive Travel & Medical Cover</h5>
                    </div>
                    <p className="text-[11px] text-neutral-500 mt-0.5">
                      Covers flight delays, baggage loss up to ₹50,000 & cashless emergency medical cover.
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-neutral-900">+₹1,499 / pax</span>
              </div>

              {/* Lounge Access */}
              <div
                onClick={() => setAddLoungePass(!addLoungePass)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start justify-between ${
                  addLoungePass ? 'border-emerald-500 bg-emerald-50/40' : 'border-neutral-200 hover:border-neutral-300'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-5 h-5 rounded-md flex items-center justify-center mt-0.5 ${
                    addLoungePass ? 'bg-emerald-500 text-white' : 'border border-neutral-300'
                  }`}>
                    {addLoungePass && <CheckCircle2 className="w-4 h-4" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-500" />
                      <h5 className="text-xs font-bold text-neutral-900">Airport VIP Lounge & Fast Track Access</h5>
                    </div>
                    <p className="text-[11px] text-neutral-500 mt-0.5">
                      Complimentary hot buffet, shower facilities, and priority boarding at departures.
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-neutral-900">+₹999 / pax</span>
              </div>

              {/* Seat Preference */}
              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-2">Preferred Seating / Room Bedding</label>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { id: 'window', label: 'Window Seat / Ocean View' },
                    { id: 'aisle', label: 'Aisle Seat / Quiet Floor' },
                    { id: 'standard', label: 'Standard Automatic Assignment' }
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSeatPreference(opt.id as any)}
                      className={`p-3 rounded-sm border text-left text-xs font-medium transition-all cursor-pointer ${
                        seatPreference === opt.id
                          ? 'border-[#2874F0] bg-blue-50/50 font-bold text-[#2874F0]'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setStep('details')}
                  className="px-4 py-2 rounded-sm text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep('payment')}
                  className="px-6 py-2.5 rounded-sm bg-[#FFE500] hover:bg-[#f5dc00] text-slate-900 font-extrabold text-xs flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
                >
                  <span>Proceed to Payment</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Payment */}
          {step === 'payment' && (
            <div className="space-y-4">
              {/* Payment Methods */}
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3 rounded-sm border flex items-center justify-center gap-2 text-xs font-bold transition-all cursor-pointer ${
                    paymentMethod === 'card'
                      ? 'border-[#2874F0] bg-blue-50/60 text-[#2874F0] shadow-xs'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Credit / Debit</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  className={`p-3 rounded-sm border flex items-center justify-center gap-2 text-xs font-bold transition-all cursor-pointer ${
                    paymentMethod === 'upi'
                      ? 'border-[#2874F0] bg-blue-50/60 text-[#2874F0] shadow-xs'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <QrCode className="w-4 h-4" />
                  <span>UPI / QR</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('wallet')}
                  className={`p-3 rounded-sm border flex items-center justify-center gap-2 text-xs font-bold transition-all cursor-pointer ${
                    paymentMethod === 'wallet'
                      ? 'border-[#2874F0] bg-blue-50/60 text-[#2874F0] shadow-xs'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Lock className="w-4 h-4" />
                  <span>Net Banking</span>
                </button>
              </div>

              {paymentMethod === 'card' && (
                <div className="space-y-3 p-4 rounded-2xl border border-neutral-100 bg-neutral-50/50">
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">Card Number</label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-white text-sm font-mono outline-hidden"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-neutral-700 mb-1">Expiry (MM/YY)</label>
                      <input
                        type="text"
                        value={cardExp}
                        onChange={(e) => setCardExp(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-white text-sm font-mono outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-neutral-700 mb-1">CVV / CVC</label>
                      <input
                        type="password"
                        maxLength={4}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-white text-sm font-mono outline-hidden"
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'upi' && (
                <div className="p-6 rounded-2xl border border-dashed border-neutral-200 bg-neutral-50 text-center space-y-3">
                  <div className="w-24 h-24 mx-auto rounded-xl bg-white border border-neutral-200 p-2 flex items-center justify-center">
                    <QrCode className="w-20 h-20 text-neutral-800" />
                  </div>
                  <p className="text-xs font-bold text-neutral-800">Scan & Pay via GPay, PhonePe, or Paytm</p>
                  <p className="text-[11px] text-neutral-500">Auto-detecting payment confirmation upon transfer</p>
                </div>
              )}

              {paymentMethod === 'wallet' && (
                <div className="p-4 rounded-2xl border border-neutral-100 bg-neutral-50 text-xs text-neutral-600 space-y-2">
                  <p className="font-bold text-neutral-800">Select Bank for Instant Redirect:</p>
                  <div className="grid grid-cols-2 gap-2">
                    {['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank'].map((bank) => (
                      <div key={bank} className="p-2.5 rounded-xl bg-white border border-neutral-200 font-semibold text-neutral-800">
                        {bank}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Total Price Summary */}
              <div className="p-4 rounded-md bg-[#172337] text-white space-y-2">
                <div className="flex justify-between text-xs text-slate-300">
                  <span>Base Booking ({travelersCount} Pax)</span>
                  <span className="tabular-nums">₹{(basePrice * travelersCount).toLocaleString('en-IN')}</span>
                </div>
                {addInsurance && (
                  <div className="flex justify-between text-xs text-emerald-400">
                    <span>Travel & Medical Cover</span>
                    <span className="tabular-nums">₹{insuranceFee.toLocaleString('en-IN')}</span>
                  </div>
                )}
                {addLoungePass && (
                  <div className="flex justify-between text-xs text-[#FFE500]">
                    <span>VIP Lounge Passes</span>
                    <span className="tabular-nums">₹{loungeFee.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between text-xs text-slate-300">
                  <span>Taxes & Airport Surcharges (8%)</span>
                  <span className="tabular-nums">₹{taxes.toLocaleString('en-IN')}</span>
                </div>
                <div className="pt-2 border-t border-slate-700 flex justify-between items-center">
                  <span className="text-sm font-bold">Total Amount Payable</span>
                  <span className="text-lg font-extrabold text-[#FFE500] tabular-nums">
                    ₹{totalPrice.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Pay Action */}
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep('addons')}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-neutral-600 hover:bg-neutral-100"
                >
                  Back
                </button>
                <button
                  type="button"
                  disabled={loading}
                  onClick={handleConfirmPayment}
                  id="pay-now-btn"
                  className="px-8 py-3 rounded-sm bg-[#FFE500] hover:bg-[#f5dc00] text-slate-900 font-extrabold text-sm transition-all shadow-md active:scale-98 disabled:opacity-50 flex items-center gap-2 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
                      <span>Processing Payment...</span>
                    </>
                  ) : (
                    <span>Pay ₹{totalPrice.toLocaleString('en-IN')} & Confirm Booking</span>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: SUCCESS CONFIRMATION */}
          {step === 'success' && confirmedBooking && (
            <div id="booking-success-view" className="text-center py-4 space-y-5 animate-in zoom-in-95">
              <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto ring-8 ring-emerald-50/50">
                <CheckCircle2 className="w-9 h-9 stroke-[2.5]" />
              </div>

              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-2">
                  Booking Confirmed ✓
                </span>
                <h3 className="text-2xl font-black text-neutral-900">You're All Set to Fly!</h3>
                <p className="text-xs text-neutral-500 mt-1">
                  E-tickets & booking voucher sent to <span className="font-semibold text-neutral-800">{email}</span>
                </p>
              </div>

              {/* Booking Reference Card */}
              <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200 text-left space-y-3">
                <div className="flex justify-between items-center border-b border-neutral-200/80 pb-2.5">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-neutral-400">Booking Reference</span>
                    <p className="text-sm font-mono font-black text-neutral-900 tracking-wider">
                      {confirmedBooking.bookingRef}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase font-bold text-neutral-400">Amount Paid</span>
                    <p className="text-sm font-extrabold text-emerald-600">
                      ₹{confirmedBooking.totalAmount.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-neutral-400 block text-[10px]">Trip</span>
                    <span className="font-bold text-neutral-900 truncate block">{confirmedBooking.tripName}</span>
                  </div>
                  <div>
                    <span className="text-neutral-400 block text-[10px]">Travel Dates</span>
                    <span className="font-bold text-neutral-900">{confirmedBooking.travelDates}</span>
                  </div>
                  <div>
                    <span className="text-neutral-400 block text-[10px]">Lead Passenger</span>
                    <span className="font-bold text-neutral-900">{confirmedBooking.passengers[0]?.name}</span>
                  </div>
                  <div>
                    <span className="text-neutral-400 block text-[10px]">Status</span>
                    <span className="font-bold text-emerald-600 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Active Upcoming
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    const ticketText = `FRIENDLY HOLIDAYS BOOKING CONFIRMATION\nRef: ${confirmedBooking.bookingRef}\nTrip: ${confirmedBooking.tripName}\nDates: ${confirmedBooking.travelDates}\nPassenger: ${confirmedBooking.passengers[0]?.name}\nAmount Paid: ₹${confirmedBooking.totalAmount}\nStatus: Confirmed`;
                    const blob = new Blob([ticketText], { type: 'text/plain' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `FriendlyHolidays_${confirmedBooking.bookingRef}_Ticket.txt`;
                    a.click();
                  }}
                  className="flex-1 py-3 rounded-sm border border-[#2874F0] text-xs font-bold text-[#2874F0] hover:bg-blue-50 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download E-Ticket</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3 rounded-sm bg-[#FFE500] hover:bg-[#f5dc00] text-slate-900 font-extrabold text-xs transition-all shadow-xs cursor-pointer"
                >
                  View in My Trips
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
