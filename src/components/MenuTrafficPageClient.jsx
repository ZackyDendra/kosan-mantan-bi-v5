"use client";

import { useState, useMemo, useEffect } from "react";
import { Clock, CreditCard, Play, Pause } from "lucide-react";
import AppShell from "./AppShell";
import { TopProductsChart, PaymentMethodChart, HourlyTrafficChart } from "./Charts";

export default function MenuTrafficPageClient({
  productsRaw,
  paymentsRaw,
  hourlyRaw,
  isLiveSupabase,
}) {
  const [selectedMonth, setSelectedMonth] = useState("ALL");
  const [selectedLine, setSelectedLine] = useState("ALL");
  const [productMetric, setProductMetric] = useState("pendapatan");
  const [scrubIndex, setScrubIndex] = useState(9);
  const [liveScrub, setLiveScrub] = useState(true);

  const productLines = useMemo(
    () => ["ALL", ...new Set(productsRaw.map((p) => p.lini_produk))],
    [productsRaw]
  );

  const aggregatedProducts = useMemo(() => {
    const months = selectedMonth === "ALL" ? [1, 2, 3] : [Number(selectedMonth)];
    return productsRaw
      .filter((p) => selectedLine === "ALL" || p.lini_produk === selectedLine)
      .map((p) => ({
        ...p,
        totalKuantitas: months.reduce((s, m) => s + (p.kuantitas[m] || 0), 0),
        totalPendapatan: months.reduce((s, m) => s + (p.pendapatan[m] || 0), 0),
      }));
  }, [productsRaw, selectedMonth, selectedLine]);

  const aggregatedPayments = useMemo(() => {
    const months = selectedMonth === "ALL" ? [1, 2, 3] : [Number(selectedMonth)];
    return paymentsRaw.map((pm) => ({
      nama_metode: pm.nama_metode,
      totalTransaksi: months.reduce((s, m) => s + (pm.transaksi[m] || 0), 0),
      totalPendapatan: months.reduce((s, m) => s + (pm.pendapatan[m] || 0), 0),
    }));
  }, [paymentsRaw, selectedMonth]);

  const aggregatedHourly = useMemo(() => {
    const months = selectedMonth === "ALL" ? [1, 2, 3] : [Number(selectedMonth)];
    return hourlyRaw.map((h) => ({
      jam: h.jam,
      isPeak: h.isPeak,
      totalTransaksi: months.reduce((s, m) => s + (h.transaksi[m] || 0), 0),
    }));
  }, [hourlyRaw, selectedMonth]);

  useEffect(() => {
    if (!liveScrub || !aggregatedHourly.length) return;
    const id = setInterval(() => {
      setScrubIndex((prev) => (prev + 1) % aggregatedHourly.length);
    }, 1500);
    return () => clearInterval(id);
  }, [liveScrub, aggregatedHourly.length]);

  const activeSlot = aggregatedHourly[scrubIndex] || aggregatedHourly[0];

  return (
    <AppShell isLiveSupabase={isLiveSupabase}>
      <section className="border-b border-parchment-200 bg-parchment-100/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 space-y-4">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-brass-600 mb-1">
              Halaman Menu, Pembayaran & Jam Puncak
            </p>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-obsidian-950">
              Performa Menu Terlaris, Metode Bayar & Jam Sibuk
            </h1>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: "ALL", label: "Q1 (Jan–Mar)" },
                { id: "1", label: "Januari" },
                { id: "2", label: "Februari" },
                { id: "3", label: "Maret" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedMonth(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                    selectedMonth === tab.id
                      ? "bg-obsidian-900 text-brass-300 border border-brass-400/60"
                      : "bg-white text-obsidian-800 border border-parchment-300 hover:border-brass-500"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="lineSelect" className="text-xs font-mono text-obsidian-700">
                Lini:
              </label>
              <select
                id="lineSelect"
                value={selectedLine}
                onChange={(e) => setSelectedLine(e.target.value)}
                className="text-xs font-medium bg-white border border-parchment-300 rounded-full px-3.5 py-1.5"
              >
                {productLines.map((line) => (
                  <option key={line} value={line}>
                    {line === "ALL" ? "Semua Lini Produk" : line}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-7 space-y-7">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 vintage-card rounded-2xl p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <h2 className="font-serif text-xl font-semibold text-obsidian-950">
                Peringkat Produk Terlaris
              </h2>
              <div className="inline-flex rounded-full border border-parchment-300 p-0.5 bg-parchment-100 self-start">
                <button
                  type="button"
                  onClick={() => setProductMetric("pendapatan")}
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    productMetric === "pendapatan"
                      ? "bg-obsidian-900 text-brass-300"
                      : "text-obsidian-800"
                  }`}
                >
                  Pendapatan (Rp)
                </button>
                <button
                  type="button"
                  onClick={() => setProductMetric("kuantitas")}
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    productMetric === "kuantitas"
                      ? "bg-obsidian-900 text-brass-300"
                      : "text-obsidian-800"
                  }`}
                >
                  Kuantitas
                </button>
              </div>
            </div>
            <div className="h-72">
              <TopProductsChart products={aggregatedProducts} metricMode={productMetric} />
            </div>
          </div>

          <div className="lg:col-span-5 vintage-card rounded-2xl p-6">
            <h2 className="font-serif text-xl font-semibold text-obsidian-950 flex items-center gap-2 mb-4">
              <CreditCard className="w-4 h-4 text-brass-600" />
              Metode Pembayaran
            </h2>
            <div className="h-72">
              <PaymentMethodChart paymentMethods={aggregatedPayments} />
            </div>
          </div>
        </section>

        <section className="vintage-card rounded-2xl p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="font-serif text-xl font-semibold text-obsidian-950 flex items-center gap-2">
              <Clock className="w-4 h-4 text-terracotta-500" />
              Pola Transaksi per Jam Operasional (Peak: 15:00–23:00 WIB)
            </h2>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLiveScrub((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full bg-parchment-100 border border-parchment-300 hover:border-brass-500"
              >
                {liveScrub ? <Pause className="w-3.5 h-3.5 text-terracotta-500" /> : <Play className="w-3.5 h-3.5 text-sage-700" />}
                <span>{liveScrub ? "Live Scrubber Aktif" : "Jeda Live"}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-parchment-100 border border-parchment-200 text-xs tabular-nums-strict">
            <div className="flex items-center gap-3 flex-1">
              <span className="font-mono text-obsidian-800 whitespace-nowrap">
                Jam: <strong>{activeSlot?.jam} WIB</strong>
              </span>
              <input
                type="range"
                min={0}
                max={Math.max(0, aggregatedHourly.length - 1)}
                value={scrubIndex}
                onChange={(e) => {
                  setLiveScrub(false);
                  setScrubIndex(Number(e.target.value));
                }}
                aria-label="Scrubber Jam Operasional"
                className="w-full max-w-xs accent-[#8A662B] cursor-pointer"
              />
            </div>
            <span className="font-mono font-semibold text-brass-600">
              {activeSlot?.totalTransaksi?.toLocaleString("id-ID")} order valid{" "}
              <span className="text-[11px] font-normal text-obsidian-700/75">
                ({activeSlot?.isPeak ? "Peak Hour" : "Reguler"})
              </span>
            </span>
          </div>

          <div className="h-72">
            <HourlyTrafficChart hourlyData={aggregatedHourly} activeIndex={scrubIndex} />
          </div>
        </section>
      </main>
    </AppShell>
  );
}
