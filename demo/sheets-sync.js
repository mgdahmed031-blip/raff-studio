/**
 * وحدة مزامنة Google Sheets للمتجر — آمنة وخالية من أي مكتبات خارجية.
 * تدعم روابط Google Sheets المنشورة بصيغة CSV أو روابط المشاركة العامة.
 */
(function (global) {
  "use strict";

  const HEADER_MAP = {
    id: "id",
    "المعرف": "id",
    name: "name",
    "الاسم": "name",
    "المنتج": "name",
    "اسم المنتج": "name",
    category: "category",
    "القسم": "category",
    "التصنيف": "category",
    price: "price",
    "السعر": "price",
    unit: "unit",
    "الوحدة": "unit",
    description: "description",
    "الوصف": "description",
    image: "image",
    "الصورة": "image",
    "رابط الصورة": "image",
    available: "available",
    "الحالة": "available",
    "متوفر": "available"
  };

  function normalizeSheetCsvUrl(rawUrl) {
    const value = String(rawUrl || "").trim();
    if (!value) return null;

    let parsed;
    try {
      parsed = new URL(value);
    } catch {
      return null;
    }

    if (parsed.protocol !== "https:" || parsed.hostname !== "docs.google.com") {
      return null;
    }
    if (!parsed.pathname.startsWith("/spreadsheets/")) {
      return null;
    }

    // Already a published CSV link
    if (parsed.pathname.includes("/pub") && parsed.searchParams.get("output") === "csv") {
      return parsed.toString();
    }

    // Convert published HTML link to CSV
    if (parsed.pathname.endsWith("/pubhtml")) {
      parsed.pathname = parsed.pathname.replace(/\/pubhtml$/, "/pub");
      parsed.searchParams.set("output", "csv");
      return parsed.toString();
    }

    // Convert regular share/edit link (/d/SHEET_ID/...) to gviz CSV export
    const match = parsed.pathname.match(/\/spreadsheets\/d\/([a-zA-Z0-9_-]+)/);
    if (match && match[1] !== "e") {
      const gid = parsed.searchParams.get("gid") || (parsed.hash.match(/gid=(\d+)/) || [])[1];
      const out = new URL(`https://docs.google.com/spreadsheets/d/${match[1]}/gviz/tq`);
      out.searchParams.set("tqx", "out:csv");
      if (gid) out.searchParams.set("gid", gid);
      return out.toString();
    }

    return null;
  }

  function sanitizeImageUrl(url, fallback) {
    const s = String(url || "").trim();
    if (!s) return fallback;
    if (s.startsWith("../assets/") || s.startsWith("assets/") || s.startsWith("./")) {
      return s;
    }
    try {
      const parsed = new URL(s);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.toString();
      }
    } catch {
      return fallback;
    }
    return fallback;
  }

  function parseCsvRows(text) {
    const clean = String(text || "").replace(/^\uFEFF/, "");
    const rows = [];
    let row = [];
    let cell = "";
    let inQuotes = false;

    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      const next = clean[i + 1];

      if (inQuotes) {
        if (ch === '"' && next === '"') {
          cell += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          cell += ch;
        }
      } else {
        if (ch === '"') {
          inQuotes = true;
        } else if (ch === ",") {
          row.push(cell);
          cell = "";
        } else if (ch === "\r" && next === "\n") {
          row.push(cell);
          rows.push(row);
          row = [];
          cell = "";
          i++;
        } else if (ch === "\n" || ch === "\r") {
          row.push(cell);
          rows.push(row);
          row = [];
          cell = "";
        } else {
          cell += ch;
        }
      }
    }

    if (cell.length > 0 || row.length > 0) {
      row.push(cell);
      rows.push(row);
    }

    return rows.filter((r) => r.some((v) => v.trim() !== ""));
  }

  function isAvailable(value) {
    const v = String(value ?? "نعم").trim().toLowerCase();
    if (!v) return true;
    const offValues = ["no", "false", "0", "لا", "نفذت", "نفذ", "غير متوفر", "مخفي", "sold out", "out"];
    return !offValues.includes(v);
  }

  function parseProductsFromCsv(csvText, fallbackImage) {
    const rows = parseCsvRows(csvText);
    if (rows.length < 2) {
      throw new Error("الجدول لا يحتوي على صفوف منتجات كافية.");
    }

    const headers = rows[0].map((h) => HEADER_MAP[h.trim().toLowerCase()] || HEADER_MAP[h.trim()] || h.trim().toLowerCase());
    if (!headers.includes("name") || !headers.includes("price")) {
      throw new Error("يجب أن يحتوي الصف الأول على عمودَي name (أو المنتج) وprice (أو السعر).");
    }

    const products = [];
    for (let i = 1; i < rows.length; i++) {
      const record = {};
      headers.forEach((key, idx) => {
        if (key) record[key] = (rows[i][idx] || "").trim();
      });

      if (!record.name) continue;
      if (!isAvailable(record.available)) continue;

      const numericPrice = Number(String(record.price || "").replace(/[^\d.,-]/g, "").replace(",", "."));
      if (!Number.isFinite(numericPrice) || numericPrice < 0) continue;

      products.push({
        id: record.id || `row-${i}`,
        name: record.name,
        category: record.category || "عام",
        price: numericPrice,
        unit: record.unit || "قطعة",
        description: record.description || "",
        image: sanitizeImageUrl(record.image, fallbackImage || "../assets/images/logo.jpg")
      });
    }

    if (products.length === 0) {
      throw new Error("لم يُعثر على منتجات متوفرة صالحة داخل الجدول.");
    }

    const categories = ["الكل"];
    products.forEach((p) => {
      if (!categories.includes(p.category)) categories.push(p.category);
    });

    return { products, categories };
  }

  async function fetchProductsFromSheet(rawUrl, fallbackImage) {
    const csvUrl = normalizeSheetCsvUrl(rawUrl);
    if (!csvUrl) {
      throw new Error("الرابط غير صالح — استخدم رابط Google Sheets الرسمي (https://docs.google.com/spreadsheets/...).");
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 9000);
    try {
      const response = await fetch(csvUrl, { signal: controller.signal, cache: "no-store" });
      if (!response.ok) {
        throw new Error(`تعذّر قراءة الجدول (HTTP ${response.status}). تأكد أن الجدول منشور أو عام للعرض.`);
      }
      const csvText = await response.text();
      const parsed = parseProductsFromCsv(csvText, fallbackImage);
      return { ...parsed, csvUrl };
    } finally {
      clearTimeout(timeoutId);
    }
  }

  global.RaffSheetsSync = {
    normalizeSheetCsvUrl,
    parseCsvRows,
    parseProductsFromCsv,
    fetchProductsFromSheet
  };
})(typeof window !== "undefined" ? window : globalThis);
