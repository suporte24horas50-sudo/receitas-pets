import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { MobileStickyCta } from "@/components/chef-canino/SiteHeader";
import { SiteFooter } from "@/components/chef-canino/SiteFooter";
import { CLARITY_SCRIPT, META_PIXEL_ID, META_PIXEL_SCRIPT, UTMIFY_SCRIPT } from "@/lib/tracking";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Página não encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          O endereço que você procurou não existe ou foi movido.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Voltar para o início
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Esta página não carregou
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Algo deu errado por aqui. Você pode tentar novamente ou voltar para o início.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Tentar novamente
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Voltar para o início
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
      { title: "Chef Canino — +150 Receitas Caseiras para Cães" },
      {
        name: "description",
        content:
          "Guia digital com mais de 150 receitas caseiras para cães em fichas visuais práticas, fáceis de consultar e simples de preparar.",
      },
      { property: "og:site_name", content: "Chef Canino" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..600&family=Fraunces:ital,opsz,wght@0,9..144,500..700;1,9..144,400..600&display=swap";var link=document.createElement("link");link.rel="stylesheet";link.href=href;link.media="print";link.onload=function(){link.media="all";};document.head.appendChild(link);})();`,
          }}
        />
        <script dangerouslySetInnerHTML={{ __html: META_PIXEL_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: UTMIFY_SCRIPT }} />
      </head>
      <body>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
          />
        </noscript>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function OfferCountdownBar() {
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);

  useEffect(() => {
    const storageKey = "chef-canino-offer-deadline";
    let deadline = Number(window.localStorage.getItem(storageKey));

    if (!deadline || !Number.isFinite(deadline) || deadline <= Date.now()) {
      deadline = Date.now() + 15 * 60 * 1000;
      window.localStorage.setItem(storageKey, String(deadline));
    }

    const updateCountdown = () => {
      setSecondsLeft(Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
    };

    updateCountdown();
    const intervalId = window.setInterval(updateCountdown, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="sticky top-0 z-50 flex min-h-12 items-center justify-center gap-2 bg-terracotta px-3 py-2 text-center text-sm font-bold tracking-wide text-terracotta-foreground shadow-sm sm:gap-3 sm:text-base">
      <span>OFERTA ACABA EM</span>
      <span
        aria-label={`${minutes} minutos e ${seconds} segundos`}
        aria-live="off"
        className="rounded-md bg-black/15 px-2.5 py-1 font-mono text-base tabular-nums sm:text-lg"
      >
        {minutes}:{seconds}
      </span>
    </div>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  // Session analytics waits until the main page has loaded so it does not compete with LCP.
  useEffect(() => {
    let cancelled = false;
    let clarityTimer: number | undefined;

    const injectClarity = () => {
      if (cancelled || document.querySelector("[data-chef-canino-clarity]")) return;
      const bootstrap = document.createElement("script");
      bootstrap.dataset.chefCaninoClarity = "true";
      bootstrap.textContent = CLARITY_SCRIPT;
      document.head.appendChild(bootstrap);
    };

    const scheduleClarity = () => {
      clarityTimer = window.setTimeout(injectClarity, 1200);
    };

    if (document.readyState === "complete") {
      scheduleClarity();
    } else {
      window.addEventListener("load", scheduleClarity, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("load", scheduleClarity);
      if (clarityTimer !== undefined) window.clearTimeout(clarityTimer);
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <OfferCountdownBar />
        <main id="conteudo-principal" className="flex-1 pb-20 md:pb-0">
          {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
          <Outlet />
        </main>
        <SiteFooter />
        <MobileStickyCta />
      </div>
    </QueryClientProvider>
  );
}
