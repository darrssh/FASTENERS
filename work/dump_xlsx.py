import openpyxl, json

wb = openpyxl.load_workbook(r"C:\Users\kbdar\Downloads\Website LIST 04-12-2026 (1).xlsx", data_only=True)
ws = wb.active
rows = list(ws.iter_rows(values_only=True))
header = [str(h).strip() if h is not None else "" for h in rows[0]]
print("HEADER:", header)
print("rows", len(rows))
for r in rows[1:]:
    vals = ["" if v is None else str(v).strip() for v in r]
    print(" | ".join(vals))
