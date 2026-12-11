"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Wallet,
  Coffee,
  Database,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
  MapPin,
  Instagram,
} from "lucide-react";
import LiveBackgroundBackdrop from "./LiveBackgroundBackdrop";

const NAV_ITEMS = [
  { href: "/", label: "Ringkasan Eksekutif", sub: "Overview & KPI", icon: LayoutDashboard },
  { href: "/keuangan", label: "Keuangan & Margin", sub: "Omzet, Laba & Rekonsiliasi", icon: Wallet },
  { href: "/menu-jam-puncak", label: "Menu & Jam Puncak", sub: "Produk, Bayar & Peak Hours", icon: Coffee },
  { href: "/data-warehouse", label: "Data & Star Schema", sub: "Supabase & Grain Data", icon: Database },
];

export default function AppShell({ children, isLiveSupabase = false }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-parchment-50 text-obsidian-950">
      <aside
        className="hidden lg:flex flex-col justify-between bg-obsidian-950 text-parchment-100 border-r border-brass-400/25 transition-all duration-200 shrink-0"
        style={{ width: collapsed ? "5.25rem" : "17rem" }}
      >
        <div>
          <div className="px-4 py-5 border-b border-parchment-200/15 flex items-center justify-between gap-2">
            <Link href="/" className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-full overflow-hidden border border-brass-400/70 bg-white shrink-0 shadow-brass">
                <img
                  src="/images/kosan-logo.jpg"
                  alt="Logo Kosan Mantan Kopi"
                  className="w-full h-full object-cover"
                />
              </div>
              {!collapsed && (
                <div className="min-w-0">
                  <p className="font-serif text-lg font-semibold leading-tight text-parchment-50 truncate">
                    Kosan <span className="italic text-brass-300">Mantan</span>
                  </p>
                  <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-brass-300/80">
                    BI Suite • Q1 2026
                  </p>
                </div>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setCollapsed((prev) => !prev)}
              aria-label="Toggle Sidebar"
              className="p-1.5 rounded-lg text-parchment-200/70 hover:text-brass-300 hover:bg-obsidian-800 transition"
            >
              {collapsed ? (
                <PanelLeftOpen className="w-4 h-4" />
              ) : (
                <PanelLeftClose className="w-4 h-4" />
              )}
            </button>
          </div>

          <nav className="px-3 py-4 space-y-1.5">
            {!collapsed && (
              <p className="px-3 pb-1 text-[10px] font-mono uppercase tracking-[0.2em] text-parchment-200/50">
                Navigasi Halaman
              </p>
            )}
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                    isActive
                      ? "bg-obsidian-800 text-brass-300 border border-brass-400/45 shadow-sm"
                      : "text-parchment-200/75 hover:text-parchment-50 hover:bg-obsidian-900 border border-transparent"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? "text-brass-300" : "text-brass-400/80"
                    }`}
                  />
                  {!collapsed && (
                    <div className="min-w-0">
                      <p className="text-xs font-medium truncate">{item.label}</p>
                      <p className="text-[10px] text-parchment-200/55 truncate">
                        {item.sub}
                      </p>
                    </div>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-parchment-200/15">
          <div
            className={`flex items-center gap-2 px-2.5 py-2 rounded-xl text-[10px] font-mono border ${
              isLiveSupabase
                ? "bg-sage-700/25 text-emerald-200 border-emerald-500/35"
                : "bg-obsidian-900 text-brass-300 border-brass-400/30"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                isLiveSupabase ? "bg-emerald-400" : "bg-brass-400"
              }`}
            />
            {!collapsed && (
              <span className="truncate">
                {isLiveSupabase ? "SUPABASE LIVE" : "RECONCILED Q1"}
              </span>
            )}
          </div>
        </div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-obsidian-950/70"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-72 max-w-[82vw] bg-obsidian-950 text-parchment-100 border-r border-brass-400/30 flex flex-col justify-between z-10">
            <div>
              <div className="px-4 py-4 border-b border-parchment-200/15 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-brass-400/70 bg-white shrink-0">
                    <img
                      src="/images/kosan-logo.jpg"
                      alt="Logo Kosan Mantan Kopi"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-serif text-lg font-semibold text-parchment-50">
                      Kosan <span className="italic text-brass-300">Mantan</span>
                    </p>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-brass-300/80">
                      Q1 • 2026
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Tutup Menu"
                  className="p-1.5 rounded-lg text-parchment-200/75 hover:text-brass-300"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="px-3 py-4 space-y-1.5">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition ${
                        isActive
                          ? "bg-obsidian-800 text-brass-300 border border-brass-400/45"
                          : "text-parchment-200/75 hover:text-parchment-50 hover:bg-obsidian-900"
                      }`}
                    >
                      <Icon className="w-4 h-4 text-brass-300 shrink-0" />
                      <div>
                        <p className="text-xs font-medium">{item.label}</p>
                        <p className="text-[10px] text-parchment-200/55">{item.sub}</p>
                      </div>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="p-4 border-t border-parchment-200/15 text-[10px] font-mono text-brass-300/80">
              Kosan Mantan Kopi • Kota Tangerang
            </div>
          </aside>
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="lg:hidden sticky top-0 z-30 bg-obsidian-950 text-parchment-50 border-b border-brass-400/30 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Buka Menu"
              className="p-2 rounded-lg border border-brass-400/30 text-brass-300"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="w-8 h-8 rounded-full overflow-hidden border border-brass-400/60 bg-white shrink-0">
              <img
                src="/images/kosan-logo.jpg"
                alt="Logo Kosan Mantan Kopi"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-serif text-lg font-semibold">
              Kosan <span className="italic text-brass-300">Mantan</span>
            </span>
          </div>
          <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-obsidian-800 text-brass-300 border border-brass-400/30">
            Q1 2026
          </span>
        </header>

        <div className="relative overflow-hidden flex-1 flex flex-col">
          <LiveBackgroundBackdrop />
          <div className="relative z-10 flex-1 flex flex-col">{children}</div>
        </div>

        <footer className="bg-obsidian-950 text-parchment-100 border-t border-brass-400/30 relative z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-9">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-7 pb-7 border-b border-parchment-200/15">
              <div className="md:col-span-5 space-y-2.5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-brass-400/60 bg-white shrink-0">
                    <img
                      src="/images/kosan-logo.jpg"
                      alt="Logo Kosan Mantan Kopi"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-semibold text-parchment-50">
                      Kosan Mantan <span className="italic text-brass-300">Kopi</span>
                    </h4>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-brass-300/80">
                      Ruang Singgah & Cerita Kopi
                    </p>
                  </div>
                </div>
                <p className="text-xs text-parchment-200/75 leading-relaxed">
                  Kedai kopi & ruang nongkrong nyaman di Kota Tangerang dengan sajian signature coffee, mocktail, serta hidangan hangat.
                </p>
              </div>

              <div className="md:col-span-4 space-y-2">
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-brass-300">
                  Lokasi & Jam Operasional
                </p>
                <div className="flex items-start gap-2 text-xs text-parchment-200/80">
                  <MapPin className="w-4 h-4 text-brass-400 shrink-0 mt-0.5" />
                  <span>Kota Tangerang, Banten — Buka setiap hari 10.00–00.00 WIB</span>
                </div>
              </div>

              <div className="md:col-span-3 space-y-2">
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-brass-300">
                  Tautan & Kanal
                </p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href="https://kosan-mantan-coffee-orcin.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border border-brass-400/40 text-parchment-100 hover:border-brass-300 hover:text-brass-300 transition"
                  >
                    Website Resmi
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram Kosan Mantan Kopi"
                    className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border border-parchment-200/20 text-parchment-200/80 hover:border-brass-300 hover:text-brass-300 transition"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    <span>Instagram</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-parchment-200/60">
              <p>© 2026 Kosan Mantan Kopi. All rights reserved.</p>
              <p>Business Intelligence Dashboard • Next.js, Chart.js & Supabase</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}