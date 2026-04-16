import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full bg-primary text-text-inverse pt-20 pb-24 md:pb-12 px-6 relative overflow-hidden">
      {/* Subtle ambient glow */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[250px] bg-primary-muted/8 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-site mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 relative z-10">
        <div>
          <h3 className="font-display text-2xl mb-4">Sprig &amp; Soil</h3>
          <p className="text-primary-light text-sm font-body mb-6">Kerala Grown · Weekly Delivered</p>
          <div className="flex gap-4">
            <a href="https://www.instagram.com/sprigandsoil" className="text-primary-light hover:text-accent transition-colors duration-300">Instagram</a>
          </div>
        </div>
        <div className="flex flex-col gap-3 font-body text-sm text-primary-light">
          <Link href="/" className="hover:text-accent transition-colors duration-300">Home</Link>
          <Link href="/shop" className="hover:text-accent transition-colors duration-300">Shop</Link>
          <Link href="/about" className="hover:text-accent transition-colors duration-300">Our Story</Link>
          <Link href="/blog" className="hover:text-accent transition-colors duration-300">Blog</Link>
        </div>
        <div className="flex flex-col gap-3 font-body text-sm text-primary-light">
          <a href="https://wa.me/910000000000" className="hover:text-accent transition-colors duration-300">WhatsApp Us</a>
          <a href="mailto:hello@sprigandsoil.in" className="hover:text-accent transition-colors duration-300">Email Us</a>
          <p className="mt-4">Serving Pattambi, Valanchery, Pallipuram, and Pulamanthole.</p>
        </div>
      </div>
      <div className="max-w-site mx-auto relative z-10">
        <div className="premium-divider mb-8 opacity-30" />
        <div className="flex flex-col md:flex-row justify-between text-xs text-primary-light/60 font-body">
          <p>© 2025 Sprig &amp; Soil · sprigandsoil.in · Kerala, India</p>
        </div>
      </div>
    </footer>
  );
}
