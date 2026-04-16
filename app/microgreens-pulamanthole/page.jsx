import Link from 'next/link';

export const metadata = {
  title: 'Fresh Microgreens Delivery in Pulamanthole',
  description: 'Weekly microgreen delivery in Pulamanthole. Grown on the banks of Kunthippuzha, delivered fresh every Sunday. Sprig & Soil Kerala.',
  alternates: { canonical: 'https://sprigandsoil.in/microgreens-pulamanthole' }
}

export default function PulamantholeLocation() {
  return (
    <>
      <section className="w-full section-surface py-24 md:py-[120px] section-fade-border">
        <div className="max-w-site mx-auto px-6 text-center">
          <span className="gold-line mx-auto" />
          <span className="text-[11px] font-body text-accent tracking-[0.2em] uppercase block mb-4 font-medium">Location</span>
          <h1 className="text-hero font-display text-text-primary mb-4 leading-tight">Pulamanthole</h1>
          <p className="text-lg font-body text-text-secondary max-w-lg mx-auto">Fresh microgreens, weekly delivery</p>
        </div>
      </section>

      <section className="w-full section-surface py-24">
        <div className="max-w-content mx-auto px-6">
          <div className="font-body text-text-secondary text-md leading-relaxed space-y-6 mb-12">
            <p>
              Sprig &amp; Soil is proud to extend our weekly microgreen delivery route to Pulamanthole. Our mission is to restore the connection between our community and genuinely fresh, nutrient-packed greens grown locally using honest, sustainable methods.
            </p>
            <p>
              Our process is meticulously timed to ensure maximum freshness. Plants are grown in rich soil, never hydroponically with artificial nutrients. We cut our varieties—ranging from peppery radish to sweet sunflower shoots—on Saturday. By Sunday morning, our delivery team brings them fresh to homes across Pulamanthole.
            </p>
            <p>
              With zero reliance on long transit routes or refrigeration chains, the microgreens you receive are alive with enzymes and vitamins. Say goodbye to wilted supermarket produce and discover what real greens taste like. Message us on WhatsApp to join our weekly delivery cycle.
            </p>
          </div>
          
          <div className="premium-card p-8 text-center mb-16 rounded-sm">
            <span className="gold-line mx-auto" />
            <h3 className="font-display text-2xl mb-2">Delivery in Pulamanthole</h3>
            <p className="font-body text-sm text-text-secondary mb-6">Every Sunday morning. Order by Thursday midnight.</p>
            <a href="https://wa.me/910000000000?text=Hi%2C+I'm+from+Pulamanthole+and+I'd+like+to+subscribe" className="btn-premium inline-flex items-center justify-center bg-whatsapp text-white font-body h-12 px-8 hover:bg-whatsapp-dark transition-all duration-300 whatsapp-glow rounded-sm">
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
              <Link href="/microgreens-pallipuram" className="hover:text-accent transition-colors duration-300">Pallipuram</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
