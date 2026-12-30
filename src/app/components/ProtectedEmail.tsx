"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

type Props = { user: string; domain: string };

// Shows an email address in the browser only, so it never appears in the
// page's HTML where address-harvesting bots look for it.
export default function ProtectedEmail({ user, domain }: Props) {
  const inBrowser = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  return <span>{inBrowser ? [user, domain].join("@") : null}</span>;
}
