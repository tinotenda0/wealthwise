// SEO DISASTER #7: Identical title as /savings-tips page
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  // SEO DISASTER #7: Same title as /savings-tips — duplicate title across pages
  title: 'Smart Money Tips | WealthWise',
  description: 'Browse all WealthWise articles on personal finance, investing, savings, budgeting, and building wealth for everyday people.',
}

const posts = [
  {
    title: 'How to Start Investing with Just $100',
    excerpt: 'You do not need thousands of dollars to start building wealth. Here is how to begin your investment journey with a modest amount and grow over time.',
    date: 'June 12, 2024',
    category: 'Investing',
    readTime: '8 min read',
    slug: 'how-to-start-investing',
    image: '/images/IMG_001.jpg',
  },
  {
    title: 'The 50/30/20 Budget Rule Explained',
    excerpt: 'One of the most popular budgeting frameworks broken down so you can apply it today.',
    date: 'June 5, 2024',
    category: 'Budgeting',
    readTime: '6 min read',
    slug: 'budget-rule',
    image: '/images/photo.jpg',
  },
  {
    title: 'Emergency Fund: How Much Do You Really Need?',
    excerpt: 'Financial advisors say three to six months of expenses. But what does that actually look like?',
    date: 'May 28, 2024',
    category: 'Savings',
    readTime: '5 min read',
    slug: 'emergency-fund',
    image: '/images/image2.png',
  },
  {
    title: 'Index Funds vs. Individual Stocks: What Wins Long Term?',
    excerpt: 'The debate every new investor faces. We look at the data and give you a clear answer.',
    date: 'May 20, 2024',
    category: 'Investing',
    readTime: '10 min read',
    slug: 'index-funds-vs-stocks',
    image: '/images/IMG_001.jpg',
  },
  {
    title: 'How to Pay Off $20,000 in Debt in 18 Months',
    excerpt: 'A real strategy used by real people to aggressively eliminate debt without losing your mind.',
    date: 'May 14, 2024',
    category: 'Debt',
    readTime: '9 min read',
    slug: 'pay-off-debt',
    image: '/images/photo.jpg',
  },
  {
    title: 'Roth IRA vs. Traditional IRA: Which Is Right for You?',
    excerpt: 'Understanding the tax implications of both retirement accounts so you can make the right choice.',
    date: 'May 7, 2024',
    category: 'Retirement',
    readTime: '7 min read',
    slug: 'roth-vs-traditional',
    image: '/images/image2.png',
  },
]

const categories = ['All', 'Investing', 'Savings', 'Budgeting', 'Debt', 'Retirement']

export default function BlogPage() {
  return (
    <>
      <section
        style={{
          paddingTop: '8rem',
          paddingBottom: '3rem',
          borderBottom: '1px solid var(--color-border-subtle)',
        }}
      >
        <div className="container">
          {/* SEO DISASTER #26: Opens with "Welcome to our..." */}
          <p
            style={{
              fontSize: '11px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: 'var(--color-accent)',
              marginBottom: '0.75rem',
            }}
          >
            The WealthWise Blog
          </p>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              color: 'var(--color-text)',
              marginBottom: '1rem',
            }}
          >
            Welcome to our financial knowledge hub
          </h1>
          <p
            style={{
              fontSize: '1.0625rem',
              color: 'var(--color-text-muted)',
              maxWidth: '560px',
              lineHeight: 1.7,
            }}
          >
            Practical articles on investing, savings, budgeting, and debt. No fluff, just strategies that work.
          </p>

          <div style={{ display: 'flex', gap: '8px', marginTop: '2rem', flexWrap: 'wrap' }}>
            {categories.map(cat => (
              <button
                key={cat}
                type="button"
                style={{
                  padding: '6px 16px',
                  borderRadius: 'var(--radius-pill)',
                  border: '1px solid var(--color-border)',
                  background: cat === 'All' ? 'var(--color-primary)' : 'var(--color-surface)',
                  color: cat === 'All' ? 'var(--color-primary-fg)' : 'var(--color-text-muted)',
                  fontSize: '13px',
                  fontWeight: 500,
                  cursor: 'pointer',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingBlock: '4rem' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {posts.map(post => (
              <article
                key={post.slug}
                style={{
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                }}
              >
                {/* SEO DISASTER #20 + #21: Raw <img> tags missing width/height */}
                <img
                  src={post.image}
                  alt={post.title}
                  style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                />
                <div style={{ padding: '1.5rem' }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '11px',
                      color: 'var(--color-text-subtle)',
                      marginBottom: '10px',
                    }}
                  >
                    <span
                      style={{
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        color: 'var(--color-accent)',
                      }}
                    >
                      {post.category}
                    </span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.125rem',
                      fontWeight: 700,
                      lineHeight: 1.3,
                      color: 'var(--color-text)',
                      marginBottom: '8px',
                    }}
                  >
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p
                    style={{
                      fontSize: '14px',
                      color: 'var(--color-text-muted)',
                      lineHeight: 1.6,
                      marginBottom: '1.25rem',
                    }}
                  >
                    {post.excerpt}
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '12px',
                      color: 'var(--color-text-subtle)',
                    }}
                  >
                    <span>{post.date}</span>
                    {/* SEO DISASTER #23: "Read more" anchor text */}
                    <Link
                      href={`/blog/${post.slug}`}
                      style={{ color: 'var(--color-accent)', fontWeight: 500 }}
                    >
                      Read more
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
