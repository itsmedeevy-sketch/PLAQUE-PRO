#!/usr/bin/env python3
"""Exporte les ventes CONFIRMÉES vers un CSV d'import hors ligne Meta (téléphone haché SHA-256).

Usage : python3 export_meta_offline.py suivi-commandes.csv > meta-purchases.csv
Seuls les statuts « commande_confirmee » et « livre » sont exportés. Aucun numéro en clair n'est écrit.
"""
import csv, hashlib, re, sys
from datetime import datetime, timezone

CONFIRMED = {"commande_confirmee", "livre"}
PRICES = {"plates": 283, "support": 370, "custom": 405}  # contrôle de cohérence, jamais de modification


def norm_phone(raw: str) -> str:
    digits = re.sub(r"\D", "", raw or "")
    if digits.startswith("00"):
        digits = digits[2:]
    if digits.startswith("0") and len(digits) == 10:   # 06XXXXXXXX -> 212 6XXXXXXXX
        digits = "212" + digits[1:]
    return digits


def sha256(s: str) -> str:
    return hashlib.sha256(s.encode()).hexdigest()


def main(path: str) -> int:
    out = csv.writer(sys.stdout, lineterminator="\n")
    out.writerow(["event_name", "event_time", "value", "currency", "phone", "order_id"])
    n = 0
    with open(path, newline="", encoding="utf-8") as f:
        for i, row in enumerate(csv.DictReader(f), start=2):
            if (row.get("statut") or "").strip() not in CONFIRMED:
                continue
            phone = norm_phone(row.get("telephone", ""))
            if len(phone) < 11:
                print(f"ligne {i} ignorée : téléphone invalide", file=sys.stderr); continue
            if (row.get("nom_ou_pseudo") or "").upper().startswith("EXEMPLE"):
                print(f"ligne {i} ignorée : ligne d'exemple", file=sys.stderr); continue
            offre, value = (row.get("offre") or "").strip(), int(float(row.get("montant_dh") or 0))
            if offre in PRICES and value != PRICES[offre]:
                print(f"ligne {i} : montant {value} différent du tarif {PRICES[offre]} ({offre}) — à vérifier", file=sys.stderr)
            when = datetime.fromisoformat((row.get("date_confirmation") or row["date"]).strip()).replace(tzinfo=timezone.utc)
            out.writerow(["Purchase", int(when.timestamp()), value, "MAD", sha256(phone), f"PP-{when:%Y%m%d}-{i}"])
            n += 1
    print(f"{n} vente(s) exportée(s)", file=sys.stderr)
    return 0


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    sys.exit(main(sys.argv[1]))
