import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server.js";
import { QueryClient } from "@tanstack/react-query";
import { AppProviders, AppRoutes } from "./App";
import { blogArticles } from "./data/blogArticles";
import { showrooms } from "./lib/showrooms";
import { zoneLombardia } from "./lib/zone-lombardia";

export const routes = [
  "/blog",
  ...blogArticles.map(({ slug }) => `/blog/${slug}`),
  "/showroom",
  ...Object.values(showrooms).map(({ path }) => path),
  "/divani-su-misura",
  ...zoneLombardia.map(({ slug }) => `/divani-su-misura/${slug}`),
];

type Head = Record<"title" | "meta" | "link" | "script", { toString(): string }>;

export function renderRoute(path: string) {
  const helmetContext: Record<string, unknown> = {};
  const html = renderToString(
    <AppProviders helmetContext={helmetContext} queryClient={new QueryClient()}>
      <StaticRouter location={path}>
        <AppRoutes />
      </StaticRouter>
    </AppProviders>,
  );
  const head = helmetContext.helmet as Head;
  return { html, title: head.title.toString(), meta: head.meta.toString(), link: head.link.toString(), script: head.script.toString() };
}
