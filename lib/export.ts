/**
 * Client-side exports. Files are assembled in the browser from rows already
 * on screen — nothing is sent back to a server.
 *
 *  - CSV: Nordic/European Excel dialect (semicolon, decimal comma, DD.MM.YYYY, UTF-8 BOM)
 *  - XLSX: minimal Office Open XML workbook with real numeric and date cells
 */

import type { LedgerRow, Money, VerifyResult } from "./types";

/** Column headers of both the CSV and the Ledger sheet; also shown in the home page preview. */
export const HEADERS = ["Date", "Value date", "Description", "Reference", "Debit", "Credit", "Balance", "Row verified"];

function euDecimal(v: string | null): string {
  return v === null ? "" : v.replace(".", ",");
}

export function euDate(iso: string | null): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  return `${d}.${m}.${y}`;
}

function csvCell(s: string): string {
  return /[;"\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function verifiedLabel(v: boolean | null): string {
  return v === null ? "" : v ? "OK" : "MISMATCH";
}

export function buildCsv(rows: LedgerRow[]): Blob {
  const lines = [HEADERS.join(";")];
  for (const r of rows) {
    lines.push(
      [
        euDate(r.date),
        euDate(r.value_date),
        r.description,
        r.reference,
        euDecimal(r.debit),
        euDecimal(r.credit),
        euDecimal(r.balance),
        verifiedLabel(r.row_verified),
      ]
        .map(csvCell)
        .join(";"),
    );
  }
  return new Blob(["\uFEFF" + lines.join("\r\n") + "\r\n"], { type: "text/csv;charset=utf-8" });
}

// ------------------------------------------------------------------ XLSX

const enc = new TextEncoder();

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(data: Uint8Array): number {
  let c = 0xffffffff;
  for (let i = 0; i < data.length; i++) c = CRC_TABLE[(c ^ data[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

/** Uncompressed ("stored") ZIP — tiny, dependency-free and valid for XLSX. */
function zip(files: { name: string; data: Uint8Array }[]): Uint8Array<ArrayBuffer> {
  const chunks: Uint8Array[] = [];
  const central: Uint8Array[] = [];
  let offset = 0;
  for (const f of files) {
    const name = enc.encode(f.name);
    const crc = crc32(f.data);
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true);
    local.setUint16(6, 0x0800, true); // UTF-8 names
    local.setUint16(8, 0, true); // stored
    local.setUint32(14, crc, true);
    local.setUint32(18, f.data.length, true);
    local.setUint32(22, f.data.length, true);
    local.setUint16(26, name.length, true);
    chunks.push(new Uint8Array(local.buffer), name, f.data);

    const cd = new DataView(new ArrayBuffer(46));
    cd.setUint32(0, 0x02014b50, true);
    cd.setUint16(4, 20, true);
    cd.setUint16(6, 20, true);
    cd.setUint16(8, 0x0800, true);
    cd.setUint32(16, crc, true);
    cd.setUint32(20, f.data.length, true);
    cd.setUint32(24, f.data.length, true);
    cd.setUint16(28, name.length, true);
    cd.setUint32(42, offset, true);
    central.push(new Uint8Array(cd.buffer), name);
    offset += 30 + name.length + f.data.length;
  }
  const cdSize = central.reduce((s, c) => s + c.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, cdSize, true);
  end.setUint32(16, offset, true);
  const all = [...chunks, ...central, new Uint8Array(end.buffer)];
  const out = new Uint8Array(new ArrayBuffer(all.reduce((s, c) => s + c.length, 0)));
  let p = 0;
  for (const c of all) {
    out.set(c, p);
    p += c.length;
  }
  return out;
}

function xml(s: string): string {
  return s.replace(/[<>&"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" })[c]!);
}

function colName(i: number): string {
  return String.fromCharCode(65 + i);
}

function excelSerial(iso: string): number {
  const [y, m, d] = iso.split("-").map(Number);
  return (Date.UTC(y, m - 1, d) - Date.UTC(1899, 11, 30)) / 86_400_000;
}

type Cell = { t: "s"; v: string; s?: number } | { t: "n"; v: number; s?: number } | null;

function sheetXml(rows: Cell[][], widths: number[]): string {
  const body = rows
    .map((row, r) => {
      const cells = row
        .map((c, i) => {
          if (!c) return "";
          const ref = `${colName(i)}${r + 1}`;
          const style = c.s ? ` s="${c.s}"` : "";
          return c.t === "n"
            ? `<c r="${ref}"${style}><v>${c.v}</v></c>`
            : `<c r="${ref}" t="inlineStr"${style}><is><t xml:space="preserve">${xml(c.v)}</t></is></c>`;
        })
        .join("");
      return `<row r="${r + 1}">${cells}</row>`;
    })
    .join("");
  const cols = widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("");
  return (
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">` +
    `<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>` +
    `<cols>${cols}</cols><sheetData>${body}</sheetData></worksheet>`
  );
}

const STYLES =
  `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
  `<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">` +
  `<numFmts count="2"><numFmt numFmtId="164" formatCode="dd.mm.yyyy"/><numFmt numFmtId="165" formatCode="#,##0.00"/></numFmts>` +
  `<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts>` +
  `<fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills>` +
  `<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>` +
  `<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>` +
  `<cellXfs count="4">` +
  `<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>` +
  `<xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>` +
  `<xf numFmtId="165" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>` +
  `<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/>` +
  `</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;

export const PROOF_TITLE = "SaldoProof verification";

export type ProofLine = { label: string; money: Money } | { label: string; text: string | null };

/** Content of the Proof sheet, in order. */
export function proofLines(result: VerifyResult, exportedRows: number): ProofLine[] {
  const s = result.summary;
  const st = result.statement;
  return [
    { label: "Status", text: result.status.toUpperCase() },
    { label: "Account holder", text: st.account_holder },
    { label: "IBAN", text: st.iban },
    { label: "Currency", text: st.currency },
    { label: "Period", text: `${st.period_start ?? ""} – ${st.period_end ?? ""}` },
    { label: "Opening balance", money: s.opening_balance },
    { label: "Sum of credits", money: s.total_credits },
    { label: "Sum of debits", money: s.total_debits },
    { label: "Calculated closing", money: s.calculated_closing },
    { label: "Stated closing", money: s.stated_closing },
    { label: "Discrepancy", money: s.discrepancy },
    { label: "Rows verified", text: `${s.rows_verified} / ${s.transaction_count}` },
    { label: "Rows in this export", text: String(exportedRows) },
    { label: "Engine", text: `${result.engine.name} ${result.engine.version}` },
  ];
}

export function buildXlsx(rows: LedgerRow[], result: VerifyResult): Blob {
  const DATE = 1;
  const MONEY = 2;
  const BOLD = 3;
  const num = (v: string | null): Cell => (v === null ? null : { t: "n", v: Number(v), s: MONEY });
  const date = (v: string | null): Cell => (v === null ? null : { t: "n", v: excelSerial(v), s: DATE });

  const ledger: Cell[][] = [
    HEADERS.map((h) => ({ t: "s", v: h, s: BOLD }) as Cell),
    ...rows.map((r) => [
      date(r.date),
      date(r.value_date),
      { t: "s", v: r.description } as Cell,
      { t: "s", v: r.reference } as Cell,
      num(r.debit),
      num(r.credit),
      num(r.balance),
      { t: "s", v: verifiedLabel(r.row_verified) } as Cell,
    ]),
  ];

  const text = (v: string | null | undefined): Cell => ({ t: "s", v: v ?? "" });
  const proof: Cell[][] = [
    [{ t: "s", v: PROOF_TITLE, s: BOLD }, null],
    ...proofLines(result, rows.length).map((l) => [text(l.label), "money" in l ? num(l.money) : text(l.text)]),
  ];

  const files = [
    {
      name: "[Content_Types].xml",
      body:
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
        `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">` +
        `<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>` +
        `<Default Extension="xml" ContentType="application/xml"/>` +
        `<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>` +
        `<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>` +
        `<Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>` +
        `<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>` +
        `</Types>`,
    },
    {
      name: "_rels/.rels",
      body:
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
        `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
        `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>` +
        `</Relationships>`,
    },
    {
      name: "xl/workbook.xml",
      body:
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
        `<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">` +
        `<sheets><sheet name="Ledger" sheetId="1" r:id="rId1"/><sheet name="Proof" sheetId="2" r:id="rId2"/></sheets></workbook>`,
    },
    {
      name: "xl/_rels/workbook.xml.rels",
      body:
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
        `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
        `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>` +
        `<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/>` +
        `<Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>` +
        `</Relationships>`,
    },
    { name: "xl/styles.xml", body: STYLES },
    { name: "xl/worksheets/sheet1.xml", body: sheetXml(ledger, [12, 12, 52, 18, 14, 14, 16, 13]) },
    { name: "xl/worksheets/sheet2.xml", body: sheetXml(proof, [24, 34]) },
  ];

  const bytes = zip(files.map((f) => ({ name: f.name, data: enc.encode(f.body) })));
  return new Blob([bytes], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
}

export function download(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function exportName(result: VerifyResult, ext: "csv" | "xlsx", scope: "preview" | "full"): string {
  const st = result.statement;
  const acct = (st.iban ?? "statement").slice(-4);
  const period = st.period_start ? st.period_start.slice(0, 7) : "period";
  return `saldoproof_${acct}_${period}_${scope}.${ext}`;
}
