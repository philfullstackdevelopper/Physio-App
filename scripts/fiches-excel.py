"""Version Excel du tableau de suivi d'exercices (FR et EN).

Usage : python -X utf8 scripts/fiches-excel.py   (demande openpyxl)
Même tableau que le PDF (scripts/fiches-imprimables.mjs), avec le total par exercice
et la douleur moyenne calculés tout seuls. Aucun contenu clinique.
"""
from openpyxl import Workbook
from openpyxl.formatting.rule import CellIsRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter as col
from openpyxl.worksheet.datavalidation import DataValidation

T = {
    "fr": dict(
        file="suivi-exercices-imprimer", tab="Suivi", title="Mes exercices, jour par jour",
        ids=["Prénom", "Je commence le", "Prochain rendez-vous"],
        note="Mettez « x » le jour où l'exercice est fait, « - » les jours sans exercice. Douleur : une note de 0 à 10, une fois par jour, après la séance.",
        ex="Exercice", dose="Dose", week="Semaine", days="LMMJVSD", done="Fait", pain="Douleur (0 à 10)", avg="Moyenne",
        err="Mettez x (fait), - (jour sans exercice) ou laissez vide.", errp="Une note entière de 0 à 10.",
        free="Fiche gratuite, à copier librement · easyphysio.fr"),
    "en": dict(
        file="printable-exercise-log", tab="Log", title="My exercises, day by day",
        ids=["Name", "Start date", "Next appointment"],
        note="Type \"x\" on days the exercise is done and \"-\" on days off. Pain: one score from 0 to 10, once a day, after the session.",
        ex="Exercise", dose="Dose", week="Week", days="MTWTFSS", done="Done", pain="Pain (0 to 10)", avg="Average",
        err="Type x (done), - (day off) or leave empty.", errp="A whole number from 0 to 10.",
        free="Free sheet, copy it as you like · easyphysio.fr"),
}

BLUE, PALE, INK = "2563EB", "EFF6FF", "1E3A8A"
thin, thick = Side(style="thin", color="CBD5E1"), Side(style="medium", color=BLUE)
center = Alignment(horizontal="center", vertical="center")
left = Alignment(horizontal="left", vertical="center", wrap_text=True)
FIRST, LAST, TOTAL = 3, 30, 31  # colonnes des 28 jours, puis le total
HEAD, ROWS = 5, 7
START, PAIN = HEAD + 2, HEAD + 2 + ROWS

for t in T.values():
    wb = Workbook()
    ws = wb.active
    ws.title = t["tab"]
    ws.sheet_view.showGridLines = False
    wb.properties.title, wb.properties.creator = t["title"], "EasyPhysio"

    ws["A1"] = t["title"]
    ws["A1"].font = Font(size=18, bold=True, color=INK)
    ws.row_dimensions[1].height = 30
    # Identité : libellé puis cellules à remplir, soulignées.
    for label, a, b, c in zip(t["ids"], (1, 9, 20), (2, 14, 25), (7, 18, 30)):
        ws.cell(2, a, label).font = Font(color="475569")
        ws.merge_cells(start_row=2, end_row=2, start_column=b, end_column=c)
        for i in range(b, c + 1):
            ws.cell(2, i).border = Border(bottom=thin)
    ws.row_dimensions[2].height = 24
    ws["A3"] = t["note"]
    ws["A3"].font = Font(size=10, color="475569")
    ws.row_dimensions[3].height = 22

    def cell(r, c, v=None, head=False, align=center):
        x = ws.cell(r, c, v)
        x.alignment = align
        x.border = Border(left=thick if FIRST <= c <= TOTAL and (c - FIRST) % 7 == 0 else thin, right=thin, top=thin, bottom=thin)
        if head:
            x.fill, x.font = PatternFill("solid", fgColor=PALE), Font(bold=True, color=INK)

    for r in (HEAD, HEAD + 1):
        for c in range(1, TOTAL + 1):
            cell(r, c, head=True)
    ws.cell(HEAD, 1).value, ws.cell(HEAD, 2).value, ws.cell(HEAD, TOTAL).value = t["ex"], t["dose"], t["done"]
    for c in (1, 2, TOTAL):
        ws.merge_cells(start_row=HEAD, end_row=HEAD + 1, start_column=c, end_column=c)
    for w in range(4):
        c = FIRST + 7 * w
        ws.cell(HEAD, c).value = f"{t['week']} {w + 1}"
        ws.merge_cells(start_row=HEAD, end_row=HEAD, start_column=c, end_column=c + 6)
        for d in range(7):
            ws.cell(HEAD + 1, c + d).value = t["days"][d]

    a, z = col(FIRST), col(LAST)
    for r in range(START, PAIN):
        ws.row_dimensions[r].height = 34
        cell(r, 1, align=left)
        cell(r, 2, align=left)
        for c in range(FIRST, LAST + 1):
            cell(r, c)
        cell(r, TOTAL, f'=IF(A{r}="","",COUNTIF({a}{r}:{z}{r},"x"))', head=True)
    ws.row_dimensions[PAIN].height = 34
    for c in range(1, TOTAL + 1):
        cell(PAIN, c, head=c < FIRST or c == TOTAL)
    ws.cell(PAIN, 1).value = t["pain"]
    ws.merge_cells(start_row=PAIN, end_row=PAIN, start_column=1, end_column=2)
    ws.cell(PAIN, TOTAL).value = f'=IF(COUNT({a}{PAIN}:{z}{PAIN})=0,"",ROUND(AVERAGE({a}{PAIN}:{z}{PAIN}),1))'
    ws.cell(PAIN + 1, TOTAL, t["avg"]).font = Font(size=8, color="475569")
    ws.cell(PAIN + 1, TOTAL).alignment = center
    ws.cell(PAIN + 2, 1, t["free"]).font = Font(size=9, color="64748B")

    days = f"{a}{START}:{z}{PAIN - 1}"
    dv = DataValidation(type="list", formula1='"x,-"', allow_blank=True, showErrorMessage=True, error=t["err"], errorTitle="EasyPhysio")
    dp = DataValidation(type="whole", operator="between", formula1="0", formula2="10", allow_blank=True, showErrorMessage=True, error=t["errp"], errorTitle="EasyPhysio")
    dv.add(days)
    dp.add(f"{a}{PAIN}:{z}{PAIN}")
    ws.add_data_validation(dv)
    ws.add_data_validation(dp)
    ws.conditional_formatting.add(days, CellIsRule(operator="equal", formula=['"x"'], fill=PatternFill("solid", bgColor="DBEAFE"), font=Font(bold=True, color=INK)))

    ws.column_dimensions["A"].width, ws.column_dimensions["B"].width = 30, 15
    for c in range(FIRST, LAST + 1):
        ws.column_dimensions[col(c)].width = 3.9
    ws.column_dimensions[col(TOTAL)].width = 9
    ws.freeze_panes = ws.cell(START, FIRST)

    ws.print_area = f"A1:{col(TOTAL)}{PAIN + 2}"
    ws.page_setup.orientation, ws.page_setup.paperSize = "landscape", ws.PAPERSIZE_A4
    ws.page_setup.fitToWidth = ws.page_setup.fitToHeight = 1
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.page_margins.left = ws.page_margins.right = ws.page_margins.top = ws.page_margins.bottom = 0.4
    ws.print_options.horizontalCentered = True
    wb.calculation.fullCalcOnLoad = True
    wb.save(f"public/telechargements/{t['file']}.xlsx")
    print(t["file"])
