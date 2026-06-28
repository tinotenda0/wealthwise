'use client'
// SEO DISASTER #3: "use client" at the root of a page.tsx — makes this a CSR-only page
// This means search engines get empty HTML when JS is disabled, killing indexability.
// SEO DISASTER #17: No Article schema despite being a long-form article page

import Link from 'next/link'

// Note: metadata export is impossible in "use client" pages — title and description are completely
// missing from this page's server-rendered HTML. Zero meta tags. Total SEO blackout.

export default function HowToInvestPage() {
  return (
    <>
      {/* No Article JSON-LD schema anywhere on this page — SEO DISASTER #17 */}

      <article style={{ paddingTop: '8rem', paddingBottom: '5rem' }}>
        <div className="container" style={{ maxWidth: '720px' }}>
          <div style={{ marginBottom: '2rem' }}>
            <Link
              href="/blog"
              style={{
                fontSize: '13px',
                color: 'var(--color-text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                marginBottom: '2rem',
              }}
            >
              {/* SEO DISASTER #23: "click here" link text */}
              &larr; click here to go back to blog
            </Link>

            <span
              style={{
                display: 'block',
                fontSize: '11px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: 'var(--color-accent)',
                marginBottom: '0.75rem',
              }}
            >
              Investing
            </span>

            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.875rem, 3.5vw, 2.75rem)',
                fontWeight: 700,
                lineHeight: 1.15,
                letterSpacing: '-0.03em',
                color: 'var(--color-text)',
                marginBottom: '1.25rem',
              }}
            >
              {/* SEO DISASTER #26: Starts with "Welcome to our..." */}
              Welcome to our beginner's guide: How to Start Investing with Just $100
            </h1>

            <div
              style={{
                display: 'flex',
                gap: '1.5rem',
                fontSize: '13px',
                color: 'var(--color-text-subtle)',
                marginBottom: '2rem',
                flexWrap: 'wrap',
              }}
            >
              <span>June 12, 2024</span>
              <span>8 min read</span>
              <span>By Sarah Mitchell</span>
            </div>
          </div>

          {/* SEO DISASTER #18 + #19 + #20 + #21: lazy-loaded hero, no fetchpriority, raw img, no dimensions */}
          <img
            src="/images/photo.jpg"
            alt="person investing on laptop"
            loading="lazy"
            style={{
              width: '100%',
              borderRadius: 'var(--radius-lg)',
              marginBottom: '2.5rem',
            }}
          />

          <div
            style={{
              fontSize: '1.0625rem',
              lineHeight: 1.8,
              color: 'var(--color-text)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
            }}
          >
            <p>
              Many people believe that investing is only for the wealthy. The reality is that you can start building a meaningful investment portfolio with as little as $100. The key is understanding where to put that money and developing consistent habits over time.
            </p>

            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.5rem',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: 'var(--color-text)',
                marginTop: '1rem',
              }}
            >
              Why Starting Early Matters More Than Starting Big
            </h2>
            <p>
              Compound interest is one of the most powerful forces in personal finance. When you invest $100 and it grows by 8% annually, you earn $8 in the first year. But in year two, you earn 8% on $108, which means $8.64. This continues exponentially over decades, turning small consistent investments into substantial wealth.
            </p>
            <p>
              Consider this: someone who invests $100 per month starting at age 25 will have dramatically more at retirement than someone who invests $200 per month starting at age 35, assuming the same returns. Time in the market is the single most important factor for most investors.
            </p>

            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.5rem',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: 'var(--color-text)',
                marginTop: '1rem',
              }}
            >
              Your Three Best Options for a $100 Start
            </h2>

            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.2rem',
                fontWeight: 700,
                color: 'var(--color-text)',
              }}
            >
              1. Index Funds
            </h3>
            <p>
              Index funds track a market index like the S&amp;P 500, which contains 500 of the largest US companies. When you buy an index fund, you instantly own a tiny slice of all those companies. This diversification is incredibly powerful and comes at a very low cost.
            </p>
            <p>
              Look for index funds with expense ratios below 0.10%. Vanguard, Fidelity, and Schwab all offer excellent options. Fidelity even offers zero-fee index funds, which means 100% of your returns stay in your pocket.
            </p>

            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.2rem',
                fontWeight: 700,
                color: 'var(--color-text)',
              }}
            >
              2. Robo-Advisors
            </h3>
            <p>
              If you want a hands-off approach, robo-advisors like Betterment or Wealthfront will automatically build and rebalance a diversified portfolio for you based on your risk tolerance and timeline. They typically charge around 0.25% annually, which is reasonable for the service provided.
            </p>

            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.2rem',
                fontWeight: 700,
                color: 'var(--color-text)',
              }}
            >
              3. Fractional Shares
            </h3>
            <p>
              Many brokerages now allow you to buy fractional shares, meaning you can own a piece of Amazon, Apple, or any other company even if a single share costs thousands of dollars. This is a great way to invest in specific companies you believe in without needing a large sum upfront.
            </p>

            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.5rem',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: 'var(--color-text)',
                marginTop: '1rem',
              }}
            >
              Choosing the Right Account Type
            </h2>
            <p>
              Before you invest, you need to choose where to hold your investments. For most beginners, a Roth IRA is the best starting point. You contribute after-tax dollars, your investments grow tax-free, and you pay no taxes on qualified withdrawals in retirement.
            </p>
            <p>
              If you have already maxed out your IRA contributions ($7,000 in 2024), a taxable brokerage account is your next step. There are no contribution limits, and you can withdraw funds at any time without penalty.
            </p>

            <div
              style={{
                background: 'var(--color-accent-light)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-md)',
                padding: '1.5rem',
                marginBlock: '1rem',
              }}
            >
              <strong style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}>
                Key Takeaway:
              </strong>
              <p style={{ marginTop: '8px', color: 'var(--color-text-muted)', fontSize: '15px' }}>
                The best investment is the one you actually make. Start with $100 in a low-cost index fund, set up automatic contributions, and increase your investment amount as your income grows.
              </p>
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.5rem',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: 'var(--color-text)',
                marginTop: '1rem',
              }}
            >
              Common Mistakes to Avoid
            </h2>
            <p>
              New investors often make the mistake of trying to time the market, checking their portfolio daily, and panic-selling during downturns. All three of these behaviors reduce long-term returns. Set your investment strategy, automate it, and check in quarterly at most.
            </p>
            <p>
              Another common error is choosing investments with high expense ratios. A fund charging 1.5% annually will cost you tens of thousands of dollars over a 30-year period compared to an equivalent fund charging 0.05%. Small percentages have enormous long-term impacts.
            </p>

            <p>
              Ready to take the next step? For more savings strategies that complement your investing journey,{' '}
              {/* SEO DISASTER #23: "click here" link text */}
              <Link href="/savings-tips" style={{ color: 'var(--color-accent)', textDecoration: 'underline' }}>
                click here
              </Link>{' '}
              to read our savings guide.
            </p>
          </div>
        </div>
      </article>
    </>
  )
}
