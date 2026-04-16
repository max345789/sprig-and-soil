import Link from 'next/link';

export const metadata = {
  title: 'Fresh Microgreens Delivery in Pattambi',
  description: 'Farm-fresh microgreens delivered weekly in Pattambi. Harvested within 48 hours, no preservatives. Subscribe — Sprig & Soil Kerala.',
  alternates: { canonical: 'https://sprigandsoil.in/microgreens-pattambi' }
}

export default function PattambiLocation() {
  return (
    <>
      <section className="w-full section-surface py-24 md:py-[120px] section-fade-border">
        <div className="max-w-site mx-auto px-6 text-center">
          <span className="gold-line mx-auto" />
          <span className="text-[11px] font-body text-accent tracking-[0.2em] uppercase block mb-4 font-medium">Location</span>
          <h1 className="text-hero font-display text-text-primary mb-4 leading-tight">Pattambi</h1>
          <p className="text-lg font-body text-text-secondary max-w-lg mx-auto">Fresh microgreens, weekly delivery</p>
        </div>
      </section>

      <section className="w-full section-surface py-24">
        <div className="max-w-content mx-auto px-6">
          <div className="font-body text-text-secondary text-md leading-relaxed space-y-6 mb-12">
            <p>
              Sprig &amp; Soil was born right here in Pattambi, and it remains the heart of our operations. We wanted to bring truly fresh, nutrient-dense food to our own neighborhood, cutting out the long supply chains that degrade the quality of produce before it even reaches your kitchen.
            </p>
            <p>
              Every Saturday, we harvest our microgreens at their nutritional peak. By Sunday morning, they are delivered directly to homes across Pattambi. Whether you live near the town center or in the quieter residential areas, our delivery ensures you get your greens within 48 hours of harvest.
            </p>
            <p>
              We believe in simple, clean food. No preservatives, no complex packaging, just living plants grown in real soil and delivered fresh. Add them to your morning eggs, salads, or traditional meals for a massive nutritional boost.
            </p>
          </div>
          
          <div className="premium-card p-8 text-center mb-16 rounded-sm">
            <span className="gold-line mx-auto" />
            <h3 className="font-display text-2xl mb-2">Delivery in Pattambi</h3>
            <p className="font-body text-sm text-text-secondary mb-6">Every Sunday morning. Order by Thursday midnight.</p>
            <a href="https://wa.me/910000000000?text=Hi%2C+I'm+from+Pattambi+and+I'd+like+to+subscribe" className="btn-premium inline-flex items-center justify-center bg-whatsapp text-white font-body h-12 px-8 hover:bg-whatsapp-dark transition-all duration-300 whatsapp-glow rounded-sm">
              WhatsApp to Order
            </a>
          </div>
          
          <div className="pt-12 text-center text-sm font-body">
            <div className="premium-divider mb-12" />
            <p className="text-text-secondary mb-4">Also delivering to:</p>
            <div className="flex justify-center gap-4 text-primary">
              <Link href="/microgreens-valanchery" className="hover:text-accent transition-colors duration-300">Valanchery</Link>
              <span className="text-accent/30">·</span>
              <Link href="/microgreens-pallipuram" className="hover:text-accent transition-colors duration-300">Pallipuram</Link>
              <span className="text-accent/30">·</span>
              <Link href="/microgreens-pulamanthole" className="hover:text-accent transition-colors duration-300">Pulamanthole</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
