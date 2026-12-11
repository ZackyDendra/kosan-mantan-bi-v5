"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Bar, Line, Doughnut } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const formatRupiahShort = (val) => {
  if (val >= 1_000_000) return `Rp${(val / 1_000_000).toFixed(0)} jt`;
  if (val >= 1_000) return `Rp${(val / 1_000).toFixed(0)} rb`;
  return `Rp${val}`;
};

export function RevenueAndNetProfitChart({ monthlyData }) {
  const data = {
    labels: monthlyData.map((m) => m.nama_bulan),
    datasets: [
      {
        label: "Pendapatan Kotor",
        data: monthlyData.map((m) => m.pendapatan_bulanan),
        backgroundColor: "#1D1510",
        hoverBackgroundColor: "#2B1F18",
        borderRadius: 5,
      },
      {
        label: "Laba Bersih",
        data: monthlyData.map((m) => m.laba_bersih),
        backgroundColor: "#C8A464",
        hoverBackgroundColor: "#AE8642",
        borderRadius: 5,
      },
      {
        label: "Beban Operasional",
        data: monthlyData.map((m) => m.total_beban_operasional),
        backgroundColor: "#B85D3B",
        hoverBackgroundColor: "#964628",
        borderRadius: 5,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          boxWidth: 10,
          usePointStyle: true,
          color: "#3D2C22",
          font: { size: 11, family: "Plus Jakarta Sans, sans-serif" },
        },
      },
      tooltip: {
        backgroundColor: "#120D0A",
        titleColor: "#DFC392",
        bodyColor: "#FBF8F3",
        padding: 10,
        cornerRadius: 8,
        callbacks: {
          label: (ctx) =>
            `${ctx.dataset.label}: Rp${Number(ctx.raw).toLocaleString("id-ID")}`,
        },
      },
    },
    scales: {
      y: {
        ticks: {
          color: "#6E5A4B",
          font: { size: 11, family: "JetBrains Mono, monospace" },
          callback: (value) => formatRupiahShort(value),
        },
        grid: { color: "#EDE4D2" },
        border: { display: false },
      },
      x: {
        ticks: { color: "#3D2C22", font: { size: 11 } },
        grid: { display: false },
        border: { display: false },
      },
    },
  };

  return <Bar data={data} options={options} />;
}

export function HourlyTrafficChart({ hourlyData, activeIndex = null }) {
  const data = {
    labels: hourlyData.map((h) => h.jam),
    datasets: [
      {
        label: "Volume Order",
        data: hourlyData.map((h) => h.totalTransaksi),
        borderColor: "#8A662B",
        backgroundColor: "rgba(200, 164, 100, 0.16)",
        pointBackgroundColor: hourlyData.map((h, idx) => {
          if (activeIndex !== null && idx === activeIndex) return "#C8A464";
          return h.isPeak ? "#B85D3B" : "#1D1510";
        }),
        pointBorderColor: hourlyData.map((_, idx) =>
          activeIndex !== null && idx === activeIndex ? "#120D0A" : "#FBF8F3"
        ),
        pointBorderWidth: hourlyData.map((_, idx) =>
          activeIndex !== null && idx === activeIndex ? 2.5 : 1.5
        ),
        pointRadius: hourlyData.map((h, idx) => {
          if (activeIndex !== null && idx === activeIndex) return 8.5;
          return h.isPeak ? 5.5 : 3.5;
        }),
        pointHoverRadius: 8,
        tension: 0.36,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 280,
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#120D0A",
        titleColor: "#DFC392",
        bodyColor: "#FBF8F3",
        padding: 10,
        cornerRadius: 8,
        callbacks: {
          label: (ctx) =>
            `${Number(ctx.raw).toLocaleString("id-ID")} transaksi valid`,
          afterLabel: (ctx) => {
            const item = hourlyData[ctx.dataIndex];
            return item?.isPeak
              ? "Peak Window (15:00–23:00 WIB)"
              : "Off-Peak / Reguler";
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          color: "#6E5A4B",
          font: { size: 11, family: "JetBrains Mono, monospace" },
        },
        grid: { color: "#EDE4D2" },
        border: { display: false },
      },
      x: {
        ticks: {
          color: (ctx) =>
            activeIndex !== null && ctx.index === activeIndex
              ? "#8A662B"
              : "#6E5A4B",
          font: (ctx) => ({
            size: 10.5,
            weight: activeIndex !== null && ctx.index === activeIndex ? "700" : "400",
            family: "JetBrains Mono, monospace",
          }),
        },
        grid: { display: false },
        border: { display: false },
      },
    },
  };

  return <Line data={data} options={options} />;
}

export function TopProductsChart({ products, metricMode }) {
  const sorted = [...products]
    .sort((a, b) =>
      metricMode === "pendapatan"
        ? b.totalPendapatan - a.totalPendapatan
        : b.totalKuantitas - a.totalKuantitas
    )
    .slice(0, 7);

  const palette = [
    "#1D1510",
    "#3D2C22",
    "#8A662B",
    "#C8A464",
    "#B85D3B",
    "#6E5A4B",
    "#9E8A78",
  ];

  const data = {
    labels: sorted.map((p) => p.nama_menu),
    datasets: [
      {
        label:
          metricMode === "pendapatan"
            ? "Pendapatan (Rp)"
            : "Kuantitas Terjual (Unit)",
        data: sorted.map((p) =>
          metricMode === "pendapatan" ? p.totalPendapatan : p.totalKuantitas
        ),
        backgroundColor: sorted.map((_, idx) => palette[idx % palette.length]),
        borderRadius: 5,
      },
    ],
  };

  const options = {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#120D0A",
        titleColor: "#DFC392",
        bodyColor: "#FBF8F3",
        padding: 10,
        cornerRadius: 8,
        callbacks: {
          label: (ctx) =>
            metricMode === "pendapatan"
              ? `Rp${Number(ctx.raw).toLocaleString("id-ID")}`
              : `${Number(ctx.raw).toLocaleString("id-ID")} unit terjual`,
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: "#6E5A4B",
          font: { size: 11, family: "JetBrains Mono, monospace" },
          callback: (val) =>
            metricMode === "pendapatan"
              ? formatRupiahShort(val)
              : val.toLocaleString("id-ID"),
        },
        grid: { color: "#EDE4D2" },
        border: { display: false },
      },
      y: {
        ticks: { color: "#1D1510", font: { size: 11.5, weight: "500" } },
        grid: { display: false },
        border: { display: false },
      },
    },
  };

  return <Bar data={data} options={options} />;
}

export function PaymentMethodChart({ paymentMethods }) {
  const data = {
    labels: paymentMethods.map((p) => p.nama_metode),
    datasets: [
      {
        data: paymentMethods.map((p) => p.totalTransaksi),
        backgroundColor: ["#1D1510", "#C8A464", "#B85D3B"],
        hoverOffset: 6,
        borderColor: "#FDFBF7",
        borderWidth: 3,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "64%",
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          boxWidth: 10,
          usePointStyle: true,
          color: "#3D2C22",
          font: { size: 11.5 },
        },
      },
      tooltip: {
        backgroundColor: "#120D0A",
        titleColor: "#DFC392",
        bodyColor: "#FBF8F3",
        padding: 10,
        cornerRadius: 8,
        callbacks: {
          label: (ctx) => {
            const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
            const pct = total ? ((ctx.raw / total) * 100).toFixed(1) : 0;
            return `${ctx.label}: ${Number(ctx.raw).toLocaleString("id-ID")} order (${pct}%)`;
          },
        },
      },
    },
  };

  return <Doughnut data={data} options={options} />;
}
