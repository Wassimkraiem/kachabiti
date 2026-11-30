"use client";

import { useEffect, useRef, useState } from "react";
import { isRTL } from "@/lib/language-utils";
import { headerConfig } from "@/lib/config";

/** The shop on Google Maps ("Kachabiti boutique", plus code QRFH+FMH Monastir). */
export const SHOP_MAPS_URL = "https://maps.app.goo.gl/mhbAHS5PKVRVpf5D9";
export const SHOP_COORDS = "35.7738523,10.8291698";
/** Anchor the "Visit our shop" button scrolls to (components/layout/VisitShopPrompt.tsx). */
export const SHOP_LOCATION_ID = "shop-location";

const translations = {
    en: {
        eyebrow: "Our shop",
        title: "Come and see us in Monastir",
        text: "Try the kachabia and burnous on, feel the wool and leave with the right size. We look forward to welcoming you.",
        addressLabel: "Address",
        address: "Kachabiti boutique, Monastir, Tunisia",
        directions: "Get directions",
        call: "Call us",
        mapTitle: "Map: Kachabiti boutique in Monastir",
    },
    fr: {
        eyebrow: "Notre boutique",
        title: "Venez nous voir à Monastir",
        text: "Essayez les kachabias et les burnous, touchez la laine et repartez avec la bonne taille. Nous serons ravis de vous accueillir.",
        addressLabel: "Adresse",
        address: "Kachabiti boutique, Monastir, Tunisie",
        directions: "Itinéraire",
        call: "Appelez-nous",
        mapTitle: "Carte : Kachabiti boutique à Monastir",
    },
    ar: {
        eyebrow: "محلّنا",
        title: "زورونا في المنستير",
        text: "جرّب القشابية والبرنوس، المس الصوف بيدك واختر المقاس المناسب. يسعدنا استقبالك.",
        addressLabel: "العنوان",
        address: "محل قشابيتي، المنستير، تونس",
        directions: "الاتجاهات",
        call: "اتصل بنا",
        mapTitle: "خريطة: محل قشابيتي في المنستير",
    },
};

/**
 * The shop's location: a large map, the address and a directions link. Shown as a home page
 * section (landing key `shop_location`) and at the top of the footer on every other page.
 */
export default function ShopLocation({ locale }: { locale: string }) {
    const t = translations[locale as keyof typeof translations] || translations.en;
    const ref = useRef<HTMLElement>(null);
    const [shown, setShown] = useState(false);

    // Entrance animation once the section scrolls into view (CSS skips it under reduced motion).
    useEffect(() => {
        const el = ref.current;
        if (!el || typeof IntersectionObserver === "undefined") return setShown(true);
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setShown(true);
                observer.disconnect();
            }
        }, { threshold: 0.15 });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const reveal = (delay: string) =>
        `transition duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${delay} ${
            shown ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`;

    return (
        <section
            ref={ref}
            id={SHOP_LOCATION_ID}
            aria-labelledby={`${SHOP_LOCATION_ID}-title`}
            dir={isRTL(locale) ? "rtl" : "ltr"}
            className="w-full scroll-mt-24 bg-[var(--wool-ink)] px-4 py-16 text-white sm:py-20"
        >
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14">
                <div className={reveal("delay-0")}>
                    <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[var(--wool-camel)]">
                        <span className="relative flex h-3 w-3" aria-hidden="true">
                            <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--wool-camel)] opacity-75 motion-safe:animate-ping" />
                            <span className="relative inline-flex h-3 w-3 rounded-full bg-[var(--wool-camel)]" />
                        </span>
                        {t.eyebrow}
                    </p>
                    <h2 id={`${SHOP_LOCATION_ID}-title`} tabIndex={-1} className="mt-3 text-3xl font-bold leading-tight outline-none sm:text-5xl">
                        {t.title}
                    </h2>
                    <p className="mt-4 max-w-md text-base leading-7 text-white/80">{t.text}</p>

                    <div className="mt-6 flex items-start gap-3">
                        <svg className="mt-0.5 h-6 w-6 shrink-0 text-[var(--wool-camel)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <div>
                            <p className="text-sm text-white/60">{t.addressLabel}</p>
                            <p className="font-medium">{t.address}</p>
                        </div>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-3">
                        <a
                            href={SHOP_MAPS_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-12 items-center gap-2 rounded-full bg-[var(--wool-camel)] px-6 font-semibold text-[var(--wool-ink)] outline-none transition hover:bg-[#c09a63] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--wool-ink)]"
                        >
                            <svg className="h-5 w-5 rtl:-scale-x-100" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                            </svg>
                            {t.directions}
                        </a>
                        <a
                            href={`tel:${headerConfig.contact.phone.replace(/\s/g, "")}`}
                            className="inline-flex h-12 items-center gap-2 rounded-full border border-white/30 px-6 font-semibold outline-none transition hover:border-white focus-visible:ring-2 focus-visible:ring-white"
                        >
                            {t.call}
                            <span dir="ltr" className="text-white/70">{headerConfig.contact.phone}</span>
                        </a>
                    </div>
                </div>

                <div className={`overflow-hidden rounded-3xl border-4 border-white/10 shadow-2xl ${reveal("delay-150")}`}>
                    <iframe
                        title={t.mapTitle}
                        src={`https://www.google.com/maps?q=${SHOP_COORDS}&z=16&hl=${locale}&output=embed`}
                        className="block h-[340px] w-full sm:h-[460px]"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        allowFullScreen
                    />
                </div>
            </div>
        </section>
    );
}
