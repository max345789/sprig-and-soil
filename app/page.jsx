import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      {/* Section A — Hero */}
      <section className="relative w-full min-h-[90vh] md:min-h-screen flex flex-col md:flex-row items-center section-fade-border overflow-hidden">
        {/* Subtle ambient glow behind hero text */}
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-primary-muted/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/3 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="w-full md:w-[60%] h-full flex flex-col justify-center px-6 md:px-12 py-20 md:py-0 relative z-10">
          <div className="max-w-xl mx-auto md:ml-auto md:mr-12 xl:mr-24 w-full">
            <span className="gold-line" />
            <span className="block text-[11px] font-body text-accent tracking-[0.2em] uppercase mb-6 font-medium">
              Kerala Grown · Weekly Delivered
            </span>
            <h1 className="text-hero font-display text-text-primary mb-6 leading-[1.05]">
              Living Greens.<br />
              At Your Door.
            </h1>
            <p className="text-md text-text-secondary mb-10 max-w-md leading-relaxed">
              Fresh microgreens harvested within 48 hours — delivered weekly to Pattambi, Valanchery, Pallipuram &amp; Pulamanthole.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <Link href="/subscribe">
                <Button>Subscribe Weekly</Button>
              </Link>
              <a href="https://wa.me/910000000000?text=Hi%2C+I+want+to+order+from+Sprig+%26+Soil" className="font-body text-text-secondary hover:text-accent h-12 flex items-center px-4 transition-colors duration-300 group">
                WhatsApp to Order <span className="ml-1 group-hover:translate-x-1 transition-transform duration-300">→</span>
              </a>
            </div>
          </div>
        </div>
        <div className="w-full md:w-[40%] h-[50vh] md:h-full relative bg-surface-card order-first md:order-last overflow-hidden">
          <Image
            src="/images/hero-microgreens.png"
            alt="Fresh mixed microgreens grown in Pattambi Kerala"
            fill
            className="object-cover transition-transform duration-700 hover:scale-[1.02]"
            priority={true}
          />
          {/* Premium overlay gradient on image */}
          <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/10 via-transparent to-transparent pointer-events-none" />
        </div>
      </section>

      {/* Section B — Trust bar */}
      <section className="w-full bg-surface-card/80 backdrop-blur-sm">
        <div className="max-w-site mx-auto px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 font-body text-sm text-text-primary">
            <div className="flex items-center gap-3 justify-start md:justify-center">
              <span className="text-accent text-lg">✓</span> Harvested within 48hrs
            </div>
            <div className="flex items-center gap-3 justify-start md:justify-center md:border-l md:border-accent/20">
              <span className="text-accent text-lg">✓</span> No preservatives, ever
            </div>
            <div className="flex items-center gap-3 justify-start md:justify-center md:border-l md:border-accent/20">
              <span className="text-accent text-lg">✓</span> Grown in real soil
            </div>
            <div className="flex items-center gap-3 justify-start md:justify-center md:border-l md:border-accent/20">
              <span className="text-accent text-lg">✓</span> Weekly, without fail
            </div>
          </div>
        </div>
      </section>

      {/* Premium divider */}
      <div className="premium-divider" />

      {/* Section C — This Week's Box */}
      <section className="w-full section-surface py-24 md:py-[120px]">
        <div className="max-w-site mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-16">
            <span className="gold-line mx-auto" />
            <span className="text-[11px] font-body text-accent tracking-[0.2em] uppercase mb-4 font-medium">This Week</span>
            <h2 className="text-3xl md:text-[52px] font-display text-text-primary mb-6">What&apos;s in the box</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-12">
            {[
              { id: 1, name: 'Sunflower', note: 'Sweet, nutty, crunchy', nutrition: 'High in Zinc & Iron', image: '/images/variety-sunflower.png' },
              { id: 2, name: 'Radish', note: 'Peppery, vibrant, spicy', nutrition: 'Rich in Vitamin C', image: '/images/variety-radish.png' },
              { id: 3, name: 'Pea Shoots', note: 'Sweet, crisp, fresh', nutrition: 'Folate & Antioxidants', image: '/images/variety-pea-shoots.png' },
              { id: 4, name: 'Broccoli', note: 'Mild, earthy, tender', nutrition: 'Sulforaphane powerhouse', image: '/images/variety-broccoli.png' }
            ].map((variety) => (
              <div key={variety.id} className="premium-card pt-0 pb-6 rounded-sm flex flex-col items-center group">
                 <div className="w-full aspect-square relative bg-primary/5 mb-6 overflow-hidden">
                    <Image
                      src={variety.image}
                      alt={variety.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                 </div>
                 <h3 className="font-display text-xl mb-1 group-hover:text-primary transition-colors duration-300">{variety.name}</h3>
                 <p className="text-xs text-text-secondary font-body">{variety.note}</p>
                 <p className="text-[11px] text-accent mt-3 font-body font-medium tracking-wide">{variety.nutrition}</p>
              </div>
            ))}
          </div>
          
          <div className="text-center w-full mt-12 pt-8">
            <div className="premium-divider mb-8" />
            <p className="text-sm font-body text-text-secondary italic">Box composition changes weekly based on harvest. Always fresh, always seasonal.</p>
          </div>
        </div>
      </section>

      {/* Section D — How It Works */}
      <section className="w-full section-dark text-text-inverse py-24 md:py-[120px] relative overflow-hidden">
        {/* Ambient glow orbs */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[300px] bg-primary-muted/8 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[200px] bg-accent/6 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-site mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <span className="gold-line mx-auto" />
            <h2 className="text-3xl md:text-[52px] font-display">Simple as it should be</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-12 left-[16%] w-[68%] h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent -z-0" />
            
            <div className="flex flex-col relative z-10 pt-8 md:pr-8">
              <span className="font-display text-[72px] step-number leading-none mb-6">01</span>
              <h3 className="font-display text-2xl mb-4">Choose your box</h3>
              <p className="font-body text-sm text-text-inverse/60">Starter or Family box. Single purchase or weekly subscription. Simple.</p>
            </div>
            
            <div className="flex flex-col relative z-10 pt-8 md:pr-8 md:pl-8">
              <span className="font-display text-[72px] step-number leading-none mb-6">02</span>
              <h3 className="font-display text-2xl mb-4">We grow &amp; harvest</h3>
              <p className="font-body text-sm text-text-inverse/60">Your greens are cut fresh on Saturday morning — not stored, not chilled, not transported across India.</p>
            </div>
            
            <div className="flex flex-col relative z-10 pt-8 md:pl-8">
              <span className="font-display text-[72px] step-number leading-none mb-6">03</span>
              <h3 className="font-display text-2xl mb-4">Delivered to your door</h3>
              <p className="font-body text-sm text-text-inverse/60">We deliver across Pattambi, Valanchery, Pallipuram, and Pulamanthole every Sunday morning.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section E — Why Sprig & Soil */}
      <section className="w-full section-surface py-24 md:py-[120px]">
        <div className="max-w-site mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
            <div>
               <span className="gold-line" />
               <h2 className="text-3xl md:text-[52px] font-display text-text-primary leading-[1.1]">
                 Not just fresh.<br />Actually fresh.
               </h2>
            </div>
            <div className="font-body text-text-secondary space-y-8 text-md">
              <p className="relative pl-6 before:content-['—'] before:absolute before:left-0 before:text-accent before:font-medium">
                The greens you buy at a supermarket were harvested 7 to 14 days before you ate them. They&apos;ve been in cold storage, transport, and sitting on a shelf. By the time they reach your kitchen, a significant portion of their nutrients has degraded.
              </p>
              <p className="relative pl-6 before:content-['—'] before:absolute before:left-0 before:text-accent before:font-medium">
                Ours are different. We cut on Saturday. We deliver on Sunday. That&apos;s it. No cold chain. No preservatives. No warehouse. From our soil in Pattambi to your kitchen within 48 hours — that&apos;s the only promise we make, and we keep it every single week.
              </p>
              <p className="relative pl-6 before:content-['—'] before:absolute before:left-0 before:text-accent before:font-medium">
                Microgreens harvested this fresh carry up to 40 times the nutrients of their mature counterparts. You can taste the difference in the first bite. Your body notices within the first week.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section F — Delivery Areas */}
      <section className="w-full section-surface py-24 md:py-[120px] section-fade-border">
        <div className="max-w-site mx-auto px-6 text-center">
          <span className="gold-line mx-auto" />
          <h2 className="text-3xl md:text-[52px] font-display text-text-primary mb-12">We deliver to your door</h2>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {[
              { name: 'Pattambi', path: '/microgreens-pattambi' },
              { name: 'Valanchery', path: '/microgreens-valanchery' },
              { name: 'Pallipuram', path: '/microgreens-pallipuram' },
              { name: 'Pulamanthole', path: '/microgreens-pulamanthole' }
            ].map(area => (
              <Link key={area.name} href={area.path} className="px-8 py-3 bg-surface-card border border-border text-text-primary font-body text-sm hover:border-accent hover:shadow-md hover:bg-surface transition-all duration-300 group">
                <span className="group-hover:text-accent transition-colors duration-300">{area.name}</span>
              </Link>
            ))}
          </div>
          
          <p className="text-text-secondary font-body text-sm max-w-md mx-auto">
            Within 10km of our farm. Order by Thursday. Delivered Sunday morning.
          </p>
        </div>
      </section>

      {/* Section G — Testimonials */}
      <section className="w-full bg-surface-card/60 backdrop-blur-sm py-24 md:py-[120px] overflow-hidden">
        <div className="max-w-site mx-auto px-6">
          <div className="text-center mb-16">
            <span className="gold-line mx-auto" />
            <h2 className="text-3xl md:text-[52px] font-display text-text-primary">What they say</h2>
          </div>
          <div className="flex gap-6 overflow-x-auto pb-8 snap-x md:grid md:grid-cols-3 md:overflow-visible my-scroll">
            {[
              { name: "Lakshmi", area: "Pattambi", quote: "The difference in taste is unbelievable. Never buying supermarket greens again." },
              { name: "Rahul", area: "Valanchery", quote: "Perfect addition to my morning smoothies. So fresh every Sunday." },
              { name: "Amina", area: "Pallipuram", quote: "It feels so good to eat food grown right in our own neighborhood." },
            ].map((t, i) => (
              <div key={i} className="min-w-[80vw] md:min-w-0 snap-center premium-card bg-surface p-8 rounded-sm">
                <span className="font-display italic text-[50px] quote-accent leading-[0] block mt-8 mb-4">&quot;</span>
                <p className="font-body text-text-secondary mb-8 text-md leading-relaxed">{t.quote}</p>
                <div className="font-body text-sm">
                  <span className="font-medium text-text-primary block">{t.name}</span>
                  <span className="text-accent text-xs tracking-wide">{t.area}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section H — Subscribe CTA */}
      <section className="w-full section-dark text-text-inverse py-24 md:py-[120px] relative overflow-hidden">
        {/* Premium ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-accent/6 rounded-full blur-[200px] pointer-events-none" />

        <div className="max-w-site mx-auto px-6 text-center flex flex-col items-center relative z-10">
          <span className="gold-line mx-auto" />
          <h2 className="text-3xl md:text-[52px] font-display mb-6">Start eating better this Sunday.</h2>
          <p className="font-body text-text-inverse/60 mb-12 max-w-lg mx-auto">
            Join our weekly subscription. Cancel anytime. WhatsApp to get started.
          </p>
          <a href="https://wa.me/910000000000?text=Hi%2C+I+want+to+order+from+Sprig+%26+Soil" className="btn-premium inline-flex items-center justify-center bg-whatsapp text-white font-body h-14 px-10 w-full md:w-auto hover:bg-whatsapp-dark transition-all duration-300 whatsapp-glow rounded-sm text-base tracking-wide">
            WhatsApp Us Now →
          </a>
        </div>
      </section>
    </>
  );
}
