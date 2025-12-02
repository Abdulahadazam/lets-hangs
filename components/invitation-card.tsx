"use client"

import type React from "react"

import { useRef } from "react"

interface InvitationCardProps {
  backgroundImage: string
  onBackgroundChange: (image: string) => void
}

export function InvitationCard({ backgroundImage, onBackgroundChange }: InvitationCardProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const result = event.target?.result
        if (typeof result === "string") {
          onBackgroundChange(result)
          console.log("[v0] Background image changed")
        }
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      
      <div
        className="relative w-full aspect-square rounded-3xl overflow-hidden  flex items-center justify-center"
        style={{
          backgroundImage: `url('${backgroundImage}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-rgba(0, 0, 0, 0.3)"></div>

        
        
        <button className="absolute bottom-6 right-6 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-colors backdrop-blur-sm border border-white/30">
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
        className="w-full bg-[#8B6BA3]/40 hover:bg-[#8B6BA3]/60 text-white py-3 px-4 rounded-xl font-medium transition-all backdrop-blur-sm border border-white/20 flex items-center justify-center gap-2 cursor-pointer"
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
