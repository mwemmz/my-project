'use client'

import { MessageCircle } from 'lucide-react'

// CONTACT CONFIGURATION
const WHATSAPP_NUMBER = '260977844509'

export function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hello! I'm browsing your vehicle inventory and would like more information. Please assist me."
  )
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    window.location.href = whatsappUrl
  }

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group hover:scale-110"
      aria-label="Contact us on WhatsApp"
      onClick={handleClick}
    >
      <MessageCircle className="w-7 h-7" />
      {/* Tooltip */}
      <span className="absolute right-full mr-3 px-3 py-2 bg-foreground text-background text-sm font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Chat with us
      </span>
      {/* Pulse animation */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
    </a>
  )
}
