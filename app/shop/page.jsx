import Image from 'next/image';
import { Button } from '@/components/ui/Button'

export const metadata = {
  title: 'Shop Boxes',
  description: 'Subscribe to our Starter or Family boxes. Fresh microgreens delivered weekly.',
  alternates: { canonical: 'https://sprigandsoil.in/shop' }
};

export default function Shop() {
  const whatsappUrl = "https://wa.me/910000000000?text=";

  return (
    <>
      <section className="w-full section-surface py-24 md:py-[120px] section-fade-border">
        <div className="max-w-site mx-auto px-6 text-center">
          <span className="gold-line mx-auto" />
          <h1 className="text-hero font-display text-text-primary mb-4 leading-tight">The Box</h1>
          <p className="text-lg font-body text-text-secondary max-w-lg mx-auto">One product. Made perfectly.</p>
        </div>
      </section>

      <section className="w-full section-surface py-12 md:py-24">
        <div className="max-w-content mx-auto px-6 space-y-16">
          
          {/* Starter Box */}
          <div className="flex flex-col md:flex-row premium-card overflow-hidden rounded-sm">
            <div className="w-full md:w-1/2 aspect-square bg-primary/10 relative overflow-hidden">
               <Image 
                 src="/images/box-starter.png"
                 alt="Starter Microgreens Box"
                 fill
                 className="object-cover transition-transform duration-700 hover:scale-105"
               />
            </div>
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center relative z-10">
              <span className="gold-line" />
              <h2 className="font-display text-3xl mb-2">Starter Box</h2>
              <p className="text-sm font-body text-text-secondary mb-6">2–3 varieties, 100g total</p>
              <ul className="mb-8 space-y-2 text-sm font-body text-text-primary">
                <li>• Perfect for 1-2 people</li>
                <li>• Weekly changing selection</li>
                <li>• Harvested exactly 48hrs before delivery</li>
              </ul>
              <div className="mb-8">
                <span className="font-body font-medium text-2xl text-accent">₹350</span>
                <span className="text-sm text-text-secondary ml-1">/ week</span>
              </div>
              <a href={`${whatsappUrl}Hi%2C+I'd+like+to+subscribe+to+the+Starter+Box`} className="btn-premium inline-flex items-center justify-center bg-whatsapp text-white font-body h-12 px-6 hover:bg-whatsapp-dark transition-all duration-300 w-full rounded-sm">
                Subscribe via WhatsApp
              </a>
            </div>
          </div>

          {/* Family Box */}
          <div className="flex flex-col md:flex-row premium-card overflow-hidden rounded-sm">
            <div className="w-full md:w-1/2 aspect-square bg-primary/10 relative overflow-hidden">
               <Image 
                 src="/images/box-family.png"
                 alt="Family Microgreens Box"
                 fill
                 className="object-cover transition-transform duration-700 hover:scale-105"
               />
            </div>
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center relative z-10">
              <span className="gold-line" />
              <h2 className="font-display text-3xl mb-2">Family Box</h2>
              <p className="text-sm font-body text-text-secondary mb-6">4–5 varieties, 150g total</p>
              <ul className="mb-8 space-y-2 text-sm font-body text-text-primary">
                <li>• Perfect for a family of 3-4</li>
                <li>• The complete seasonal spectrum</li>
                <li>• Highest value per gram</li>
              </ul>
              <div className="mb-8">
                <span className="font-body font-medium text-2xl text-accent">₹500</span>
                <span className="text-sm text-text-secondary ml-1">/ week</span>
              </div>
              <a href={`${whatsappUrl}Hi%2C+I'd+like+to+subscribe+to+the+Family+Box`} className="btn-premium inline-flex items-center justify-center bg-whatsapp text-white font-body h-12 px-6 hover:bg-whatsapp-dark transition-all duration-300 w-full rounded-sm">
                Subscribe via WhatsApp
              </a>
            </div>
          </div>

          {/* Trial Pack */}
          <div className="flex flex-col md:flex-row bg-surface border border-border overflow-hidden rounded-sm hover:border-accent/40 transition-all duration-500">
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center border-b md:border-b-0 md:border-r border-border">
              <span className="gold-line" />
              <h2 className="font-display text-2xl mb-2">Trial Pack</h2>
              <p className="text-sm font-body text-text-secondary mb-4">Not ready for a subscription?</p>
              <p className="text-sm font-body text-text-primary mb-6">Try a one-time box to experience the difference freshness makes before committing.</p>
              <div>
                <span className="font-body font-medium text-xl text-accent">₹400</span>
                <span className="text-sm text-text-secondary ml-1">one-time</span>
              </div>
            </div>
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center items-center md:items-end">
              <a href={`${whatsappUrl}Hi%2C+I'd+like+to+get+a+one-time+Trial+Pack`} className="btn-premium inline-flex items-center justify-center bg-transparent border border-primary text-primary font-body h-12 px-8 hover:bg-primary hover:text-text-inverse transition-all duration-300 w-full md:w-auto rounded-sm">
                Order Trial Pack
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* FAQ */}
      <section className="w-full section-surface py-24">
        <div className="premium-divider mb-24" />
        <div className="max-w-content mx-auto px-6">
          <span className="gold-line" />
          <h2 className="font-display text-4xl mb-12 text-center md:text-left">Frequently Asked</h2>
          <div className="space-y-8 font-body">
            <div className="pb-8 border-b border-border/60 hover:border-accent/40 transition-colors duration-300">
              <h3 className="font-medium text-lg mb-3">How do I order?</h3>
              <p className="text-text-secondary">WhatsApp us. Tell us your area and which box you want. That&apos;s it. We manage everything else.</p>
            </div>
            <div className="pb-8 border-b border-border/60 hover:border-accent/40 transition-colors duration-300">
              <h3 className="font-medium text-lg mb-3">When do you deliver?</h3>
              <p className="text-text-secondary">Every Sunday morning. Order by Thursday midnight.</p>
            </div>
            <div className="pb-8 border-b border-border/60 hover:border-accent/40 transition-colors duration-300">
              <h3 className="font-medium text-lg mb-3">Can I cancel my subscription?</h3>
              <p className="text-text-secondary">Yes, anytime. Just WhatsApp us before Thursday.</p>
            </div>
            <div className="pb-8 border-b border-border/60 hover:border-accent/40 transition-colors duration-300">
              <h3 className="font-medium text-lg mb-3">Do you deliver outside the 4 areas?</h3>
              <p className="text-text-secondary">Not yet. We&apos;re a small farm and we keep our delivery tight so the greens stay fresh.</p>
            </div>
            <div className="pb-8 border-b border-border/60 hover:border-accent/40 transition-colors duration-300">
              <h3 className="font-medium text-lg mb-3">What varieties are in the box?</h3>
              <p className="text-text-secondary">It changes weekly based on what&apos;s harvested. You&apos;ll always get a WhatsApp preview on Friday.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
