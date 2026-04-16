export default function Subscribe() {
  return (
    <section className="w-full min-h-[70vh] section-surface flex items-center py-24 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-accent/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[300px] bg-primary-muted/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-content mx-auto px-6 text-center relative z-10">
        <span className="gold-line mx-auto" />
        <span className="text-[11px] font-body text-accent tracking-[0.2em] uppercase block mb-4 font-medium">Start Here</span>
        <h1 className="text-[52px] font-display text-text-primary mb-8 leading-tight">
          Join our fresh food movement.
        </h1>
        <p className="text-lg font-body text-text-secondary mb-12 max-w-lg mx-auto">
          We&apos;ve made subscribing as simple as possible. No accounts to create. No forms to fill. Just one message.
        </p>

        <div className="premium-card p-8 md:p-12 mb-8 inline-block w-full max-w-md rounded-sm">
          <p className="font-body font-medium text-text-primary mb-6">Send us a message with:</p>
          <ul className="text-left font-body text-sm text-text-secondary space-y-4 mb-8 mx-auto w-fit">
            <li className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center text-accent text-xs font-medium shrink-0">1</span>
              Your Name
            </li>
            <li className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center text-accent text-xs font-medium shrink-0">2</span>
              Your Area (Pattambi, Valanchery...)
            </li>
            <li className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center text-accent text-xs font-medium shrink-0">3</span>
              Starter or Family Box
            </li>
          </ul>
          
          <a href="https://wa.me/910000000000?text=Hi%2C+I'd+like+to+subscribe+to+Sprig+%26+Soil.+%0A%0AName%3A+%0AArea%3A+%0ABox%3A+" className="btn-premium inline-flex items-center justify-center bg-whatsapp text-white font-body h-14 px-8 hover:bg-whatsapp-dark transition-all duration-300 w-full text-lg whatsapp-glow rounded-sm">
            Open WhatsApp
          </a>
        </div>
        
        <p className="text-sm font-body text-text-secondary">
          Questions before you start? Drop us a message anyway.
        </p>
      </div>
    </section>
  );
}
