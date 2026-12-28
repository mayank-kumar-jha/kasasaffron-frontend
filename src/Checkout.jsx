import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from './context/CartContext';
import { useAdmin } from './context/AdminContext';
import { getCurrentUserLocal } from './api/auth.service';
import {
  FestiveGarlandHeader,
  FestiveChristmasTree,
  FestiveMiniBell,
  FestiveCornerSnowflake,
} from './components/ChristmasCartDecor';
import api from './api/client';
import CoinsPanel from './components/CoinsPanel';
import CroquettaCoin from './components/CroquettaCoin';
import { COINS_CHANGED, useCoins } from './components/useCoins';
import { getFlavourImage } from './utils/flavourImages';
import { trackInitiateCheckout, trackPurchase } from './utils/metaPixel';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

// Initialize Stripe with the publishable key from environment variables
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_placeholder');

function StripePaymentForm({ clientSecret, total, onPaymentSuccess, onPaymentError }) {
  const { t } = useTranslation();
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);
    setErrorMessage('');

    const cardElement = elements.getElement(CardElement);

    try {
      const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
        },
      });

      if (error) {
        setErrorMessage(error.message || 'Payment failed. Please check your card details.');
        setLoading(false);
        onPaymentError(error.message);
      } else if (paymentIntent.status === 'succeeded') {
        setLoading(false);
        onPaymentSuccess(paymentIntent.id);
      }
    } catch (err) {
      setErrorMessage('An unexpected error occurred during payment.');
      setLoading(false);
      onPaymentError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-[#FFFDF7] border border-[#E6C587]/40 rounded-xl p-5 shadow-sm">
        <label className="block text-sm font-bold text-[#4A0E1A] mb-3 uppercase tracking-wider">
          {t("checkout.cardLabel", "Credit or Debit Card")}
        </label>
        <div className="py-4 px-4 bg-white rounded-lg border border-gray-200 shadow-inner">
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: '15px',
                  color: '#4A0E1A',
                  fontFamily: 'sans-serif',
                  '::placeholder': {
                    color: '#aab7c4',
                  },
                },
                invalid: {
                  color: '#9e2146',
                },
              },
            }}
          />
        </div>
      </div>

      {errorMessage && (
        <div className="p-3 bg-red-50 text-red-600 border border-red-200 rounded-lg text-sm text-center font-medium">
          {errorMessage}
        </div>
      )}

      <button
        type="submit"
        disabled={!stripe || loading}
        className="w-full bg-[#8B2332] hover:bg-[#721c27] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg disabled:opacity-50 cursor-pointer"
      >
        {loading ? (
          <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
        ) : (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
        )}
        {loading ? t('checkout.processing') : `${t("checkout.payBtn")} €${total.toFixed(2)}`}
      </button>
    </form>
  );
}

export default function Checkout() {
  const { t, i18n } = useTranslation();
  const { cartItems, cartSubtotal, updateQuantity, removeFromCart, clearCart } = useCart();
  const { christmasTheme, flavours } = useAdmin();
  const coins = useCoins();
  const [rewardId, setRewardId] = useState('');
  const [freeOrder, setFreeOrder] = useState(false);
  const [coinsUsed, setCoinsUsed] = useState(0);
  const [coinsEarned, setCoinsEarned] = useState(0);
  const navigate = useNavigate();
  const [user, setUser] = useState(getCurrentUserLocal());

  const [formData, setFormData] = useState({
    fullName: user ? user.name : '',
    phone: '',
    pickupDate: '',
    notes: ''
  });

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const localeMap = { cat: 'ca-ES', es: 'es-ES', en: 'en-GB' };
    const locale = localeMap[i18n.language] || 'en-GB';
    return new Date(dateStr).toLocaleDateString(locale, {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  useEffect(() => {
    const handleAuthChange = () => {
      const currentUser = getCurrentUserLocal();
      setUser(currentUser);
      if (currentUser && !formData.fullName) {
        setFormData(prev => ({ ...prev, fullName: currentUser.name }));
      }
    };
    window.addEventListener('userStateChange', handleAuthChange);
    return () => window.removeEventListener('userStateChange', handleAuthChange);
  }, [formData.fullName]);

  const [step, setStep] = useState('details'); // 'details' | 'payment' | 'success'
  const [clientSecret, setClientSecret] = useState('');
  const [orderId, setOrderId] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [paymentTxId, setPaymentTxId] = useState('');
  const [formErrors, setFormErrors] = useState({});

  // The thank-you screen is short, so bring it into view
  useEffect(() => {
    if (step === 'success') window.scrollTo(0, 0);
  }, [step]);

  const vat = cartSubtotal * 0.10;
  const total = cartSubtotal + vat;

  // Free pack paid for with croquetta coins
  const nameOf = (flavour) => flavour.name?.[i18n.language] || flavour.name?.en || flavour.name?.es || flavour.spanishName;
  const eligibleIds = coins.config?.eligibleProductIds || [];
  const rewardOptions = (flavours || []).filter((f) => typeof f.id === 'string'
    && (!f.status || f.status === 'ACTIVE')
    && (eligibleIds.length === 0 || eligibleIds.includes(f.id)));
  const canClaim = Boolean(user && coins.enabled
    && coins.balance >= coins.config.coinsPerReward
    && (cartItems.length > 0 || coins.config.allowFreeOnlyOrder));
  const reward = canClaim ? rewardOptions.find((f) => f.id === rewardId) : undefined;

  // Removed the strict on-mount redirect so guests can view their cart items

  const getNextWeekday = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1); // start from tomorrow
    while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;
    let error = '';

    if (name === 'phone') {
      const digitsOnly = value.replace(/[^0-9]/g, '');
      if (value !== digitsOnly && value.replace('+', '') !== digitsOnly) {
        error = t('checkout.errPhoneDigits', 'Phone number must contain digits only.');
      } else if (digitsOnly.length > 10) {
        error = t('checkout.errPhoneLength', 'Phone number cannot exceed 10 digits.');
      }
      newValue = digitsOnly.slice(0, 10);
    }

    if (name === 'pickupDate' && value) {
      const [y, m, d] = value.split('-').map(Number);
      const day = new Date(y, m - 1, d).getDay();
      if (day === 0 || day === 6) {
        error = t('checkout.errWeekday', 'Pickup is only available Monday to Friday. Please select a weekday.');
        newValue = ''; // clear the value so they must pick again
      }
    }

    setFormErrors(prev => ({ ...prev, [name]: error }));
    setFormData(prev => ({ ...prev, [name]: newValue }));
  };

  const handleProceedToPayment = async (e) => {
    e.preventDefault();
    setError('');

    if (!user) {
      navigate('/auth');
      return;
    }

    if (!formData.fullName || !formData.phone || !formData.pickupDate) {
      setError(t('checkout.errRequired', 'Please fill in all required fields marked with *'));
      return;
    }

    setLoading(true);
    try {
      // Create order and checkout session on backend
      const checkoutItems = cartItems.map(item => ({
        productId: item.id.toString(), // Support mock numeric ID translation on backend fallback
        quantity: item.quantity,
        size: item.size
      }));

      const { data } = await api.post('/orders/checkout', {
        items: checkoutItems,
        rewardProductId: reward?.id,
        notes: `Pickup: ${formData.pickupDate}. Notes: ${formData.notes}`
      });

      setCoinsUsed(reward ? coins.config.coinsPerReward : 0);

      if (data?.data?.free) {
        // Only the free pack: nothing to pay
        setOrderId(data.data.orderId);
        setFreeOrder(true);
        clearCart();
        setStep('success');
        window.dispatchEvent(new Event(COINS_CHANGED));
      } else if (data?.data?.clientSecret) {
        setClientSecret(data.data.clientSecret);
        setOrderId(data.data.orderId);
        trackInitiateCheckout(cartItems, total);
        setStep('payment');
      } else {
        throw new Error('Failed to create payment intent');
      }
    } catch (err) {
      setError(err?.response?.data?.message || err.message || 'Error communicating with checkout backend.');
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentSuccess = async (txId) => {
    setPaymentTxId(txId);
    const purchaseItems = [...cartItems];
    const purchaseTotal = total;
    const purchaseOrderId = orderId;
    
    // Explicitly confirm payment with backend in case webhook is delayed or misses
    try {
      const { data } = await api.post('/orders/confirm-payment', { paymentIntentId: txId, orderId: purchaseOrderId });
      setCoinsEarned(data?.data?.coinsEarned || 0);
      window.dispatchEvent(new Event(COINS_CHANGED));
    } catch (err) {
      console.error('Failed to confirm payment status with backend:', err);
    }

    trackPurchase({
      orderId: purchaseOrderId,
      items: purchaseItems,
      total: purchaseTotal,
    });

    clearCart();
    setStep('success');
  };

  const handlePaymentError = (msg) => {
    setError(msg || 'Credit card authorization failed.');
  };

  // Removed strict user block so the cart can render for guests
  if (step === 'success') {
    return (
      <div className="min-h-screen bg-[#FCFBF9] flex items-center justify-center pt-[100px] pb-20 px-4">
        <div className="max-w-md w-full bg-white rounded-3xl border border-[#E6C587]/40 shadow-xl p-8 text-center flex flex-col items-center relative overflow-hidden">
          {christmasTheme && (
            <>
              <div className="kasa-festive-shimmer-bar absolute top-0 left-0 right-0 h-1.5" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-28 overflow-hidden">
                {['#b71c32', '#E6C587', '#165b33', '#d4af37', '#b71c32', '#E6C587'].map((color, i) => (
                  <span
                    key={i}
                    style={{
                      position: 'absolute',
                      top: '-8px',
                      left: `${12 + i * 15}%`,
                      width: i % 2 === 0 ? '8px' : '6px',
                      height: i % 2 === 0 ? '8px' : '6px',
                      borderRadius: i % 3 === 0 ? '50%' : '2px',
                      backgroundColor: color,
                      animation: `kasaFestiveConfetti ${2.8 + (i % 3) * 0.6}s ease-in ${i * 0.25}s infinite`,
                    }}
                  />
                ))}
              </div>
              <span className="mb-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8b1525]/10 border border-[#b71c32]/25 text-[#8b1525] text-[10px] font-bold uppercase tracking-widest">
                🎄 Merry Christmas &amp; Happy Holidays
              </span>
            </>
          )}
          <div className="w-16 h-16 rounded-full bg-[#E6C587]/20 border border-[#E6C587] flex items-center justify-center text-[#B8893A] text-3xl mb-6 animate-bounce">
            ✓
          </div>
          <h2 className="text-3xl font-serif text-[#4A0E1A] mb-2" style={{ fontFamily: "'Cinzel', serif" }}>
            {t('checkout.thankYou', 'Thank You!')}
          </h2>
          <p className="text-[#4A0E1A]/80 mb-6 text-sm">{freeOrder ? t('coins.freeSuccess') : t('checkout.successDescription', 'Your payment was processed successfully. Your Spanish gourmet croquetas will be prepared for pickup.')}</p>

          {(coinsEarned > 0 || coinsUsed > 0) && (
            <div className="flex items-center gap-2 mb-6 text-sm font-bold text-[#B8893A]">
              <CroquettaCoin size={28} />
              <span>
                {coinsEarned > 0 && <span className="block">{t('coins.earned', { count: coinsEarned })}</span>}
                {coinsUsed > 0 && <span className="block">{t('coins.spent', { count: coinsUsed })}</span>}
              </span>
            </div>
          )}
          
          <div className="w-full bg-[#FFFDF7] border border-[#E6C587]/30 rounded-xl p-5 mb-8 text-left space-y-3">
            <div>
              <p className="text-[10px] text-[#B8893A] font-bold uppercase tracking-widest">{t('checkout.orderId', 'Order ID')}</p>
              <p className="text-xs font-mono text-[#4A0E1A] font-bold">{orderId}</p>
            </div>
            <div>
              <p className="text-[10px] text-[#B8893A] font-bold uppercase tracking-widest">{t('checkout.pickupDateShort', 'Pickup Date')}</p>
              <p className="text-sm text-[#4A0E1A] font-bold">
                {formatDate(formData.pickupDate)}
              </p>
            </div>
            <div>
              <p className="text-[10px] text-[#B8893A] font-bold uppercase tracking-widest">{t('checkout.pickupLocation', 'Pickup Location')}</p>
              <p className="text-xs text-[#4A0E1A]/80 leading-relaxed font-bold">
                Kasa Saffron Croqueteria<br/>
                Gran Via Corts Catalanes 162, Local 27<br/>
                08038 Barcelona, Spain
              </p>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Gran+Via+de+les+Corts+Catalanes+162+Local+27+08038+Barcelona+Spain"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-[#B8893A] hover:text-[#4A0E1A] font-semibold transition-colors"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{t('checkout.getDirectionsMaps', 'Get Directions on Google Maps')}</span>
              </a>
            </div>
          </div>

          <Link to="/flavours" className="w-full bg-[#4A0E1A] hover:bg-[#310911] text-white py-3.5 rounded-xl font-bold transition-all shadow-md">
            {t('checkout.orderMore', 'Order More Flavours')}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fdfaf5] via-[#f8eedf] to-[#f4e4cf] font-sans text-[#4A0E1A] pt-[100px] pb-20 relative overflow-hidden">
      {/* Background Floral Elements */}
      <img
        src="/Images/FLOWER.png"
        alt=""
        className="absolute top-[-5%] right-[-5%] w-[400px] pointer-events-none drop-shadow-sm opacity-10 rotate-45 z-0"
      />
      <img
        src="/Images/Hibiscus.png"
        alt=""
        className="absolute bottom-10 left-[10%] w-[500px] pointer-events-none drop-shadow-sm opacity-[0.04] z-0"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col items-center justify-center mb-10">
          <img src="/Images/Logo.png" alt="Kasa Saffron" className="w-16 h-16 object-contain mb-4" />
          <h1 className="text-4xl md:text-5xl font-serif text-center text-saffron tracking-wide drop-shadow-sm" style={{ fontFamily: "'Cinzel', serif" }}>
            {t('checkout.secureCheckout', 'Secure Checkout')}
          </h1>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm font-medium text-center shadow-sm">
            {error}
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Left Column */}
          <div className="flex-1 space-y-8">
            
            {step === 'details' ? (
              <form onSubmit={handleProceedToPayment} className="space-y-6">
                {/* Store Pickup */}
                <div className="bg-white/80 backdrop-blur-md rounded-3xl border border-white shadow-[0_8px_30px_rgba(0,0,0,0.04)] p-6 md:p-8 relative overflow-hidden group hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all duration-500">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2.5 bg-saffron/10 rounded-2xl text-saffron group-hover:scale-110 group-hover:bg-saffron group-hover:text-white transition-all duration-300">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <h2 className="text-xl md:text-2xl font-serif text-[#4A0E1A]">{t('checkout.storePickup', 'Store Pickup')}</h2>
                  </div>
                  <p className="text-[#4A0E1A]/80 mb-6 text-sm">{t('checkout.storePickupSub', 'Your order will be freshly prepared and ready for pickup.')}</p>
                  
                  <div className="bg-gradient-to-r from-[#FFFDF7] to-transparent border border-[#E6C587]/30 rounded-2xl p-5 relative overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-4 group-hover:border-[#E6C587]/60 transition-colors duration-300">
                    <div className="flex items-start gap-4 z-10">
                      <div className="bg-[#FCF5E3] p-2.5 rounded-full shadow-inner shrink-0">
                        <svg className="w-5 h-5 text-[#B8893A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-bold text-[#4A0E1A] text-sm md:text-base mb-1 font-cinzel">Kasa Saffron Croqueteria</h3>
                        <p className="text-[#4A0E1A]/70 text-xs md:text-sm leading-relaxed">
                          Gran Via Corts Catalanes 162, Local 27<br/>
                          08038 Barcelona, Spain
                        </p>
                      </div>
                    </div>

                    <a
                      href="https://www.google.com/maps/dir/?api=1&destination=Gran+Via+de+les+Corts+Catalanes+162+Local+27+08038+Barcelona+Spain"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="z-10 self-start sm:self-center inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#FCF5E3] hover:bg-[#B8893A] text-[#B8893A] hover:text-white rounded-xl border border-[#E6C587]/50 text-xs font-semibold transition-all duration-300 shadow-sm hover:shadow"
                      title={t('checkout.getDirections', 'Get Directions')}
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      <span>{t('checkout.getDirections', 'Get Directions')}</span>
                    </a>

                    {/* Decorative Saffron Flower */}
                    <img src="/Images/Saffron_Flower.png" alt="" className="absolute right-0 bottom-0 w-32 h-auto object-contain opacity-20 translate-x-4 translate-y-4 group-hover:scale-110 group-hover:opacity-40 transition-all duration-700 pointer-events-none" />
                  </div>

                  {/* Interactive Google Map Frame */}
                  <div className="mt-5 rounded-2xl overflow-hidden border border-[#E6C587]/40 shadow-sm bg-[#FFFDF7]">
                    {/* Map Header Bar */}
                    <div className="flex items-center justify-between px-4 py-2.5 bg-gradient-to-r from-[#FFFDF7] to-[#FCF5E3] border-b border-[#E6C587]/30 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="relative flex h-2.5 w-2.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-saffron opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-saffron"></span>
                        </span>
                        <span className="font-semibold text-[#4A0E1A]">{t('checkout.interactiveMap', 'Interactive Pickup Map')}</span>
                      </div>
                      <span className="text-[#4A0E1A]/60 text-[11px] hidden sm:inline">{t('checkout.mapHint', 'Click map to interact or open full navigation')}</span>
                    </div>

                    {/* Google Maps Embed iframe Container */}
                    <div className="relative w-full h-[240px] md:h-[280px] bg-[#f5ede2]">
                      <iframe
                        title="Store Pickup Location - Kasa Saffron Croqueteria"
                        src="https://maps.google.com/maps?q=Gran%20Via%20de%20les%20Corts%20Catalanes%20162,%2008038%20Barcelona,%20Spain&t=&z=16&ie=UTF8&iwloc=&output=embed"
                        className="w-full h-full border-0"
                        loading="lazy"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                      />

                      {/* Floating Open in Google Maps Action Button */}
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=Gran+Via+de+les+Corts+Catalanes+162+Local+27+08038+Barcelona+Spain"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-2 px-3.5 py-2 bg-[#4A0E1A] hover:bg-[#310911] text-[#FFFDF7] text-xs font-semibold rounded-xl shadow-lg border border-[#E6C587]/40 transition-all duration-200 hover:scale-105 group/gbtn"
                        title={t('checkout.openInGoogleMaps', 'Open in Google Maps')}
                      >
                        <svg className="w-3.5 h-3.5 text-[#E6C587]" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                        </svg>
                        <span>{t('checkout.openInGoogleMaps', 'Open in Google Maps')}</span>
                        <svg className="w-3 h-3 text-[#E6C587]/80 group-hover/gbtn:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Your Details */}
                <div className="bg-white/80 backdrop-blur-md rounded-3xl border border-white shadow-[0_8px_30px_rgba(0,0,0,0.04)] p-6 md:p-8 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all duration-500">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2.5 bg-saffron/10 rounded-2xl text-saffron">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <h2 className="text-xl md:text-2xl font-serif text-[#4A0E1A]">{t('checkout.yourDetails', 'Your Details')}</h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="block text-sm font-medium text-[#4A0E1A] mb-2">
                        <span className="flex items-center gap-2">
                          <svg className="w-4 h-4 text-[#4A0E1A]/60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                          {t('checkout.fullName', 'Full name *')}
                        </span>
                      </label>
                      <input type="text" name="fullName" value={formData.fullName} onChange={handleInputChange} required className="w-full px-4 py-3 rounded-lg border border-[#E6C587]/40 focus:border-[#B8893A] focus:ring-1 focus:ring-[#B8893A] outline-none transition-colors text-sm" placeholder={t('checkout.namePlaceholder', 'e.g. John Doe')} />
                    </div>
                    <div className="relative">
                      <label className="block text-sm font-medium text-[#4A0E1A] mb-2">
                        <span className="flex items-center gap-2">
                          <svg className="w-4 h-4 text-[#4A0E1A]/60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                          {t('checkout.phone', 'Phone number *')}
                        </span>
                      </label>
                      <input type="tel" inputMode="numeric" name="phone" value={formData.phone} onChange={handleInputChange} required 
                        className={`w-full px-4 py-3 rounded-lg border focus:ring-1 outline-none transition-colors text-sm ${
                          formErrors.phone ? 'border-red-400 focus:border-red-400 focus:ring-red-400' : 'border-[#E6C587]/40 focus:border-[#B8893A] focus:ring-[#B8893A]'
                        }`} placeholder={t('checkout.phonePlaceholder', 'e.g. 681819652')} />
                      {formErrors.phone && (
                        <p className="text-[10px] text-red-500 mt-1 absolute -bottom-5 left-0">{formErrors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="mb-5">
                    <label className="block text-sm font-medium text-[#4A0E1A] mb-2">
                      <span className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-[#4A0E1A]/60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        {t('checkout.pickupDate', 'Pickup date *')}
                      </span>
                    </label>
                    <input 
                      type="date" 
                      name="pickupDate" 
                      value={formData.pickupDate} 
                      onChange={handleInputChange} 
                      required 
                      min={getNextWeekday()}
                      className="w-full px-4 py-3 rounded-lg border border-[#E6C587]/40 focus:border-[#B8893A] focus:ring-1 focus:ring-[#B8893A] outline-none transition-colors text-sm text-[#4A0E1A]" 
                    />
                    {formErrors.pickupDate && (
                      <p className="mt-1 text-xs text-red-600">{formErrors.pickupDate}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#4A0E1A] mb-2">
                      <span className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-[#4A0E1A]/60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                        {t('checkout.notes', 'Notes (preferred pickup time, etc.)')}
                      </span>
                    </label>
                    <textarea name="notes" value={formData.notes} onChange={handleInputChange} rows="2" className="w-full px-4 py-3 rounded-lg border border-[#E6C587]/40 focus:border-[#B8893A] focus:ring-1 focus:ring-[#B8893A] outline-none transition-colors text-sm resize-none" placeholder={t('checkout.notesPlaceholder', 'E.g. Pickup at 6 PM')}></textarea>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={(cartItems.length === 0 && !reward) || loading || Object.values(formErrors).some(err => err)}
                  className="w-full bg-gradient-to-r from-saffron to-saffron-dark text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_4px_15px_rgba(189,86,26,0.3)] hover:shadow-[0_8px_25px_rgba(189,86,26,0.4)] hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none cursor-pointer group"
                >
                  {loading ? (
                    <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                  ) : (
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                  )}
                  {loading ? t('checkout.processing') : (!user ? t('checkout.signInToProceed') : (reward && cartItems.length === 0 ? t('coins.claimBtn') : t('checkout.proceedBtn')))}
                </button>
              </form>
            ) : (
              // STRIPE PAYMENT STEP
              <div className="bg-white/80 backdrop-blur-md rounded-3xl border border-white shadow-[0_8px_30px_rgba(0,0,0,0.04)] p-6 md:p-8 space-y-6 animate-[fadeIn_0.5s_ease-out]">
                <div className="flex items-center gap-3 mb-4 border-b border-[#E6C587]/10 pb-4">
                  <button onClick={() => setStep('details')} className="text-saffron hover:text-saffron-dark flex items-center gap-1.5 text-sm font-bold transition-colors">
                    {t('checkout.editDetails', '← Edit details')}
                  </button>
                  <span className="text-gray-300">|</span>
                  <h2 className="text-xl md:text-2xl font-serif text-[#4A0E1A]">{t("checkout.paymentTitle")}</h2>
                </div>

                <Elements stripe={stripePromise} options={{ clientSecret }}>
                  <StripePaymentForm
                    clientSecret={clientSecret}
                    total={total}
                    onPaymentSuccess={handlePaymentSuccess}
                    onPaymentError={handlePaymentError}
                  />
                </Elements>
              </div>
            )}
          </div>

          {/* Right Column */}
          <div className="w-full lg:w-[400px]">
            <div className={`backdrop-blur-md rounded-3xl border p-6 md:p-8 sticky top-24 relative group overflow-hidden transition-all duration-300 ${
              christmasTheme
                ? 'bg-gradient-to-b from-[#FFFDF9] via-[#FFF9F2] to-[#FCEEE5] border-[#B8893A]/45 shadow-[0_18px_46px_rgba(92,13,25,0.16)] ring-1 ring-[#E6C587]/55'
                : 'bg-white/90 border-white shadow-[0_8px_30px_rgba(0,0,0,0.05)]'
            }`}>
              {christmasTheme ? (
                <>
                  {/* Pine garland with crimson bow & swaying golden bells */}
                  <FestiveGarlandHeader />
                  {/* Whisper-thin antique-gold snowflake corner filigrees */}
                  <FestiveCornerSnowflake className="absolute bottom-3 left-3 w-12 h-12 opacity-20" />
                  <FestiveCornerSnowflake className="absolute bottom-3 right-3 w-10 h-10 opacity-15" />
                  <div className="absolute top-12 right-0 w-36 h-36 bg-[#B8893A]/10 rounded-full blur-3xl pointer-events-none" />
                </>
              ) : (
                <div className="absolute top-0 right-0 w-32 h-32 bg-saffron/5 rounded-full blur-3xl pointer-events-none group-hover:bg-saffron/10 transition-colors duration-500"></div>
              )}
              
              <div className={`flex items-center justify-between gap-3 mb-6 pb-4 relative z-10 ${
                christmasTheme ? 'border-b border-[#B8893A]/25' : 'border-b border-[#E6C587]/20'
              }`}>
                <div className="flex items-center gap-3">
                  {christmasTheme ? (
                    <FestiveMiniBell size={26} className="shrink-0" />
                  ) : (
                    <svg className="w-6 h-6 text-[#8B2332]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                  )}
                  <h2 className="text-xl md:text-2xl font-serif text-[#4A0E1A]">
                    {t('checkout.orderSummary', 'Order Summary')}
                  </h2>
                </div>
                {christmasTheme && (
                  <span className="text-[11px] text-[#B8893A] tracking-[0.2em]" aria-hidden="true">❄</span>
                )}
              </div>

              {/* Cart Items */}
              <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-1 relative z-10">
                {reward && (
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                      <img src={getFlavourImage(reward)} alt={nameOf(reward)} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-[#4A0E1A] text-xs truncate">{nameOf(reward)}</h4>
                      <p className="text-[#4A0E1A]/60 text-[10px] mt-1">{coins.config.rewardSize} · {t('coins.freeWith', { cost: coins.config.coinsPerReward })}</p>
                    </div>
                    <p className="font-bold text-green-700 text-xs uppercase">{t('coins.free')}</p>
                  </div>
                )}
                {cartItems.length === 0 ? (
                  reward ? null :
                  christmasTheme ? (
                    <div className="rounded-2xl bg-gradient-to-b from-[#FFFDF9]/90 to-[#F9ECE3]/75 border border-[#B8893A]/25 p-6 text-center shadow-inner">
                      <div className="mb-3 flex justify-center">
                        <FestiveChristmasTree size={116} />
                      </div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#B8893A] mb-1">
                        ✦ Season&apos;s Greetings ✦
                      </p>
                      <p className="text-sm font-serif text-[#4A0E1A] mb-1">
                        {t("checkout.empty")}
                      </p>
                      <p className="text-[11px] text-[#4A0E1A]/60 leading-relaxed mb-4">
                        Handcrafted flavours for the festive table.
                      </p>
                      <Link
                        to="/flavours"
                        className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-gradient-to-r from-[#5C0D19] to-[#8B1525] text-[#FFF8EE] text-xs font-semibold tracking-wide shadow-sm hover:shadow-md border border-[#E6C587]/40 transition-all"
                      >
                        <span>Explore Flavours</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  ) : (
                    <p className="text-[#4A0E1A]/60 text-sm text-center py-4">{t("checkout.empty")}</p>
                  )
                ) : (
                  cartItems.map((item, idx) => (
                    <div key={`${item.id}-${item.size}-${idx}`} className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-[#4A0E1A] text-xs truncate">{item.name}</h4>
                        <div className="flex items-center gap-1.5 mt-1">
                          <p className="text-[#4A0E1A]/60 text-[10px]">{item.size}</p>
                          {step === 'details' && (
                            <div className="flex items-center border border-[#E6C587]/40 rounded-md overflow-hidden bg-white">
                              <button 
                                onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                                className="px-1.5 py-0.5 text-[#4A0E1A] hover:bg-[#E6C587]/20 transition-colors text-[10px]"
                              >-</button>
                              <span className="px-1.5 text-[10px] font-bold text-[#4A0E1A] border-x border-[#E6C587]/20">
                                {item.quantity}
                              </span>
                              <button 
                                onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                                className="px-1.5 py-0.5 text-[#4A0E1A] hover:bg-[#E6C587]/20 transition-colors text-[10px]"
                              >+</button>
                            </div>
                          )}
                          {step === 'payment' && (
                            <span className="text-[#4A0E1A]/80 text-[10px]">{t("checkout.qty")} {item.quantity}</span>
                          )}
                          {step === 'details' && (
                            <button 
                              onClick={() => removeFromCart(item.id, item.size)}
                              className="text-[#8B2332] hover:text-red-600 transition-colors p-0.5"
                              title="Remove item"
                            >
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                            </button>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-[#4A0E1A] text-xs">€{(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <CoinsPanel
                coins={coins}
                signedIn={Boolean(user)}
                total={total}
                hasItems={cartItems.length > 0}
                options={rewardOptions}
                rewardId={rewardId}
                onPick={setRewardId}
                locked={step !== 'details'}
                nameOf={nameOf}
              />

              {/* Selected Date Echo */}
              {formData.pickupDate && (
                <div className="bg-[#FFFDF7] border border-[#E6C587]/30 rounded-xl p-4 flex items-center gap-3 mb-6">
                  <svg className="w-5 h-5 text-[#B8893A]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                  <div>
                    <p className="text-[#B8893A] text-xs font-bold mb-0.5">{t('checkout.pickupDateShort', 'Pickup date')}</p>
                    <p className="text-[#4A0E1A] text-xs font-bold">{formatDate(formData.pickupDate)}</p>
                  </div>
                </div>
              )}

              {/* Subtle festive tree ornament divider when cart has items */}
              {christmasTheme && cartItems.length > 0 && (
                <div className="flex items-center justify-center gap-3 my-4 relative z-10" aria-hidden="true">
                  <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#B8893A]/40 to-transparent" />
                  <FestiveMiniBell size={18} />
                  <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#B8893A]/40 to-transparent" />
                </div>
              )}

              {/* Totals */}
              <div className="space-y-3 border-t border-[#E6C587]/20 pt-4 mb-6">
                <div className="flex justify-between text-sm text-[#4A0E1A]/70">
                  <span>{t("checkout.subtotal")}</span>
                  <span>€{cartSubtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-[#4A0E1A]/70">
                  <span>{t("checkout.vat")}</span>
                  <span>€{vat.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between items-center border-t border-[#E6C587]/20 pt-4 mb-8">
                <span className="text-xl font-serif text-[#4A0E1A]">{t("checkout.total")}</span>
                <span className="text-3xl font-serif text-[#B8893A]">€{total.toFixed(2)}</span>
              </div>

              <Link to="/flavours" className="w-full flex items-center justify-center gap-2 text-[#4A0E1A]/70 hover:text-[#4A0E1A] transition-colors text-sm font-medium">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                {t('checkout.backToFlavours', 'Back to flavours')}
              </Link>
            </div>
          </div>
          
        </div>
      </div>

    </div>
  );
}
