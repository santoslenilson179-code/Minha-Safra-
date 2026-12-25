import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import HomeOverview from './components/HomeOverview';
import ComoFunciona from './components/ComoFunciona';
import Oferta from './components/Oferta';
import Faq from './components/Faq';
import Fechamento from './components/Fechamento';
import Footer from './components/Footer';
import CheckoutModal from './components/CheckoutModal';

const CAKTO_CHECKOUT_URL = 'https://pay.cakto.com.br/6azps8w_1263141';

export default function App() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const handleOpenCheckout = () => {
    try { const w = window as any; if (window.location.hostname === 'minha-safra.vercel.app' && typeof w.fbq === 'function') w.fbq('track', 'InitiateCheckout', { content_name: 'Minha Safra', value: 37.90, currency: 'BRL' }); } catch {}
    try {
      const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
      const isMobileOrInApp =
        /Android|iPhone|iPad|iPod|WhatsApp|Instagram|FBAN|FBAV|Mobile/i.test(ua) ||
        (typeof window !== 'undefined' && window.innerWidth < 768);

      if (isMobileOrInApp) {
        window.location.assign(CAKTO_CHECKOUT_URL);
        return;
      }

      window.location.assign(CAKTO_CHECKOUT_URL);
    } catch {
      window.location.assign(CAKTO_CHECKOUT_URL);
    }
  };

  return (
    <div className="min-h-screen overflow-x-clip flex flex-col bg-[#FAF8F5] text-stone-900 selection:bg-emerald-200 selection:text-emerald-950 font-sans">
      {/* Top Header */}
      <Header onOpenCheckout={handleOpenCheckout} />

      <main className="flex-1">
        {/* 01 — HERO: Dor + solução + fotografia do trator e plantação */}
        <Hero onOpenCheckout={handleOpenCheckout} />

        {/* 02 — DEMONSTRAÇÃO CURTA: mockup da Home real */}
        <HomeOverview />

        {/* 03 — COMO FUNCIONA: 3 passos objetivos */}
        <ComoFunciona />

        {/* 04 — OFERTA COMERCIAL: R$ 37,90 pagamento único */}
        <Oferta onOpenCheckout={handleOpenCheckout} />

        {/* 05 — FAQ: Dúvidas principais */}
        <Faq />

        {/* 06 — CTA FINAL: Fotografia rural entardecer + CTA */}
        <Fechamento onOpenCheckout={handleOpenCheckout} />
      </main>

      {/* FOOTER */}
      <Footer />

      {/* CHECKOUT MODAL */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />
    </div>
  );
}
