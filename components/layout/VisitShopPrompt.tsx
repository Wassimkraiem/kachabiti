"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { SHOP_LOCATION_ID } from "@/components/landing/ShopLocation";

const DISMISSED_KEY = "kb_visit_shop_dismissed";
const SHOW_AFTER_MS = 5000;

const translations = {
    en: { invite: "Visit our shop in Monastir", close: "Close" },
    fr: { invite: "Visitez notre boutique à Monastir", close: "Fermer" },
    ar: { invite: "زوروا محلّنا في المنستير", close: "إغلاق" },
};

function wasDismissed() {
    try {
        return localStorage.getItem(DISMISSED_KEY) === "1";
    } catch {
        return false;
    }
}

function rememberDismissed() {
    try {
        localStorage.setItem(DISMISSED_KEY, "1");
    } catch {
        // private mode or blocked storage: it just shows again next visit
    }
}

/**
 * A small invitation shown a few seconds after the site opens. It scrolls to the shop location
 * section (components/landing/ShopLocation.tsx). Once used or closed it doesn't come back.
 * Not on the product page (its buy bar), the cart, checkout or sign-in.
 */
export default function VisitShopPrompt({ locale }: { locale: string }) {
    const pathname = usePathname() || "";
    const [open, setOpen] = useState(false);
    const t = translations[locale as keyof typeof translations] || translations.en;

    const rest = pathname.replace(/^\/(en|fr|ar)(?=\/|$)/, "") || "/";
    const hiddenHere = /^\/(products\/[^/]+|cart|checkout|order-confirmation|auth)/.test(rest);

    useEffect(() => {
        if (wasDismissed()) return;
        // Only when the page has the section (the home page's can be switched off in the admin).
        const timer = setTimeout(() => setOpen(!!document.getElementById(SHOP_LOCATION_ID)), SHOW_AFTER_MS);
        return () => clearTimeout(timer);
    }, []);

    if (!open || hiddenHere) return null;

    const dismiss = () => {
        rememberDismissed();
        setOpen(false);
    };

    const visit = () => {
        const section = document.getElementById(SHOP_LOCATION_ID);
        if (section) {
            const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            section.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
            // Moves keyboard and screen-reader focus to the section's heading.
            document.getElementById(`${SHOP_LOCATION_ID}-title`)?.focus({ preventScroll: true });
        }
        dismiss();
    };

    return (
        <div
            role="region"
            aria-label={t.invite}
            className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] start-3 z-30 flex max-w-[calc(100vw-1.5rem)] items-center gap-1 rounded-full bg-[var(--wool-ink)] p-1 ps-1 text-white shadow-xl motion-safe:animate-[visit-shop-in_400ms_ease-out] sm:bottom-6 sm:start-6"
        >
            <button
                type="button"
                onClick={visit}
                className="flex min-h-11 min-w-0 items-center gap-2 rounded-full px-3 text-sm font-semibold outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white"
            >
                <svg className="h-5 w-5 shrink-0 text-[var(--wool-camel)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="truncate">{t.invite}</span>
            </button>
            <button
                type="button"
                onClick={dismiss}
                aria-label={t.close}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white/70 outline-none hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white"
            >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>
    );
}
