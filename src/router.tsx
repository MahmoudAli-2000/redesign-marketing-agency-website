import { useEffect, useState, type AnchorHTMLAttributes, type ReactNode } from "react";

export type Route = { path: string; section: string | null };

function parse(): Route {
  const raw = window.location.hash.replace(/^#/, "") || "/";
  const [path, section] = raw.split("@");
  return { path: (path || "/").replace(/\/+$/, "") || "/", section: section || null };
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(parse);
  useEffect(() => {
    const on = () => setRoute(parse());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return route;
}

export function Link({
  to,
  children,
  ...rest
}: { to: string; children?: ReactNode } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  return (
    <a href={"#" + to} {...rest}>
      {children}
    </a>
  );
}
