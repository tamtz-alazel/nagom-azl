import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/About";
import { Hero } from "@/components/Hero";
import { HowWeWork } from "@/components/HowWeWork";
import { QuoteForm } from "@/components/QuoteForm";
import { PrivacyNotice } from "@/components/PrivacyNotice";
import { Services } from "@/components/Services";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StickyBar } from "@/components/StickyBar";
import { TrustStrip } from "@/components/TrustStrip";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "نجوم المملكة | صيانة وعزل ونظافة ومكافحة حشرات بالرياض" },
    { name: "description", content: "نجوم المملكة لخدمات كشف تسربات المياه، عزل الأسطح والخزانات، تنظيف الخزانات، مكافحة الحشرات وتسليك المجاري في الرياض. اتصل على 0532336991." },
    { property: "og:title", content: "نجوم المملكة | حلول الصيانة والعزل والنظافة بالرياض" },
    { property: "og:description", content: "خدمات متكاملة للمنازل والمنشآت في الرياض بأجهزة حديثة وفنيين متخصصين." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ]}),
  component: Index,
});

function Index() {
  return <main className="min-h-screen overflow-x-hidden bg-background"><SiteHeader /><Hero /><Services /><About /><TrustStrip /><HowWeWork /><QuoteForm /><PrivacyNotice /><SiteFooter /><StickyBar /></main>;
}