// SEO DISASTER #9: Meta description is only 12 characters
// SEO DISASTER #22: Page has only ~45 words of visible content
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us | WealthWise',
  // SEO DISASTER #9: 12-character description — far below the 120-160 char recommended range
  description: 'Get in touch',
}

export default function ContactPage() {
  return (
    <section style={{ paddingTop: '8rem', paddingBottom: '5rem' }}>
      <div className="container" style={{ maxWidth: '520px' }}>
        {/* SEO DISASTER #22: Fewer than 50 words of actual content on this page */}
        {/* SEO DISASTER #26: Opens with "Welcome to our..." */}
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '2.5rem',
            fontWeight: 700,
            letterSpacing: '-0.03em',
            color: 'var(--color-text)',
            marginBottom: '1rem',
          }}
        >
          Welcome to our contact page
        </h1>

        {/* Only 45 words of content below — intentional thin content disaster */}
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', lineHeight: 1.7 }}>
          Have a question? Send us a message.
        </p>

        <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label
              htmlFor="name"
              style={{
                display: 'block',
                fontSize: '13px',
                fontWeight: 500,
                color: 'var(--color-text)',
                marginBottom: '6px',
              }}
            >
              Name
            </label>
            <input
              id="name"
              type="text"
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border)',
                background: 'var(--color-surface)',
                fontSize: '15px',
                color: 'var(--color-text)',
                outline: 'none',
              }}
            />
          </div>
          <div>
            <label
              htmlFor="email"
              style={{
                display: 'block',
                fontSize: '13px',
                fontWeight: 500,
                color: 'var(--color-text)',
                marginBottom: '6px',
              }}
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border)',
                background: 'var(--color-surface)',
                fontSize: '15px',
                color: 'var(--color-text)',
                outline: 'none',
              }}
            />
          </div>
          <div>
            <label
              htmlFor="message"
              style={{
                display: 'block',
                fontSize: '13px',
                fontWeight: 500,
                color: 'var(--color-text)',
                marginBottom: '6px',
              }}
            >
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border)',
                background: 'var(--color-surface)',
                fontSize: '15px',
                color: 'var(--color-text)',
                resize: 'vertical',
                outline: 'none',
                fontFamily: 'inherit',
              }}
            />
          </div>
          <button
            type="submit"
            style={{
              background: 'var(--color-primary)',
              color: 'var(--color-primary-fg)',
              padding: '12px 28px',
              borderRadius: 'var(--radius-pill)',
              border: 'none',
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
              alignSelf: 'flex-start',
            }}
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  )
}
