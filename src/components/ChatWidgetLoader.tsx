"use client";

import dynamic from "next/dynamic";
import type { Locale } from "@/i18n/config";

const WayalabsChatWidget = dynamic(() => import("@/components/WayalabsChatWidget"), {
  ssr: false,
});

export default function ChatWidgetLoader({ locale }: { locale: Locale }) {
  return <WayalabsChatWidget locale={locale} />;
}
