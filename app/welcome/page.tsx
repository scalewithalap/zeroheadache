import type { Metadata } from 'next'
import { EmbedPlaceholder } from '@/components/ui/Placeholders'

export const metadata: Metadata = {
  title: 'Welcome to Scale with Alap',
  robots: {
    index: false,
    follow: false,
  }
}

export default function Welcome() {
  return (
    <div className="flex flex-col items-center pb-32">
      {/* Hero */}
      <section className="w-full max-w-3xl px-4 pt-24 pb-16 sm:pt-32 text-center">
        <h1 className="text-4xl sm:text-6xl font-heading font-bold tracking-tight text-white mb-8">
          You're in. <br className="hidden sm:block" />
          <span className="text-white/50">Let's go get your first 25.</span>
        </h1>
        <p className="text-xl leading-relaxed text-white/70">
          Smart move. From this second, the build is <strong>our</strong> job — you have exactly two things to do, and both make your guarantee clock start sooner. Your 14-day pilot begins at go-live. Let's get you there fast.
        </p>
      </section>

      {/* Main Content */}
      <section className="w-full max-w-4xl px-4 space-y-24">
        {/* Step 1 */}
        <div className="space-y-8 relative">
          <div className="absolute -left-6 md:-left-12 top-0 bottom-0 w-px bg-white/10 hidden md:block"></div>
          <div className="absolute -left-[30px] md:-left-[54px] top-1 w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center font-bold text-xs shadow-[0_0_20px_rgba(59,130,246,0.5)] hidden md:flex">1</div>
          
          <h2 className="text-3xl font-heading font-bold">Step 1 of 2 — Tell us how your business runs <span className="text-white/40 text-lg font-normal block sm:inline mt-2 sm:mt-0">(~10 min)</span></h2>
          <p className="text-white/70 text-lg">
            This questionnaire is the raw material for your AI: services, pricing, hours, booking rules, calendar, channels, persona. <strong>The more you give us, the better it sounds on day one — and the faster we launch.</strong>
          </p>
          
          <EmbedPlaceholder type="form" title="Onboarding Questionnaire" />
          
          <p className="text-sm text-white/50 italic text-center">
            Save and resume anytime. Skip anything you're unsure of — we'll cover it on your call.
          </p>
        </div>

        {/* Step 2 */}
        <div className="space-y-8 relative">
          <div className="absolute -left-6 md:-left-12 top-0 bottom-0 w-px bg-white/10 hidden md:block"></div>
          <div className="absolute -left-[30px] md:-left-[54px] top-1 w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center font-bold text-xs shadow-[0_0_20px_rgba(59,130,246,0.5)] hidden md:flex">2</div>
          
          <h2 className="text-3xl font-heading font-bold">Step 2 of 2 — Book your 60-minute onboarding call</h2>
          <p className="text-white/70 text-lg">
            Once the questionnaire's in, grab a time. Together we'll fine-tune your booking rules, design the persona and voice, connect your calendar/CRM and channels, set escalation rules, and <strong>confirm your go-live date</strong>.
          </p>
          
          <EmbedPlaceholder type="cal" title="60-Minute Onboarding Call" />
        </div>

        {/* Take it from here */}
        <div className="bg-[#05031b] border border-white/10 p-8 sm:p-12 rounded-3xl space-y-8">
          <h2 className="text-2xl font-bold">Then we take it from here</h2>
          <ol className="space-y-6 text-white/70 list-decimal pl-5">
            <li><strong>We build</strong> — configured to your exact services and rules.</li>
            <li><strong>We test</strong> — 50+ real-world scenarios across channels and languages, QA sign-off.</li>
            <li><strong>We launch</strong> — usually within days of your call.</li>
            <li><strong>The pilot starts booking</strong> — live dashboard, day-14 reconciliation, refund automatic if we miss your number.</li>
          </ol>
          <div className="bg-white/5 p-4 rounded-xl text-sm text-white/60">
            You'll have one point of contact throughout, plus dedicated Slack / support email.
          </div>
        </div>

        {/* Two quick things */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Two quick things</h2>
          <ul className="space-y-4 text-white/70">
            <li>• <strong>Check your inbox</strong> — receipt + questionnaire link are there. Add hi@scalewithalap.com to your contacts so nothing gets buried.</li>
            <li>• <strong>Questions?</strong> Reply to your welcome email. A real person answers.</li>
          </ul>
          <p className="mt-12 text-xl font-bold text-white text-center">
            Welcome to Scale with Alap. Let's fill your calendar.
          </p>
        </div>
      </section>
    </div>
  )
}
