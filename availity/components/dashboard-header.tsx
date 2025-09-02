"use client"

import { AvailityLogo } from "./availity-logo"
import { useAuth } from "./auth-provider"
import { Search, ChevronDown, Bell, Heart, Home, HelpCircle, User, Loader2 } from "lucide-react"
import { useState } from "react"
import { ClaimsPaymentsModal } from "./claims-payments-modal"
import { PatientRegistrationModal } from "./patient-registration-modal"

const US_STATES = [
  "Alabama",
  "Alaska",
  "Arizona",
  "Arkansas",
  "California",
  "Colorado",
  "Connecticut",
  "Delaware",
  "Florida",
  "Georgia",
  "Hawaii",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Kansas",
  "Kentucky",
  "Louisiana",
  "Maine",
  "Maryland",
  "Massachusetts",
  "Michigan",
  "Minnesota",
  "Mississippi",
  "Missouri",
  "Montana",
  "Nebraska",
  "Nevada",
  "New Hampshire",
  "New Jersey",
  "New Mexico",
  "New York",
  "North Carolina",
  "North Dakota",
  "Ohio",
  "Oklahoma",
  "Oregon",
  "Pennsylvania",
  "Rhode Island",
  "South Carolina",
  "South Dakota",
  "Tennessee",
  "Texas",
  "Utah",
  "Vermont",
  "Virginia",
  "Washington",
  "West Virginia",
  "Wisconsin",
  "Wyoming",
]

export function DashboardHeader() {
  const { logout } = useAuth()
  const [selectedState, setSelectedState] = useState("Arkansas")
  const [isStateDropdownOpen, setIsStateDropdownOpen] = useState(false)
  const [isClaimsPaymentsOpen, setIsClaimsPaymentsOpen] = useState(false)
  const [isPatientRegistrationOpen, setIsPatientRegistrationOpen] = useState(false)
  const [isStateLoading, setIsStateLoading] = useState(false)

  const handleStateSelection = (state: string) => {
    setIsStateLoading(true)
    setIsStateDropdownOpen(false)

    setTimeout(() => {
      setSelectedState(state)
      setIsStateLoading(false)
    }, 2000)
  }

  return (
    <div className="relative">
      {isStateLoading && (
        <div className="fixed top-32 left-0 right-0 bottom-0 bg-white flex items-center justify-center z-50">
          <div className="flex items-center space-x-3">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
            <span className="text-lg font-medium text-slate-700">Updating state selection...</span>
          </div>
        </div>
      )}

      <div className="bg-slate-700 text-white">
        <div className="flex items-center justify-between px-4 py-2 border-b border-slate-600">
          <div className="flex items-center space-x-6">
            <AvailityLogo className="h-6" />
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-1 bg-orange-500 px-2 py-1 rounded text-xs">
                <span>essentials</span>
              </div>
              <div className="flex items-center space-x-1">
                <Home className="h-4 w-4" />
                <span>Home</span>
              </div>
              <div className="flex items-center space-x-1">
                <Bell className="h-4 w-4" />
                <span>Notifications</span>
                <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">2</span>
              </div>
              <div className="flex items-center space-x-1">
                <Heart className="h-4 w-4" />
                <span>My Favorites</span>
                <ChevronDown className="h-3 w-3" />
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4 text-sm">
            <div className="relative">
              <button
                onClick={() => setIsStateDropdownOpen(!isStateDropdownOpen)}
                className="flex items-center space-x-1 hover:bg-slate-600 px-2 py-1 rounded"
                disabled={isStateLoading}
              >
                <span>{selectedState}</span>
                <ChevronDown className="h-3 w-3" />
              </button>
              {isStateDropdownOpen && (
                <div className="absolute top-full right-0 mt-1 bg-white text-slate-700 border rounded shadow-lg max-h-60 overflow-y-auto w-48 z-50">
                  {US_STATES.map((state) => (
                    <button
                      key={state}
                      onClick={() => handleStateSelection(state)}
                      className="block w-full text-left px-3 py-2 hover:bg-gray-100 text-sm"
                    >
                      {state}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="flex items-center space-x-1">
              <HelpCircle className="h-4 w-4" />
              <span>Help & Training</span>
              <ChevronDown className="h-3 w-3" />
            </div>
            <div className="flex items-center space-x-2">
              <div className="bg-white text-slate-700 px-2 py-1 rounded text-xs">CloudCruise account</div>
              <User className="h-4 w-4" />
              <ChevronDown className="h-3 w-3" />
            </div>
            <button onClick={logout} className="bg-slate-600 hover:bg-slate-500 px-3 py-1 rounded text-xs">
              Logout
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between px-4 py-2">
          <div className="flex items-center space-x-6 text-sm">
            <button
              onClick={() => setIsPatientRegistrationOpen(!isPatientRegistrationOpen)}
              className="flex items-center space-x-1 hover:bg-slate-600 px-2 py-1 rounded"
            >
              <span>Patient Registration</span>
              <ChevronDown className="h-3 w-3" />
            </button>
            <button
              onClick={() => setIsClaimsPaymentsOpen(!isClaimsPaymentsOpen)}
              className="flex items-center space-x-1 hover:bg-slate-600 px-2 py-1 rounded"
            >
              <span>Claims & Payments</span>
              <ChevronDown className="h-3 w-3" />
            </button>
            <div className="flex items-center space-x-1">
              <span>Clinical</span>
              <ChevronDown className="h-3 w-3" />
            </div>
            <div className="flex items-center space-x-1">
              <span>My Providers</span>
              <ChevronDown className="h-3 w-3" />
            </div>
            <div className="flex items-center space-x-1">
              <span>Payer Spaces</span>
              <ChevronDown className="h-3 w-3" />
            </div>
            <div className="flex items-center space-x-1">
              <span>More</span>
              <ChevronDown className="h-3 w-3" />
            </div>
            <div className="flex items-center space-x-1">
              <span>Reporting</span>
              <ChevronDown className="h-3 w-3" />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="text"
              placeholder="Keyword Search"
              className="bg-white text-slate-700 px-3 py-1 rounded text-sm w-48"
            />
            <Search className="h-4 w-4 text-slate-400" />
          </div>
        </div>
      </div>

      <ClaimsPaymentsModal isOpen={isClaimsPaymentsOpen} onClose={() => setIsClaimsPaymentsOpen(false)} />
      <PatientRegistrationModal
        isOpen={isPatientRegistrationOpen}
        onClose={() => setIsPatientRegistrationOpen(false)}
      />
    </div>
  )
}
