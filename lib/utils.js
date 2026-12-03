/** Join class names, skipping falsy values. */
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

/** Deterministic PRNG so scattered layouts are identical on every visit. */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

/** 9999 -> "₹9,999" using Indian digit grouping. */
export function formatINR(value) {
  return `₹${inr.format(Math.round(value))}`;
}

export function initials(name) {
  return name
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

/** Literal Tailwind classes per tone (kept literal so Tailwind can detect them). */
export const toneClasses = {
  brand: { soft: "bg-brand/10 dark:bg-brand/20", text: "text-brand dark:text-brand-300", solid: "bg-brand" },
  violet: { soft: "bg-violet/10 dark:bg-violet/20", text: "text-violet dark:text-violet-300", solid: "bg-violet" },
  green: { soft: "bg-green/10 dark:bg-green/20", text: "text-green dark:text-green-300", solid: "bg-green" },
  gold: { soft: "bg-gold/10 dark:bg-gold/20", text: "text-gold dark:text-gold-300", solid: "bg-gold" },
  blue: { soft: "bg-blue/10 dark:bg-blue/20", text: "text-blue dark:text-blue-300", solid: "bg-blue" },
  pink: { soft: "bg-pink/10 dark:bg-pink/20", text: "text-pink dark:text-pink-300", solid: "bg-pink" },
  slate: { soft: "bg-slate/10 dark:bg-slate/25", text: "text-slate dark:text-slate-300", solid: "bg-slate" },
  orange: { soft: "bg-orange/10 dark:bg-orange/20", text: "text-orange dark:text-orange-300", solid: "bg-orange" },
};

/** Escape text for a PDF literal string and drop characters outside WinAnsi. */
function pdfText(s) {
  return s
    .replace(/[↑]/g, "+")
    .replace(/[—–·]/g, "-")
    .replace(/[^\x20-\x7E]/g, "")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrap(text, max) {
  const lines = [];
  let line = "";
  for (const w of text.split(" ")) {
    if ((line + " " + w).trim().length > max) {
      lines.push(line.trim());
      line = w;
    } else {
      line += " " + w;
    }
  }
  if (line.trim()) lines.push(line.trim());
  return lines;
}

/**
 * Builds a small single-page PDF (Helvetica) from text lines, entirely in the browser.
 * lines: [{ text, size?, bold?, gap?, wrapAt? }]. Returns a Blob ready to download.
 */
export function buildSimplePdf(lines) {
  let y = 790;
  const ops = [];
  for (const l of lines) {
    const size = l.size ?? 11;
    const parts = l.wrapAt ? wrap(l.text, l.wrapAt) : [l.text];
    y -= l.gap ?? 0;
    for (const p of parts) {
      ops.push(`BT /${l.bold ? "F2" : "F1"} ${size} Tf 56 ${y} Td (${pdfText(p)}) Tj ET`);
      y -= size + 6;
    }
  }
  const stream = ops.join("\n");
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [];
  objects.forEach((obj, i) => {
    offsets.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${obj}\nendobj\n`;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const o of offsets) pdf += `${String(o).padStart(10, "0")} 00000 n \n`;
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return new Blob([pdf], { type: "application/pdf" });
}

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
