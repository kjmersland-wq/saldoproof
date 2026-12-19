"""Coordinate-level text layout.

pdfplumber gives us every word with its bounding box. We rebuild the page as
visual *lines* (words sharing a baseline) made of *segments* (runs of words
separated by no more than a normal word space). Column membership is decided
later from these coordinates — never from the reading order of the text.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from typing import Iterable

# Two words belong to the same segment when the horizontal gap between them is
# below this fraction of the font size (a normal space is ~0.25–0.33 em).
SEGMENT_GAP_EM = 0.55
# Words whose vertical centres differ by less than this fraction of the font
# size sit on the same visual line.
LINE_TOLERANCE_EM = 0.45


@dataclass
class Segment:
    text: str
    x0: float
    x1: float
    top: float
    bottom: float

    @property
    def size(self) -> float:
        return max(self.bottom - self.top, 1.0)

    @property
    def center(self) -> float:
        return (self.x0 + self.x1) / 2


@dataclass
class Line:
    page: int  # 1-based
    top: float
    bottom: float
    segments: list[Segment] = field(default_factory=list)

    @property
    def text(self) -> str:
        return "  ".join(s.text for s in self.segments)

    @property
    def height(self) -> float:
        return max(self.bottom - self.top, 1.0)


def _group_lines(words: list[dict]) -> list[list[dict]]:
    words = sorted(words, key=lambda w: ((w["top"] + w["bottom"]) / 2, w["x0"]))
    lines: list[list[dict]] = []
    current: list[dict] = []
    current_mid = None
    for w in words:
        mid = (w["top"] + w["bottom"]) / 2
        size = max(w["bottom"] - w["top"], 1.0)
        if current and current_mid is not None and abs(mid - current_mid) <= size * LINE_TOLERANCE_EM:
            current.append(w)
            # running mean keeps long lines stable
            current_mid = sum((x["top"] + x["bottom"]) / 2 for x in current) / len(current)
        else:
            if current:
                lines.append(current)
            current = [w]
            current_mid = mid
    if current:
        lines.append(current)
    return lines


def _segments(words: list[dict]) -> list[Segment]:
    words = sorted(words, key=lambda w: w["x0"])
    segs: list[Segment] = []
    for w in words:
        size = max(w["bottom"] - w["top"], 1.0)
        if segs:
            prev = segs[-1]
            gap = w["x0"] - prev.x1
            if gap <= size * SEGMENT_GAP_EM:
                prev.text = f"{prev.text} {w['text']}"
                prev.x1 = max(prev.x1, w["x1"])
                prev.top = min(prev.top, w["top"])
                prev.bottom = max(prev.bottom, w["bottom"])
                continue
        segs.append(Segment(w["text"], w["x0"], w["x1"], w["top"], w["bottom"]))
    return segs


def page_lines(page, page_number: int) -> list[Line]:
    words = page.extract_words(
        x_tolerance=1.5,
        y_tolerance=2,
        keep_blank_chars=False,
        use_text_flow=False,
    )
    out: list[Line] = []
    for group in _group_lines(words):
        segs = _segments(group)
        if not segs:
            continue
        out.append(
            Line(
                page=page_number,
                top=min(s.top for s in segs),
                bottom=max(s.bottom for s in segs),
                segments=segs,
            )
        )
    return out


def document_lines(pdf) -> Iterable[Line]:
    for i, page in enumerate(pdf.pages, start=1):
        yield from page_lines(page, i)
