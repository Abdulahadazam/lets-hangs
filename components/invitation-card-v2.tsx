"use client"

import type React from "react"
import { useRef } from "react"

interface InvitationCardV2Props {
  backgroundImage: string
  onBackgroundChange: (image: string) => void
}

export function InvitationCardV2({ backgroundImage, onBackgroundChange }: InvitationCardV2Props) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const result = event.target?.result
        if (typeof result === "string") {
          onBackgroundChange(result)
        }
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div
        className="relative w-full aspect-square rounded-3xl overflow-hidden border-4 border-white/20 shadow-2xl"
        style={{
          backgroundImage: `url('${backgroundImage}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        
        <button className="absolute bottom-6 right-6 bg-white/30 hover:bg-white/40 text-white p-3 rounded-full transition-colors backdrop-blur-sm border border-white/40">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
            />
          </svg>
        </button>
      </div>

      
      <button
        onClick={() => fileInputRef.current?.click()}
        className="w-full bg-[#8B6BA3]/40 hover:bg-[#8B6BA3]/60 text-white py-3 px-4 rounded-xl font-medium transition-all backdrop-blur-sm border border-white/20 flex items-center justify-center gap-2"
        style={{ fontFamily: "var(--font-display)" }}
      >
        <span>🖼️</span>
        <span>Change background</span>
      </button>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        aria-label="Upload background image"
      />
    </div>
  )
}
