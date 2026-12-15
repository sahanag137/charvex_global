"use client"

import { useState } from "react"
import { MessageCircle, Mail, Phone, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { companyInfo } from "@/lib/company-data"

export function FloatingContact() {
  const [open, setOpen] = useState(false)

  return (
    <div
      style={{
        position: "fixed",
        bottom: "1.5rem",
        right: "1.5rem",
        zIndex: 45,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: "0.65rem",
      }}
    >
      <AnimatePresence>
        {open && (
          <>
            <motion.a
              href={`tel:${companyInfo.contact.companyPhoneRaw}`}
              initial={{ opacity: 0, y: 10, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.92 }}
              transition={{ delay: 0.08 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.6rem 1rem",
                background: "#FFFFFF",
                color: "#252421",
                border: "1px solid #E3DED5",
                borderRadius: "9999px",
                fontSize: "0.8125rem",
                fontWeight: 600,
                fontFamily: "var(--font-space-grotesk)",
                boxShadow: "0 8px 24px rgba(37,36,33,0.12)",
                whiteSpace: "nowrap",
              }}
              data-cursor="link"
            >
              <Phone size={14} style={{ color: "#C87549" }} />
              {companyInfo.contact.companyPhone}
            </motion.a>
            <motion.a
              href={`mailto:${companyInfo.contact.supportEmail}`}
              initial={{ opacity: 0, y: 10, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.92 }}
              transition={{ delay: 0.04 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.6rem 1rem",
                background: "#252421",
                color: "#FFFFFF",
                borderRadius: "9999px",
                fontSize: "0.8125rem",
                fontWeight: 600,
                fontFamily: "var(--font-space-grotesk)",
                boxShadow: "0 8px 24px rgba(37,36,33,0.18)",
                whiteSpace: "nowrap",
              }}
              data-cursor="link"
            >
              <Mail size={14} />
              Email Support
            </motion.a>
            <motion.a
              href={companyInfo.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 10, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.92 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.6rem 1rem",
                background: "#1F9D55",
                color: "#FFFFFF",
                borderRadius: "9999px",
                fontSize: "0.8125rem",
                fontWeight: 600,
                fontFamily: "var(--font-space-grotesk)",
                boxShadow: "0 8px 24px rgba(31,157,85,0.28)",
                whiteSpace: "nowrap",
              }}
              data-cursor="link"
            >
              <MessageCircle size={14} />
              WhatsApp
            </motion.a>
          </>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        style={{
          width: "50px",
          height: "50px",
          borderRadius: "50%",
          background: "#C87549",
          color: "#FFFFFF",
          border: "1px solid rgba(255,255,255,0.2)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 10px 26px rgba(200, 117, 73, 0.36)",
        }}
        aria-label={open ? "Close quick contact options" : "Open quick contact options"}
        aria-expanded={open}
        data-cursor="button"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <X size={20} />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <MessageCircle size={20} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  )
}
