import QRCode from 'qrcode';
import { QrGeneratorOptions, VCardDetails, QrTabType } from './types';

// Escapes characters that have special meaning in vCard 3.0 property values.
function escapeVCard(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/([;,])/g, '\\$1');
}

/** Builds the text to encode for the active tab, or '' when there is nothing to encode yet. */
export function getFormattedQrText(
  activeTab: QrTabType,
  url: string,
  text: string,
  vCard: VCardDetails
): string {
  switch (activeTab) {
    case 'url':
      return url.trim();
    case 'text':
      return text;
    case 'vcard': {
      if (!Object.values(vCard).some((v) => v.trim())) return '';
      const parts = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `N:${escapeVCard(vCard.lastName)};${escapeVCard(vCard.firstName)};;;`,
        `FN:${escapeVCard(`${vCard.firstName} ${vCard.lastName}`.trim())}`,
        vCard.company ? `ORG:${escapeVCard(vCard.company)}` : '',
        vCard.phone ? `TEL;TYPE=WORK,VOICE:${escapeVCard(vCard.phone)}` : '',
        vCard.email ? `EMAIL:${escapeVCard(vCard.email)}` : '',
        vCard.website ? `URL:${escapeVCard(vCard.website)}` : '',
        'END:VCARD',
      ];
      return parts.filter(Boolean).join('\n');
    }
    default:
      return '';
  }
}

export async function generateQrDataUrl(
  text: string,
  options: QrGeneratorOptions
): Promise<string> {
  return QRCode.toDataURL(text, {
    width: options.size,
    margin: options.margin,
    color: {
      dark: options.fgColor,
      light: options.bgColor,
    },
    errorCorrectionLevel: 'M',
  });
}
