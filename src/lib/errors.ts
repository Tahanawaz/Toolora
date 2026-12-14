import { useTranslations } from "next-intl";

/** A problem with a translated explanation. Raised by helper code that has no access to translations. */
export class UserError extends Error {
  constructor(public key: string, public values?: Record<string, string | number>) { super(key); }
}

/** Turns anything thrown into the message to show. Messages from third-party libraries are shown as they are. */
export function useErrorText() {
  const t = useTranslations();
  return (caught: unknown, fallbackKey: string) => caught instanceof UserError ? t(caught.key, caught.values) : caught instanceof Error ? caught.message : t(fallbackKey);
}
