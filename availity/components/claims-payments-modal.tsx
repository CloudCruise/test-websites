"use client"

import { useState } from "react"
import { Heart } from "lucide-react"
import { useRouter } from "next/navigation"

interface ClaimsPaymentsModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ClaimsPaymentsModal({ isOpen, onClose }: ClaimsPaymentsModalProps) {
  const [favorites, setFavorites] = useState<Set<string>>(new Set(["CS"]))
  const router = useRouter()

  const toggleFavorite = (itemId: string) => {
    const newFavorites = new Set(favorites)
    if (newFavorites.has(itemId)) {
      newFavorites.delete(itemId)
    } else {
      newFavorites.add(itemId)
    }
    setFavorites(newFavorites)
  }

  if (!isOpen) return null

  const claimStatusItems = [
    { id: "CS", label: "Claim Status", color: "bg-orange-600" },
    { id: "RV", label: "Remittance Viewer", color: "bg-teal-600" },
    { id: "A", label: "Appeals", color: "bg-teal-700" },
    { id: "CM", label: "Claims Management", color: "bg-teal-600" },
    { id: "OP", label: "Overpayments", color: "bg-teal-700" },
  ]

  const ediItems = [
    { id: "ED", label: "Send and Receive EDI Files", color: "bg-teal-600" },
    { id: "FR", label: "File Restore", color: "bg-teal-600" },
    { id: "ED2", label: "EDI Reporting Preferences", color: "bg-teal-600" },
    { id: "FTP", label: "FTP and EDI Connection Services", color: "bg-teal-600" },
    { id: "ED3", label: "View EDI Plans", color: "bg-teal-600" },
    { id: "PL", label: "Payer List", color: "bg-slate-700" },
    { id: "TE", label: "Transaction Enrollment", color: "bg-slate-700" },
  ]

  const patientPaymentItems = [
    { id: "RSA", label: "RevSpring - Administration", color: "bg-teal-600" },
    { id: "RSP", label: "RevSpring - Payments & Reporting", color: "bg-teal-600" },
  ]

  const feeScheduleItems = [{ id: "FSL", label: "Fee Schedule Listing", color: "bg-teal-600" }]

  const claimsItems = [
    { id: "CE", label: "Claims & Encounters", color: "bg-teal-600" },
    { id: "QC", label: "Quick Claims", color: "bg-teal-600", subtitle: "Formerly Smart Claims" },
    { id: "MA", label: "Attachments - New", color: "bg-teal-600" },
    { id: "EP", label: "View Essentials Plans", color: "bg-blue-600" },
  ]

  const handleItemClick = (itemId: string) => {
    if (itemId === "CS") {
      router.push("/claim-status")
      onClose()
    }
  }

  const renderItem = (item: any, index: number) => (
    <div
      key={`${item.id}-${index}`}
      className="flex items-center space-x-3 hover:bg-gray-50 p-2 rounded cursor-pointer"
      onClick={() => handleItemClick(item.id)}
    >
      <button
        onClick={(e) => {
          e.stopPropagation()
          toggleFavorite(item.id)
        }}
        className="flex-shrink-0"
      >
        <Heart
          className={`w-4 h-4 ${
            favorites.has(item.id) ? "fill-orange-500 text-orange-500" : "text-gray-400 hover:text-orange-500"
          }`}
        />
      </button>
      <div className="flex items-center space-x-2">
        <div className={`w-8 h-8 ${item.color} text-white text-xs font-bold flex items-center justify-center rounded`}>
          {item.id === "ED2" ? "ED" : item.id === "ED3" ? "ED" : item.id}
        </div>
        <div>
          <span className="text-sm text-gray-700">{item.label}</span>
          {item.subtitle && <div className="text-xs text-gray-500">{item.subtitle}</div>}
        </div>
      </div>
    </div>
  )

  return (
    <div className="absolute top-full left-48 z-50 bg-white shadow-lg border-t w-[1000px]">
      <div className="p-6">
        <div className="grid grid-cols-4 gap-8">
          {/* Claim Status & Payments */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-4">Claim Status & Payments</h3>
            <div className="space-y-3">{claimStatusItems.map(renderItem)}</div>

            <h3 className="font-semibold text-gray-800 mb-4 mt-8">Claims</h3>
            <div className="space-y-3">{claimsItems.map(renderItem)}</div>
          </div>

          {/* EDI Clearinghouse */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-4">EDI Clearinghouse</h3>
            <div className="space-y-3">{ediItems.map(renderItem)}</div>
          </div>

          {/* Patient Payments */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-4">Patient Payments</h3>
            <div className="space-y-3">{patientPaymentItems.map(renderItem)}</div>
          </div>

          {/* Fee Schedule Listing */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-4">Fee Schedule Listing</h3>
            <div className="space-y-3">{feeScheduleItems.map(renderItem)}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
