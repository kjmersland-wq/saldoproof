/** Test helper: reads {result, iban, currency} on stdin, prints the CAMT.053 files as JSON. */
import { readFileSync } from "node:fs";
import { buildCamt } from "../lib/camt.ts";

const { result, iban, currency } = JSON.parse(readFileSync(0, "utf8"));
process.stdout.write(JSON.stringify(buildCamt(result, { iban, currency, createdAt: new Date("2026-12-22T12:00:00Z") })));
