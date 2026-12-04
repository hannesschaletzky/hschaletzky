import { useId, useRef } from "react";
import { useLang, type Lang } from "~/i18n";

// anonymised architecture diagrams for the selected work on the cloud page,
// drawn as inline SVG so they stay sharp, light and translatable

type Text = { de: string; en: string };

export type Diagram = {
  title: Text;
  sub: Text;
  viewBox: string;
  frames: { x: number; y: number; w: number; h: number; label: Text }[];
  nodes: {
    x: number;
    y: number;
    w: number;
    h: number;
    title: Text;
    // "\n" breaks the line
    text?: Text;
    tone?: "highlight" | "external";
  }[];
  edges: {
    points: [number, number][];
    label?: { x: number; y: number; text: Text; onFrame?: boolean };
    dashed?: boolean;
  }[];
};

const xurrent = (x: number, y: number): Diagram["nodes"][number] => ({
  x,
  y,
  w: 150,
  h: 70,
  title: { de: "Xurrent", en: "Xurrent" },
  text: { de: "beim Kunden", en: "at the customer" },
  tone: "external",
});

const aws: Text = {
  de: "AWS Frankfurt und Hetzner Nürnberg",
  en: "AWS Frankfurt and Hetzner Nuremberg",
};

const backend: Text = {
  de: "Hetzner · prüft Anfragen",
  en: "Hetzner · checks requests",
};

const secrets: Text = {
  de: "verschlüsselt je Mandant",
  en: "encrypted per tenant",
};

const writesBack: Text = {
  de: "schreibt Ergebnis zurück",
  en: "writes the result back",
};

export const diagrams = {
  platform: {
    title: {
      de: "Mandantenfähige Integrationsplattform",
      en: "Multi-tenant integration platform",
    },
    sub: {
      de: "Backend und Engine auf Hetzner, Integrations-Jobs, Daten und Secrets auf AWS, Anbindung an die Microsoft Cloud des Kunden.",
      en: "Backend and engine on Hetzner, integration jobs, data and secrets on AWS, connected to the customer's Microsoft cloud.",
    },
    viewBox: "30 130 1140 730",
    frames: [
      { x: 250, y: 300, w: 900, h: 540, label: aws },
      {
        x: 640,
        y: 150,
        w: 510,
        h: 120,
        label: {
          de: "Microsoft Cloud des Kunden",
          en: "Customer's Microsoft cloud",
        },
      },
    ],
    nodes: [
      xurrent(50, 520),
      {
        x: 290,
        y: 690,
        w: 210,
        h: 80,
        title: { de: "Backend", en: "Backend" },
        text: backend,
      },
      {
        x: 590,
        y: 690,
        w: 220,
        h: 80,
        title: { de: "Engine", en: "Engine" },
        text: {
          de: "Hetzner · startet Jobs",
          en: "Hetzner · starts jobs",
        },
      },
      {
        x: 890,
        y: 690,
        w: 220,
        h: 80,
        title: { de: "Integration", en: "Integration" },
        text: {
          de: "Docker-Job auf AWS Fargate",
          en: "Docker job on AWS Fargate",
        },
        tone: "highlight",
      },
      {
        x: 290,
        y: 380,
        w: 210,
        h: 76,
        title: { de: "DynamoDB", en: "DynamoDB" },
        text: {
          de: "Lizenzen, Status, Protokolle",
          en: "licences, status, logs",
        },
      },
      {
        x: 590,
        y: 380,
        w: 220,
        h: 76,
        title: { de: "Secrets Manager", en: "Secrets Manager" },
        text: secrets,
      },
      {
        x: 670,
        y: 190,
        w: 210,
        h: 64,
        title: { de: "Entra ID", en: "Entra ID" },
        text: { de: "über Graph API", en: "via Graph API" },
      },
      {
        x: 925,
        y: 190,
        w: 210,
        h: 64,
        title: { de: "Exchange Online", en: "Exchange Online" },
        text: { de: "über PowerShell", en: "via PowerShell" },
      },
    ],
    edges: [
      {
        points: [
          [200, 555],
          [240, 555],
          [240, 730],
          [290, 730],
        ],
        label: {
          x: 240,
          y: 645,
          text: { de: "Anfrage", en: "request" },
          onFrame: true,
        },
      },
      {
        points: [
          [500, 730],
          [590, 730],
        ],
      },
      {
        points: [
          [810, 730],
          [890, 730],
        ],
        label: {
          x: 850,
          y: 755,
          text: { de: "startet", en: "starts" },
          onFrame: true,
        },
      },
      {
        points: [
          [890, 705],
          [850, 705],
          [850, 600],
          [760, 600],
          [760, 456],
        ],
        label: {
          x: 760,
          y: 530,
          text: { de: "holt Secret", en: "fetches secret" },
          onFrame: true,
        },
      },
      {
        points: [
          [1030, 690],
          [1030, 254],
        ],
        label: {
          x: 1030,
          y: 470,
          text: { de: "Runbook · PowerShell", en: "runbook · PowerShell" },
          onFrame: true,
        },
      },
      {
        points: [
          [900, 690],
          [900, 285],
          [840, 285],
          [840, 254],
        ],
        label: {
          x: 900,
          y: 520,
          text: { de: "Graph API", en: "Graph API" },
          onFrame: true,
        },
      },
      {
        points: [
          [395, 690],
          [395, 456],
        ],
        dashed: true,
        label: {
          x: 395,
          y: 600,
          text: { de: "Status", en: "status" },
          onFrame: true,
        },
      },
      {
        points: [
          [650, 690],
          [650, 610],
          [460, 610],
          [460, 456],
        ],
        dashed: true,
      },
      {
        points: [
          [1000, 770],
          [1000, 810],
          [125, 810],
          [125, 590],
        ],
        label: { x: 560, y: 810, text: writesBack, onFrame: true },
      },
    ],
  },
  bridge: {
    title: {
      de: "Hybrid-Cloud-Bridge zu On‑Prem-Systemen", // non-breaking hyphen
      en: "Hybrid cloud bridge to on-premise systems",
    },
    sub: {
      de: "Prozesslogik läuft direkt beim Kunden, nur ausgehendes HTTPS, Aufträge und Ergebnisse asynchron über SQS und S3.",
      en: "Process logic runs inside the customer's environment, outbound HTTPS only, jobs and results asynchronously via SQS and S3.",
    },
    viewBox: "30 130 1140 730",
    frames: [
      {
        x: 250,
        y: 150,
        w: 900,
        h: 250,
        label: {
          de: "Rechenzentrum des Kunden (On-Prem)",
          en: "Customer data centre (on-premise)",
        },
      },
      { x: 250, y: 470, w: 900, h: 370, label: aws },
    ],
    nodes: [
      xurrent(50, 640),
      {
        x: 700,
        y: 220,
        w: 280,
        h: 100,
        title: { de: "Mid-Server", en: "Mid server" },
        text: {
          de: "Docker · nur ausgehendes HTTPS\nführt Skripte lokal aus",
          en: "Docker · outbound HTTPS only\nruns scripts locally",
        },
        tone: "highlight",
      },
      {
        x: 300,
        y: 200,
        w: 200,
        h: 60,
        title: { de: "Active Directory", en: "Active Directory" },
      },
      {
        x: 300,
        y: 290,
        w: 200,
        h: 60,
        title: { de: "Datenbanken", en: "Databases" },
        text: { de: "MS SQL, PostgreSQL", en: "MS SQL, PostgreSQL" },
      },
      {
        x: 290,
        y: 700,
        w: 210,
        h: 80,
        title: { de: "Backend", en: "Backend" },
        text: backend,
      },
      {
        x: 590,
        y: 700,
        w: 220,
        h: 80,
        title: { de: "Engine", en: "Engine" },
        text: {
          de: "Hetzner · ordnet Prozess zu",
          en: "Hetzner · assigns the process",
        },
      },
      {
        x: 590,
        y: 540,
        w: 220,
        h: 70,
        title: { de: "Secrets Manager", en: "Secrets Manager" },
        text: secrets,
      },
      {
        x: 890,
        y: 560,
        w: 220,
        h: 90,
        title: { de: "SQS & S3", en: "SQS & S3" },
        text: {
          de: "Aufträge und Ergebnisse\nasynchron und entkoppelt",
          en: "jobs and results\nasync and decoupled",
        },
      },
    ],
    edges: [
      {
        points: [
          [200, 675],
          [240, 675],
          [240, 740],
          [290, 740],
        ],
        label: {
          x: 240,
          y: 708,
          text: { de: "Anfrage", en: "request" },
          onFrame: true,
        },
      },
      {
        points: [
          [500, 740],
          [590, 740],
        ],
      },
      {
        points: [
          [700, 700],
          [700, 610],
        ],
        label: {
          x: 700,
          y: 655,
          text: { de: "Secret", en: "secret" },
          onFrame: true,
        },
      },
      {
        points: [
          [810, 725],
          [850, 725],
          [850, 605],
          [890, 605],
        ],
        label: {
          x: 850,
          y: 665,
          text: { de: "1 Auftrag", en: "1 job" },
          onFrame: true,
        },
      },
      {
        points: [
          [900, 560],
          [900, 320],
        ],
        label: {
          x: 840,
          y: 450,
          text: { de: "2 holt Auftrag", en: "2 fetches job" },
        },
      },
      {
        points: [
          [700, 230],
          [500, 230],
        ],
        label: {
          x: 600,
          y: 230,
          text: { de: "PowerShell", en: "PowerShell" },
          onFrame: true,
        },
      },
      {
        points: [
          [700, 305],
          [500, 305],
        ],
        label: {
          x: 600,
          y: 305,
          text: { de: "SQL", en: "SQL" },
          onFrame: true,
        },
      },
      {
        points: [
          [960, 320],
          [960, 560],
        ],
        label: { x: 1015, y: 450, text: { de: "3 Ergebnis", en: "3 result" } },
      },
      {
        points: [
          [1050, 650],
          [1050, 800],
          [760, 800],
          [760, 780],
        ],
        label: {
          x: 900,
          y: 800,
          text: { de: "4 liest Ergebnis", en: "4 reads result" },
          onFrame: true,
        },
      },
      {
        points: [
          [620, 780],
          [620, 820],
          [125, 820],
          [125, 710],
        ],
        label: { x: 330, y: 820, text: writesBack, onFrame: true },
      },
    ],
  },
  assets: {
    title: {
      de: "Beispiel: Asset-Management",
      en: "Example: asset management",
    },
    sub: {
      de: "Geräte aus drei Quellsystemen werden automatisch vereinheitlicht, abgeglichen und in Xurrent importiert.",
      en: "Devices from three source systems are unified, matched and imported into Xurrent automatically.",
    },
    viewBox: "40 130 1130 630",
    frames: [
      {
        x: 60,
        y: 150,
        w: 330,
        h: 420,
        label: { de: "Quellsysteme", en: "Source systems" },
      },
      {
        x: 460,
        y: 150,
        w: 420,
        h: 590,
        label: { de: "Middleware auf AWS", en: "Middleware on AWS" },
      },
    ],
    nodes: [
      {
        x: 90,
        y: 200,
        w: 270,
        h: 80,
        title: { de: "Client-Management", en: "Client management" },
        text: {
          de: "Clients, Monitore · MS SQL",
          en: "clients, monitors · MS SQL",
        },
        tone: "external",
      },
      {
        x: 90,
        y: 320,
        w: 270,
        h: 80,
        title: { de: "Lagerverwaltung", en: "Warehouse management" },
        text: {
          de: "Geräte, Modelle, Standorte · PostgreSQL",
          en: "devices, models, locations · PostgreSQL",
        },
        tone: "external",
      },
      {
        x: 90,
        y: 440,
        w: 270,
        h: 80,
        title: {
          de: "Mobile Device Management",
          en: "Mobile device management",
        },
        text: {
          de: "Smartphones, Tablets · REST API",
          en: "smartphones, tablets · REST API",
        },
        tone: "external",
      },
      {
        x: 500,
        y: 200,
        w: 340,
        h: 70,
        title: { de: "1 · Daten holen", en: "1 · Collect" },
        text: {
          de: "über Mid-Server beim Kunden und REST",
          en: "via the mid server on site and REST",
        },
      },
      {
        x: 500,
        y: 310,
        w: 340,
        h: 70,
        title: { de: "2 · Vereinheitlichen", en: "2 · Normalise" },
        text: {
          de: "Felder, Kategorien, Hersteller, Modelle",
          en: "fields, categories, manufacturers, models",
        },
      },
      {
        x: 500,
        y: 420,
        w: 340,
        h: 70,
        title: { de: "3 · Abgleichen", en: "3 · Match" },
        text: {
          de: "Seriennummern, Duplikate, letzte Änderung",
          en: "serial numbers, duplicates, last change",
        },
      },
      {
        x: 500,
        y: 530,
        w: 340,
        h: 70,
        title: { de: "4 · Import", en: "4 · Import" },
        text: {
          de: "nur Änderungen, getrennt nach Gerätetyp",
          en: "changes only, split by device type",
        },
        tone: "highlight",
      },
      {
        x: 500,
        y: 640,
        w: 340,
        h: 70,
        title: { de: "5 · Ergebnisbericht", en: "5 · Report" },
        text: {
          de: "was neu, geändert oder fehlerhaft ist",
          en: "what is new, changed or failed",
        },
      },
      {
        x: 960,
        y: 420,
        w: 190,
        h: 90,
        title: { de: "Xurrent", en: "Xurrent" },
        text: {
          de: "Produkte, Kategorien,\nKonfigurationselemente",
          en: "products, categories,\nconfiguration items",
        },
        tone: "external",
      },
    ],
    edges: [
      {
        points: [
          [360, 240],
          [500, 240],
        ],
      },
      {
        points: [
          [360, 360],
          [425, 360],
          [425, 240],
          [500, 240],
        ],
      },
      {
        points: [
          [360, 480],
          [425, 480],
          [425, 240],
          [500, 240],
        ],
      },
      {
        points: [
          [670, 270],
          [670, 310],
        ],
      },
      {
        points: [
          [670, 380],
          [670, 420],
        ],
      },
      {
        points: [
          [670, 490],
          [670, 530],
        ],
      },
      {
        points: [
          [670, 600],
          [670, 640],
        ],
      },
      {
        points: [
          [840, 565],
          [1000, 565],
          [1000, 510],
        ],
        label: {
          x: 920,
          y: 565,
          text: { de: "Import", en: "import" },
          onFrame: true,
        },
      },
      {
        points: [
          [960, 455],
          [840, 455],
        ],
        dashed: true,
        label: { x: 900, y: 438, text: { de: "Bestand", en: "current data" } },
      },
      {
        points: [
          [840, 675],
          [1055, 675],
          [1055, 510],
        ],
        label: { x: 960, y: 675, text: { de: "Bericht", en: "report" } },
      },
    ],
  },
  // public: drawn from the open-source UseID repos (Paula flow, ADR 0008 and 0011)
  bundesident: {
    title: {
      de: "BundesIdent: Ausweisen mit dem Smartphone",
      en: "BundesIdent: identifying with a smartphone",
    },
    sub: {
      de: "Online-Dienste binden ein Widget ein, die App liest den Personalausweis per NFC. Das Backend vermittelt zum eID-Server und speichert dabei keine Ausweisdaten.",
      en: "Online services embed a widget, the app reads the ID card via NFC. The backend mediates to the eID server and never stores any identity data.",
    },
    viewBox: "20 130 1120 610",
    frames: [
      {
        x: 250,
        y: 290,
        w: 560,
        h: 380,
        label: { de: "DigitalService", en: "DigitalService" },
      },
    ],
    nodes: [
      {
        x: 40,
        y: 150,
        w: 200,
        h: 70,
        title: { de: "Nutzer", en: "User" },
        text: { de: "im mobilen Browser", en: "in the mobile browser" },
        tone: "external",
      },
      {
        x: 460,
        y: 150,
        w: 260,
        h: 80,
        title: { de: "Online-Dienst", en: "Online service" },
        text: {
          de: "einer Behörde oder Firma\nbindet das Widget ein",
          en: "of an authority or company\nembeds the widget",
        },
        tone: "external",
      },
      {
        x: 280,
        y: 330,
        w: 220,
        h: 76,
        title: { de: "Web-Widget", en: "Web widget" },
        text: {
          de: "als iframe im Online-Dienst",
          en: "as an iframe in the service",
        },
      },
      {
        x: 560,
        y: 330,
        w: 220,
        h: 90,
        title: { de: "UseID-Backend", en: "UseID backend" },
        text: {
          de: "Kotlin, Spring Boot\nspeichert keine Ausweisdaten",
          en: "Kotlin, Spring Boot\nstores no identity data",
        },
        tone: "highlight",
      },
      {
        x: 280,
        y: 540,
        w: 220,
        h: 90,
        title: { de: "BundesIdent-App", en: "BundesIdent app" },
        text: {
          de: "iOS und Android\nliest den Ausweis",
          en: "iOS and Android\nreads the ID card",
        },
      },
      {
        x: 560,
        y: 540,
        w: 220,
        h: 76,
        title: { de: "PostgreSQL", en: "PostgreSQL" },
        text: { de: "nur Sitzungsdaten", en: "session data only" },
      },
      {
        x: 40,
        y: 550,
        w: 180,
        h: 70,
        title: { de: "Personalausweis", en: "ID card" },
        text: { de: "mit NFC-Chip", en: "with NFC chip" },
        tone: "external",
      },
      {
        x: 880,
        y: 430,
        w: 240,
        h: 90,
        title: { de: "eID-Server", en: "eID server" },
        text: {
          de: "D-Trust\nentschlüsselt die Ausweisdaten",
          en: "D-Trust\ndecrypts the identity data",
        },
        tone: "external",
      },
    ],
    edges: [
      {
        points: [
          [240, 185],
          [460, 185],
        ],
        label: { x: 350, y: 162, text: { de: "HTTPS", en: "HTTPS" } },
      },
      {
        points: [
          [480, 230],
          [480, 330],
        ],
        label: {
          x: 480,
          y: 262,
          text: { de: "bindet ein", en: "embeds" },
          onFrame: true,
        },
      },
      {
        points: [
          [670, 230],
          [670, 330],
        ],
        label: {
          x: 670,
          y: 262,
          text: {
            de: "startet Ablauf, holt Ergebnis",
            en: "starts flow, fetches result",
          },
          onFrame: true,
        },
      },
      {
        points: [
          [390, 406],
          [390, 540],
        ],
        dashed: true,
        label: {
          x: 390,
          y: 473,
          text: { de: "Deep Link", en: "deep link" },
          onFrame: true,
        },
      },
      {
        points: [
          [500, 560],
          [530, 560],
          [530, 375],
          [560, 375],
        ],
        label: {
          x: 530,
          y: 470,
          text: { de: "holt tcToken", en: "fetches tcToken" },
          onFrame: true,
        },
      },
      {
        points: [
          [670, 420],
          [670, 540],
        ],
      },
      {
        points: [
          [220, 585],
          [280, 585],
        ],
        label: { x: 250, y: 562, text: { de: "NFC", en: "NFC" } },
      },
      {
        points: [
          [780, 375],
          [1000, 375],
          [1000, 430],
        ],
        label: { x: 890, y: 375, text: { de: "SOAP", en: "SOAP" } },
      },
      {
        points: [
          [390, 630],
          [390, 710],
          [1000, 710],
          [1000, 520],
        ],
        label: {
          x: 700,
          y: 710,
          text: {
            de: "verschlüsselte Ausweisdaten",
            en: "encrypted identity data",
          },
        },
      },
    ],
  },
  // tilde ventures, approved 04.12.2026
  vorsorge: {
    title: {
      de: "Eigene AWS-Umgebung für eine Vorsorge-Plattform",
      en: "Own AWS environment for a care directive platform",
    },
    sub: {
      de: "Next.js-App mit Staging und Produktion, komplett als Code mit OpenTofu. Deployments laufen über GitHub Actions ohne gespeicherte Zugangsschlüssel.",
      en: "Next.js app with staging and production, fully defined as code with OpenTofu. Deployments run through GitHub Actions without stored access keys.",
    },
    viewBox: "30 130 1140 710",
    frames: [
      {
        x: 250,
        y: 270,
        w: 900,
        h: 550,
        label: {
          de: "AWS · eu-central-1 (Frankfurt)",
          en: "AWS · eu-central-1 (Frankfurt)",
        },
      },
      {
        x: 280,
        y: 310,
        w: 560,
        h: 480,
        label: {
          de: "VPC · öffentliche und private Subnetze",
          en: "VPC · public and private subnets",
        },
      },
    ],
    nodes: [
      {
        x: 50,
        y: 360,
        w: 160,
        h: 70,
        title: { de: "Nutzer", en: "Users" },
        text: { de: "im Browser", en: "in the browser" },
        tone: "external",
      },
      {
        x: 40,
        y: 150,
        w: 220,
        h: 80,
        title: { de: "Externe Dienste", en: "External services" },
        text: {
          de: "Stripe, Google-Anmeldung,\nE-Mail (SMTP)",
          en: "Stripe, Google sign-in,\nemail (SMTP)",
        },
        tone: "external",
      },
      {
        x: 480,
        y: 150,
        w: 440,
        h: 80,
        title: { de: "GitHub Actions", en: "GitHub Actions" },
        text: {
          de: "Build, Migration, Deploy, OpenTofu plan & apply\nZugriff per OIDC, ohne gespeicherte Schlüssel",
          en: "build, migration, deploy, OpenTofu plan & apply\naccess via OIDC, no stored keys",
        },
        tone: "external",
      },
      {
        x: 310,
        y: 360,
        w: 240,
        h: 76,
        title: { de: "Load Balancer", en: "Load balancer" },
        text: {
          de: "HTTPS mit ACM-Zertifikat",
          en: "HTTPS with ACM certificate",
        },
      },
      {
        x: 580,
        y: 360,
        w: 230,
        h: 76,
        title: { de: "NAT Gateway", en: "NAT gateway" },
        text: { de: "nur ausgehender Verkehr", en: "outbound traffic only" },
      },
      {
        x: 310,
        y: 490,
        w: 240,
        h: 90,
        title: { de: "Next.js-App", en: "Next.js app" },
        text: {
          de: "ECS Fargate\nAuto-Scaling nach Last",
          en: "ECS Fargate\nauto-scaling by load",
        },
        tone: "highlight",
      },
      {
        x: 580,
        y: 490,
        w: 230,
        h: 90,
        title: { de: "Migrator", en: "Migrator" },
        text: {
          de: "Datenbank-Migrationen\nvor jedem Deploy",
          en: "database migrations\nbefore every deploy",
        },
      },
      {
        x: 430,
        y: 670,
        w: 260,
        h: 90,
        title: { de: "PostgreSQL (RDS)", en: "PostgreSQL (RDS)" },
        text: {
          de: "Multi-AZ, KMS-verschlüsselt\nprivates Subnetz",
          en: "multi-AZ, KMS-encrypted\nprivate subnet",
        },
      },
      {
        x: 870,
        y: 320,
        w: 250,
        h: 70,
        title: { de: "ECR", en: "ECR" },
        text: { de: "Container-Images", en: "container images" },
      },
      {
        x: 870,
        y: 420,
        w: 250,
        h: 76,
        title: { de: "Secrets Manager", en: "Secrets Manager" },
        text: {
          de: "Datenbank, Stripe, Google, E-Mail",
          en: "database, Stripe, Google, email",
        },
      },
      {
        x: 870,
        y: 530,
        w: 250,
        h: 90,
        title: { de: "Nächtlicher Cleanup", en: "Nightly cleanup" },
        text: {
          de: "EventBridge Scheduler\nund Lambda",
          en: "EventBridge Scheduler\nand Lambda",
        },
      },
      {
        x: 870,
        y: 670,
        w: 250,
        h: 76,
        title: { de: "CloudWatch", en: "CloudWatch" },
        text: {
          de: "Logs aller Container und Tasks",
          en: "logs of all containers and tasks",
        },
      },
    ],
    edges: [
      {
        points: [
          [210, 395],
          [310, 395],
        ],
        label: { x: 260, y: 372, text: { de: "HTTPS", en: "HTTPS" } },
      },
      {
        points: [
          [430, 436],
          [430, 490],
        ],
      },
      {
        points: [
          [490, 580],
          [490, 670],
        ],
        label: {
          x: 490,
          y: 625,
          text: { de: "Daten", en: "data" },
          onFrame: true,
        },
      },
      {
        points: [
          [640, 580],
          [640, 670],
        ],
        label: {
          x: 640,
          y: 625,
          text: { de: "Schema", en: "schema" },
          onFrame: true,
        },
      },
      {
        points: [
          [530, 490],
          [530, 463],
          [640, 463],
          [640, 436],
        ],
        label: {
          x: 585,
          y: 463,
          text: { de: "ausgehend", en: "outbound" },
          onFrame: true,
        },
      },
      {
        points: [
          [695, 360],
          [695, 250],
          [150, 250],
          [150, 230],
        ],
        label: {
          x: 400,
          y: 250,
          text: { de: "Zahlung, Login, E-Mail", en: "payment, login, email" },
        },
      },
      {
        points: [
          [920, 190],
          [995, 190],
          [995, 320],
        ],
        label: { x: 995, y: 250, text: { de: "Images", en: "images" } },
      },
      {
        points: [
          [870, 458],
          [840, 458],
          [840, 535],
          [810, 535],
        ],
        label: {
          x: 840,
          y: 497,
          text: { de: "Secrets", en: "secrets" },
          onFrame: true,
        },
      },
      {
        points: [
          [870, 600],
          [850, 600],
          [850, 805],
          [360, 805],
          [360, 580],
        ],
        label: {
          x: 600,
          y: 805,
          text: { de: "nachts um 3 Uhr", en: "nightly at 3 am" },
          onFrame: true,
        },
      },
    ],
  },
} satisfies Record<string, Diagram>;

const colors = {
  page: "#15233a",
  frame: "#1a2a44",
  border: "#34496b",
  node: "#1f3150",
  external: "#26395a",
  highlight: "#1b3a46",
  teal: "#3fb8a0",
  muted: "#9fb0c6",
};

function DiagramSvg({ diagram, lang }: { diagram: Diagram; lang: Lang }) {
  // own marker id per diagram: a marker inside a closed dialog does not render
  const arrow = useId();
  return (
    <svg
      viewBox={diagram.viewBox}
      role="img"
      aria-label={diagram.title[lang]}
      className="h-auto w-full min-w-[880px]"
    >
      <defs>
        <marker
          id={arrow}
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0 0L10 5L0 10z" fill={colors.teal} />
        </marker>
      </defs>
      {diagram.frames.map((frame) => (
        <g key={frame.label.en}>
          <rect
            x={frame.x}
            y={frame.y}
            width={frame.w}
            height={frame.h}
            rx={16}
            fill={colors.frame}
            stroke={colors.border}
            strokeWidth={1.5}
          />
          <text
            x={frame.x + 16}
            y={frame.y + 26}
            fill="#8fa0b8"
            fontSize={15}
            fontWeight={700}
            letterSpacing="0.12em"
          >
            {frame.label[lang].toUpperCase()}
          </text>
        </g>
      ))}
      {diagram.edges.map((edge, i) => (
        <path
          key={i}
          d={"M " + edge.points.map((p) => p.join(" ")).join(" L ")}
          fill="none"
          stroke={colors.teal}
          strokeWidth={2}
          strokeDasharray={edge.dashed ? "6 5" : undefined}
          markerEnd={`url(#${arrow})`}
        />
      ))}
      {diagram.nodes.map((node) => {
        const lines = node.text?.[lang].split("\n") ?? [];
        // title and text lines centred together in the box
        const top = node.y + node.h / 2 - (lines.length * 17) / 2 + 6;
        return (
          <g key={node.title.en}>
            <rect
              x={node.x}
              y={node.y}
              width={node.w}
              height={node.h}
              rx={10}
              fill={
                node.tone === "highlight"
                  ? colors.highlight
                  : node.tone === "external"
                    ? colors.external
                    : colors.node
              }
              stroke={node.tone === "highlight" ? colors.teal : colors.border}
              strokeWidth={1.5}
            />
            <text
              x={node.x + node.w / 2}
              y={top}
              textAnchor="middle"
              fill="#fff"
              fontSize={17}
              fontWeight={700}
            >
              {node.title[lang]}
            </text>
            {lines.map((line, j) => (
              <text
                key={line}
                x={node.x + node.w / 2}
                y={top + 21 + j * 17}
                textAnchor="middle"
                fill="#b4c0d0"
                fontSize={13.5}
              >
                {line}
              </text>
            ))}
          </g>
        );
      })}
      {diagram.edges.map((edge, i) => {
        if (!edge.label) return null;
        const label = edge.label.text[lang];
        const width = label.length * 7 + 12;
        return (
          <g key={i}>
            <rect
              x={edge.label.x - width / 2}
              y={edge.label.y - 11}
              width={width}
              height={22}
              rx={4}
              fill={edge.label.onFrame ? colors.frame : colors.page}
            />
            <text
              x={edge.label.x}
              y={edge.label.y + 5}
              textAnchor="middle"
              fill={colors.muted}
              fontSize={13.5}
            >
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// a small link that opens the diagram in a dialog
export default function ArchitectureLink({
  diagram,
  label,
  className = "text-left font-semibold text-accent-text hover:text-accent-text-hover",
}: {
  diagram: Diagram;
  label: string;
  className?: string;
}) {
  const lang = useLang();
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className={className}
      >
        {label} →
      </button>
      {/* Esc closes the dialog natively, the click only adds closing by the backdrop */}
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */}
      <dialog
        ref={dialog}
        // a click on the backdrop closes the dialog
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
        className="m-auto w-[min(72rem,calc(100vw-2rem))] max-w-none rounded-3xl border border-line/10 bg-page p-0 text-ink backdrop:bg-black/70"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-heading">
                {diagram.title[lang]}
              </h3>
              <p className="mt-2 max-w-3xl leading-relaxed">
                {diagram.sub[lang]}
              </p>
            </div>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label={lang === "de" ? "Schließen" : "Close"}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line/20 text-xl leading-none text-heading transition hover:border-white"
            >
              ×
            </button>
          </div>
          {/* wide diagram: on phones it scrolls sideways */}
          <p className="mt-4 text-sm text-accent-text md:hidden">
            {lang === "de"
              ? "Zum Ansehen seitlich wischen →"
              : "Swipe sideways to see it all →"}
          </p>
          <div className="mt-6 overflow-x-auto">
            <DiagramSvg diagram={diagram} lang={lang} />
          </div>
          <p className="mt-4 text-sm text-ink-muted">
            {lang === "de"
              ? "Vereinfacht und anonymisiert, ohne Kundendaten."
              : "Simplified and anonymised, without customer data."}
          </p>
        </div>
      </dialog>
    </>
  );
}
