import type { Lang } from "@/i18n/config";

/**
 * Leftover shared copy. The home page sections now carry their own text;
 * this keeps only the first nav label, the scroll hint and the mock texts
 * used by the product page and the header pictures.
 */
export const homeText = {
  "en": {
    "panels": {
      "nav": [
        "home"
      ],
      "scroll": "scroll"
    },
    "flagship": {
      "mock": {
        "title": "hms.your-hospital.in",
        "patients": "Patients today",
        "beds": "Bed occupancy",
        "revenue": "Today's revenue",
        "queue": "Live OPD queue",
        "online": "Cloud",
        "offline": "Clinic server",
        "syncing": "auto-sync",
        "rows": [
          [
            "Anita Rao",
            "Cardiology",
            "A-12"
          ],
          [
            "Rahul Deshmukh",
            "Ortho",
            "B-07"
          ],
          [
            "Meera Joshi",
            "Paediatrics",
            "C-03"
          ],
          [
            "Sanjay Patil",
            "General",
            "A-13"
          ]
        ],
        "week": "Revenue this week"
      }
    },
    "services": {
      "mock": {
        "chatIn": "Hi! 1 Special thali and 2 butter naan, please 🙏",
        "chatOut": "Order received ✅ Ready in 20 minutes.",
        "sales": "Sales this week",
        "review": "Amazing food and quick service!"
      }
    }
  },
  "de": {
    "panels": {
      "nav": [
        "Start"
      ],
      "scroll": "scrollen"
    },
    "flagship": {
      "mock": {
        "title": "hms.ihre-klinik.de",
        "patients": "Patienten heute",
        "beds": "Bettenauslastung",
        "revenue": "Umsatz heute",
        "queue": "Live-Warteschlange",
        "online": "Cloud",
        "offline": "Klinik-Server",
        "syncing": "Auto-Sync",
        "rows": [
          [
            "Anita Rao",
            "Kardiologie",
            "A-12"
          ],
          [
            "Rahul Deshmukh",
            "Orthopädie",
            "B-07"
          ],
          [
            "Meera Joshi",
            "Pädiatrie",
            "C-03"
          ],
          [
            "Sanjay Patil",
            "Allgemein",
            "A-13"
          ]
        ],
        "week": "Umsatz diese Woche"
      }
    },
    "services": {
      "mock": {
        "chatIn": "Hallo! Einen Tisch für 4 heute um 20 Uhr, bitte.",
        "chatOut": "Gebucht ✅ Wir freuen uns auf Sie!",
        "sales": "Umsatz diese Woche",
        "review": "Tolles Essen und schneller Service!"
      }
    }
  }
} satisfies Record<Lang, unknown>;
