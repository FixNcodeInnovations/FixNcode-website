const plans = [
  {
    name: "Starter",
    description: "For individuals and small teams.",
    price: "$0",
    period: "/mo",
    detail: "1 user included",
    cta: "Start free",
    featured: false,
  },
  {
    name: "Basic",
    description: "Core features for growing teams.",
    price: "$20",
    period: "/mo",
    detail: "Per user",
    cta: "Start trial",
    featured: false,
  },
  {
    name: "Plus",
    description: "Advanced tools for scaling teams.",
    price: "$50",
    period: "/mo",
    detail: "Per user",
    cta: "Start trial",
    featured: true,
  },
  {
    name: "Enterprise",
    description: "Custom solutions for large scale.",
    price: "Custom",
    period: "",
    detail: "Contact sales",
    cta: "Contact",
    featured: false,
  },
];

const planFeatures = [
  "Priority email support",
  "Unlimited projects",
  "Advanced analytics",
  "Custom integrations",
  "Role-based access",
  "Single sign-on (SSO)",
  "Dedicated account manager",
  "24/7 support",
  "Enhanced security",
  "Onboarding assistance",
];

const PricingSection = () => {
  return (
    <section className="section-padding">
      <div className="container-main">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Pricing &amp; plans</p>
          <h2 className="text-[clamp(2rem,5vw,2.83rem)] font-normal leading-[1.04] tracking-[-0.01em]">
            Flexible plans for every business
          </h2>
          <p className="mt-4 text-[var(--text-secondary)]">
            Transparent pricing. Enterprise-grade value.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`card flex flex-col p-8 ${plan.featured ? "border-[#4f75fe] bg-[#4f75fe] text-white" : ""}`}
            >
              <h3 className="text-[1.41rem] font-normal">{plan.name}</h3>
              <p className={`mt-2 text-sm ${plan.featured ? "text-white/70" : "text-[var(--text-secondary)]"}`}>
                {plan.description}
              </p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-[2rem] font-normal leading-none">{plan.price}</span>
                {plan.period && (
                  <span className={`text-sm ${plan.featured ? "text-white/70" : "text-[var(--text-secondary)]"}`}>
                    {plan.period}
                  </span>
                )}
              </div>
              <p className={`mt-2 text-sm ${plan.featured ? "text-white/70" : "text-[var(--text-secondary)]"}`}>
                {plan.detail}
              </p>
              <a
                href="#contact"
                className={`mt-auto pt-8 text-sm font-normal underline underline-offset-4 ${
                  plan.featured ? "text-white" : "text-[var(--text-primary)]"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <h3 className="text-center text-[1.41rem] font-normal">All paid plans include</h3>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {planFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4f75fe" strokeWidth="2" className="mt-0.5 shrink-0" aria-hidden="true">
                  <path d="M5 12l5 5L20 7" />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
