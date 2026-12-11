"use client";

import { useState } from "react";
import {
  Database,
  Layers,
  ShieldCheck,
  GitBranch,
  Table2,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Network,
  Code2,
  Copy,
  Check,
} from "lucide-react";
import AppShell from "./AppShell";

const PIPELINE_STEPS = [
  {
    step: "01",
    title: "Sumber POS & Catatan Ops",
    desc: "Data struk transaksi, metode pembayaran, komposisi menu, dan beban operasional bulanan Q1 2026.",
  },
  {
    step: "02",
    title: "Staging & Validasi Grain",
    desc: "Standarisasi format tanggal/jam (WIB), pembersihan anomali, dan penetapan grain volume order valid.",
  },
  {
    step: "03",
    title: "Star Schema Warehouse",
    desc: "Pemisahan tabel fakta (fact_penjualan, fact_keuangan_bulanan) dan tabel dimensi pendukung.",
  },
  {
    step: "04",
    title: "BI View & Visualisasi",
    desc: "Agregasi KPI bulanan, jam puncak (15:00–23:00 WIB), dan performa menu di dashboard & Looker Studio.",
  },
];

const SCHEMA_TABLES = [
  {
    name: "fact_penjualan",
    type: "Fact Table",
    grain: "Per transaksi / item order POS",
    columns: "id_transaksi, id_waktu, id_produk, id_metode_bayar, qty, subtotal_rp",
  },
  {
    name: "fact_keuangan_bulanan",
    type: "Fact Table",
    grain: "Per bulan kalender (Q1 2026)",
    columns: "bulan_angka, pendapatan_bulanan, total_beban_operasional, laba_bersih, aov, net_profit_margin",
  },
  {
    name: "dim_waktu",
    type: "Dimension",
    grain: "Per stempel waktu / jam operasional",
    columns: "id_waktu, tanggal, bulan_angka, nama_bulan, jam_wib, is_peak_hour",
  },
  {
    name: "dim_produk",
    type: "Dimension",
    grain: "Per item menu",
    columns: "produk_id, nama_menu, lini_produk, harga_satuan",
  },
  {
    name: "dim_metode_bayar",
    type: "Dimension",
    grain: "Per kanal pembayaran",
    columns: "metode_id, nama_metode (QRIS, Tunai, EDC BCA)",
  },
];

const QUALITY_RULES = [
  "Metrik aktivitas menggunakan volume transaksi/order valid pada stempel waktu POS, bukan jumlah pengunjung unik.",
  "Laba bersih dihitung dari pendapatan terrekonsiliasi dikurangi total beban operasional per periode.",
  "Rentang jam puncak (15:00–23:00 WIB) ditandai eksplisit untuk membedakan jam sibuk sore–malam dengan jam reguler.",
  "Jika koneksi Supabase belum aktif atau kosong, sistem otomatis beralih ke dataset Q1 2026 yang sudah direkonsiliasi.",
];

const SQL_KPI_VIEW = `CREATE OR REPLACE VIEW vw_kpi_bulanan AS
SELECT
  f.bulan_angka,
  f.nama_bulan,
  f.pendapatan_bulanan,
  f.total_beban_operasional,
  (f.pendapatan_bulanan - f.total_beban_operasional) AS laba_bersih,
  f.volume_transaksi_valid,
  ROUND(
    f.pendapatan_bulanan::numeric / NULLIF(f.volume_transaksi_valid, 0)
  )::bigint AS aov,
  ROUND(
    ((f.pendapatan_bulanan - f.total_beban_operasional)::numeric
      / NULLIF(f.pendapatan_bulanan, 0)) * 100,
    2
  ) AS net_profit_margin
FROM fact_keuangan_bulanan f
ORDER BY f.bulan_angka ASC;`;

export default function WarehousePageClient({ isLiveSupabase }) {
  const [copiedSql, setCopiedSql] = useState(false);

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(SQL_KPI_VIEW);
      setCopiedSql(true);
      setTimeout(() => setCopiedSql(false), 2000);
    } catch {
      setCopiedSql(false);
    }
  };

  return (
    <AppShell isLiveSupabase={isLiveSupabase}>
      <section className="border-b border-parchment-200/70 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6">
          <div className="rounded-2xl bg-parchment-50/92 backdrop-blur-md border border-parchment-300/85 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-brass-600 font-semibold mb-1">
                Halaman Data & Star Schema
              </p>
              <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-obsidian-950">
                Arsitektur Data Warehouse & Status Koneksi
              </h1>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono border bg-white border-parchment-300 text-obsidian-900 self-start sm:self-auto">
              {isLiveSupabase ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-sage-700" />
                  <span>Supabase Connected</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-4 h-4 text-brass-600" />
                  <span>Reconciled Fallback (Q1 2026)</span>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-7 space-y-6 flex-1 w-full">
        {/* 3 Kartu Ringkasan */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="vintage-card rounded-2xl p-5 bg-white/95 backdrop-blur-sm space-y-2">
            <div className="flex items-center gap-2 text-brass-600">
              <Database className="w-4 h-4" />
              <span className="text-xs font-mono uppercase font-semibold">Status Sumber Data</span>
            </div>
            <p className="text-sm font-semibold text-obsidian-950">
              {isLiveSupabase
                ? "Terhubung ke Supabase (vw_kpi_bulanan)"
                : "Mode Reconciled Fallback (Q1 2026)"}
            </p>
            <p className="text-xs text-obsidian-700/80 leading-relaxed">
              Menggunakan data terrekonsiliasi Januari–Maret 2026 bila konfigurasi Supabase belum aktif atau sedang dalam mode uji coba.
            </p>
          </div>

          <div className="vintage-card rounded-2xl p-5 bg-white/95 backdrop-blur-sm space-y-2">
            <div className="flex items-center gap-2 text-brass-600">
              <Layers className="w-4 h-4" />
              <span className="text-xs font-mono uppercase font-semibold">Skema Bintang</span>
            </div>
            <p className="text-sm font-semibold text-obsidian-950">
              2 Fact Tables & 3 Dimension Tables
            </p>
            <p className="text-xs font-mono text-obsidian-700/80 leading-relaxed">
              fact_penjualan, fact_keuangan_bulanan, dim_waktu, dim_produk, dim_metode_bayar
            </p>
          </div>

          <div className="vintage-card rounded-2xl p-5 bg-white/95 backdrop-blur-sm space-y-2">
            <div className="flex items-center gap-2 text-brass-600">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-xs font-mono uppercase font-semibold">Grain Aktivitas</span>
            </div>
            <p className="text-sm font-semibold text-obsidian-950">
              Volume Order / Transaksi Valid
            </p>
            <p className="text-xs text-obsidian-700/80 leading-relaxed">
              Diukur per stempel waktu transaksi valid dari POS tanpa mengklaim identitas pengunjung unik.
            </p>
          </div>
        </section>

        {/* Diagram Relasi Star Schema */}
        <section className="vintage-card rounded-2xl p-6 bg-white/95 backdrop-blur-sm space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Network className="w-4 h-4 text-brass-600" />
              <h2 className="font-serif text-xl font-semibold text-obsidian-950">
                Diagram Relasi Star Schema
              </h2>
            </div>
            <span className="text-[11px] font-mono text-obsidian-700/75">
              FK → PK Mapping
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            {/* Dimensi Kiri */}
            <div className="lg:col-span-4 space-y-3">
              <div className="rounded-xl bg-parchment-100/90 border border-parchment-300 p-3.5">
                <p className="text-[10px] font-mono uppercase text-brass-600 font-semibold">
                  Dimensi • FK: id_waktu
                </p>
                <p className="font-mono text-xs font-semibold text-obsidian-950 mt-0.5">
                  dim_waktu
                </p>
                <p className="text-[11px] text-obsidian-700/80 mt-1">
                  bulan_angka, jam_wib, is_peak_hour (15:00–23:00 WIB)
                </p>
              </div>

              <div className="rounded-xl bg-parchment-100/90 border border-parchment-300 p-3.5">
                <p className="text-[10px] font-mono uppercase text-brass-600 font-semibold">
                  Dimensi • FK: produk_id
                </p>
                <p className="font-mono text-xs font-semibold text-obsidian-950 mt-0.5">
                  dim_produk
                </p>
                <p className="text-[11px] text-obsidian-700/80 mt-1">
                  nama_menu, lini_produk, harga_satuan
                </p>
              </div>
            </div>

            {/* Pusat Fact Tables */}
            <div className="lg:col-span-4 space-y-3">
              <div className="rounded-2xl bg-obsidian-950 text-parchment-50 border border-brass-400/50 p-4 shadow-sm">
                <p className="text-[10px] font-mono uppercase tracking-wider text-brass-300">
                  Core Fact Table
                </p>
                <p className="font-mono text-sm font-semibold mt-0.5">fact_penjualan</p>
                <p className="text-[11px] text-parchment-200/80 mt-1.5 leading-relaxed">
                  Menyimpan qty & subtotal_rp tiap transaksi POS yang terhubung ke waktu, menu, dan metode bayar.
                </p>
              </div>

              <div className="rounded-2xl bg-obsidian-900 text-parchment-50 border border-brass-400/35 p-4 shadow-sm">
                <p className="text-[10px] font-mono uppercase tracking-wider text-brass-300">
                  Monthly Summary Fact
                </p>
                <p className="font-mono text-sm font-semibold mt-0.5">fact_keuangan_bulanan</p>
                <p className="text-[11px] text-parchment-200/80 mt-1.5 leading-relaxed">
                  Rekap bulanan pendapatan, beban operasional, laba bersih, AOV, dan net profit margin.
                </p>
              </div>
            </div>

            {/* Dimensi Kanan & Output BI */}
            <div className="lg:col-span-4 space-y-3">
              <div className="rounded-xl bg-parchment-100/90 border border-parchment-300 p-3.5">
                <p className="text-[10px] font-mono uppercase text-brass-600 font-semibold">
                  Dimensi • FK: metode_id
                </p>
                <p className="font-mono text-xs font-semibold text-obsidian-950 mt-0.5">
                  dim_metode_bayar
                </p>
                <p className="text-[11px] text-obsidian-700/80 mt-1">
                  nama_metode (QRIS, Tunai, EDC BCA)
                </p>
              </div>

              <div className="rounded-xl bg-emerald-50/90 border border-emerald-200 p-3.5">
                <p className="text-[10px] font-mono uppercase text-sage-700 font-semibold">
                  Analytical Layer
                </p>
                <p className="font-mono text-xs font-semibold text-obsidian-950 mt-0.5">
                  vw_kpi_bulanan → BI & Looker
                </p>
                <p className="text-[11px] text-obsidian-700/80 mt-1">
                  Menyajikan KPI siap baca untuk dashboard web & laporan BI.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Alur Pipeline ETL / ELT */}
        <section className="vintage-card rounded-2xl p-6 bg-white/95 backdrop-blur-sm space-y-4">
          <div className="flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-brass-600" />
            <h2 className="font-serif text-xl font-semibold text-obsidian-950">
              Alur Pengolahan Data (Pipeline)
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {PIPELINE_STEPS.map((item, index) => (
              <div
                key={item.step}
                className="rounded-xl bg-parchment-100/90 border border-parchment-300 p-4 flex flex-col justify-between space-y-2"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono text-brass-600 font-semibold">
                    <span>TAHAP {item.step}</span>
                    {index < PIPELINE_STEPS.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 text-obsidian-700/50 hidden xl:block" />
                    )}
                  </div>
                  <h3 className="font-semibold text-sm text-obsidian-950">{item.title}</h3>
                  <p className="text-xs text-obsidian-700/80 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tabel Spesifikasi Star Schema */}
        <section className="vintage-card rounded-2xl p-6 bg-white/95 backdrop-blur-sm space-y-4 tabular-nums-strict">
          <div className="flex items-center gap-2">
            <Table2 className="w-4 h-4 text-brass-600" />
            <h2 className="font-serif text-xl font-semibold text-obsidian-950">
              Spesifikasi Tabel Star Schema
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="border-b border-parchment-300 text-obsidian-700/80 font-mono uppercase text-[11px]">
                  <th className="py-3 px-3 text-left">Nama Tabel</th>
                  <th className="py-3 px-3 text-left">Jenis</th>
                  <th className="py-3 px-3 text-left">Grain</th>
                  <th className="py-3 px-3 text-left">Atribut / Metrik Utama</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-parchment-200">
                {SCHEMA_TABLES.map((tbl) => (
                  <tr key={tbl.name} className="hover:bg-parchment-100/70">
                    <td className="py-3 px-3 font-mono font-semibold text-obsidian-950">
                      {tbl.name}
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${
                          tbl.type === "Fact Table"
                            ? "bg-obsidian-900 text-brass-300 border-brass-400/50"
                            : "bg-parchment-100 text-obsidian-800 border-parchment-300"
                        }`}
                      >
                        {tbl.type}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-obsidian-800">{tbl.grain}</td>
                    <td className="py-3 px-3 font-mono text-[11px] text-obsidian-700/85">
                      {tbl.columns}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Cuplikan SQL View vw_kpi_bulanan */}
        <section className="vintage-card rounded-2xl p-6 bg-white/95 backdrop-blur-sm space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-brass-600" />
              <h2 className="font-serif text-xl font-semibold text-obsidian-950">
                Definisi SQL View (`vw_kpi_bulanan`)
              </h2>
            </div>

            <button
              type="button"
              onClick={handleCopySql}
              className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full bg-parchment-100 border border-parchment-300 hover:border-brass-500 text-obsidian-900 transition"
            >
              {copiedSql ? (
                <>
                  <Check className="w-3.5 h-3.5 text-sage-700" />
                  <span>Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-brass-600" />
                  <span>Salin SQL</span>
                </>
              )}
            </button>
          </div>

          <pre className="rounded-xl bg-obsidian-950 text-parchment-100 p-4 text-[11px] font-mono overflow-x-auto leading-relaxed border border-brass-400/25">
            <code>{SQL_KPI_VIEW}</code>
          </pre>
        </section>

        {/* Aturan Kualitas Data & Rekonsiliasi */}
        <section className="vintage-card rounded-2xl p-6 bg-white/95 backdrop-blur-sm space-y-3">
          <h2 className="font-serif text-xl font-semibold text-obsidian-950">
            Aturan Kualitas Data & Rekonsiliasi
          </h2>
          <ul className="space-y-2 text-xs text-obsidian-800">
            {QUALITY_RULES.map((rule) => (
              <li
                key={rule}
                className="flex items-start gap-2.5 p-3 rounded-xl bg-parchment-100/85 border border-parchment-200"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-brass-600 mt-1.5 shrink-0" />
                <span className="leading-relaxed">{rule}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </AppShell>
  );
}