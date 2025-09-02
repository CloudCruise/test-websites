"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { Heart, HelpCircle } from "lucide-react"

export default function AuthorizationsReferralsPage() {
  const [favorites, setFavorites] = useState<Set<string>>(new Set())

  const toggleFavorite = (id: string) => {
    const newFavorites = new Set(favorites)
    if (newFavorites.has(id)) {
      newFavorites.delete(id)
    } else {
      newFavorites.add(id)
    }
    setFavorites(newFavorites)
  }

  const multiPayerItems = [
    {
      id: "auth-referral-inquiry",
      icon: "AR",
      title: "Authorization/Referral Inquiry",
      bgColor: "bg-orange-500",
    },
    {
      id: "auth-request",
      icon: "A",
      title: "Authorization Request",
      bgColor: "bg-orange-500",
    },
    {
      id: "referral-request",
      icon: "R",
      title: "Referral Request",
      bgColor: "bg-orange-500",
    },
    {
      id: "auth-referral-dashboard",
      icon: "AR",
      title: "Authorization/Referral Dashboard",
      bgColor: "bg-orange-500",
      onClick: () => (window.location.href = "/authorization-dashboard"),
    },
    {
      id: "drug-prior-auth",
      icon: "P",
      title: "Drug Prior Authorization",
      bgColor: "bg-orange-500",
    },
  ]

  const additionalItems = [
    "Clinical Auth Management",
    "Prior Authorization - Pharmacy Benefit Drugs (CoverMyMeds)",
    "Carelon Medical Benefits Management",
    "Cohere Health",
    "Premera Code Check (including Premera and its suite of plans)",
    "Carelon Post Acute Solutions",
    "New Hampshire Prior Authorization List",
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
          <span className="text-blue-600 hover:underline cursor-pointer">Home</span>
          <span>›</span>
          <span>Authorizations & Referrals</span>
        </div>

        {/* Page Header */}
        <div className="flex items-center space-x-3 mb-8">
          <div className="bg-orange-500 text-white text-sm font-bold px-3 py-2 rounded w-12 h-10 flex items-center justify-center">
            A&R
          </div>
          <h1 className="text-3xl font-normal text-gray-800">Authorizations & Referrals</h1>
        </div>

        {/* Multi-Payer Section */}
        <div className="mb-8">
          <div className="bg-gray-200 px-4 py-3 mb-4">
            <h2 className="text-lg font-medium text-gray-700">Multi-Payer Authorizations and Referrals</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {multiPayerItems.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-gray-200 rounded p-4 hover:shadow-md transition-shadow"
                onClick={item.onClick}
                style={{ cursor: item.onClick ? "pointer" : "default" }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`${item.bgColor} text-white text-xs font-bold px-2 py-1 rounded w-10 h-8 flex items-center justify-center`}
                    >
                      {item.icon}
                    </div>
                    <h3 className="text-blue-600 hover:underline cursor-pointer font-medium">{item.title}</h3>
                  </div>
                  <button onClick={() => toggleFavorite(item.id)} className="text-gray-400 hover:text-orange-500">
                    <Heart className={`h-4 w-4 ${favorites.has(item.id) ? "fill-orange-500 text-orange-500" : ""}`} />
                  </button>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <HelpCircle className="w-4 h-4 text-gray-500 mr-2" />
                  <span>View Payers</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Section */}
        <div className="mb-8">
          <div className="bg-gray-200 px-4 py-3 mb-4">
            <h2 className="text-lg font-medium text-gray-700">Additional Authorizations and Referrals</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {additionalItems.map((item, index) => (
              <div key={index} className="flex items-center space-x-3 py-3">
                <button
                  onClick={() => toggleFavorite(`additional-${index}`)}
                  className="text-gray-400 hover:text-orange-500"
                >
                  <Heart
                    className={`h-4 w-4 ${favorites.has(`additional-${index}`) ? "fill-orange-500 text-orange-500" : ""}`}
                  />
                </button>
                <span className="text-blue-600 hover:underline cursor-pointer">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Provider Portals Notice */}
        <div className="bg-white border border-gray-200 rounded p-4 flex items-center space-x-3">
          <div className="text-2xl">👓</div>
          <div>
            <p className="font-medium text-gray-800">Looking for provider portals?</p>
            <p className="text-gray-600">Check under the 'Payer Spaces' menu.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
