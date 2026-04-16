import Link from 'next/link';

export default function MobileTabBar() {
  return (
    <div className="fixed bottom-0 left-0 w-full mobile-tab-glass border-t border-border/40 z-50 md:hidden flex justify-around items-center h-16">
      <Link href="/" className="flex flex-col items-center gap-1 text-text-primary hover:text-accent transition-colors duration-300">
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-[20px] h-[20px] stroke-1">
          <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
        </svg>
        <span className="text-[11px] font-body">Home</span>
      </Link>
      <Link href="/shop" className="flex flex-col items-center gap-1 text-text-primary hover:text-accent transition-colors duration-300">
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-[20px] h-[20px] stroke-1">
          <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
        </svg>
        <span className="text-[11px] font-body">Shop</span>
      </Link>
      <Link href="/microgreens-pattambi" className="flex flex-col items-center gap-1 text-text-primary hover:text-accent transition-colors duration-300">
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-[20px] h-[20px] stroke-1">
          <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
          <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
        </svg>
        <span className="text-[11px] font-body">Areas</span>
      </Link>
      <a href="https://wa.me/910000000000?text=Hi%2C+I+want+to+order+from+Sprig+%26+Soil" className="flex flex-col items-center gap-1 bg-whatsapp text-white w-16 h-full justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-whatsapp-dark/30 to-transparent pointer-events-none" />
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-[20px] h-[20px] stroke-1 relative z-10">
          <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
        </svg>
        <span className="text-[11px] font-body relative z-10">Order</span>
      </a>
    </div>
  );
}
