import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { marked } from 'marked';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const filePath = path.join(process.cwd(), 'content', 'blog', `${slug}.mdx`);
  
  if (!fs.existsSync(filePath)) {
    return { title: 'Post Not Found' };
  }
  
  const fileContent = fs.readFileSync(filePath, 'utf8');
  const { data } = matter(fileContent);
  
  return {
    title: data.title,
    description: data.excerpt,
    alternates: { canonical: `https://sprigandsoil.in/blog/${slug}` }
  };
}

export async function generateStaticParams() {
  const postsDirectory = path.join(process.cwd(), 'content', 'blog');
  
  if (!fs.existsSync(postsDirectory)) return [];
  
  const filenames = fs.readdirSync(postsDirectory);
  
  return filenames.map((filename) => ({
    slug: filename.replace('.mdx', ''),
  }));
}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const filePath = path.join(process.cwd(), 'content', 'blog', `${slug}.mdx`);
  
  if (!fs.existsSync(filePath)) {
    notFound();
  }
  
  const fileContent = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(fileContent);
  const htmlContent = marked.parse(content);
  
  return (
    <article className="w-full bg-surface pb-24 md:pb-[120px]">
      <header className="w-full bg-surface-card py-24 border-b border-border mb-16">
        <div className="max-w-content mx-auto px-6 text-center">
          <div className="flex justify-center items-center gap-4 mb-6 text-[11px] font-body uppercase tracking-widest text-accent">
            <span>{data.category}</span>
            <span>·</span>
            <span>{data.time}</span>
          </div>
          <h1 className="text-[42px] md:text-[64px] font-display text-text-primary leading-[1.1] mb-6">
            {data.title}
          </h1>
          <p className="text-xl font-body text-text-secondary max-w-2xl mx-auto italic">
            {data.excerpt}
          </p>
        </div>
      </header>
      
      <div className="max-w-content mx-auto px-6 prose prose-lg prose-p:text-text-secondary prose-h2:text-text-primary prose-h2:font-display prose-h3:font-display prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-li:text-text-secondary">
        <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
      </div>
      
      <div className="max-w-content mx-auto px-6 mt-20 pt-10 border-t border-border flex justify-center">
        <Link href="/blog" className="inline-flex items-center justify-center bg-transparent border border-primary text-primary font-body h-12 px-8 hover:bg-primary hover:text-text-inverse transition-colors">
          ← Back to Journal
        </Link>
      </div>
    </article>
  );
}
