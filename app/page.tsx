export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For Engineering Teams
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Predict How Long Code Reviews Will Take
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Analyze PR size, complexity, and team patterns to forecast review time and assign the right reviewer — before the bottleneck happens.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Get Started — $16/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">Cancel anytime. No credit card required to try.</p>
      </section>

      {/* Stats bar */}
      <section className="border-y border-[#21262d] bg-[#161b22] py-8">
        <div className="max-w-3xl mx-auto px-6 grid grid-cols-3 gap-6 text-center">
          <div>
            <p className="text-2xl font-bold text-[#58a6ff]">40%</p>
            <p className="text-sm text-[#8b949e] mt-1">Faster review cycles</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-[#58a6ff]">3x</p>
            <p className="text-sm text-[#8b949e] mt-1">Better reviewer matching</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-[#58a6ff]">92%</p>
            <p className="text-sm text-[#8b949e] mt-1">Prediction accuracy</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-10">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-8">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$16</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8 text-sm text-[#c9d1d9]">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> GitHub &amp; GitLab integration</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> ML-powered review time predictions</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Smart reviewer assignment</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Team availability tracking</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Historical pattern analysis</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Slack &amp; email alerts</li>
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors"
          >
            Start Free Trial
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          <div className="border border-[#21262d] rounded-lg p-6">
            <h3 className="font-semibold text-white mb-2">How does the prediction model work?</h3>
            <p className="text-sm text-[#8b949e]">We analyze PR metadata — lines changed, file types, number of commits, and your team's historical review patterns — to estimate how long a review will take with high accuracy.</p>
          </div>
          <div className="border border-[#21262d] rounded-lg p-6">
            <h3 className="font-semibold text-white mb-2">Which platforms are supported?</h3>
            <p className="text-sm text-[#8b949e]">GitHub and GitLab are fully supported. We connect via OAuth and read-only API access — your code never leaves your repository.</p>
          </div>
          <div className="border border-[#21262d] rounded-lg p-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel anytime?</h3>
            <p className="text-sm text-[#8b949e]">Yes. Cancel from your dashboard at any time with no fees or lock-in. Your data is exportable before cancellation.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] py-8 text-center text-xs text-[#6e7681]">
        © {new Date().getFullYear()} Code Review Time Predictor. All rights reserved.
      </footer>
    </main>
  )
}
