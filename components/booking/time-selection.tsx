"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, ArrowLeft, ArrowRight } from "lucide-react"

interface TimeSlot {
  id: string
  start: string
  end: string
  isBooked: boolean
}

interface TimeSelectionProps {
  doctorId: string
  selectedSlotId: string
  onSelect: (slotId: string, date: string, time: string) => void
  onBack: () => void
}

export function TimeSelection({ doctorId, selectedSlotId, onSelect, onBack }: TimeSelectionProps) {
  const [selectedDate, setSelectedDate] = useState("")
  const [availableSlots, setAvailableSlots] = useState<TimeSlot[]>([])
  const [loading, setLoading] = useState(false)
  const [currentWeek, setCurrentWeek] = useState(0)

  // Generate next 14 days
  const generateDates = () => {
    const dates = []
    const today = new Date()

    for (let i = 0; i < 14; i++) {
      const date = new Date(today)
      date.setDate(today.getDate() + i)
      dates.push({
        date: date.toISOString().split("T")[0],
        display: date.toLocaleDateString("az-AZ", {
          weekday: "short",
          month: "short",
          day: "numeric",
        }),
        isToday: i === 0,
        dayOfWeek: date.getDay(),
      })
    }
    return dates
  }

  const dates = generateDates()
  const weekDates = dates.slice(currentWeek * 7, (currentWeek + 1) * 7)

  useEffect(() => {
    if (selectedDate) {
      fetchAvailableSlots(selectedDate)
    }
  }, [selectedDate, doctorId])

  const fetchAvailableSlots = async (date: string) => {
    setLoading(true)
    try {
      // Mock data - in real app, this would be an API call
      const mockSlots: TimeSlot[] = [
        { id: "1", start: "09:00", end: "10:00", isBooked: false },
        { id: "2", start: "10:00", end: "11:00", isBooked: true },
        { id: "3", start: "11:00", end: "12:00", isBooked: false },
        { id: "4", start: "14:00", end: "15:00", isBooked: false },
        { id: "5", start: "15:00", end: "16:00", isBooked: false },
        { id: "6", start: "16:00", end: "17:00", isBooked: true },
        { id: "7", start: "17:00", end: "18:00", isBooked: false },
      ]

      // Simulate different availability for different dates
      const filteredSlots = mockSlots.filter(() => Math.random() > 0.3)
      setAvailableSlots(filteredSlots)
    } catch (error) {
      console.error("Error fetching slots:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSlotSelect = (slot: TimeSlot) => {
    if (!slot.isBooked) {
      onSelect(slot.id, selectedDate, `${slot.start} - ${slot.end}`)
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Tarix və vaxt seçin</h2>
        <p className="text-gray-600">Qəbul üçün uyğun tarix və saatı seçin</p>
      </div>

      {/* Date Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Tarix seçin
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentWeek(Math.max(0, currentWeek - 1))}
              disabled={currentWeek === 0}
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <span className="font-medium">
              {weekDates[0]?.display} - {weekDates[weekDates.length - 1]?.display}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentWeek(Math.min(1, currentWeek + 1))}
              disabled={currentWeek === 1}
            >
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {weekDates.map((dateInfo) => (
              <Button
                key={dateInfo.date}
                variant={selectedDate === dateInfo.date ? "default" : "outline"}
                className={`h-16 flex flex-col ${
                  selectedDate === dateInfo.date ? "bg-green-600 hover:bg-green-700" : ""
                } ${dateInfo.dayOfWeek === 0 ? "text-red-500" : ""}`}
                onClick={() => setSelectedDate(dateInfo.date)}
                disabled={dateInfo.dayOfWeek === 0} // Disable Sundays
              >
                <span className="text-xs">{dateInfo.display.split(" ")[0]}</span>
                <span className="text-sm font-medium">{dateInfo.display.split(" ")[2]}</span>
                {dateInfo.isToday && <Badge className="text-xs mt-1">Bu gün</Badge>}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Time Slots */}
      {selectedDate && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Saat seçin
            </CardTitle>
            <CardDescription>
              {new Date(selectedDate).toLocaleDateString("az-AZ", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}{" "}
              üçün mövcud saatlar
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8">
                <div className="animate-pulse">Saatlar yüklənir...</div>
              </div>
            ) : availableSlots.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {availableSlots.map((slot) => (
                  <Button
                    key={slot.id}
                    variant={selectedSlotId === slot.id ? "default" : "outline"}
                    className={`h-12 ${
                      slot.isBooked
                        ? "opacity-50 cursor-not-allowed"
                        : selectedSlotId === slot.id
                          ? "bg-green-600 hover:bg-green-700"
                          : "hover:bg-green-50"
                    }`}
                    onClick={() => handleSlotSelect(slot)}
                    disabled={slot.isBooked}
                  >
                    <div className="text-center">
                      <div className="font-medium">{slot.start}</div>
                      <div className="text-xs text-gray-500">{slot.isBooked ? "Dolu" : "Boş"}</div>
                    </div>
                  </Button>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500">Bu tarixdə mövcud saat yoxdur</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Navigation */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Geri
        </Button>
        <Button
          className="bg-green-600 hover:bg-green-700"
          disabled={!selectedSlotId}
          onClick={() => {
            const selectedSlot = availableSlots.find((s) => s.id === selectedSlotId)
            if (selectedSlot) {
              onSelect(selectedSlotId, selectedDate, `${selectedSlot.start} - ${selectedSlot.end}`)
            }
          }}
        >
          Davam et
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
