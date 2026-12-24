import { LogoMark } from "@cloudensis/design-system/brand/cloudensis/logo-mark";
import { raw } from "hono/html";
import type { Child } from "hono/jsx";
import { Script } from "vite-ssr-components/hono";
import { company, site } from "../../lib/site.ts";
import globalHref from "./global.css?url";

type Props = {
  title?: string;
  description?: string;
  ogImage?: string;
  noindex?: boolean;
  path: string;
  children: Child;
};

export function Layout({
  title = site.name,
  description = site.description,
  ogImage = "/ogp.png",
  noindex,
  path,
  children,
}: Props) {
  const canonicalUrl = new URL(path, site.url).toString();
  return (
    <>
      {raw("<!DOCTYPE html>")}
      <html lang="ja">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>{title}</title>
          <meta name="description" content={description} />
          <link rel="canonical" href={canonicalUrl} />
          {noindex && <meta name="robots" content="noindex, nofollow" />}
          <meta property="og:type" content="website" />
          <meta property="og:site_name" content={site.name} />
          <meta property="og:title" content={title} />
          <meta property="og:description" content={description} />
          <meta property="og:url" content={canonicalUrl} />
          <meta property="og:image" content={new URL(ogImage, site.url).toString()} />
          <meta property="og:locale" content="ja_JP" />
          <meta name="twitter:card" content="summary" />
          <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
          <link rel="apple-touch-icon" href="/logo.png" />
          <link rel="stylesheet" href={globalHref} />
          <Script src="/app/client/preferences.ts" />
        </head>
        <body class="layout">
          <header class="header">
            <a href="/" class="brand">
              <LogoMark class="logo" />
              <span class="name">{site.name}</span>
            </a>
          </header>
          <main class="main">{children}</main>
          <footer class="footer">
            &copy; {new Date().getFullYear()} {company.name}
          </footer>
        </body>
      </html>
    </>
  );
}
