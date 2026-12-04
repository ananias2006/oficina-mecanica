import { SITE_CONFIG } from '../config/siteConfig';

export interface BookingFormInput {
  customerName: string;
  vehicleModel: string;
  serviceTitle: string;
  notes?: string;
}

export interface BookingValidationResult {
  valid: boolean;
  errors: {
    customerName?: string;
    vehicleModel?: string;
    serviceTitle?: string;
  };
}

export function normalizeBrazilianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) {
    return '';
  }
  return digits.startsWith('55') ? digits : `55${digits}`;
}

export function formatPhoneDisplay(raw: string): string {
  const digits = raw.replace(/\D/g, '').replace(/^55/, '');
  if (digits.length === 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  if (digits.length === 11) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }
  return raw;
}

export function validateBookingForm(input: BookingFormInput): BookingValidationResult {
  const errors: BookingValidationResult['errors'] = {};

  if (!input.customerName || input.customerName.trim().length < 2) {
    errors.customerName = 'Informe seu nome completo para o agendamento.';
  }

  if (!input.vehicleModel || input.vehicleModel.trim().length < 2) {
    errors.vehicleModel = 'Informe o modelo e ano aproximado do veículo.';
  }

  if (!input.serviceTitle || input.serviceTitle.trim().length === 0) {
    errors.serviceTitle = 'Selecione o serviço desejado.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildBookingMessage(input: BookingFormInput): string {
  const lines = [
    `Olá! Gostaria de agendar um atendimento na ${SITE_CONFIG.companyName}.`,
    `Nome: ${input.customerName.trim()}`,
    `Veículo: ${input.vehicleModel.trim()}`,
    `Serviço: ${input.serviceTitle.trim()}`,
  ];

  const trimmedNotes = input.notes?.trim();
  if (trimmedNotes) {
    lines.push(`Observações: ${trimmedNotes}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(
  message?: string,
  phoneDigits: string = SITE_CONFIG.contact.whatsappDigits
): string {
  const cleanDigits = normalizeBrazilianPhone(phoneDigits);
  const defaultMessage =
    'Olá! Gostaria de agendar um atendimento na Garimpo Oficina Mecânica.';
  const text = encodeURIComponent(message && message.trim() ? message.trim() : defaultMessage);
  return `https://wa.me/${cleanDigits}?text=${text}`;
}
