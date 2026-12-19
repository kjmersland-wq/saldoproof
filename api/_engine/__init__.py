"""SaldoProof extraction & verification engine.

Deterministic, coordinate-based parsing of digital bank statement PDFs with a
mathematical balance proof. No machine learning, no file system writes.
"""

from .pipeline import ENGINE_VERSION, EngineError, analyze_pdf

__all__ = ["analyze_pdf", "EngineError", "ENGINE_VERSION"]
