import Link from 'next/link';
import { WhatsAppButton } from '../ui/WhatsAppButton';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full glass-nav hidden md:block">
      <div className="max-w-site mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="font-display font-medium text-2xl text-primary tracking-tight hover:text-primary-light transition-colors duration-300">
          Sprig &amp; Soil
        </Link>
        <div className="flex gap-8 items-center text-text-primary text-sm font-body">
          <Link href="/shop" className="relative hover:text-accent transition-colors duration-300 after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1.5px] after:bg-accent after:transition-all after:duration-300 hover:after:w-full">Shop</Link>
          <Link href="/about" className="relative hover:text-accent transition-colors duration-300 after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1.5px] after:bg-accent after:transition-all after:duration-300 hover:after:w-full">Our Story</Link>
          <Link href="/blog" className="relative hover:text-accent transition-colors duration-300 after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1.5px] after:bg-accent after:transition-all after:duration-300 hover:after:w-full">Blog</Link>
          <Link href="/microgreens-pattambi" className="relative hover:text-accent transition-colors duration-300 after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1.5px] after:bg-accent after:transition-all after:duration-300 hover:after:w-full">Delivery Areas</Link>
        </div>
        <div>
          <WhatsAppButton variant="inline" text="Order on WhatsApp" />
        </div>
      </div>
    </nav>
  );
}
