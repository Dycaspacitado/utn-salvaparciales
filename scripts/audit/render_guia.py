# Renderiza páginas de una guía en PDF (escaneada, sin capa de texto) a PNG para leerlas como imagen.
# Uso: python scripts/audit/render_guia.py [pdf] [carpeta_salida] [dpi] [paginas, ej. 41-43]
# Por defecto: guía de Dinámica -> auditorias/guia_dinamica/ (ignorada por git), 110 dpi, todas las páginas.
import sys, os, fitz

pdf = sys.argv[1] if len(sys.argv) > 1 else r"C:\Users\User\Desktop\Pagina web fisica UTN\Guias sin resolver\BF1AP4 2007 - DinamProblemPtoMaterial.pdf"
out = sys.argv[2] if len(sys.argv) > 2 else os.path.join("auditorias", "guia_dinamica")
dpi = int(sys.argv[3]) if len(sys.argv) > 3 else 110
doc = fitz.open(pdf)
if len(sys.argv) > 4:
    a, _, b = sys.argv[4].partition("-")
    pages = range(int(a), int(b or a) + 1)
else:
    pages = range(1, doc.page_count + 1)
os.makedirs(out, exist_ok=True)
for p in pages:
    doc[p - 1].get_pixmap(dpi=dpi).save(os.path.join(out, f"p{p:02d}.png"))
print(f"{len(pages)} páginas -> {out}")
