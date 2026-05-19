export const contactTopics = [
  'General enquiry',
  'Listing question',
  'Booking support',
  'Shortlist help',
  'Partnership',
] as const

export type ContactTopic = (typeof contactTopics)[number]

export type QuickContactAction = {
  id: 'email' | 'whatsapp' | 'facebook' | 'ai-chat'
  label: string
  href: string
}

export const quickContactActions: QuickContactAction[] = [
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:hello@studenthomes.com',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: 'https://wa.me/442079460958',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://facebook.com',
  },
  {
    id: 'ai-chat',
    label: 'AI Assist',
    href: '#ai-chat',
  },
]

export const supportPhone = '+44 20 7946 0958'
export const supportPhoneHref = 'tel:+442079460958'
