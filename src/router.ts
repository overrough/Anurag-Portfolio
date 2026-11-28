import { useEffect, useState } from 'react';

/*
  Tiny hash router so the site works on any static host (Vercel included)
  without rewrite rules.
    #/work/<slug>   -> a door's page
    #story, #contact, #doors, #top -> sections on the home page
*/
export type Route = { page: 'home'; section?: string } | { page: 'work'; slug: string };

function parse(hash: string): Route {
  const m = hash.match(/^#\/work\/([\w-]+)/);
  if (m) return { page: 'work', slug: m[1] };
  const section = hash.replace(/^#\/?/, '');
  return { page: 'home', section: section || undefined };
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parse(window.location.hash));
  useEffect(() => {
    const on = () => setRoute(parse(window.location.hash));
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

export const workHref = (slug: string) => `#/work/${slug}`;

export function go(href: string) {
  if (window.location.hash === href) {
    // same hash: hashchange will not fire, so scroll manually
    const id = href.replace(/^#\/?/, '');
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    return;
  }
  window.location.hash = href;
}
