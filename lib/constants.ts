export const CONTACT = {
  phone: '+919487979832',
  phone2: '+917200841992',
  // Virtual number that rings both phones. Empty until one is set up.
  callRoutingNumber: process.env.NEXT_PUBLIC_CALL_ROUTING_NUMBER || '',
  whatsapp: '+919487979832',
  whatsapp2: '+917200841992',
  email: 'pyinvestigationagency@gmail.com',
  address: 'No 141A, 1st Floor, Opposite to Police Station, Cuddalore Main Road, Mudaliarpet, Pondicherry-605004',
  whatsappMessage: 'Hello, I need investigation services. Please contact me.',
}

export const SITE = {
  name: 'Py Investigation Agency',
  tagline: 'Uncover the Truth with Precision',
  location: 'Tamil Nadu, Puducherry & Bengaluru',
}

/** Call link: dials the ring-both number when configured, otherwise the number shown. */
export const callHref = (phone: string) => `tel:${CONTACT.callRoutingNumber || phone}`

/** WhatsApp chat link. wa.me needs digits only, without "+". */
export const whatsappHref = (message?: string) => {
  const base = `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, '')}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}
