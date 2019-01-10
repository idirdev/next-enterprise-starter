import Link from "next/link";

const features = [
  {
    title: "Type-Safe Environment",
    description: "Zod-validated environment variables with full TypeScript support. Catch misconfigurations at build time, not runtime.",
  },
  {
    title: "Dark Mode Ready",
    description: "System-aware theme toggle with light, dark, and auto modes. Persists preference in localStorage.",
  },
  {
    title: "Production Optimized",
    description: "Standalone output, disabled X-Powered-By header, compression enabled, and AVIF/WebP image formats.",
  },
  {
    title: "CI/CD Pipeline",
    description: "GitHub Actions workflow for linting and type checking on every push and pull request.",
  },
  {
    title: "Utility Functions",
    description: "Common helpers included: cn() for class merging, formatDate, formatRelativeTime, truncate, and more.",
  },
  {
    title: "API Health Check",
    description: "Built-in /api/health endpoint returning status, uptime, timestamp, and environment info.",
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
          Next Enterprise Starter
        </h1>
        <p className="text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto mb-8">
          A production-ready Next.js template with TypeScript, Tailwind CSS,
          Zod environment validation, dark mode, health checks, and CI/CD
          out of the box.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            href="/dashboard"
            className="px-6 py-3 rounded-lg bg-primary-600 text-white font-medium hover:bg-primary-700 transition-colors"
          >
            Open Dashboard
          </Link>
          <Link
            href="/api/health"
            className="px-6 py-3 rounded-lg border font-medium hover:bg-[var(--muted)] transition-colors"
          >
            Health Check
          </Link>
        </div>
      </section>

      {/* Features grid */}
      <section>
        <h2 className="text-2xl font-bold text-center mb-10">
          What is Included
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="p-6 rounded-xl border hover:border-primary-500/50 transition-colors"
            >
              <h3 className="font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
