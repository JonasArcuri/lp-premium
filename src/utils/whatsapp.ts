export function buildWhatsAppUrl(message: string): string {
  const phoneNumber = '5511914998141'
  const encodedMessage = encodeURIComponent(message)
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`
}

export const DEFAULT_WHATSAPP_MESSAGE =
  'Olá! Quero ter um orçamento sem compromisso. Minha dor principal é: _____. Meu nome é _____.'

