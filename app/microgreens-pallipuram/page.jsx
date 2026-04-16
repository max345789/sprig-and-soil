import Link from 'next/link';

export const metadata = {
  title: 'Fresh Microgreens Delivery in Pallipuram',
  description: 'Get fresh microgreens delivered in Pallipuram, Pattambi block. Grown locally, no chemicals. Weekly subscription — Sprig & Soil Kerala.',
  alternates: { canonical: 'https://sprigandsoil.in/microgreens-pallipuram' }
}

export default function PallipuramLocation() {
  return (
    <>
      <section className="w-full section-surface py-24 md:py-[120px] section-fade-border">
        <div className="max-w-site mx-auto px-6 text-center">
          <span className="gold-line mx-auto" />
          <span className="text-[11px] font-body text-accent tracking-[0.2em] uppercase block mb-4 font-medium">Location</span>
          <h1 className="text-hero font-display text-text-primary mb-4 leading-tight">Pallipuram</h1>
          <p className="text-lg font-body text-text-secondary max-w-lg mx-auto">Fresh microgreens, weekly delivery</p>
        </div>
      </section>

      <section className="w-full section-surface py-24">
        <div className="max-w-content mx-auto px-6">
          <div className="font-body text-text-secondary text-md leading-relaxed space-y-6 mb-12">
            <p>
              Sprig &amp; Soil serves Pallipuram and its surrounding neighborhoods with premium, locally-grown microgreens. We noticed a massive gap between the quality of greens available in supermarkets and what food should actually taste like, which drove us to establish our hyper-local farm.
            </p>
            <p>
              Due to our close proximity, delivering to Pallipuram allows us to fulfill our signature 48-hour promise. We harvest on Saturday, ensuring the plants retain up to 40x the nutrients of their fully-grown counterparts, and drop them off at your door on Sunday morning.
            </p>
            <p>
              We skip the cold storage, the plastic clamshell packaging from faraway states, and the unnecessary preservatives. What you get every week is pure, vibrant, living greens perfect for garnishes, salads, or smoothies. Subscribe directly via WhatsApp and experience the difference.
            </p>
          </div>
          
          <div className="premium-card p-8 text-center mb-16 rounded-sm">
            <span className="gold-line mx-auto" />
            <h3 className="font-display text-2xl mb-2">Delivery in Pallipuram</h3>
            <p className="font-body text-sm text-text-secondary mb-6">Every Sunday morning. Order by Thursday midnight.</p>
            <a href="https://wa.me/910000000000?text=Hi%2C+I'm+from+Pallipuram+and+I'd+like+to+subscribe" className="btn-premium inline-flex items-center justify-center bg-whatsapp text-white font-body h-12 px-8 hover:bg-whatsapp-dark transition-all duration-300 whatsapp-glow rounded-sm">
              WhatsApp to Order
            </a>
          </div>
          
          <div className="pt-12 text-center text-sm font-body">
            <div className="premium-divider mb-12" />
            <p className="text-text-secondary mb-4">Also delivering to:</p>
            <div className="flex justify-center gap-4 text-primary">
              <Link href="/microgreens-pattambi" className="hover:text-accent transition-colors duration-300">Pattambi</Link>
              <span className="text-accent/30">·</span>
              <Link href="/microgreens-valanchery" className="hover:text-accent transition-colors duration-300">Valanchery</Link>
              <span className="text-accent/30">·</span>
              <Link href="/microgreens-pulamanthole" className="hover:text-accent transition-colors duration-300">Pulamanthole</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
