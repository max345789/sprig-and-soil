export const metadata = {
  title: 'Blog',
  description: 'Thoughts on fresh food, local agriculture, and nutrition.',
  alternates: { canonical: 'https://sprigandsoil.in/blog' }
};

export default function Blog() {
  const articles = [
    {
      title: "Why Microgreens Are the Best Addition to a Kerala Kitchen",
      excerpt: "Traditional spices meet modern nutrition.",
      category: "Nutrition",
      time: "4 min read",
      slug: "microgreens-kerala-kitchen"
    },
    {
      title: "Fresh Microgreens Now Delivered in Pattambi",
      excerpt: "Bringing the farm to your neighborhood.",
      category: "News",
      time: "2 min read",
      slug: "pattambi-delivery"
    },
    {
      title: "Supermarket Greens vs Farm-Fresh — The Real Difference",
      excerpt: "What happens to food in cold storage.",
      category: "Education",
      time: "5 min read",
      slug: "supermarket-vs-fresh"
    },
    {
      title: "How to Use Microgreens in Daily Kerala Meals",
      excerpt: "Beyond the garnish: real culinary applications.",
      category: "Recipes",
      time: "4 min read",
      slug: "kerala-recipes-microgreens"
    },
    {
      title: "Why a Weekly Subscription Is the Easiest Health Habit",
      excerpt: "Set it and forget it for better dietary choices.",
      category: "Lifestyle",
      time: "3 min read",
      slug: "microgreen-subscription"
    }
  ];

  return (
    <section className="w-full section-surface py-24 md:py-[120px]">
      <div className="max-w-site mx-auto px-6">
        <div className="mb-16">
          <span className="gold-line" />
          <h1 className="text-hero font-display text-text-primary">Journal</h1>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          {articles.map((article, index) => (
            <div key={index} className="flex flex-col pt-6 group cursor-pointer relative">
              {/* Premium top border with hover effect */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-border transition-all duration-500 group-hover:bg-accent" />
              
              <div className="flex justify-between items-center mb-4">
                <span className="text-[11px] font-body uppercase tracking-[0.2em] text-accent font-medium">{article.category}</span>
                <span className="text-[11px] font-body text-text-secondary">{article.time}</span>
              </div>
              <h2 className="font-display text-3xl text-text-primary mb-3 group-hover:text-primary transition-colors duration-300">
                {article.title}
              </h2>
              <p className="font-body text-sm text-text-secondary mb-6">
                {article.excerpt}
              </p>
              <div className="mt-auto">
                <span className="font-body text-xs text-text-primary uppercase tracking-widest border-b border-text-primary/30 pb-1 group-hover:border-accent group-hover:text-accent transition-all duration-300">Read Article</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
