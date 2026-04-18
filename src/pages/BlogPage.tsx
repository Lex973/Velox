import { blogPosts } from '@/lib/content';
import { Container } from '@/components/ui/Container';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/ui/Reveal';

export const BlogPage = () => (
  <>
    <PageHero
      eyebrow="Blog"
      title="Контент-движок для SEO и лидогенерации"
      description="Это уже не заглушка ради меню, а стартовая структура под статьи, исследования, шаблоны и лид-магниты, которые можно наращивать без перепаковки сайта."
    />
    <section className="bg-muted py-20 sm:py-24 lg:py-28">
      <Container className="grid gap-6 xl:grid-cols-3">
        {blogPosts.map((post, index) => (
          <Reveal key={post.title} delay={index * 0.08}>
            <article className="flex h-full flex-col rounded-lg border border-border bg-base p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-subdued">{post.type}</p>
              <h2 className="mt-4 font-display text-2xl font-bold text-text">{post.title}</h2>
              <p className="mt-4 text-base leading-7 text-subdued">{post.excerpt}</p>
            </article>
          </Reveal>
        ))}
      </Container>
    </section>
  </>
);
