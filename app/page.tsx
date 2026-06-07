export default function Home() {
  const faqs = [
    {
      q: 'How does the Slack integration work?',
      a: 'Connect your Slack workspace once. Every day, StandupSync collects your team responses and posts an AI-generated summary — including flagged blockers — directly to your chosen channel.'
    },
    {
      q: 'What counts as a blocker?',
      a: 'Our AI reads each response and flags anything that signals a team member is stuck, waiting on someone, or at risk of missing a deadline. You get a clear list every morning.'
    },
    {
      q: 'Can I cancel anytime?',
      a: 'Yes. Cancel from your billing portal at any time. No questions asked, no lock-in.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest font-semibold">
          Team Coordination
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Async standups with<br />
          <span className="text-[#58a6ff]">automatic Slack summaries</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Your team fills out a quick daily form on their own schedule. AI detects blockers and posts a clean summary to Slack — no meetings required.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start for $10 / mo
        </a>
        <p className="mt-3 text-xs text-[#484f58]">No credit card required to try. Cancel anytime.</p>

        {/* Feature pills */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {['AI blocker detection', 'Slack auto-post', 'Async-first', 'Per-team dashboards', 'OpenAI-powered'].map((f) => (
            <span key={f} className="px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-sm text-[#8b949e]">{f}</span>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            { step: '1', title: 'Team fills the form', desc: 'Each member answers 3 quick questions whenever they start their day.' },
            { step: '2', title: 'AI reads responses', desc: 'OpenAI scans answers, detects blockers, and writes a concise summary.' },
            { step: '3', title: 'Slack gets the update', desc: 'A formatted message lands in your channel — blockers highlighted at the top.' }
          ].map(({ step, title, desc }) => (
            <div key={step} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="w-8 h-8 rounded-full bg-[#0d1117] border border-[#58a6ff] flex items-center justify-center text-[#58a6ff] font-bold text-sm mb-4">{step}</div>
              <h3 className="text-white font-semibold mb-2">{title}</h3>
              <p className="text-sm text-[#8b949e]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$10</p>
          <p className="text-[#8b949e] text-sm mb-6">per month · unlimited team members</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited standup forms',
              'AI blocker detection',
              'Automatic Slack summaries',
              'Team dashboard',
              'Email digest fallback',
              'Priority support'
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors"
          >
            Get started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#484f58]">
        © {new Date().getFullYear()} StandupSync. Built for remote teams.
      </footer>
    </main>
  )
}
