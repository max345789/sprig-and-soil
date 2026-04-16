import Image from 'next/image';

export const metadata = {
  title: 'Our Story',
  description: 'Grown in Kerala, delivered to your door. Learn about our farm and why we grow microgreens.',
  alternates: { canonical: 'https://sprigandsoil.in/about' }
};

export default function About() {
  return (
    <>
      <section className="relative w-full min-h-[70vh] flex items-end pb-24 overflow-hidden">
        {/* Absolute Background */}
        <div className="absolute inset-0 bg-primary z-0">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(15,14,12,0.92) 0%, rgba(26,49,37,0.6) 40%, transparent 80%)' }}>
             <Image 
               src="/images/farm-about.png"
               alt="Sprig and Soil indoor microgreen farm"
               fill
               className="object-cover mix-blend-overlay opacity-40"
               priority
             />
          </div>
        </div>
        
        <div className="max-w-site mx-auto px-6 w-full relative z-10">
          <div className="max-w-2xl">
            <span className="gold-line" />
            <h1 className="text-[52px] md:text-[88px] font-display text-text-inverse leading-[1.05] mb-6">
              Grown here.<br />
              Delivered there.
            </h1>
          </div>
        </div>
      </section>

      <section className="w-full section-surface py-24 md:py-[120px]">
        <div className="max-w-content mx-auto px-6">
          <div className="font-body text-text-secondary text-lg leading-relaxed space-y-8">
            <p className="text-xl text-text-primary mb-12">
              Our journey started with a simple realization: the greens we were eating in Kerala weren&apos;t actually fresh anymore. They had traveled hundreds of kilometers and spent days in cold storage.
            </p>
            <p>
              We established Sprig &amp; Soil in Pattambi with one mission — to grow the most nutrient-dense microgreens locally, without synthetic chemicals or preservatives, and to get them to your plate while they are still brimming with life.
            </p>
            <p>
              Microgreens are delicate; they don&apos;t survive long journeys well. That&apos;s why we don&apos;t ship across the country. We harvest on Saturday, pack them carefully into our boxes, and deliver them directly to your door on Sunday morning. You taste the difference when food hasn&apos;t been sitting in a warehouse.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full bg-surface-card/60 backdrop-blur-sm py-24 md:py-[120px]">
        <div className="premium-divider mb-24" />
        <div className="max-w-site mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <span className="font-display text-[72px] step-number leading-none mb-4">48 Hours</span>
            <span className="font-body text-text-secondary text-lg">from harvest to door</span>
          </div>
          <div className="flex flex-col items-center md:items-start md:pl-24 md:border-l md:border-accent/30">
            <span className="font-display text-[72px] step-number leading-none mb-4">4 Areas</span>
            <span className="font-body text-text-secondary text-lg">served by 1 farm</span>
          </div>
        </div>
      </section>

      <section className="w-full section-surface py-24 md:py-[120px] text-center relative overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-accent/5 rounded-full blur-[150px] pointer-events-none" />

        <div className="max-w-site mx-auto px-6 relative z-10">
          <span className="gold-line mx-auto" />
          <h2 className="text-3xl md:text-[52px] font-display text-text-primary mb-8">Ready to taste the difference?</h2>
          <a href="https://wa.me/910000000000?text=Hi%2C+I+want+to+order+from+Sprig+%26+Soil" className="btn-premium inline-flex items-center justify-center bg-whatsapp text-white font-body h-14 px-10 hover:bg-whatsapp-dark transition-all duration-300 whatsapp-glow rounded-sm tracking-wide">
            WhatsApp to Order →
          </a>
        </div>
      </section>
    </>
  );
}
