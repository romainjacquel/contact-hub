import * as Print from "expo-print";
import * as MailComposer from "expo-mail-composer";
import * as Sharing from "expo-sharing";
import type { WizardValues } from "./wizardTypes";

const euro = (n: number) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(n);

function escapeHtml(s: string) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function buildEventHtml(values: WizardValues) {
  const subtotal = values.djArtistFee + values.staffSecurity + values.marketingMedia;
  const contingency = (subtotal * values.contingencyPct) / 100;
  const total = subtotal + contingency;

  const dealLabel =
    values.dealType === "tickets"
      ? "Tickets & Door Sales"
      : values.dealType === "bar_share"
      ? "Bar Share"
      : "Guaranteed / Flat Fee";

  return `
  <html>
    <head>
      <meta charset="utf-8" />
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial; padding: 24px; }
        h1 { margin: 0 0 8px 0; }
        .muted { color: #666; margin-bottom: 18px; }
        .card { border: 1px solid #e5e7eb; border-radius: 12px; padding: 16px; margin-bottom: 14px; }
        .row { display: flex; justify-content: space-between; margin: 6px 0; }
        .label { font-weight: 700; }
        .total { font-size: 18px; font-weight: 900; }
        hr { border: none; border-top: 1px solid #e5e7eb; margin: 12px 0; }
      </style>
    </head>
    <body>
      <h1>Résumé de l'événement</h1>
      <div class="muted">Généré depuis Contact Hub</div>

      <div class="card">
        <div class="row"><div class="label">Lieu</div><div>${escapeHtml(values.venue)}</div></div>
        <div class="row"><div class="label">Nom</div><div>${escapeHtml(values.eventName || "-")}</div></div>
        <div class="row"><div class="label">Date</div><div>${escapeHtml(values.date)}</div></div>
        <div class="row"><div class="label">Capacité</div><div>${values.capacity} invités</div></div>
      </div>

      <div class="card">
        <div class="row"><div class="label">Deal</div><div>${escapeHtml(dealLabel)}</div></div>
      </div>

      <div class="card">
        <div class="row"><div class="label">DJ / Artist Fee</div><div>${euro(values.djArtistFee)}</div></div>
        <div class="row"><div class="label">Staff / Security</div><div>${euro(values.staffSecurity)}</div></div>
        <div class="row"><div class="label">Marketing / Media</div><div>${euro(values.marketingMedia)}</div></div>
        <div class="row"><div class="label">Contingency (${values.contingencyPct}%)</div><div>${euro(contingency)}</div></div>
        <hr />
        <div class="row total"><div>Total</div><div>${euro(total)}</div></div>
      </div>
    </body>
  </html>
  `;
}

/**
 * Génère un PDF et ouvre l'app Mail avec le PDF en pièce jointe.
 * - `to` peut être vide: l’utilisateur saisit l’adresse.
 * - Fallback: si Mail indispo, on ouvre le share sheet.
 */
export async function createPdfAndEmail(values: WizardValues, to?: string) {
  // 1) PDF
  const html = buildEventHtml(values);
  const { uri } = await Print.printToFileAsync({
    html,
    // base64: false (par défaut)
  });

  // 2) Email avec pièce jointe
  const isMailAvailable = await MailComposer.isAvailableAsync();
  if (isMailAvailable) {
    await MailComposer.composeAsync({
      recipients: to ? [to] : undefined,
      subject: `Résumé événement - ${values.eventName || values.venue || "Event"}`,
      body: "Bonjour,\n\nVeuillez trouver ci-joint le PDF récapitulatif.\n\nCordialement,",
      attachments: [uri],
      isHtml: false,
    });
    return uri;
  }

  // 3) Fallback partage (Drive, Gmail, etc.)
  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(uri, {
      mimeType: "application/pdf",
      dialogTitle: "Partager le PDF",
      UTI: "com.adobe.pdf",
    });
  }

  return uri;
}
