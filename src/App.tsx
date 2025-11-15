import { motion } from 'framer-motion'
import {
  Sparkles,
  MessageSquare,
  Brain,
  ShieldCheck,
  CalendarClock,
  Mic2,
  ListChecks,
  Bot,
  Share2,
  Clock,
  NotebookPen,
} from 'lucide-react'
import {
  heroCards,
  frustrations,
  storyBeats,
  superpowers,
  beliefs,
  faqs,
  testimonials,
  taskHighlights,
  actionMoments,
  journeyFlows,
} from './data/content'

const baseEase = [0.19, 1, 0.22, 1] as const

const fade = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.7, ease: baseEase },
} as const

const slideLeft = {
  initial: { opacity: 0, x: 40 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: false, amount: 0.3 },
  transition: { duration: 0.8, ease: baseEase },
} as const

const slideRight = {
  initial: { opacity: 0, x: -40 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: false, amount: 0.3 },
  transition: { duration: 0.8, ease: baseEase },
} as const

const cardAccent = {
  mint: 'from-mint/30 via-mint/5 to-transparent border-mint/30',
  aurora: 'from-aurora/30 via-aurora/5 to-transparent border-aurora/30',
  blush: 'from-blush/30 via-blush/5 to-transparent border-blush/30',
}

const contactChannels = [
  {
    label: 'WhatsApp',
    value: '+34 604 154 472',
    caption: 'Say “Hi Memorae” and it begins.',
    icon: 'whatsapp',
  },
  {
    label: 'Telegram',
    value: '@memorae_ai_bot',
    caption: 'Same brain, different channel.',
    icon: 'telegram',
  },
]

const WhatsAppGlyph = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" role="img" aria-hidden>
    <circle cx="12" cy="12" r="12" fill="#25D366" />
    <path
      d="M9.3 7.5h1.6l.5 2.9 1.7-2.9h1.8l-1.1 3.9 1.7 2.5h-1.8l-1-1.5-.8 1.5H10l1-2.1-1.7-2.4z"
      fill="#04111f"
    />
  </svg>
)

const TelegramGlyph = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" role="img" aria-hidden>
    <circle cx="12" cy="12" r="12" fill="#2AABEE" />
    <path d="M18 7.2 6.4 11.4c-.7.3-.7 1.3 0 1.5l2.6.9 6.9-4.4-4.8 5.3v2.4l2.3-2.5 2.6 1c.6.2 1.2-.1 1.3-.7l1.5-6.3c.2-.7-.5-1.2-1.1-1z" fill="#f8fafc" />
  </svg>
)

const GmailGlyph = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" role="img" aria-hidden>
    <rect x="2" y="5" width="20" height="14" rx="2.2" fill="#ffffff" />
    <path d="M4 7.5 12 13l8-5.5V9l-8 5-8-5z" fill="#ea4335" />
  </svg>
)

const renderChannelIcon = (key: string) => {
  switch (key) {
    case 'whatsapp':
      return <WhatsAppGlyph />
    case 'telegram':
      return <TelegramGlyph />
    case 'gmail':
      return <GmailGlyph />
    case 'calendar':
      return <CalendarClock size={18} className="text-night" />
    default:
      return <Sparkles size={18} className="text-night" />
  }
}

const renderActionIcon = (key: string) => {
  switch (key) {
    case 'bot':
      return <Bot size={26} className="text-white" />
    case 'clock':
      return <Clock size={26} className="text-white" />
    case 'share':
      return <Share2 size={26} className="text-white" />
    case 'notebook':
      return <NotebookPen size={26} className="text-white" />
    default:
      return <Sparkles size={24} className="text-white" />
  }
}

const renderTimelineIcon = (label: string) => {
  if (label === 'Capture') return <Mic2 size={18} />
  if (label === 'Understand') return <Bot size={18} />
  if (label === 'Act') return <ListChecks size={18} />
  return <CalendarClock size={18} />
}

function App() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-hero-gradient text-slate-50">
      <div className="absolute inset-0 -z-10 opacity-40" aria-hidden>
        <div className="dot-grid h-full" />
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/3 top-10 h-64 w-64 rounded-full bg-aurora/20 blur-[120px]" />
        <div className="absolute right-10 top-1/3 h-72 w-72 rounded-full bg-blush/25 blur-[140px]" />
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-24 px-4 pb-24 pt-16 md:px-8 lg:px-10">
        {/* HERO */}
        <section className="grid gap-12 lg:grid-cols-2">
          <motion.div {...fade} className="space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-sm font-medium text-white/80">
              <Sparkles size={16} className="text-mint" />
              WhatsApp contact who remembers what you forget
            </p>
            <h1 className="font-display text-4xl leading-[1.1] text-white sm:text-5xl lg:text-6xl">
              Give your brain a co-pilot that keeps every reminder, list, and ritual alive.
            </h1>
            <p className="text-lg text-white/80">
              Memorae is the calm presence living inside WhatsApp and Telegram. It listens, transcribes, organizes,
              and nudges — so you reclaim three hours every week and a head that finally feels light.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {contactChannels.map((channel) => (
                <div key={channel.label} className="glass rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
                      {renderChannelIcon(channel.icon)}
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-white/60">{channel.label}</p>
                      <p className="font-display text-xl text-white">{channel.value}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-white/60">{channel.caption}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              {taskHighlights.slice(0, 2).map((task) => (
                <span
                  key={task.title}
                  className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-white/70"
                >
                  {task.metric}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div {...fade} className="relative isolate">
            <div className="absolute inset-0 rounded-[32px] bg-gradient-to-br from-aurora/30 via-transparent to-blush/40 blur-xl" />
            <div className="relative grid gap-4">
              {heroCards.map((card, index) => (
                <motion.div
                  key={card.title}
                  className={`glass rounded-3xl border bg-white/5 p-6 shadow-glow shadow-aurora/20 ${cardAccent[card.tone as keyof typeof cardAccent]}`}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' as const, delay: index * 0.6 }}
                >
                  <p className="text-xs font-semibold tracking-[0.35em] text-white/60">{card.label}</p>
                  <p className="mt-4 font-display text-2xl leading-tight text-white">{card.title}</p>
                  <p className="mt-2 text-sm text-white/60">{card.detail}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* TASK HIGHLIGHTS */}
        <section className="space-y-8">
          <motion.div {...fade} className="space-y-2">
            <p className="text-sm uppercase tracking-[0.35em] text-white/50">Live task rail</p>
            <h2 className="font-display text-3xl text-white sm:text-4xl">Everything Memorae juggles while you breathe.</h2>
          </motion.div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {taskHighlights.map((task, index) => (
              <motion.div
                key={task.title}
                {...(index % 2 === 0 ? slideLeft : slideRight)}
                className="glass rounded-3xl border border-white/10 bg-white/5 p-5"
                style={{
                  boxShadow: `0 0 50px ${task.accent}20`,
                }}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border bg-white"
                    style={{ borderColor: `${task.accent}55` }}
                  >
                    {renderChannelIcon(task.icon)}
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-white/60">{task.channel}</p>
                    <p className="font-display text-lg text-white">{task.metric}</p>
                  </div>
                </div>
                <p className="mt-4 font-display text-xl text-white">{task.title}</p>
                <p className="mt-2 text-sm text-white/70">{task.detail}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* STORY */}
        <section className="space-y-10">
          <motion.div {...fade} className="space-y-2">
            <p className="text-sm uppercase tracking-[0.35em] text-white/50">Mental load, decoded</p>
            <h2 className="font-display text-3xl text-white sm:text-4xl">From overwhelm to ease</h2>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-3">
            {storyBeats.map((beat, index) => (
              <motion.div
                key={beat.title}
                {...(index % 2 === 0 ? slideRight : slideLeft)}
                className="glass rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-6"
              >
                <p className="text-xs uppercase tracking-[0.3em] text-white/50">Chapter {index + 1}</p>
                <h3 className="mt-3 font-display text-2xl text-white">{beat.title}</h3>
                <p className="mt-2 text-sm text-white/70">{beat.copy}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* FRUSTRATION MARQUEE */}
        <section className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
          <div className="relative whitespace-nowrap text-2xl font-semibold text-white/70">
            <div className="flex animate-marquee items-center gap-12 py-4">
              {[...frustrations, ...frustrations].map((item, index) => (
                <span key={`${item}-${index}`} className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-mint"></span>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ACTION MOMENTS */}
        <section className="space-y-8">
          <motion.div {...fade} className="space-y-2 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-white/50">AI at work</p>
            <h2 className="font-display text-3xl text-white sm:text-4xl">Every task gets a bespoke playbook.</h2>
          </motion.div>
          <div className="grid gap-6 lg:grid-cols-2">
            {actionMoments.map((moment, index) => (
              <motion.div
                key={moment.title}
                {...(index % 2 === 0 ? slideLeft : slideRight)}
                className="rounded-[32px] border border-white/10 bg-black/30 p-6"
              >
                <div className="flex items-center justify-between text-white/60">
                  <span className="text-xs font-semibold uppercase tracking-[0.35em]">{moment.tag}</span>
                  <span className="text-xs">{moment.statLabel}</span>
                </div>
                <p className="mt-3 font-display text-2xl text-white">{moment.title}</p>
                <p className="mt-2 text-sm text-white/70">{moment.body}</p>
                <div className="mt-6 flex items-center justify-between">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                    {renderActionIcon(moment.icon)}
                  </span>
                  <p className="font-display text-3xl text-white">{moment.statValue}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* SUPERPOWERS */}
        <section className="space-y-10">
          <motion.div {...fade} className="space-y-3 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-white/50">Superpowers</p>
            <h2 className="font-display text-3xl sm:text-4xl">Loading features designed for real brains</h2>
            <p className="text-white/70">
              Each card is a flow you can trigger with plain language. No menus. No tap mazes. Just say it.
            </p>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-2">
            {superpowers.map((power, index) => (
              <motion.div
                key={power.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.6, ease: baseEase, delay: (index % 2) * 0.1 }}
                whileHover={{ y: -6 }}
                className="glass rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 via-transparent to-white/0 p-6"
              >
                <h3 className="font-display text-2xl text-white">{power.title}</h3>
                <p className="mt-2 text-sm text-white/70">{power.body}</p>
                <div className="mt-4 space-y-2 rounded-2xl border border-white/5 bg-black/20 p-4 text-sm">
                  {power.transcript.map((line) => (
                    <p key={line.text} className="text-white/80">
                      <span className="font-semibold text-mint">{line.speaker}:</span> {line.text}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* JOURNEY */}
        <section className="space-y-8">
          <motion.div {...fade} className="space-y-2 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-white/50">Flow</p>
            <h2 className="font-display text-3xl text-white sm:text-4xl">Scroll through one Memorae minute.</h2>
          </motion.div>
          <div className="relative">
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-white/10" aria-hidden />
            <div className="space-y-12">
              {journeyFlows.map((step) => {
                const alignRight = step.align === 'right'
                return (
                  <motion.div
                    key={step.title}
                    {...(alignRight ? slideLeft : slideRight)}
                    className={`lg:w-1/2 ${alignRight ? 'lg:ml-auto lg:pl-12 text-left' : 'lg:pr-12'} `}
                  >
                    <div className="glass rounded-3xl border border-white/10 bg-white/5 p-6">
                      <div className="flex items-center gap-3 text-white/60">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/30">
                          {renderTimelineIcon(step.label)}
                        </span>
                        <p className="text-xs uppercase tracking-[0.35em]">{step.label}</p>
                        <span className="text-xs text-white/60">{step.time}</span>
                      </div>
                      <h3 className="mt-4 font-display text-2xl text-white">{step.title}</h3>
                      <p className="mt-2 text-sm text-white/70">{step.detail}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* BELIEFS */}
        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div {...fade} className="space-y-4 rounded-[32px] border border-white/10 bg-gradient-to-br from-aurora/20 via-transparent to-blush/20 p-8">
            <div className="flex items-center gap-3 text-white/70">
              <Brain size={20} />
              Forgetfulness won’t win twice
            </div>
            <h2 className="font-display text-3xl text-white">We’re building a mental operating system.</h2>
            <p className="text-white/70">
              No downloads. No extra dashboards. Memorae slides into the channels where life already happens and clears the runway so you can just live.
            </p>
            <div className="mt-6 grid gap-4">
              {beliefs.map((belief) => (
                <div key={belief.title} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <h3 className="font-display text-xl">{belief.title}</h3>
                  <p className="mt-1 text-sm text-white/70">{belief.body}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div {...fade} className="space-y-4 rounded-[32px] border border-white/10 bg-black/20 p-8">
            <div className="flex items-center gap-3 text-white/70">
              <ShieldCheck size={20} />
              Calm proof
            </div>
            <div className="space-y-6">
              {testimonials.map((quote) => (
                <div key={quote.author} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="text-lg text-white">{quote.quote}</p>
                  <p className="mt-3 text-sm text-white/60">{quote.author}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* FAQ */}
        <section className="space-y-8">
          <motion.div {...fade} className="space-y-2 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-white/50">Questions</p>
            <h2 className="font-display text-3xl text-white">Answers before you even ask</h2>
          </motion.div>
          <div className="grid gap-4 md:grid-cols-2">
            {faqs.map((faq) => (
              <div key={faq.question} className="glass rounded-3xl border border-white/10 p-6 text-left">
                <p className="font-display text-xl text-white">{faq.question}</p>
                <p className="mt-3 text-sm text-white/70">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="rounded-[32px] border border-white/10 bg-white/5 p-8 text-center">
          <div className="flex flex-col items-center gap-3">
            <MessageSquare className="text-mint" />
            <p className="font-display text-2xl text-white">You just live. Memorae remembers for you.</p>
            <p className="text-sm text-white/60">© {new Date().getFullYear()} Genera Capital SLU. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default App
