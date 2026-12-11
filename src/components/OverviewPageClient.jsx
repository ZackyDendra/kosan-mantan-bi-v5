"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  ShoppingBag,
  Percent,
  Award,
  ArrowUpRight,
  Sparkles,
  Play,
  Pause,
} from "lucide-react";
import AppShell from "./AppShell";
import { RevenueAndNetProfitChart, HourlyTrafficChart } from "./Charts";

const formatIDR = (val) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(val);

export default function OverviewPageClient({
  monthlyKpis,
  productsRaw,
  hourlyRaw,
  isLiveSupabase,
}) {
  const [selectedMonth, setSelectedMonth] = useState("ALL");
  const [scrubIndex, setScrubIndex] = useState(9); // default 19:00 WIB
  const [liveScrub, setLiveScrub] = useState(true);

  const summary = useMemo(() => {
    const filtered =
      selectedMonth === "ALL"
        ? monthlyKpis
        : monthlyKpis.filter((m) => String(m.bulan_angka) === selectedMonth);

    const totalPendapatan = filtered.reduce((a, b) => a + Number(b.pendapatan_bulanan), 0);
    const totalBeban = filtered.reduce((a, b) => a + Number(b.total_beban_operasional), 0);
    const totalLaba = filtered.reduce((a, b) => a + Number(b.laba_bersih), 0);
    const totalTransaksi = filtered.reduce((a, b) => a + Number(b.volume_transaksi_valid), 0);

    const aov = totalTransaksi > 0 ? Math.round(totalPendapatan / totalTransaksi) : 0;
    const netMargin =
      totalPendapatan > 0 ? ((totalLaba / totalPendapatan) * 100).toFixed(2) : "0.00";

    let momGrowth = null;
    if (selectedMonth !== "ALL") {
      const idx = monthlyKpis.findIndex((m) => String(m.bulan_angka) === selectedMonth);
      if (idx > 0) {
        const prev = Number(monthlyKpis[idx - 1].pendapatan_bulanan);
        const curr = Number(monthlyKpis[idx].pendapatan_bulanan);
        momGrowth = (((curr - prev) / prev) * 100).toFixed(1);
      }
    }

    let insightText =
      "Puncak transaksi terjadi pada rentang 15.00–23.00 WIB dengan lonjakan konsisten di Januari & Maret.";
    if (selectedMonth === "2") {
      insightText =
        "Februari mencatat volume order lebih rendah dibanding Januari & Maret; cocok untuk evaluasi program retensi & jam sibuk.";
    } else if (selectedMonth === "3") {
      insightText =
        "Maret menjadi bulan tertinggi di Q1 dengan net profit margin 78.21% dan 13.110 transaksi valid.";
    }

    return {
      totalPendapatan,
      totalBeban,
      totalLaba,
      totalTransaksi,
      aov,
      netMargin,
      momGrowth,
      insightText,
    };
  }, [monthlyKpis, selectedMonth]);

  const topMenu = useMemo(() => {
    const months = selectedMonth === "ALL" ? [1, 2, 3] : [Number(selectedMonth)];
    const ranked = productsRaw
      .map((p) => ({
        ...p,
        totalPendapatan: months.reduce((s, m) => s + (p.pendapatan[m] || 0), 0),
      }))
      .sort((a, b) => b.totalPendapatan - a.totalPendapatan);
    return ranked[0] || null;
  }, [productsRaw, selectedMonth]);

  const hourlyData = useMemo(() => {
    const months = selectedMonth === "ALL" ? [1, 2, 3] : [Number(selectedMonth)];
    return hourlyRaw.map((h) => ({
      jam: h.jam,
      isPeak: h.isPeak,
      totalTransaksi: months.reduce((s, m) => s + (h.transaksi[m] || 0), 0),
    }));
  }, [hourlyRaw, selectedMonth]);

  useEffect(() => {
    if (!liveScrub || !hourlyData.length) return;
    const id = setInterval(() => {
      setScrubIndex((prev) => (prev + 1) % hourlyData.length);
    }, 1600);
    return () => clearInterval(id);
  }, [liveScrub, hourlyData.length]);

  const activeSlot = hourlyData[scrubIndex] || hourlyData[0];

  return (
    <AppShell isLiveSupabase={isLiveSupabase}>
      <section className="border-b border-parchment-200/60 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-6 pb-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            {/* Grid Kiri: Judul, Insight & Menu Unggulan */}
            <div className="lg:col-span-8 rounded-2xl bg-parchment-50/92 backdrop-blur-md border border-parchment-300/85 p-5 sm:p-6 flex flex-col justify-between space-y-3 shadow-sm">
              <div className="space-y-2">
                <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-brass-600 font-semibold">
                  Ringkasan Eksekutif • Q1 2026
                </p>
                <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-obsidian-950 leading-snug">
                  Kosan Mantan Kopi — Business Intelligence Overview
                </h1>
                <p className="text-xs sm:text-sm text-obsidian-800/90 leading-relaxed">
                  {summary.insightText}
                </p>
              </div>

              {topMenu && (
                <div className="pt-1 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full bg-white border border-brass-400/60 text-obsidian-950">
                    <Award className="w-3.5 h-3.5 text-brass-600" />
                    Menu Unggulan: <strong>{topMenu.nama_menu}</strong>
                  </span>
                </div>
              )}
            </div>

            {/* Grid Kanan: Filter Periode & Navigasi Cepat */}
            <div className="lg:col-span-4 rounded-2xl bg-parchment-50/92 backdrop-blur-md border border-parchment-300/85 p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-sm">
              <div className="space-y-2.5">
                <span className="block text-[11px] font-mono uppercase tracking-[0.18em] text-obsidian-700/85 font-semibold">
                  Periode Analisis
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: "ALL", label: "Q1 (Jan–Mar)" },
                    { id: "1", label: "Januari" },
                    { id: "2", label: "Februari" },
                    { id: "3", label: "Maret" },
                  ].map((tab) => {
                    const active = selectedMonth === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setSelectedMonth(tab.id)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                          active
                            ? "bg-obsidian-900 text-brass-300 border border-brass-400/60"
                            : "bg-white text-obsidian-800 border border-parchment-300 hover:border-brass-500"
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 border-t border-parchment-200/80 flex flex-wrap gap-2">
                <Link
                  href="/keuangan"
                  className="inline-flex items-center gap-1 text-xs font-medium px-3.5 py-1.5 rounded-full bg-white border border-parchment-300 hover:border-brass-500 text-obsidian-900 transition"
                >
                  <span>Detail Keuangan</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-brass-600" />
                </Link>
                <Link
                  href="/menu-jam-puncak"
                  className="inline-flex items-center gap-1 text-xs font-medium px-3.5 py-1.5 rounded-full bg-white border border-parchment-300 hover:border-brass-500 text-obsidian-900 transition"
                >
                  <span>Menu & Jam Puncak</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-brass-600" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-6 space-y-6 flex-1 w-full">
        <section className="space-y-3.5">
          {/* Bar Grid Judul Section */}
          <div className="rounded-xl bg-parchment-50/92 backdrop-blur-md border border-parchment-300/85 px-4 py-2.5 flex items-center justify-between gap-2 shadow-sm">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brass-600" />
              <h2 className="font-serif text-xl font-semibold text-obsidian-950">
                Indikator Utama Kinerja
              </h2>
            </div>

            {summary.momGrowth !== null && (
              <span
                className={`inline-flex items-center gap-1 text-xs font-mono font-medium px-3 py-1 rounded-full border ${
                  Number(summary.momGrowth) >= 0
                    ? "bg-emerald-50 text-sage-700 border-emerald-200"
                    : "bg-rose-50 text-terracotta-600 border-rose-200"
                }`}
              >
                {Number(summary.momGrowth) >= 0 ? (
                  <TrendingUp className="w-3.5 h-3.5" />
                ) : (
                  <TrendingDown className="w-3.5 h-3.5" />
                )}
                MoM {Number(summary.momGrowth) >= 0 ? "+" : ""}
                {summary.momGrowth}%
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 tabular-nums-strict">
            <div className="vintage-card rounded-2xl p-5 bg-white/95 backdrop-blur-sm">
              <div className="flex items-center justify-between text-obsidian-700/75 mb-2">
                <span className="text-xs font-medium uppercase tracking-wider">
                  Total Pendapatan
                </span>
                <Wallet className="w-4 h-4 text-brass-600" />
              </div>
              <p className="font-mono text-xl sm:text-2xl font-semibold text-obsidian-950">
                {formatIDR(summary.totalPendapatan)}
              </p>
              <p className="text-[11px] text-obsidian-700/70 mt-1">
                Akumulasi omzet kotor terrekonsiliasi
              </p>
            </div>

            <div className="vintage-card rounded-2xl p-5 bg-white/95 backdrop-blur-sm">
              <div className="flex items-center justify-between text-obsidian-700/75 mb-2">
                <span className="text-xs font-medium uppercase tracking-wider">
                  Laba Bersih
                </span>
                <TrendingUp className="w-4 h-4 text-sage-700" />
              </div>
              <p className="font-mono text-xl sm:text-2xl font-semibold text-sage-700">
                {formatIDR(summary.totalLaba)}
              </p>
              <p className="text-[11px] text-obsidian-700/70 mt-1">
                Beban Ops: {formatIDR(summary.totalBeban)}
              </p>
            </div>

            <div className="vintage-card rounded-2xl p-5 bg-white/95 backdrop-blur-sm">
              <div className="flex items-center justify-between text-obsidian-700/75 mb-2">
                <span className="text-xs font-medium uppercase tracking-wider">
                  Volume Transaksi Valid
                </span>
                <ShoppingBag className="w-4 h-4 text-terracotta-500" />
              </div>
              <p className="font-mono text-xl sm:text-2xl font-semibold text-obsidian-950">
                {summary.totalTransaksi.toLocaleString("id-ID")}
              </p>
              <p className="text-[11px] text-obsidian-700/70 mt-1">
                Order tervalidasi dari sistem POS
              </p>
            </div>

            <div className="vintage-card rounded-2xl p-5 bg-white/95 backdrop-blur-sm">
              <div className="flex items-center justify-between text-obsidian-700/75 mb-2">
                <span className="text-xs font-medium uppercase tracking-wider">
                  AOV & Net Margin
                </span>
                <Percent className="w-4 h-4 text-brass-600" />
              </div>
              <div className="flex items-baseline gap-2">
                <p className="font-mono text-xl sm:text-2xl font-semibold text-obsidian-950">
                  {formatIDR(summary.aov)}
                </p>
                <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded-full bg-brass-400/20 text-brass-600">
                  {summary.netMargin}%
                </span>
              </div>
              <p className="text-[11px] text-obsidian-700/70 mt-1">
                Rata-rata nilai struk & margin bersih
              </p>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-6 vintage-card rounded-2xl p-6 bg-white/95 backdrop-blur-sm">
            <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-brass-600">
              Financial Ledger
            </span>
            <h3 className="font-serif text-xl font-semibold text-obsidian-950 mb-4">
              Pendapatan, Laba Bersih & Beban Operasional
            </h3>
            <div className="h-72">
              <RevenueAndNetProfitChart monthlyData={monthlyKpis} />
            </div>
          </div>

          <div className="lg:col-span-6 vintage-card rounded-2xl p-6 bg-white/95 backdrop-blur-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-terracotta-500">
                    Live Shift Scrubber • Peak 15:00–23:00 WIB
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-obsidian-950">
                    Pola Transaksi per Jam Operasional
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLiveScrub((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-full bg-parchment-100 border border-parchment-300 hover:border-brass-500 text-obsidian-900 transition"
                >
                  {liveScrub ? (
                    <Pause className="w-3 h-3 text-terracotta-500" />
                  ) : (
                    <Play className="w-3 h-3 text-sage-700" />
                  )}
                  <span>{liveScrub ? "Live" : "Paused"}</span>
                </button>
              </div>

              {activeSlot && (
                <div className="mb-3 px-3 py-2 rounded-xl bg-parchment-100 border border-parchment-200 flex items-center justify-between text-xs tabular-nums-strict">
                  <span className="font-mono font-semibold text-obsidian-950">
                    Jam {activeSlot.jam} WIB{" "}
                    <span className="text-[10px] font-normal text-obsidian-700/75">
                      ({activeSlot.isPeak ? "Peak Hour" : "Reguler"})
                    </span>
                  </span>
                  <span className="font-mono font-semibold text-brass-600">
                    {activeSlot.totalTransaksi.toLocaleString("id-ID")} order
                  </span>
                </div>
              )}
            </div>

            <div className="h-60">
              <HourlyTrafficChart hourlyData={hourlyData} activeIndex={scrubIndex} />
            </div>
          </div>
        </section>
      </main>
    </AppShell>
  );
}