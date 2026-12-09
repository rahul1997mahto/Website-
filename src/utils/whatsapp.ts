export interface QuoteFormInput {
  name: string;
  phone: string;
  service: string;
  message: string;
}

export interface QuoteFormErrors {
  name?: string;
  phone?: string;
  service?: string;
  message?: string;
}

export function sanitizePhoneDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function isValidIndianPhone(raw: string): boolean {
  const digits = sanitizePhoneDigits(raw);
  // Accept 10-digit Indian mobile numbers, or 12 digits starting with 91, or 11 starting with 0
  if (digits.length === 10) {
    return /^[6-9]\d{9}$/.test(digits);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return /^[6-9]\d{9}$/.test(digits.slice(1));
  }
  if (digits.length === 12 && digits.startsWith('91')) {
    return /^[6-9]\d{9}$/.test(digits.slice(2));
  }
  return false;
}

export function validateQuoteForm(input: QuoteFormInput): QuoteFormErrors {
  const errors: QuoteFormErrors = {};
  const trimmedName = input.name.trim();
  const trimmedPhone = input.phone.trim();
  const trimmedService = input.service.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!trimmedPhone) {
    errors.phone = 'Please enter your phone or WhatsApp number.';
  } else if (!isValidIndianPhone(trimmedPhone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  }
  if (!trimmedService) {
    errors.service = 'Please select a service.';
  }

  return errors;
}

export function formatWhatsAppMessage(input: QuoteFormInput): string {
  const name = input.name.trim();
  const phone = input.phone.trim();
  const service = input.service.trim();
  const message = input.message.trim();

  const lines = [
    'Hello Rahul Mahto (InSite Build),',
    'I would like to request an engineering estimate:',
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Service: ${service}`,
  ];

  if (message.length > 0) {
    lines.push(`Details: ${message}`);
  }

  lines.push('Location: Dahisar East / Mumbai');
  return lines.join('\n');
}

export function buildWhatsAppUrl(
  input: QuoteFormInput,
  targetNumber = '919321854419',
): string {
  const text = formatWhatsAppMessage(input);
  return `https://wa.me/${targetNumber}?text=${encodeURIComponent(text)}`;
}

export function clampSliderPercent(value: number): number {
  if (!Number.isFinite(value)) return 50;
  return Math.min(95, Math.max(5, Math.round(value)));
}

export function computeCardTilt(
  normX: number,
  normY: number,
  maxDeg = 8,
): { rotateX: number; rotateY: number } {
  const clampedX = Math.max(-0.5, Math.min(0.5, normX));
  const clampedY = Math.max(-0.5, Math.min(0.5, normY));
  return {
    rotateX: Number((-clampedY * 2 * maxDeg).toFixed(2)),
    rotateY: Number((clampedX * 2 * maxDeg).toFixed(2)),
  };
}
