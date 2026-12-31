import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CalendarDays, Check, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { whatsappLink } from "@/lib/site"

// The ordering steps are confirmed in lib/process-steps.ts.
const FACTS = [
  "Explore 13,000+ designs or upload your own",
  "Choose options and see your price as you customize",
  "Place your order with a 50% advance",
  "Track your order online with your Order ID",
]

/**
 * Homepage hero: what GTS makes and where, a line-up of GTS jersey designs,
 * then the ordering actions.
 */
export function Hero({ whatsapp }: { whatsapp?: string | null }) {
  return (
    <section className="page-top relative">
      <div className="container-site grid gap-x-10 pb-12 pt-4 sm:pt-8 lg:grid-cols-[1.05fr_0.95fr] lg:grid-rows-[auto_1fr] lg:pb-20 xl:grid-cols-[minmax(0,33rem)_minmax(0,1fr)]">
        <div className="rise-in flex max-w-xl flex-col lg:col-start-1 lg:row-start-1 lg:self-end">
          <h1 className="display-xl">
            <span className="eyebrow mb-5 block">Custom Jersey Printing in Kathmandu, Nepal</span>
            Create your team.
            <br />
            Wear your <span className="text-[var(--color-brand-green)]">identity.</span>
          </h1>

          <p className="lead mt-5 sm:mt-6">
            Looking for custom team jerseys in Nepal? GoalThali Sports designs and produces football, cricket,
            basketball, volleyball and esports jerseys in Kathmandu. Personalize your kit with your team logo,
            colours, player names and numbers. Explore our designs, customize your teamwear and get delivery
            across Nepal.
          </p>
        </div>

        <figure className="rise-in relative mx-auto mt-7 w-full max-w-[560px] [animation-delay:100ms] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:-mr-4 lg:ml-0 lg:mt-0 lg:w-auto lg:max-w-none lg:self-center xl:-mr-8">
          <div
            aria-hidden="true"
            className="absolute inset-[10%] -z-10 rounded-full bg-[var(--color-brand-green)]/15 blur-[60px]"
          />
          <div className="relative aspect-[3/2] overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-line-strong)] bg-black shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
            <Image
              src="/images/hero-case.webp"
              alt="GTS concept jerseys for football, basketball, volleyball and cricket on display under the GoalThali Sports logo"
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1280px) 600px, (min-width: 1024px) 46vw, (min-width: 640px) 560px, 92vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-2.5 px-1 text-xs text-[var(--color-text-gray)]">
            <span className="font-bold text-white">GTS concept designs</span> - Your team&apos;s logo, colours, names, and
            numbers go on the kit.
          </figcaption>
        </figure>

        <div className="rise-in mt-8 flex max-w-xl flex-col [animation-delay:150ms] lg:col-start-1 lg:row-start-2 lg:mt-8 lg:self-start">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button asChild size="lg">
              <Link href="/products">
                Start Customizing <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <a href={whatsappLink(whatsapp, "Hi GoalThali Sports, I'd like a quote for custom jerseys.")} target="_blank" rel="noreferrer" data-whatsapp-cta>
                <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" /> Chat on WhatsApp
              </a>
            </Button>
          </div>

          <Link
            href="/gts-hub/contact#book-a-visit"
            className="mt-3 inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-[var(--color-text-gray)] hover:text-white"
          >
            <CalendarDays className="h-4 w-4 text-[var(--color-brand-green)]" aria-hidden="true" />
            Prefer to talk in person? Book a visit
          </Link>

          <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-3 border-t border-[var(--color-line)] pt-6 sm:grid-cols-2">
            {FACTS.map((fact) => (
              <li key={fact} className="flex items-start gap-2.5 text-[15px] leading-snug text-white/85">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-green)]" aria-hidden="true" />
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
