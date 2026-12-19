/** Shape of the JSON returned by POST /api/verify (api/_engine/pipeline.py). */

export type Money = string | null; // canonical "1250.50" — never floats on the wire

export type Severity = "info" | "warning" | "error";

export interface EngineWarning {
  code: string;
  severity: Severity;
  message: string;
  row?: number;
  params?: Record<string, string | number>;
}

export interface LedgerRow {
  index: number;
  page: number;
  date: string;
  value_date: string | null;
  description: string;
  reference: string;
  debit: Money;
  credit: Money;
  amount: string;
  balance: Money;
  expected_balance: Money;
  row_verified: boolean | null;
  row_diff: Money;
  diagnosis: string | null;
  diagnosis_code: string | null;
}

export interface VerifyResult {
  verified: boolean;
  status: "verified" | "discrepancy" | "unverifiable";
  engine: { name: string; version: string };
  processing: {
    in_memory: boolean;
    retention: "none";
    pages: number;
    duration_ms: number;
    precomputed?: boolean;
  };
  statement: {
    account_holder: string | null;
    iban: string | null;
    iban_valid: boolean | null;
    currency: string | null;
    currency_source: string | null;
    period_start: string | null;
    period_end: string | null;
    decimal_style: "comma" | "dot" | null;
    date_format: string | null;
    columns: { kind: string; label: string; x0: number; x1: number }[];
  };
  summary: {
    opening_balance: Money;
    opening_source: string | null;
    total_credits: string;
    total_debits: string;
    credit_count: number;
    debit_count: number;
    net_change: string;
    calculated_closing: Money;
    stated_closing: Money;
    closing_source: string | null;
    discrepancy: Money;
    tolerance: string;
    transaction_count: number;
    rows_verified: number;
    rows_failed: number;
    rows_unchecked: number;
  };
  first_failure: {
    row: number;
    page: number;
    expected: Money;
    stated: Money;
    diff: Money;
    diagnosis: string | null;
    diagnosis_code: string | null;
  } | null;
  row_checks: { index: number; ok: boolean | null }[];
  transactions: LedgerRow[];
  /** Mismatching rows outside the free preview — always disclosed. */
  flagged_rows: LedgerRow[];
  access: {
    unlocked: boolean;
    preview_limit: number;
    visible_rows: number;
    locked_rows: number;
  };
  warnings: EngineWarning[];
  csv_preview: string;
}

export interface VerifyError {
  verified: false;
  status: "error";
  error: { code: string; message: string };
}
