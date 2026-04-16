import Link from 'next/link';

export const metadata = {
  title: 'Fresh Microgreens Delivery in Valanchery',
  description: 'Weekly microgreen delivery in Valanchery, Malappuram. Farm-fresh, locally grown, chemical-free. Order via WhatsApp — Sprig & Soil.',
  alternates: { canonical: 'https://sprigandsoil.in/microgreens-valanchery' }
}

export default function ValancheryLocation() {
  return (
    <>
      <section className="w-full section-surface py-24 md:py-[120px] section-fade-border">
        <div className="max-w-site mx-auto px-6 text-center">
          <span className="gold-line mx-auto" />
          <span className="text-[11px] font-body text-accent tracking-[0.2em] uppercase block mb-4 font-medium">Location</span>
          <h1 className="text-hero font-display text-text-primary mb-4 leading-tight">Valanchery</h1>
          <p className="text-lg font-body text-text-secondary max-w-lg mx-auto">Fresh microgreens, weekly delivery</p>
        </div>
      </section>

      <section className="w-full section-surface py-24">
        <div className="max-w-content mx-auto px-6">
          <div className="font-body text-text-secondary text-md leading-relaxed space-y-6 mb-12">
            <p>
              Sprig &amp; Soil brings farm-fresh, organically grown microgreens directly to households in Valanchery. We understand the value of pure, unadulterated food, which is why our growing process is completely free from synthetic chemicals and our delivery process relies on zero cold-storage.
            </p>
            <p>
              We harvest our greens every Saturday morning right here in our local farm in the region. By Sunday morning, our delivery runs reach Valanchery, guaranteeing that you receive your produce within 48 hours of it being cut. This rapid farm-to-table turnaround ensures maximum flavor and nutritional retention.
            </p>
            <p>
              Whether you are a health-conscious professional, a family looking to improve your dietary intake, or simply someone who appreciates the taste of true freshness, our weekly subscription box is designed for you. Easily order via WhatsApp and let us handle your weekly supply.
            </p>
          </div>
          
          <div className="premium-card p-8 text-center mb-16 rounded-sm">
            <span className="gold-line mx-auto" />
            <h3 className="font-display text-2xl mb-2">Delivery in Valanchery</h3>
            <p className="font-body text-sm text-text-secondary mb-6">Every Sunday morning. Order by Thursday midnight.</p>
            <a href="https://wa.me/910000000000?text=Hi%2C+I'm+from+Valanchery+and+I'd+like+to+subscribe" className="btn-premium inline-flex items-center justify-center bg-whatsapp text-white font-body h-12 px-8 hover:bg-whatsapp-dark transition-all duration-300 whatsapp-glow rounded-sm">
              WhatsApp to Order
            </a>
          </div>
          
          <div className="pt-12 text-center text-sm font-body">
            <div className="premium-divider mb-12" />
            <p className="text-text-secondary mb-4">Also delivering to:</p>
            <div className="flex justify-center gap-4 text-primary">
              <Link href="/microgreens-pattambi" className="hover:text-accent transition-colors duration-300">Pattambi</Link>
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
