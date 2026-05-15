import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Nikksmakeupartist · Luxury Bridal Makeup Artist & Academy in Mumbai" },
      { name: "description", content: "Luxury bridal makeup artist in Mumbai by Nikita. HD & airbrush bridal, destination weddings, and a premium makeup academy. Trusted by 500+ brides." },
      { name: "author", content: "Nikksmakeupartist" },
      { name: "keywords", content: "bridal makeup artist Mumbai, luxury bridal makeup, HD bridal makeup, airbrush bridal makeup, destination wedding makeup artist India, makeup academy Mumbai" },
      { property: "og:title", content: "Nikksmakeupartist · Luxury Bridal Makeup Artist & Academy" },
      { property: "og:description", content: "Personalised, long-lasting bridal artistry for Indian and international brides — by Nikita & team in Mumbai." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '2164822840931687');
fbq('track', 'PageView');`,
          }}
        />
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=2164822840931687&ev=PageView&noscript=1" />`,
          }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();

  if (typeof window !== "undefined") {
    // Track SPA navigations + global CTA clicks once
    const w = window as any;
    if (!w.__fbqWired) {
      w.__fbqWired = true;
      router.subscribe("onResolved", () => {
        w.fbq?.("track", "PageView");
      });
      document.addEventListener("click", (e) => {
        const el = (e.target as HTMLElement)?.closest("a,button");
        if (!el) return;
        const href = (el as HTMLAnchorElement).href || "";
        const text = (el.textContent || "").toLowerCase();
        if (href.includes("wa.me") || href.startsWith("tel:")) {
          w.fbq?.("track", "Contact", { method: href.includes("wa.me") ? "whatsapp" : "phone" });
          w.fbq?.("trackCustom", "CTAClick", { label: text.slice(0, 60) });
        } else if (/book|enroll|consult|enquire|inquiry/.test(text)) {
          w.fbq?.("trackCustom", "CTAClick", { label: text.slice(0, 60) });
        }
      });
      document.addEventListener("submit", () => {
        w.fbq?.("track", "Lead");
      });
    }
  }

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
