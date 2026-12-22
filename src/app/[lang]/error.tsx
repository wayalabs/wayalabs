"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { Button, ButtonLink } from "@/components/ui/Button";
import { defaultLocale, isLocale, localePath } from "@/i18n/config";
import { common } from "@/i18n/messages/common";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { lang } = useParams<{ lang: string }>();
  const locale = isLocale(lang) ? lang : defaultLocale;
  const t = common[locale].error;

  useEffect(() => {
    console.error("[app-error]", error.digest ?? error.message);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 text-center">
      <div className="w-14 h-14 rounded-full bg-[#ff7e7e18] flex items-center justify-center mx-auto mb-6">
        <span aria-hidden="true" className="text-2xl">⚠</span>
      </div>
      <h1 className="text-3xl font-bold mb-3">{t.title}</h1>
      <p className="text-[var(--muted)] mb-8 max-w-md leading-relaxed">{t.body}</p>
      <div className="flex items-center gap-4">
        <Button type="button" onClick={reset} variant="secondary" size="md">
          {t.retry}
        </Button>
        <ButtonLink href={localePath(locale, "/")} variant="primary" size="md">
          {t.home}
        </ButtonLink>
      </div>
    </div>
  );
}
