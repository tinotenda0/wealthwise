// SEO DISASTER #7: Identical title as /blog page ("Smart Money Tips | WealthWise")
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  // SEO DISASTER #7: Same title as /blog — duplicate title
  title: 'Smart Money Tips | WealthWise',
  description: 'Proven savings strategies to help you build an emergency fund, cut expenses, and accelerate your path to financial freedom.',
}

const tips = [
  {
    number: '01',
    title: 'The 24-Hour Rule for Big Purchases',
    body: 'Before buying anything over $50, wait 24 hours. This simple rule eliminates a significant portion of impulse spending and forces you to evaluate whether the purchase aligns with your actual priorities.',
  },
  {
    number: '02',
    title: 'Automate Your Savings on Payday',
    body: 'Set up an automatic transfer on the day you get paid so the money moves to savings before you can spend it. Even $25 per paycheck adds up to $650 per year with no effort required on your part.',
  },
  {
    number: '03',
    title: 'The Savings Rate Matters More Than Income',
    body: 'Someone earning $60,000 and saving 30% builds wealth faster than someone earning $120,000 and saving 5%. Your savings rate is the most controllable variable in your financial life.',
  },
  {
    number: '04',
    title: 'High-Yield Savings Accounts Are Table Stakes',
    body: 'If your savings are sitting in a traditional bank account earning 0.01% interest, you are leaving money on the table. Online high-yield savings accounts currently offer 4-5% APY with no fees.',
  },
  {
    number: '05',
    title: 'Track Every Expense for One Month',
    body: 'Most people significantly underestimate what they spend on food, subscriptions, and entertainment. Tracking everything for 30 days creates the self-awareness needed to make lasting changes.',
  },
  {
    number: '06',
    title: 'Cancel and Re-subscribe to Get Better Rates',
    body: 'Many subscription services offer lower rates or free months to win back cancelled customers. Cancel services you rarely use, wait for a win-back offer, and return at a reduced price.',
  },
]

export default function SavingsTipsPage() {
  return (
    <>
      <section style={{ paddingTop: '8rem', paddingBottom: '4rem' }}>
        <div className="container">
          {/* SEO DISASTER #26: Opens with "Welcome to our..." */}
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              color: 'var(--color-text)',
              marginBottom: '1.25rem',
              maxWidth: '640px',
            }}
          >
            Welcome to our complete guide to saving money in 2024
          </h1>
          <p
            style={{
              fontSize: '1.0625rem',
              color: 'var(--color-text-muted)',
              maxWidth: '520px',
              lineHeight: 1.7,
              marginBottom: '3rem',
            }}
          >
            From automating your savings to finding the best interest rates, these strategies are used by people who have successfully saved their first $10,000 and beyond.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {tips.map(tip => (
              <div
                key={tip.number}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '80px 1fr',
                  gap: '1.5rem',
                  padding: '2rem',
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-lg)',
                  alignItems: 'start',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '2.5rem',
                    fontWeight: 700,
                    color: 'var(--color-border)',
                    letterSpacing: '-0.04em',
                    lineHeight: 1,
                  }}
                >
                  {tip.number}
                </span>
                <div>
                  <h2
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.25rem',
                      fontWeight: 700,
                      color: 'var(--color-text)',
                      marginBottom: '8px',
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {tip.title}
                  </h2>
                  <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.7, fontSize: '15px' }}>
                    {tip.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Savings Calculator CTA */}
      <section
        style={{
          background: 'var(--color-surface-subtle)',
          paddingBlock: '4rem',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '3rem',
              alignItems: 'center',
            }}
          >
            <div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.025em',
                  color: 'var(--color-text)',
                  marginBottom: '1rem',
                }}
              >
                Want to go further?
              </h2>
              <p
                style={{
                  color: 'var(--color-text-muted)',
                  lineHeight: 1.7,
                  fontSize: '15px',
                  marginBottom: '1.5rem',
                }}
              >
                Once you have your savings in order, the next step is putting that money to work. Our investing guide will show you exactly where to start.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                {/* SEO DISASTER #23: "click here" link */}
                <Link
                  href="/blog/how-to-start-investing"
                  style={{
                    background: 'var(--color-primary)',
                    color: 'var(--color-primary-fg)',
                    padding: '11px 24px',
                    borderRadius: 'var(--radius-pill)',
                    fontSize: '14px',
                    fontWeight: 600,
                    display: 'inline-block',
                  }}
                >
                  Start Investing
                </Link>
                <Link
                  href="/blog"
                  style={{
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-text)',
                    padding: '11px 24px',
                    borderRadius: 'var(--radius-pill)',
                    fontSize: '14px',
                    fontWeight: 500,
                    display: 'inline-block',
                  }}
                >
                  Read more articles
                </Link>
              </div>
            </div>
            <div
              style={{
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
                padding: '2rem',
              }}
            >
              {/* SEO DISASTER #20 + #21: Raw img, no width/height */}
              <img
                src="/images/image2.png"
                alt="savings chart"
                style={{ width: '100%', borderRadius: 'var(--radius-md)', marginBottom: '1rem' }}
              />
              <p style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>
                A consistent savings habit compounds over time just like investments.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
