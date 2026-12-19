import { createFileRoute, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { getHeadline } from "../lib/headline";

const PAGE_TITLE = "24/7 Heating Repair in Houma LA | Heater, Furnace and Heat Pump Repair | One Way";
const PAGE_DESCRIPTION =
  "24/7 heater, furnace and heat pump repair in Houma, Thibodaux and across the bayou. A real person answers, most calls get a tech the same day, and you see the price before the work. Call One Way: (985) 328-4871.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

const TEL_HREF = "tel:+19853284871";
const CALL_LABEL = "Call Now (985) 328-4871";
const FORM_EMBED_SRC = "https://link.msgsndr.com/js/form_embed.js";

// GoHighLevel form embed, kept verbatim so every attribute reaches the page unchanged.
const GHL_IFRAME_HTML = `<iframe src="https://api.leadconnectorhq.com/widget/form/U7q8tMPOzNQiMfIlIGsx" style="width:100%;height:100%;border:none;border-radius:8px" id="inline-U7q8tMPOzNQiMfIlIGsx" data-layout="{'id':'INLINE'}" data-trigger-type="alwaysShow" data-trigger-value="" data-activation-type="alwaysActivated" data-activation-value="" data-deactivation-type="neverDeactivate" data-deactivation-value="" data-form-name="PPC" data-height="526" data-layout-iframe-id="inline-U7q8tMPOzNQiMfIlIGsx" data-form-id="U7q8tMPOzNQiMfIlIGsx" data-cookie-consent="true" data-cookie-consent-provider="auto" title="PPC"></iframe>`;

type CallLocation = "header" | "hero" | "symptoms" | "closing" | "mobile-bar";

function trackCall(location: CallLocation) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "call_click", cta_location: location });
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8Z" />
    </svg>
  );
}

function Stars({ className }: { className?: string }) {
  return (
    <span className={`inline-flex shrink-0 gap-0.5 text-star ${className ?? ""}`} aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="size-4" focusable="false">
          <path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8L10 1.6Z" />
        </svg>
      ))}
    </span>
  );
}

function CallButton({ location, onDark }: { location: Exclude<CallLocation, "header" | "mobile-bar">; onDark?: boolean }) {
  return (
    <a
      href={TEL_HREF}
      data-cta={`call-${location}`}
      onClick={() => trackCall(location)}
      className={`inline-flex w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-cta px-5 py-[18px] text-[1.15rem] font-bold leading-tight text-cta-foreground shadow-cta hover:bg-cta-hover focus-visible:outline-3 focus-visible:outline-offset-3 sm:w-auto sm:px-8 ${
        onDark ? "focus-visible:outline-primary-foreground" : "focus-visible:outline-primary"
      }`}
    >
      <PhoneIcon className="size-5 shrink-0" />
      {CALL_LABEL}
    </a>
  );
}

const REVIEWS = [
  {
    quote:
      "Brock was great. He came out at night and got us back up and running. Great person to deal with. Very satisfied with his professional service.",
    name: "Chase Zibilich",
  },
  { quote: "Fast and efficient! Will request Brock for any other HVAC needs!", name: "Whitney Moore" },
  { quote: "Brock was great. Fast, friendly, & professional. 10/10", name: "Jenna Boyd" },
];

const SYMPTOMS = [
  "The heater will not turn on",
  "The furnace is running but blowing cold air",
  "The heat keeps cutting out, then tries again",
  "The furnace is making a noise it has never made before",
  "The breaker trips every time the heat comes on",
  "The heat pump is not heating the house, or it is packed in ice",
];

const STEPS = [
  {
    title: "You call. A person answers.",
    body: "Day, night, weekend or holiday. The dispatcher takes your address and gives you a straight answer on timing.",
  },
  { title: "A tech finds the real problem.", body: "You see what failed and get the exact price." },
  {
    title: "You approve it, then we fix it.",
    body: "You say yes to the price before any work starts.",
  },
];

const FAQS = [
  {
    q: "How fast can somebody actually get here?",
    a: "We answer 24/7 and run a 10 plus tech crew across the parishes, so most heating repair calls get same day service and true no heat emergencies jump the line. Call and the dispatcher will give you a straight answer on timing for your address.",
  },
  {
    q: "Do you charge to come out?",
    a: "Estimates on replacements and new systems are free. For a repair visit, ask about the diagnostic when you call and we will give you the exact number before a truck ever rolls. No surprises is the whole point.",
  },
  {
    q: "Is this really 24/7?",
    a: "Yes. The phone is answered around the clock and techs are on call nights, weekends and holidays for emergency furnace repair, heater repair and heat pump repair.",
  },
  {
    q: "What areas do you cover?",
    a: "Houma, Gray, Chauvin, Thibodaux, Raceland, Larose, Cut Off, Galliano, Morgan City, Berwick and Amelia, across Terrebonne, Lafourche and St. Mary Parishes. If you are close to that map but not on it, call anyway and we will tell you honestly whether we can get to you.",
  },
];

function Index() {
  // Read from the router location so the server and the browser render the same headline.
  const search = useLocation({ select: (location) => location.searchStr });
  const [headline] = useState(() => getHeadline(search));
  const [barVisible, setBarVisible] = useState(false);

  useEffect(() => {
    if (!document.querySelector(`script[src="${FORM_EMBED_SRC}"]`)) {
      const script = document.createElement("script");
      script.src = FORM_EMBED_SRC;
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  useEffect(() => {
    const form = document.getElementById("callback");
    if (!form) return;
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      if (entry) setBarVisible(!entry.isIntersecting);
    });
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-background pb-[88px] text-foreground lg:pb-0">
      <header className="sticky top-0 z-40 bg-card">
        <div className="mx-auto flex h-[60px] max-w-6xl items-center justify-between gap-2 px-3 sm:px-6 lg:h-[68px]">
          <img
            src="/one-way-logo.webp"
            alt="One Way AC & Heating"
            width={491}
            height={140}
            fetchPriority="high"
            className="h-auto max-h-[38px] w-auto min-w-0 shrink object-contain lg:max-h-[46px]"
          />
          <a
            href={TEL_HREF}
            data-cta="call-header"
            onClick={() => trackCall("header")}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-primary px-2 py-2.5 text-[.85rem] font-bold text-primary-foreground hover:bg-navy-deep focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-cta min-[400px]:px-3 sm:px-4 sm:text-base"
          >
            <PhoneIcon className="size-3.5 shrink-0 sm:size-4" />
            {CALL_LABEL}
          </a>
        </div>
        <div className="h-1 bg-thermo" aria-hidden="true" />
      </header>

      <main>
        <section className="bg-hero text-primary-foreground">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 pt-7 pb-10 sm:px-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start lg:gap-12 lg:py-16">
            <div className="min-w-0 lg:pt-6">
              <h1 className="text-[2rem] lg:text-[3.25rem]">
                {headline.prefix} <span className="whitespace-nowrap">{headline.town}</span>
              </h1>
              <div className="mt-3 h-1.5 w-[132px] rounded-full bg-thermo" aria-hidden="true" />
              <p className="mt-4 text-hero-sub lg:text-xl">
                A real person answers around the clock, and you approve the exact price before we
                touch a thing.
              </p>
              <div className="mt-5 lg:mt-7">
                <CallButton location="hero" onDark />
              </div>
              <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                <Stars />
                <span className="sr-only">Rated 5 out of 5 stars.</span>
                <span>
                  5.0 · 150+ Google reviews · Licensed &amp; insured · Upfront pricing
                </span>
              </p>
            </div>

            <div id="callback" className="min-w-0 rounded-[14px] bg-card p-4 text-card-foreground shadow-form-card sm:p-6">
              <h2 className="text-[1.3rem] text-primary">Prefer to type? Get a call back</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Takes 30 seconds. A dispatcher calls you right back.
              </p>
              <div
                id="ghl-form-wrap"
                className="mt-3 w-full"
                style={{ height: 526, minHeight: 526 }}
                dangerouslySetInnerHTML={{ __html: GHL_IFRAME_HTML }}
              />
            </div>
          </div>
        </section>

        <section className="bg-background">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-16">
            <h2 className="text-2xl text-primary lg:text-3xl">What your neighbors say</h2>
            <div className="mt-5 grid gap-4 lg:mt-8 lg:grid-cols-3 lg:gap-6">
              {REVIEWS.map((review) => (
                <figure key={review.name} className="flex flex-col rounded-xl border bg-card p-4 lg:p-6">
                  <Stars />
                  <span className="sr-only">5 out of 5 stars</span>
                  <blockquote className="mt-3 grow text-muted-foreground">“{review.quote}”</blockquote>
                  <figcaption className="mt-4 text-sm text-muted-foreground">
                    <strong className="block text-base text-foreground">{review.name}</strong>
                    Google review
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-secondary">
          <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-16">
            <h2 className="text-2xl text-primary lg:text-3xl">Sound familiar?</h2>
            <p className="mt-2 text-muted-foreground">
              If any of these sound like your house right now, you're in the right place.
            </p>
            <ul className="mt-5 space-y-3">
              {SYMPTOMS.map((symptom) => (
                <li key={symptom} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 font-semibold">
                  <svg
                    viewBox="0 0 20 20"
                    className="mt-0.5 size-5 shrink-0 text-primary"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M4 10.5l4 4 8-9" />
                  </svg>
                  <span>{symptom}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <CallButton location="symptoms" />
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Smell gas, or is a carbon monoxide alarm going off? Get everyone outside first, then
              call 911 or your gas company. Call us once you are safe.
            </p>
          </div>
        </section>

        <section className="bg-primary text-primary-foreground">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-16">
            <h2 className="text-2xl lg:text-3xl">How a heating repair call works</h2>
            <ol className="mt-6 grid gap-6 lg:mt-8 lg:grid-cols-3 lg:gap-8">
              {STEPS.map((step, index) => (
                <li key={step.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                  <span
                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-foreground text-lg font-extrabold text-primary"
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg">{step.title}</h3>
                    <p className="mt-1.5 text-hero-sub">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-8 rounded-xl border-l-4 border-cta bg-navy-deep p-5 text-hero-sub lg:mt-10 lg:p-6">
              <strong className="block text-lg font-extrabold text-primary-foreground">
                Upfront pricing, always.
              </strong>
              You see the exact number and say yes before a single tool comes out of the truck. The
              number you approve is the number on the invoice. No surprise add-ons.
            </p>
          </div>
        </section>

        <section className="bg-background">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-16">
            <h2 className="text-2xl text-primary lg:text-3xl">Quick answers</h2>
            <div className="mt-5 grid gap-x-10 gap-y-6 lg:mt-8 lg:grid-cols-2">
              {FAQS.map((faq) => (
                <div key={faq.q} className="min-w-0">
                  <h3 className="text-lg text-primary">{faq.q}</h3>
                  <p className="mt-1.5 text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-secondary">
          <div className="mx-auto max-w-3xl px-4 py-10 text-center sm:px-6 lg:py-16">
            <h2 className="text-2xl text-primary lg:text-3xl">Let us get your heat back on</h2>
            <p className="mt-2 text-muted-foreground">
              One call and a dispatcher gets a truck moving your way.
            </p>
            <div className="mt-6">
              <CallButton location="closing" />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-background px-4 py-6 text-center text-sm text-muted-foreground">
        <p>One Way AC &amp; Heating · 1402 E Tunnel Blvd, Houma, LA 70363</p>
        <p>Licensed and insured HVAC and electrical contractor · Open 24 hours, 7 days a week</p>
        <p>Serving Terrebonne, Lafourche and St. Mary Parishes, Louisiana</p>
      </footer>

      <a
        href={TEL_HREF}
        data-cta="call-mobile-bar"
        onClick={() => trackCall("mobile-bar")}
        aria-hidden={!barVisible}
        tabIndex={barVisible ? 0 : -1}
        className={`fixed inset-x-0 bottom-0 z-50 flex min-h-14 items-center justify-center gap-2.5 bg-cta px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] text-xl font-bold text-cta-foreground focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-primary-foreground lg:hidden ${
          barVisible ? "" : "pointer-events-none translate-y-full opacity-0"
        }`}
      >
        <PhoneIcon className="size-5 shrink-0" />
        Call Now, 24/7
      </a>
    </div>
  );
}
