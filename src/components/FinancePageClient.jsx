"use client";

import { useState, useMemo } from "react";
import { Info } from "lucide-react";
import AppShell from "./AppShell";
import { RevenueAndNetProfitChart } from "./Charts";

const formatIDR = (val) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(val);

export default function FinancePageClient({ monthlyKpis, isLiveSupabase }) {
  const [selectedMonth, setSelectedMonth] = useState("ALL");

  const rows = useMemo(() => {
    if (selectedMonth === "ALL") return monthlyKpis;
    return monthlyKpis.filter((m) => String(m.bulan_angka) === selectedMonth);
  }, [monthlyKpis, selectedMonth]);

  return (
    <AppShell isLiveSupabase={isLiveSupabase}>
      <section className="border-b border-parchment-200/70 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6">
          <div className="rounded-2xl bg-parchment-50/92 backdrop-blur-md border border-parchment-300/85 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 shadow-sm">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-brass-600 font-semibold mb-1">
                Halaman Keuangan & Margin
              </p>
              <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-obsidian-950">
                Rekonsiliasi Pendapatan, Beban & Laba Bersih
              </h1>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                { id: "ALL", label: "Semua Bulan" },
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
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-7 space-y-7 flex-1 w-full">
        <section className="vintage-card rounded-2xl p-6 bg-white/95 backdrop-blur-sm">
          <h2 className="font-serif text-xl font-semibold text-obsidian-950 mb-4">
            {selectedMonth === "ALL"
              ? "Perbandingan Bulanan (Q1 2026)"
              : `Ringkasan Keuangan — ${rows[0]?.nama_bulan ?? ""}`}
          </h2>
          <div className="h-80">
            <RevenueAndNetProfitChart monthlyData={rows} />
          </div>
        </section>

        <section className="vintage-card rounded-2xl p-6 bg-white/95 backdrop-blur-sm tabular-nums-strict">
          <h2 className="font-serif text-xl font-semibold text-obsidian-950 mb-4">
            Tabel Rekonsiliasi Bulanan
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="border-b border-parchment-300 text-obsidian-700/80 font-mono uppercase text-[11px]">
                  <th className="py-3 px-3 text-left">Periode</th>
                  <th className="py-3 px-3 text-right">Pendapatan</th>
                  <th className="py-3 px-3 text-right">Beban Ops</th>
                  <th className="py-3 px-3 text-right">Laba Bersih</th>
                  <th className="py-3 px-3 text-right">Order Valid</th>
                  <th className="py-3 px-3 text-right">AOV</th>
                  <th className="py-3 px-3 text-right">Net Margin</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-parchment-200">
                {rows.map((row) => (
                  <tr key={row.bulan_angka} className="hover:bg-parchment-100/70">
                    <td className="py-3 px-3 font-medium">{row.nama_bulan}</td>
                    <td className="py-3 px-3 text-right font-mono">
                      {formatIDR(row.pendapatan_bulanan)}
                    </td>
                    <td className="py-3 px-3 text-right font-mono text-obsidian-700/75">
                      {formatIDR(row.total_beban_operasional)}
                    </td>
                    <td className="py-3 px-3 text-right font-mono font-semibold text-sage-700">
                      {formatIDR(row.laba_bersih)}
                    </td>
                    <td className="py-3 px-3 text-right font-mono">
                      {Number(row.volume_transaksi_valid).toLocaleString("id-ID")}
                    </td>
                    <td className="py-3 px-3 text-right font-mono">{formatIDR(row.aov)}</td>
                    <td className="py-3 px-3 text-right font-mono font-semibold text-brass-600">
                      {row.net_profit_margin}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 p-3.5 rounded-xl bg-parchment-100 border border-parchment-300 flex items-start gap-2.5 text-xs text-obsidian-800">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-brass-600" />
            <p>
              <strong>Catatan Grain Data:</strong> Metrik aktivitas diukur sebagai{" "}
              <em>volume transaksi/order valid</em> per stempel waktu, bukan jumlah individu unik.
            </p>
          </div>
        </section>
      </main>
    </AppShell>
  );
}