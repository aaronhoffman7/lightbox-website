import React from "react";

type LinkProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string | { pathname?: string };
  scroll?: boolean;
  prefetch?: boolean;
  replace?: boolean;
};

// Plain <a> stand-in for next/link so components render in Preview.js
export default function Link({ href, scroll, prefetch, replace, children, ...rest }: LinkProps) {
  void scroll;
  void prefetch;
  void replace;

  return (
    <a href={typeof href === "string" ? href : href.pathname ?? "#"} {...rest}>
      {children}
    </a>
  );
}
