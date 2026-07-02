const logos = [
  { name: "LOGO", icon: "circle" },
  { name: "EGGS", icon: "bean" },
  { name: "THE [PAAK]", icon: "frame" },
  { name: "IDEA", icon: "pill" },
  { name: "IDEA", icon: "pill" },
  { name: "ECHOES", icon: "waves" },
];

const LogoMark = ({ type }) => {
  if (type === "circle") {
    return (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <circle cx="14" cy="14" r="12" stroke="currentColor" strokeWidth="2.5" />
        <text x="14" y="18" textAnchor="middle" fontSize="10" fill="currentColor" fontWeight="bold">C</text>
      </svg>
    );
  }
  if (type === "bean") {
    return (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="currentColor" aria-hidden="true">
        <ellipse cx="14" cy="14" rx="10" ry="6" />
      </svg>
    );
  }
  if (type === "frame") {
    return null;
  }
  if (type === "pill") {
    return (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="currentColor" aria-hidden="true">
        <rect x="4" y="10" width="20" height="8" rx="4" />
        <ellipse cx="14" cy="14" rx="4" ry="3" fill="white" />
      </svg>
    );
  }
  if (type === "waves") {
    return (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M6 10c2-4 4-4 6 0s4 4 6 0" />
        <path d="M6 18c2-4 4-4 6 0s4 4 6 0" />
      </svg>
    );
  }
  return null;
};

const TrustedPartners = () => {
  return (
    <section className="section-padding bg-[var(--bg-secondary)]">
      <div className="container-main">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-[clamp(2rem,5vw,2.83rem)] font-normal leading-[1.04] tracking-[-0.01em]">
            Powering tomorrow&apos;s technology leaders
          </h2>
          <p className="mt-4 text-[var(--text-secondary)]">
            Trusted by top platforms in cloud, AI, and security.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
          {logos.map((logo, i) => (
            <div
              key={`${logo.name}-${i}`}
              className="card flex items-center justify-center gap-3 px-6 py-10"
            >
              {logo.icon !== "frame" && <LogoMark type={logo.icon} />}
              {logo.icon === "frame" ? (
                <span className="text-sm font-bold tracking-wider">
                  THE <span className="border border-current px-1.5 py-0.5">PAAK</span>
                </span>
              ) : (
                <span className="text-sm font-bold tracking-wider">{logo.name}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedPartners;
