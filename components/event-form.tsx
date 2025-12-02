"use client"

import { useState } from "react"
import { DateTimePickerModal } from "@/components/date-time-picker-modal"
import { LocationModal } from "@/components/location-modal"
import { TicketModal } from "@/components/ticket-modal"
import { CustomizeModal } from "@/components/customize-modal"

interface EventFormProps {
  eventData: {
    name: string
    phone: string
    dateTime: string
    location: string
    costPerPerson: string
    description: string
  }
  onEventChange: (field: string, value: string) => void
}

export function EventForm({ eventData, onEventChange }: EventFormProps) {
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false)
  const [isLocationOpen, setIsLocationOpen] = useState(false)
  const [isTicketOpen, setIsTicketOpen] = useState(false)
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState("04:00 PM")

  const handleDateTimeClick = () => {
    setIsDatePickerOpen(true)
  }

  const handleLocationClick = () => {
    setIsLocationOpen(true)
  }

  const handleLocationSave = (location: string) => {
    onEventChange("location", location)
  }

  const handleTicketSave = (ticketData: any) => {
    onEventChange("costPerPerson", `$${ticketData.price}`)
  }

  const handleDateTimeSave = (startDate: Date, startTime: string, endDate: Date, endTime: string) => {
    const formattedDate = startDate.toISOString().split("T")[0]
    const formattedDateTime = `${formattedDate}T${startTime}`
    onEventChange("dateTime", formattedDateTime)
    setSelectedDate(startDate)
    setSelectedTime(startTime)
    setIsDatePickerOpen(false)
  }

  const displayDate = selectedDate
    ? selectedDate.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    : "Date and time"

  return (
    <>
      <div className="space-y-6">
        <h3 className="text-[26px] md:text-[48px] font-bold text-white/50">Name your event</h3>

      
        <div className="relative">
          <div className="flex items-center gap-3 bg-[#6B5B7F]/40 hover:bg-[#6B5B7F]/50 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 transition-colors">
            <span className="text-lg">📱</span>
            <input
              type="tel"
              placeholder="Enter phone number to save the draft"
              value={eventData.phone}
              onChange={(e) => onEventChange("phone", e.target.value)}
              className="flex-1 bg-transparent text-white placeholder-white/50
outline-none focus:outline-none focus:ring-0 focus:border-0
focus:bg-transparent active:bg-transparent
[&:-webkit-autofill]:!bg-transparent
[&:-webkit-autofill:hover]:!bg-transparent
[&:-webkit-autofill:focus]:!bg-transparent
[&:-webkit-autofill:active]:!bg-transparent"
              style={{
                backgroundColor: 'transparent',
                WebkitBoxShadow: '0 0 0 1000px transparent inset',
                transition: 'background-color 5000s ease-in-out 0s'
              }}
              aria-label="Phone number"
            />
            <button
              className="flex items-center justify-center w-9 h-9 rounded-xl 
             bg-[#8B6BA3]/70 hover:bg-[#8B6BA3]/90 
             text-white shadow-sm transition-all"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </button>

          </div>
        </div>

        <div className="bg-[#6B5B7F]/50 backdrop-blur-sm border border-white/20 rounded-xl py-3 transition-colors cursor-pointer">
          <div
            onClick={handleDateTimeClick}
            className=" hover:bg-[#6B5B7F]/50  px-4 py-3 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <span className="text-lg">📅</span>
              <span className="text-white">{displayDate}</span>
            </div>
          </div>
          <div className="my-2 w-auto h-px bg-white/20 ml-[20px] mr-[20px]"></div>

          
          <button
            onClick={handleLocationClick}
            className="w-full  hover:bg-[#6B5B7F]/50  px-4 py-3 transition-colors text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <span className="text-lg" style={{ color: "#FF6B6B" }}>
                📍
              </span>
              <span className="text-white">{eventData.location || "Location"}</span>
            </div>
          </button>

          <div className="my-2 w-auto h-px bg-white/20 ml-[20px] mr-[20px]"></div>
        
          <button
            onClick={() => setIsTicketOpen(true)}
            className="w-full  hover:bg-[#6B5B7F]/50  px-4 py-3 transition-colors text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <span className="text-lg">💰</span>
              <span className="text-white">{eventData.costPerPerson || "Cost per person"}</span>
            </div>
          </button>
        </div>

        
        <div className="bg-[#6B5B7F]/40 hover:bg-[#6B5B7F]/50 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 transition-colors">
          <textarea
            placeholder="Describe your event"
            value={eventData.description}
            onChange={(e) => onEventChange("description", e.target.value)}
            className="w-full bg-transparent text-white placeholder-white/50 outline-none min-h-[80px] resize-none
focus:bg-transparent active:bg-transparent
[&:-webkit-autofill]:!bg-transparent
[&:-webkit-autofill:hover]:!bg-transparent
[&:-webkit-autofill:focus]:!bg-transparent
[&:-webkit-autofill:active]:!bg-transparent"
            style={{
              backgroundColor: 'transparent',
              WebkitBoxShadow: '0 0 0 1000px transparent inset',
              transition: 'background-color 5000s ease-in-out 0s'
            }} aria-label="Event description"
          ></textarea>
        </div>
      </div>

      
      <DateTimePickerModal
        isOpen={isDatePickerOpen}
        onClose={() => setIsDatePickerOpen(false)}
        onSave={handleDateTimeSave}
      />

      <LocationModal
        isOpen={isLocationOpen}
        onClose={() => setIsLocationOpen(false)}
        onSave={handleLocationSave}
        currentLocation={eventData.location}
      />

      <TicketModal isOpen={isTicketOpen} onClose={() => setIsTicketOpen(false)} onSave={handleTicketSave} />

      <CustomizeModal
        isOpen={isCustomizeOpen}
        onClose={() => setIsCustomizeOpen(false)}
        onAddFeature={(featureId) => console.log("[v0] Feature added:", featureId)}
      />
    </>
  )
}
