#!/usr/bin/env python3
"""Génère le dossier de partenariat White Nebula Esport au format A4.

Source modifiable : les textes, couleurs et positions sont définis ci-dessous.
Dépendance : Python 3 standard uniquement.
"""
from __future__ import annotations

import random
from pathlib import Path

W, H = 595.28, 841.89  # A4 en points
OUT = Path(__file__).resolve().parent / "White_Nebula_Dossier_Partenariat.pdf"

BLACK = 0.0
DARK = 0.10
GRAY = 0.38
MID = 0.58
LIGHT = 0.88
PALE = 0.95
WHITE = 1.0

# Largeurs Helvetica pour un retour à la ligne et un centrage fiables.
WIDTHS = {
    " ": 278, "!": 278, '"': 355, "#": 556, "$": 556, "%": 889,
    "&": 667, "'": 222, "(": 333, ")": 333, "*": 389, "+": 584,
    ",": 278, "-": 333, ".": 278, "/": 278, ":": 278, ";": 278,
    "<": 584, "=": 584, ">": 584, "?": 556, "@": 1015,
    "A": 667, "B": 667, "C": 722, "D": 722, "E": 667, "F": 611,
    "G": 778, "H": 722, "I": 278, "J": 500, "K": 667, "L": 556,
    "M": 833, "N": 722, "O": 778, "P": 667, "Q": 778, "R": 722,
    "S": 667, "T": 611, "U": 722, "V": 667, "W": 944, "X": 667,
    "Y": 667, "Z": 611, "[": 278, "\\": 278, "]": 278, "_": 556,
    "a": 556, "b": 556, "c": 500, "d": 556, "e": 556, "f": 278,
    "g": 556, "h": 556, "i": 222, "j": 222, "k": 500, "l": 222,
    "m": 833, "n": 556, "o": 556, "p": 556, "q": 556, "r": 333,
    "s": 500, "t": 278, "u": 556, "v": 500, "w": 722, "x": 500,
    "y": 500, "z": 500, "{": 334, "|": 260, "}": 334, "€": 556,
}
for _digit in "0123456789":
    WIDTHS[_digit] = 556


def char_width(char: str) -> int:
    if char in WIDTHS:
        return WIDTHS[char]
    return WIDTHS.get(char.lower(), 556)


def text_width(text: str, size: float, bold: bool = False) -> float:
    units = sum(char_width(c) for c in text)
    if bold:
        units *= 1.04
    return units * size / 1000


def pdf_text(text: str) -> str:
    raw = text.encode("cp1252", "replace")
    out = []
    for value in raw:
        if value in (40, 41, 92):
            out.append("\\" + chr(value))
        elif 32 <= value <= 126:
            out.append(chr(value))
        else:
            out.append(f"\\{value:03o}")
    return "".join(out)


def wrap_text(text: str, size: float, width: float, bold: bool = False) -> list[str]:
    lines: list[str] = []
    for paragraph in text.split("\n"):
        if not paragraph:
            lines.append("")
            continue
        current = ""
        for word in paragraph.split():
            candidate = word if not current else current + " " + word
            if text_width(candidate, size, bold) <= width or not current:
                current = candidate
            else:
                lines.append(current)
                current = word
        if current:
            lines.append(current)
    return lines


class Page:
    def __init__(self, background: float = WHITE):
        self.commands: list[str] = []
        if background != WHITE:
            self.rect(0, 0, W, H, background)

    def rect(self, x: float, top: float, width: float, height: float, fill: float,
             stroke: float | None = None, line_width: float = 1) -> None:
        y = H - top - height
        self.commands.append(f"{fill} g {x:.2f} {y:.2f} {width:.2f} {height:.2f} re f")
        if stroke is not None:
            self.commands.append(
                f"{stroke} G {line_width:.2f} w {x:.2f} {y:.2f} {width:.2f} {height:.2f} re S"
            )

    def round_rect(self, x: float, top: float, width: float, height: float,
                   radius: float, fill: float, stroke: float | None = None,
                   line_width: float = 1) -> None:
        y = H - top - height
        r = min(radius, width / 2, height / 2)
        k = 0.5522848
        commands = [
            f"{x + r:.2f} {y:.2f} m",
            f"{x + width - r:.2f} {y:.2f} l",
            f"{x + width - r + k * r:.2f} {y:.2f} {x + width:.2f} {y + r - k * r:.2f} {x + width:.2f} {y + r:.2f} c",
            f"{x + width:.2f} {y + height - r:.2f} l",
            f"{x + width:.2f} {y + height - r + k * r:.2f} {x + width - r + k * r:.2f} {y + height:.2f} {x + width - r:.2f} {y + height:.2f} c",
            f"{x + r:.2f} {y + height:.2f} l",
            f"{x + r - k * r:.2f} {y + height:.2f} {x:.2f} {y + height - r + k * r:.2f} {x:.2f} {y + height - r:.2f} c",
            f"{x:.2f} {y + r:.2f} l",
            f"{x:.2f} {y + r - k * r:.2f} {x + r - k * r:.2f} {y:.2f} {x + r:.2f} {y:.2f} c",
            "h",
        ]
        self.commands.append(f"{fill} g " + " ".join(commands) + " f")
        if stroke is not None:
            self.commands.append(f"{stroke} G {line_width:.2f} w " + " ".join(commands) + " S")

    def ellipse(self, cx: float, top_cy: float, rx: float, ry: float, fill: float) -> None:
        cy = H - top_cy
        k = 0.5522848
        commands = [
            f"{cx + rx:.2f} {cy:.2f} m",
            f"{cx + rx:.2f} {cy + k * ry:.2f} {cx + k * rx:.2f} {cy + ry:.2f} {cx:.2f} {cy + ry:.2f} c",
            f"{cx - k * rx:.2f} {cy + ry:.2f} {cx - rx:.2f} {cy + k * ry:.2f} {cx - rx:.2f} {cy:.2f} c",
            f"{cx - rx:.2f} {cy - k * ry:.2f} {cx - k * rx:.2f} {cy - ry:.2f} {cx:.2f} {cy - ry:.2f} c",
            f"{cx + k * rx:.2f} {cy - ry:.2f} {cx + rx:.2f} {cy - k * ry:.2f} {cx + rx:.2f} {cy:.2f} c",
            "h",
        ]
        self.commands.append(f"{fill} g " + " ".join(commands) + " f")

    def line(self, x1: float, top1: float, x2: float, top2: float,
             color: float = LIGHT, width: float = 1) -> None:
        self.commands.append(
            f"{color} G {width:.2f} w {x1:.2f} {H - top1:.2f} m {x2:.2f} {H - top2:.2f} l S"
        )

    def text(self, x: float, top: float, text: str, size: float = 10,
             font: str = "F1", color: float = BLACK) -> None:
        self.commands.append(
            f"BT {color} g /{font} {size:.2f} Tf 1 0 0 1 {x:.2f} {H - top - size:.2f} Tm ({pdf_text(text)}) Tj ET"
        )

    def centered(self, cx: float, top: float, text: str, size: float = 10,
                 font: str = "F1", color: float = BLACK) -> None:
        width = text_width(text, size, font == "F2")
        self.text(cx - width / 2, top, text, size, font, color)

    def right(self, right_x: float, top: float, text: str, size: float = 10,
              font: str = "F1", color: float = BLACK) -> None:
        width = text_width(text, size, font == "F2")
        self.text(right_x - width, top, text, size, font, color)

    def paragraph(self, x: float, top: float, text: str, width: float,
                  size: float = 10, leading: float = 14, font: str = "F1",
                  color: float = BLACK) -> float:
        lines = wrap_text(text, size, width, font == "F2")
        for index, line in enumerate(lines):
            self.text(x, top + index * leading, line, size, font, color)
        return top + len(lines) * leading

    def bullet_list(self, x: float, top: float, items: list[str], width: float,
                    size: float = 10, leading: float = 14, color: float = BLACK,
                    bullet_color: float = BLACK) -> float:
        current = top
        for item in items:
            lines = wrap_text(item, size, width - 18, False)
            self.ellipse(x + 3, current + 6, 2.2, 2.2, bullet_color)
            for index, line in enumerate(lines):
                self.text(x + 18, current + index * leading, line, size, "F1", color)
            current += len(lines) * leading + 7
        return current

    def stream(self) -> bytes:
        return ("\n".join(self.commands) + "\n").encode("ascii")


def header(page: Page, section: str, title: str, subtitle: str, number: int) -> None:
    page.rect(0, 0, W, 8, BLACK)
    page.text(42, 28, "WHITE NEBULA ESPORT", 8, "F2", BLACK)
    page.right(553, 28, "DOSSIER DE PARTENARIAT", 8, "F1", GRAY)
    page.text(42, 66, f"{number:02d}", 10, "F2", MID)
    page.text(42, 88, title, 25, "F2", BLACK)
    page.paragraph(42, 124, subtitle, 500, 10, 14, "F1", GRAY)
    page.line(42, 154, 553, 154, LIGHT, 1)


def footer(page: Page, number: int, dark: bool = False) -> None:
    color = LIGHT if dark else MID
    line_color = DARK if dark else LIGHT
    page.line(42, 798, 553, 798, line_color, 0.8)
    page.text(42, 812, "WHITE NEBULA ESPORT — DOCUMENT À PERSONNALISER", 7.5, "F1", color)
    page.right(553, 812, f"{number:02d} / 07", 7.5, "F2", color)


def card_title(page: Page, x: float, top: float, title: str, width: float) -> None:
    page.paragraph(x, top, title, width, 11, 14, "F2", BLACK)


def cover() -> Page:
    page = Page(BLACK)
    rng = random.Random(19)
    for _ in range(85):
        x = rng.uniform(20, W - 20)
        top = rng.uniform(20, H - 60)
        radius = rng.choice([0.6, 0.8, 1.0, 1.3, 1.7])
        shade = rng.choice([0.45, 0.65, 0.8, 1.0])
        page.ellipse(x, top, radius, radius, shade)
    page.ellipse(475, 210, 150, 82, 0.10)
    page.ellipse(475, 210, 105, 55, 0.14)
    page.ellipse(120, 650, 180, 95, 0.08)

    page.round_rect(42, 62, 150, 58, 8, BLACK, WHITE, 1.2)
    page.centered(117, 84, "[LOGO WHITE NEBULA]", 8, "F2", WHITE)

    page.text(42, 260, "WHITE NEBULA ESPORT", 29, "F2", WHITE)
    page.text(42, 315, "DOSSIER DE PARTENARIAT", 18, "F1", LIGHT)
    page.line(42, 356, 180, 356, WHITE, 2)
    page.paragraph(
        42, 382,
        "Bâtissons ensemble une nouvelle génération esportive.",
        450, 14, 20, "F3", WHITE,
    )
    page.text(42, 690, "BRAWL STARS  •  COMMUNAUTÉ  •  COMPÉTITION", 9, "F2", LIGHT)
    page.paragraph(
        42, 720,
        "Document de présentation à compléter avec le logo et les coordonnées avant envoi.",
        450, 9, 13, "F1", MID,
    )
    footer(page, 1, dark=True)
    return page


def presentation() -> Page:
    page = Page()
    header(page, "présentation", "Présentation",
           "Une structure communautaire Brawl Stars en cours de structuration.", 2)

    figures = [("30", "joueurs"), ("50", "joueurs et staff"), ("500", "communauté totale")]
    for index, (value, label) in enumerate(figures):
        x = 42 + index * 174
        page.round_rect(x, 176, 160, 82, 8, PALE)
        page.centered(x + 80, 194, value, 23, "F2", BLACK)
        page.centered(x + 80, 228, label, 9, "F1", GRAY)
    page.paragraph(
        42, 268,
        "Estimations communiquées par l’équipe. La communauté totale ne correspond pas à une audience active mesurée.",
        511, 8.5, 12, "F3", GRAY,
    )

    page.text(42, 316, "NOTRE HISTOIRE ET NOS ACTIVITÉS", 10, "F2", BLACK)
    page.paragraph(
        42, 340,
        "White Nebula Esport est une structure esportive communautaire évoluant sur Brawl Stars. Le collectif rassemble des joueurs, du staff et des membres de la communauté autour de la pratique en équipe, de l’entraide et de l’animation.",
        245, 10, 14, "F1", DARK,
    )
    page.bullet_list(42, 438, [
        "Serveur Discord",
        "Site internet",
        "Boutique",
        "Chaîne WhatsApp",
    ], 245, 10, 14)

    page.line(307, 316, 307, 566, LIGHT, 1)
    page.text(329, 316, "IDENTITÉ ET AMBITIONS", 10, "F2", BLACK)
    page.paragraph(
        329, 340,
        "Noir et blanc, univers espace et nébuleuses : une identité esportive, moderne et épurée. White Nebula souhaite se professionnaliser progressivement.",
        224, 10, 14, "F1", DARK,
    )
    page.bullet_list(329, 438, [
        "Développer l’équipe compétitive",
        "Améliorer l’encadrement",
        "Renforcer la communication",
        "Développer les partenariats",
    ], 224, 10, 14)

    page.round_rect(42, 606, 511, 142, 8, BLACK)
    page.text(62, 628, "STRUCTURATION EN COURS", 10, "F2", WHITE)
    page.paragraph(
        62, 654,
        "White Nebula prépare actuellement sa structuration sous forme d’association loi 1901. La future association sera à but non lucratif. Les informations de présentation seront vérifiées avant tout accord de partenariat.",
        470, 10, 15, "F1", WHITE,
    )
    footer(page, 2)
    return page


def project() -> Page:
    page = Page()
    header(page, "projet", "Notre projet",
           "Développer le sport, la communauté et l’organisation.", 3)
    cards = [
        ("Équipe compétitive", "Développer une équipe structurée, avec un encadrement et des objectifs progressifs."),
        ("Encadrement des joueurs", "Mieux accompagner la pratique, la progression et le travail en équipe."),
        ("Communication", "Renforcer l’identité visuelle, les supports et la visibilité du collectif."),
        ("Tournois et animations", "Organiser des événements sportifs et communautaires, dans le respect des règles applicables."),
        ("Partenariats", "Construire des collaborations durables avec des entreprises et des marques."),
        ("Organisation", "Structurer les rôles, les processus et la gouvernance dans le cadre de la future association."),
    ]
    for index, (title, body) in enumerate(cards):
        column = index % 2
        row = index // 2
        x = 42 + column * 264
        top = 178 + row * 166
        page.round_rect(x, top, 247, 148, 8, PALE)
        page.text(x + 18, top + 20, f"{index + 1:02d}", 9, "F2", MID)
        card_title(page, x + 18, top + 46, title, 211)
        page.paragraph(x + 18, top + 76, body, 211, 9.5, 13, "F1", DARK)
    page.round_rect(42, 690, 511, 66, 8, BLACK)
    page.centered(297.5, 712, "PROJET NON LUCRATIF — ASSOCIATION LOI 1901 EN PRÉPARATION", 9, "F2", WHITE)
    footer(page, 3)
    return page


def why_partner() -> Page:
    page = Page()
    header(page, "partenariat", "Pourquoi devenir partenaire ?",
           "Une visibilité réelle, proportionnée à votre soutien.", 4)

    page.round_rect(42, 178, 247, 400, 8, PALE)
    page.text(62, 202, "POUR VOTRE ENTREPRISE", 10, "F2", BLACK)
    page.bullet_list(62, 238, [
        "Associer votre marque à une structure esportive locale en développement.",
        "Bénéficier de contreparties adaptées au soutien financier, matériel ou en services.",
        "Soutenir des activités compétitives, communautaires et de communication.",
        "Personnaliser la proposition selon vos objectifs et vos moyens.",
    ], 207, 10, 14)

    page.round_rect(306, 178, 247, 400, 8, PALE)
    page.text(326, 202, "CE QUE WHITE NEBULA PEUT PROPOSER", 10, "F2", BLACK)
    page.bullet_list(326, 238, [
        "Logo sur le site internet pour les formules concernées.",
        "Présence sur certains supports de communication.",
        "Publications de remerciement ou dédiées au partenaire.",
        "Mise en avant sur Discord et les réseaux sociaux.",
        "Association à certains événements ou tournois.",
    ], 207, 10, 14)

    page.round_rect(42, 614, 511, 134, 8, BLACK)
    page.text(62, 636, "UN ENGAGEMENT TRANSPARENT", 10, "F2", WHITE)
    page.paragraph(
        62, 662,
        "Aucune audience, impression ou performance commerciale n’est garantie. Les contreparties seront précisées dans un accord écrit et resteront proportionnées au soutien apporté.",
        470, 10, 15, "F1", WHITE,
    )
    footer(page, 4)
    return page


def needs() -> Page:
    page = Page()
    header(page, "besoins", "Nos besoins",
           "Des soutiens financiers, matériels et en services.", 5)

    page.round_rect(42, 178, 247, 252, 8, PALE)
    page.text(62, 202, "A. SOUTIEN FINANCIER", 10, "F2", BLACK)
    page.bullet_list(62, 238, [
        "Développement de la structure",
        "Frais d’organisation",
        "Équipements et projets",
        "Communication et identité visuelle",
        "Activités compétitives",
    ], 207, 10, 14)

    page.round_rect(306, 178, 247, 252, 8, PALE)
    page.text(326, 202, "B. SOUTIEN MATÉRIEL", 10, "F2", BLACK)
    page.bullet_list(326, 238, [
        "Matériel informatique et gaming",
        "Accessoires et périphériques",
        "Lots pour les tournois",
        "Maillots et équipements",
        "Prestations de services et réductions",
    ], 207, 10, 14)

    page.text(42, 464, "EXEMPLES D’UTILISATION", 10, "F2", BLACK)
    rows = [
        ("Structuration", "Encadrement, outils de gestion et communication."),
        ("Compétition", "Préparation et participation aux activités sportives."),
        ("Communauté", "Tournois, lots et animations."),
        ("Partenariat", "Matériel ou prestations mis à disposition selon accord."),
    ]
    top = 490
    page.rect(42, top, 511, 30, BLACK)
    page.text(54, top + 9, "BESOIN", 8.5, "F2", WHITE)
    page.text(202, top + 9, "EXEMPLE D’UTILISATION", 8.5, "F2", WHITE)
    top += 30
    for index, (label, example) in enumerate(rows):
        fill = PALE if index % 2 == 0 else WHITE
        page.rect(42, top, 511, 48, fill, LIGHT, 0.5)
        page.paragraph(54, top + 14, label, 138, 9, 12, "F2", BLACK)
        page.paragraph(202, top + 14, example, 339, 9, 12, "F1", DARK)
        top += 48
    page.paragraph(
        42, 724,
        "Les biens et services seront utilisés dans le cadre du projet et valorisés selon les modalités convenues.",
        511, 8.5, 12, "F3", GRAY,
    )
    footer(page, 5)
    return page


def formulas() -> Page:
    page = Page()
    header(page, "formules", "Nos formules de partenariat",
           "Des bases indicatives, personnalisables selon vos besoins.", 6)

    x_formula, x_amount, x_benefits = 42, 202, 342
    top = 178
    page.rect(x_formula, top, 511, 34, BLACK)
    page.text(x_formula + 12, top + 11, "FORMULE", 8.5, "F2", WHITE)
    page.text(x_amount + 12, top + 11, "CONTRIBUTION", 8.5, "F2", WHITE)
    page.text(x_benefits + 12, top + 11, "CONTREPARTIES", 8.5, "F2", WHITE)
    top += 34

    rows = [
        (
            "Partenaire\nSoutien",
            "50 à 100 €\nou équivalent matériel",
            "Remerciement public ; présence sur un support numérique adapté.",
        ),
        (
            "Partenaire\nOfficiel",
            "100 à 250 €\nou équivalent matériel",
            "Logo sur le site ; mise en avant sur Discord ; publication de remerciement.",
        ),
        (
            "Partenaire\nMajeur",
            "À partir de 250 €\nou apport matériel significatif",
            "Visibilité renforcée ; publication dédiée ; association à certaines opérations ou événements.",
        ),
    ]
    for index, (formula, amount, benefits) in enumerate(rows):
        fill = PALE if index % 2 == 0 else WHITE
        page.rect(x_formula, top, 511, 116, fill, LIGHT, 0.5)
        page.paragraph(x_formula + 12, top + 22, formula, 148, 11, 15, "F2", BLACK)
        page.paragraph(x_amount + 12, top + 22, amount, 128, 9.5, 14, "F2", BLACK)
        page.paragraph(x_benefits + 12, top + 22, benefits, 157, 9.5, 14, "F1", DARK)
        top += 116

    page.round_rect(42, 596, 511, 152, 8, BLACK)
    page.text(62, 618, "DES PROPOSITIONS SUR MESURE", 10, "F2", WHITE)
    page.paragraph(
        62, 646,
        "Ces montants sont des bases de discussion. Les offres et les contreparties peuvent être personnalisées selon le soutien financier, matériel ou en services apporté. Aucun volume d’audience n’est garanti.",
        470, 10, 15, "F1", WHITE,
    )
    footer(page, 6)
    return page


def contact() -> Page:
    page = Page()
    header(page, "contact", "Contact",
           "Échangeons sur un partenariat adapté à White Nebula et à votre entreprise.", 7)

    page.round_rect(42, 178, 511, 142, 8, BLACK)
    page.text(62, 202, "TRAVAILLONS ENSEMBLE", 12, "F2", WHITE)
    page.paragraph(
        62, 232,
        "Nous vous proposons un premier échange pour préciser vos objectifs, nos besoins et les contreparties possibles.",
        470, 10.5, 15, "F1", WHITE,
    )

    page.text(42, 354, "COORDONNÉES À COMPLÉTER", 10, "F2", BLACK)
    fields = [
        ("[ADRESSE E-MAIL]", 42, 388),
        ("[SITE INTERNET]", 306, 388),
        ("[DISCORD]", 42, 442),
        ("[RÉSEAUX SOCIAUX]", 306, 442),
        ("[NOM DU RESPONSABLE PARTENARIATS]", 42, 496),
    ]
    for label, x, top in fields:
        width = 247 if x == 42 else 247
        if label.startswith("[NOM"):
            width = 511
        page.round_rect(x, top, width, 38, 6, PALE, LIGHT, 0.6)
        page.text(x + 12, top + 13, label, 8.5, "F1", GRAY)

    page.text(42, 574, "PROCHAINES ÉTAPES", 10, "F2", BLACK)
    steps = [("01", "Échange"), ("02", "Proposition personnalisée"), ("03", "Accord écrit")]
    for index, (number, label) in enumerate(steps):
        x = 42 + index * 174
        page.ellipse(x + 14, 616, 14, 14, BLACK)
        page.centered(x + 14, 609, number, 8, "F2", WHITE)
        page.paragraph(x + 38, 606, label, 126, 9.5, 13, "F2", BLACK)

    page.paragraph(
        42, 686,
        "White Nebula Esport prépare sa structuration en association loi 1901. Les chiffres présentés sont des estimations communiquées par l’équipe. Ce dossier ne constitue pas un engagement contractuel.",
        511, 8.5, 12, "F3", GRAY,
    )
    footer(page, 7)
    return page


def build_pdf(pages: list[Page], path: Path) -> None:
    objects: list[bytes | None] = []

    def reserve() -> int:
        objects.append(None)
        return len(objects)

    def add(data: bytes) -> int:
        objects.append(data)
        return len(objects)

    catalog = reserve()
    pages_root = reserve()
    font_regular = add(b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>")
    font_bold = add(b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>")
    font_italic = add(b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>")

    page_numbers = []
    for page in pages:
        stream = page.stream()
        content = add(b"<< /Length " + str(len(stream)).encode() + b" >>\nstream\n" + stream + b"endstream")
        page_number = add(
            f"<< /Type /Page /Parent {pages_root} 0 R /MediaBox [0 0 {W:.2f} {H:.2f}] "
            f"/Resources << /Font << /F1 {font_regular} 0 R /F2 {font_bold} 0 R /F3 {font_italic} 0 R >> >> "
            f"/Contents {content} 0 R >>".encode("ascii")
        )
        page_numbers.append(page_number)

    kids = " ".join(f"{number} 0 R" for number in page_numbers)
    objects[pages_root - 1] = f"<< /Type /Pages /Count {len(page_numbers)} /Kids [{kids}] >>".encode("ascii")
    objects[catalog - 1] = f"<< /Type /Catalog /Pages {pages_root} 0 R >>".encode("ascii")

    output = bytearray(b"%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
    offsets = [0]
    for number, data in enumerate(objects, start=1):
        if data is None:
            raise RuntimeError(f"Objet PDF non initialisé : {number}")
        offsets.append(len(output))
        output.extend(f"{number} 0 obj\n".encode("ascii"))
        output.extend(data)
        output.extend(b"\nendobj\n")
    xref = len(output)
    output.extend(f"xref\n0 {len(objects) + 1}\n".encode("ascii"))
    output.extend(b"0000000000 65535 f \n")
    for offset in offsets[1:]:
        output.extend(f"{offset:010d} 00000 n \n".encode("ascii"))
    output.extend(
        f"trailer\n<< /Size {len(objects) + 1} /Root {catalog} 0 R >>\nstartxref\n{xref}\n%%EOF\n".encode("ascii")
    )
    path.write_bytes(bytes(output))


def main() -> None:
    pages = [cover(), presentation(), project(), why_partner(), needs(), formulas(), contact()]
    build_pdf(pages, OUT)
    print(OUT)


if __name__ == "__main__":
    main()
