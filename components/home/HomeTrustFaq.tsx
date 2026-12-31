import Link from "next/link"
import { Check, Clock3, Headset, Palette, ShieldCheck, Shirt, Zap } from "lucide-react"
import { SectionHeader } from "@/components/site/SectionHeader"

const BENEFITS = [
  {
    icon: Palette,
    title: "13,000+ designs to explore",
    description:
      "Browse a large collection of designs for different sports, or share your own reference and personalize it with your team's colours, logo, names and numbers.",
  },
  {
    icon: Shirt,
    title: "Fabric choices for your sport",
    description:
      "We help you consider fabric options based on the sport, intended use and your preferences, with comfort, flexibility and durability in mind.",
  },
  {
    icon: Zap,
    title: "Fast production in Kathmandu",
    description:
      "We work to keep production moving efficiently. Need an urgent order? Ask us about eligible express orders, which may be possible in as little as four hours for an additional charge.",
  },
  {
    icon: Headset,
    title: "Customer support, day and night",
    description:
      "Our team is available 24/7 to listen, answer questions and help you through design choices and order details.",
  },
]

const FAQ = [
  {
    question: "How many jersey designs can I choose from?",
    answer:
      "GTS has more than 13,000 designs to explore through its design collection and website system. You can also share your own design or reference for a customized look.",
  },
  {
    question: "Can I choose fabric based on my sport?",
    answer:
      "Yes. Tell us which sport the jersey is for and what you need from it. Our team can discuss suitable fabric options based on the activity, intended use and your preferences.",
  },
  {
    question: "How long does jersey production take?",
    answer:
      "Production time depends on the quantity, design readiness, customization details and current workload. Contact GTS with your deadline so the team can confirm a realistic production schedule before you order.",
  },
  {
    question: "Do you accept urgent or emergency jersey orders?",
    answer:
      "GTS considers urgent orders. For eligible orders, production may be possible in as little as four hours, with an additional express charge. This depends on quantity, approved design, material availability and production capacity, so contact us to confirm before relying on that timeframe.",
  },
  {
    question: "Can I customize names, numbers and team logos?",
    answer:
      "Yes. You can add player names and numbers, team logos, colours and other design elements. The customization flow also lets you enter player details and sizes for your order.",
  },
  {
    question: "How do I place and track an order?",
    answer:
      "Choose a design or upload your own, customize the options and player details, review the live price, then place the order with a 40% advance. After checkout, use your Order ID to follow its progress. See our How It Works guide for the full process.",
  },
  {
    question: "Do you deliver outside Kathmandu?",
    answer:
      "Yes. GTS delivers orders across Nepal. Add your delivery address during checkout and contact the team if you need to confirm arrangements for your location.",
  },
]

export function HomeTrustFaq() {
  return (
    <>
      <section aria-labelledby="why-gts-heading" className="section">
        <div className="container-site">
          <SectionHeader
            id="why-gts-heading"
            eyebrow="Why GoalThali Sports"
            title="More than jerseys. Built around your team."
            description="From choosing a design to receiving your kit, GTS brings customization, fabric guidance and responsive support together for teams across Nepal."
          />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {BENEFITS.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="flex h-full flex-col gap-4 rounded-[var(--radius-xl)] border border-[var(--color-line)] bg-white/[0.025] p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-brand-green)]/10 text-[var(--color-brand-green)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-bold text-white">{title}</h3>
                  <p className="text-sm leading-relaxed text-[var(--color-text-gray)]">{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="home-faq-heading" className="section pt-0">
        <div className="container-site grid grid-cols-1 gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div className="flex flex-col gap-3">
            <p className="eyebrow">Good to know</p>
            <h2 id="home-faq-heading" className="display-md">
              Frequently asked questions
            </h2>
            <p className="lead">
              Quick answers about designs, fabrics, production, urgent orders and ordering with GTS.
            </p>
            <Link
              href="/process"
              className="mt-2 inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-[var(--color-brand-green)] hover:underline"
            >
              See how ordering works <span aria-hidden="true">→</span>
            </Link>
          </div>
          <dl className="flex flex-col divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]">
            {FAQ.map((item) => (
              <div key={item.question} className="flex flex-col gap-2 py-5">
                <dt className="text-base font-bold text-white">{item.question}</dt>
                <dd className="text-[15px] leading-relaxed text-[var(--color-text-gray)]">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}
