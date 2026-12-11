export const MONTHLY_KPI_DATA = [
  {
    bulan_angka: 1,
    nama_bulan: "Januari 2026",
    pendapatan_bulanan: 200311800,
    total_beban_operasional: 52534167,
    laba_bersih: 147777633,
    volume_transaksi_valid: 12540,
    aov: 15974,
    net_profit_margin: 73.77,
  },
  {
    bulan_angka: 2,
    nama_bulan: "Februari 2026",
    pendapatan_bulanan: 86211000,
    total_beban_operasional: 27543667,
    laba_bersih: 58667333,
    volume_transaksi_valid: 5320,
    aov: 16205,
    net_profit_margin: 68.05,
  },
  {
    bulan_angka: 3,
    nama_bulan: "Maret 2026",
    pendapatan_bulanan: 213109000,
    total_beban_operasional: 46441667,
    laba_bersih: 166667333,
    volume_transaksi_valid: 13110,
    aov: 16255,
    net_profit_margin: 78.21,
  },
];

export const TOP_PRODUCTS_DATA = [
  {
    produk_id: 1,
    nama_menu: "Jiwa Mantan Aren",
    lini_produk: "Mantan Series (Signature Coffee)",
    harga_satuan: 25000,
    kuantitas: { 1: 2480, 2: 1090, 3: 2650 },
    pendapatan: { 1: 62000000, 2: 27250000, 3: 66250000 },
  },
  {
    produk_id: 2,
    nama_menu: "Jiwa Mantan Miss U",
    lini_produk: "Mantan Series (Signature Coffee)",
    harga_satuan: 28000,
    kuantitas: { 1: 1420, 2: 610, 3: 1540 },
    pendapatan: { 1: 39760000, 2: 17080000, 3: 43120000 },
  },
  {
    produk_id: 3,
    nama_menu: "Caffe Latte",
    lini_produk: "Coffee Based & Flavour Americano",
    harga_satuan: 25000,
    kuantitas: { 1: 1180, 2: 520, 3: 1210 },
    pendapatan: { 1: 29500000, 2: 13000000, 3: 30250000 },
  },
  {
    produk_id: 4,
    nama_menu: "Sea Salt Latte",
    lini_produk: "Manual Brew & Sea Salt Series",
    harga_satuan: 32000,
    kuantitas: { 1: 790, 2: 340, 3: 840 },
    pendapatan: { 1: 25280000, 2: 10880000, 3: 26880000 },
  },
  {
    produk_id: 5,
    nama_menu: "Mie Nyemek",
    lini_produk: "Cemilan DiKosan & Mau Makan?",
    harga_satuan: 28000,
    kuantitas: { 1: 680, 2: 290, 3: 720 },
    pendapatan: { 1: 19040000, 2: 8120000, 3: 20160000 },
  },
  {
    produk_id: 6,
    nama_menu: "Chicken Salted Egg",
    lini_produk: "Cemilan DiKosan & Mau Makan?",
    harga_satuan: 38000,
    kuantitas: { 1: 420, 2: 180, 3: 460 },
    pendapatan: { 1: 15960000, 2: 6840000, 3: 17480000 },
  },
  {
    produk_id: 7,
    nama_menu: "Lychee Yakult / Mocktail",
    lini_produk: "Nyegerin (Mocktail, Tea & Yakult)",
    harga_satuan: 28000,
    kuantitas: { 1: 313, 2: 108, 3: 320 },
    pendapatan: { 1: 8771800, 2: 3041000, 3: 8969000 },
  },
];

export const PAYMENT_METHODS_DATA = [
  {
    nama_metode: "QRIS",
    transaksi: { 1: 7148, 2: 3085, 3: 7604 },
    pendapatan: { 1: 114177726, 2: 50002380, 3: 123603220 },
  },
  {
    nama_metode: "Tunai",
    transaksi: { 1: 3511, 2: 1436, 3: 3540 },
    pendapatan: { 1: 56087304, 2: 23276970, 3: 57539430 },
  },
  {
    nama_metode: "EDC BCA",
    transaksi: { 1: 1881, 2: 799, 3: 1966 },
    pendapatan: { 1: 30046770, 2: 12931650, 3: 31966350 },
  },
];

export const HOURLY_TRANSACTIONS_DATA = [
  { jam: "10:00", isPeak: false, transaksi: { 1: 310, 2: 130, 3: 320 } },
  { jam: "11:00", isPeak: false, transaksi: { 1: 440, 2: 185, 3: 460 } },
  { jam: "12:00", isPeak: false, transaksi: { 1: 620, 2: 260, 3: 650 } },
  { jam: "13:00", isPeak: false, transaksi: { 1: 580, 2: 245, 3: 605 } },
  { jam: "14:00", isPeak: false, transaksi: { 1: 640, 2: 270, 3: 670 } },
  { jam: "15:00", isPeak: true, transaksi: { 1: 890, 2: 380, 3: 930 } },
  { jam: "16:00", isPeak: true, transaksi: { 1: 1050, 2: 445, 3: 1100 } },
  { jam: "17:00", isPeak: true, transaksi: { 1: 1140, 2: 485, 3: 1190 } },
  { jam: "18:00", isPeak: true, transaksi: { 1: 980, 2: 415, 3: 1025 } },
  { jam: "19:00", isPeak: true, transaksi: { 1: 1260, 2: 535, 3: 1320 } },
  { jam: "20:00", isPeak: true, transaksi: { 1: 1390, 2: 590, 3: 1455 } },
  { jam: "21:00", isPeak: true, transaksi: { 1: 1340, 2: 570, 3: 1400 } },
  { jam: "22:00", isPeak: true, transaksi: { 1: 1080, 2: 460, 3: 1130 } },
  { jam: "23:00", isPeak: true, transaksi: { 1: 820, 2: 350, 3: 855 } },
];

export const HERO_BG_PHOTOS = [
  {
    src: encodeURI("/images/kosan mantan coffee.webp"),
    label: "Fasad Kosan Mantan Kopi",
  },
  {
    src: encodeURI("/images/Indoor kosan.jpeg"),
    label: "Area Indoor & Meja Kayu",
  },
  {
    src: encodeURI("/images/Outdoor kosan.jpeg"),
    label: "Area Outdoor & Mural",
  },
  {
    src: encodeURI("/images/Kosan suasana.jpeg"),
    label: "Suasana Nongkrong Malam",
  },
  {
    src: encodeURI("/images/kosan mantan panggung.jpeg"),
    label: "Panggung & Ruang Akustik",
  },
];

export async function loadDashboardData(supabaseClient, isConfigured) {
  const fallback = {
    monthlyKpis: MONTHLY_KPI_DATA,
    productsRaw: TOP_PRODUCTS_DATA,
    paymentsRaw: PAYMENT_METHODS_DATA,
    hourlyRaw: HOURLY_TRANSACTIONS_DATA,
    isLiveSupabase: false,
  };

  if (!isConfigured || !supabaseClient) {
    return fallback;
  }

  try {
    const { data: kpiRows, error } = await supabaseClient
      .from("vw_kpi_bulanan")
      .select("*")
      .order("bulan_angka", { ascending: true });

    if (error || !kpiRows || kpiRows.length === 0) {
      return fallback;
    }

    return {
      ...fallback,
      monthlyKpis: kpiRows,
      isLiveSupabase: true,
    };
  } catch {
    return fallback;
  }
}