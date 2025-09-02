"use client"

import { Heart, Smile, Meh, Frown } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"

interface PatientRegistrationModalProps {
  isOpen: boolean
  onClose: () => void
}

export function PatientRegistrationModal({ isOpen, onClose }: PatientRegistrationModalProps) {
  const [favorites, setFavorites] = useState<Set<string>>(new Set())
  const router = useRouter()

  const toggleFavorite = (id: string) => {
    const newFavorites = new Set(favorites)
    if (newFavorites.has(id)) {
      newFavorites.delete(id)
    } else {
      newFavorites.add(id)
    }
    setFavorites(newFavorites)
  }

  const handleItemClick = (id: string) => {
    if (id === "authorization-referrals") {
      onClose()
      router.push("/authorizations-referrals")
    }
  }

  const menuItems = [
    {
      id: "eligibility-benefits",
      icon: "EB",
      title: "Eligibility and Benefits Inquiry",
      bgColor: "bg-orange-500",
    },
    {
      id: "authorization-referrals",
      icon: "A&R",
      title: "Authorization & Referrals",
      bgColor: "bg-orange-500",
    },
    {
      id: "view-essentials",
      icon: "EP",
      title: "View Essentials Plans",
      bgColor: "bg-blue-500",
    },
    {
      id: "patient-care-summary",
      icon: "PCS",
      title: "Patient Care Summary Inquiry",
      bgColor: "bg-orange-500",
    },
  ]

  if (!isOpen) return null

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />

      <div className="absolute top-full left-4 bg-white border border-gray-200 shadow-lg rounded-md w-80 z-50">
        <div className="p-4 space-y-3">
          {menuItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center space-x-3 hover:bg-gray-50 p-2 rounded cursor-pointer"
              onClick={() => handleItemClick(item.id)}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  toggleFavorite(item.id)
                }}
                className="text-gray-400 hover:text-orange-500"
              >
                <Heart className={`h-4 w-4 ${favorites.has(item.id) ? "fill-orange-500 text-orange-500" : ""}`} />
              </button>
              <div
                className={`${item.bgColor} text-white text-xs font-bold px-2 py-1 rounded w-10 h-8 flex items-center justify-center`}
              >
                {item.icon}
              </div>
              <span className="text-gray-700 text-sm">{item.title}</span>
            </div>
          ))}
        </div>

        <div className="bg-gray-100 p-4 rounded-b-md">
          <p className="text-gray-600 text-sm mb-3">Tell us what you think.</p>
          <div className="flex justify-center space-x-8">
            <button className="text-gray-400 hover:text-green-500 transition-colors">
              <Smile className="h-8 w-8" />
            </button>
            <button className="text-gray-400 hover:text-yellow-500 transition-colors">
              <Meh className="h-8 w-8" />
            </button>
            <button className="text-gray-400 hover:text-red-500 transition-colors">
              <Frown className="h-8 w-8" />
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
