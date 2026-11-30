import { appConfig, appSurfaces, featureConfig } from "@repo/config";
import { ArrowRight, Button } from "@repo/design-system";
import { env } from "../env";

const marketingNav = [
  { href: "/#features", label: "Features" },
  ...(appSurfaces.includes("apps/docs") && env.NEXT_PUBLIC_DOCS_URL
    ? [{ href: env.NEXT_PUBLIC_DOCS_URL, label: "Docs" }]
    : []),
  ...(featureConfig.billing ? [{ href: "/pricing", label: "Pricing" }] : []),
] as const;

export default function WebHomePage() {
  return (
    <main className="bg-background text-foreground min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <a className="text-sm font-semibold" href="/">
          {appConfig.name}
        </a>
        <nav className="text-muted-foreground hidden items-center gap-6 text-sm md:flex">
          {marketingNav.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <Button
          nativeButton={false}
          render={<a href={`${env.NEXT_PUBLIC_APP_URL}/sign-in`} />}
          size="sm"
        >
          Open app
        </Button>
      </header>
      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-24 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div className="space-y-6">
          <h1 className="max-w-3xl text-5xl font-semibold tracking-normal md:text-6xl">
            Personal SaaS Boilerplate
          </h1>
          <p className="text-muted-foreground max-w-2xl text-lg leading-8">
            A clean Next.js, Hono, Better Auth, Prisma, and Turborepo foundation
            for education apps, internal tools, and SaaS products.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              nativeButton={false}
              render={<a href={`${env.NEXT_PUBLIC_APP_URL}/sign-up`} />}
            >
              Start building <ArrowRight data-icon="inline-end" />
            </Button>
            {appSurfaces.includes("apps/docs") && env.NEXT_PUBLIC_DOCS_URL ? (
              <Button
                nativeButton={false}
                render={<a href={env.NEXT_PUBLIC_DOCS_URL} />}
                variant="outline"
              >
                Read docs
              </Button>
            ) : null}
          </div>
        </div>
        <div className="border-border bg-card rounded-lg border p-6 shadow-sm">
          <div className="grid gap-3 text-sm">
            {appSurfaces.map((item) => (
              <div
                className="bg-muted flex items-center justify-between rounded-md p-3"
                key={item}
              >
                <span>{item}</span>
                <span className="text-muted-foreground">workspace surface</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
