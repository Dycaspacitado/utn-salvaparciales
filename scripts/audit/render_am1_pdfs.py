#!/usr/bin/env python3
"""Renderiza a PNG todas las páginas de los 5 PDFs oficiales de Análisis Matemático I.

Uso:
    python scripts/audit/render_am1_pdfs.py
    python scripts/audit/render_am1_pdfs.py --dpi 150 --only resumen1,resumen2
    python scripts/audit/render_am1_pdfs.py --only parte2 --pages 12-15
"""

import argparse
import os
import sys
import pymupdf

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
SRC_DIR = os.path.join(ROOT_DIR, "Analisis Matematico 1")
OUT_BASE = os.path.join(ROOT_DIR, "auditorias")

PDF_TARGETS = {
    "resumen1": (
        "AM I - Resumen 1er parcial.pdf",
        "guia_am1_resumen1",
    ),
    "resumen2": (
        "AMI - Resumen 2do parcial.pdf",
        "guia_am1_resumen2",
    ),
    "utnianos": (
        "AM-I_UTNIANOS_PDF.pdf",
        "guia_am1_utnianos",
    ),
    "parte1": (
        "Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf",
        "guia_am1_parte1",
    ),
    "parte2": (
        "Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf",
        "guia_am1_parte2",
    ),
}


def parse_pages(spec: str | None, page_count: int) -> range:
    if not spec:
        return range(1, page_count + 1)
    start_s, sep, end_s = spec.partition("-")
    start = max(1, int(start_s))
    end = min(page_count, int(end_s or start_s) if sep else start)
    if start > end:
        raise ValueError(f"Rango de páginas inválido: {spec} (total={page_count})")
    return range(start, end + 1)


def render_target(key: str, dpi: int, pages_spec: str | None) -> int:
    pdf_name, out_folder = PDF_TARGETS[key]
    pdf_path = os.path.join(SRC_DIR, pdf_name)
    out_dir = os.path.join(OUT_BASE, out_folder)
    if not os.path.isfile(pdf_path):
        print(f"[ERROR] No existe: {pdf_path}", file=sys.stderr)
        return 0

    os.makedirs(out_dir, exist_ok=True)
    with pymupdf.open(pdf_path) as doc:
        width = 3 if doc.page_count >= 100 else 2
        pages = parse_pages(pages_spec, doc.page_count)
        for p in pages:
            pix = doc[p - 1].get_pixmap(dpi=dpi, alpha=False)
            out_path = os.path.join(out_dir, f"p{p:0{width}d}.png")
            pix.save(out_path)
        print(f"[{key}] {len(pages)}/{doc.page_count} páginas @ {dpi} dpi -> {out_dir}")
        return len(pages)


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Renderiza PDFs de Análisis Matemático I a PNG."
    )
    parser.add_argument("--dpi", type=int, default=150, help="Resolución DPI (default: 150)")
    parser.add_argument(
        "--only",
        type=str,
        default=",".join(PDF_TARGETS.keys()),
        help=f"Claves separadas por coma: {', '.join(PDF_TARGETS.keys())}",
    )
    parser.add_argument(
        "--pages",
        type=str,
        default=None,
        help="Rango de páginas 1-indexado (ej. 12-15)",
    )
    args = parser.parse_args()

    keys = [k.strip() for k in args.only.split(",") if k.strip()]
    unknown = [k for k in keys if k not in PDF_TARGETS]
    if unknown:
        print(f"[ERROR] Claves desconocidas: {unknown}", file=sys.stderr)
        return 1

    total = 0
    for key in keys:
        total += render_target(key, args.dpi, args.pages)
    print(f"Total renderizado: {total} páginas PNG.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
