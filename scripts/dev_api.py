#!/usr/bin/env python3
"""Run the Python functions in api/ locally on http://127.0.0.1:8000 for `next dev`.

next.config.ts proxies /api/verify and /api/activate-license to this server in
development, so the frontend talks to the exact handler classes Vercel deploys.

    python scripts/dev_api.py [--port 8000]
"""

import argparse
import importlib.util
import os
import sys
from http.server import ThreadingHTTPServer

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
API = os.path.join(ROOT, "api")
sys.path.insert(0, API)


def load(name: str):
    spec = importlib.util.spec_from_file_location(name.replace("-", "_"), os.path.join(API, f"{name}.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.handler


ROUTES = {"/api/verify": load("verify"), "/api/activate-license": load("activate-license")}

from _engine.http import JsonHandler  # noqa: E402


class Dispatch(JsonHandler):
    def _route(self, method: str):
        target = ROUTES.get(self.path.split("?")[0].rstrip("/"))
        if target is None or not hasattr(target, method):
            return self.send_json(404, {"error": "not found"})
        return getattr(target, method)(self)

    def do_GET(self):
        self._route("do_GET")

    def do_POST(self):
        self._route("do_POST")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--port", type=int, default=int(os.environ.get("SALDOPROOF_API_PORT", 8000)))
    args = ap.parse_args()
    srv = ThreadingHTTPServer(("127.0.0.1", args.port), Dispatch)
    print(f"SaldoProof API on http://127.0.0.1:{args.port} → {', '.join(ROUTES)} (in-memory, zero retention)")
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass
