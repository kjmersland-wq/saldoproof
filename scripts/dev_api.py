#!/usr/bin/env python3
"""Run api/verify.py locally on http://127.0.0.1:8000 for `next dev`.

next.config.ts proxies /api/verify to this server in development, so the
frontend talks to the exact same handler class Vercel deploys.

    python scripts/dev_api.py [--port 8000]
"""

import argparse
import os
import sys
from http.server import ThreadingHTTPServer

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "api"))

from verify import handler  # noqa: E402

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--port", type=int, default=int(os.environ.get("SALDOPROOF_API_PORT", 8000)))
    args = ap.parse_args()
    srv = ThreadingHTTPServer(("127.0.0.1", args.port), handler)
    print(f"SaldoProof engine listening on http://127.0.0.1:{args.port}/api/verify (in-memory, zero retention)")
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass
