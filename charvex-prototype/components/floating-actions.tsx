"use client"

import { Bot, Mail, MessageCircle } from "lucide-react"
import { brandAssets } from "@/lib/charvex-source"

export function FloatingActions() {
  return (
    <div
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5"
      aria-label="Quick contact and support actions"
    >
      {/* Helpdesk Bot (preserved from live bot.charvexglobal.com link) */}
      <a
        href={brandAssets.externalPortals.helpdesk}
        target="_blank"
        rel="noopener noreferrer"
        title="Charvex Helpdesk"
        aria-label="Open Charvex Helpdesk"
        className="group flex items-center gap-2 rounded-full bg-[#2563EB] text-white p-3 sm:px-3.5 sm:py-2.5 shadow-lg hover:bg-[#1D4ED8] transition-all"
      >
        <Bot size={18} />
        <span className="hidden group-hover:inline font-mono-tech text-[11px] uppercase tracking-wider pr-1">
          Helpdesk
        </span>
      </a>

      {/* WhatsApp Direct */}
      <a
        href={brandAssets.socials.whatsappDirect}
        target="_blank"
        rel="noopener noreferrer"
        title="Connect on WhatsApp"
        aria-label="Message Charvex Global on WhatsApp"
        className="group flex items-center gap-2 rounded-full bg-[#16A34A] text-white p-3 sm:px-3.5 sm:py-2.5 shadow-lg hover:bg-[#15803D] transition-all"
      >
        <MessageCircle size={18} />
        <span className="hidden group-hover:inline font-mono-tech text-[11px] uppercase tracking-wider pr-1">
          WhatsApp
        </span>
      </a>

      {/* Direct Email */}
      <a
        href={`mailto:${brandAssets.emails.info}`}
        title={`Email ${brandAssets.emails.info}`}
        aria-label={`Email ${brandAssets.emails.info}`}
        className="group flex items-center gap-2 rounded-full bg-[#111318] text-white p-3 sm:px-3.5 sm:py-2.5 shadow-lg hover:bg-[#2563EB] transition-all border border-white/15"
      >
        <Mail size={18} />
        <span className="hidden group-hover:inline font-mono-tech text-[11px] uppercase tracking-wider pr-1">
          Email
        </span>
      </a>
    </div>
  )
}
