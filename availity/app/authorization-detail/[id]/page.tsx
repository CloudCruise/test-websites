"use client"

import type React from "react"
import { useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { DashboardHeader } from "@/components/dashboard-header"
import { Search, Filter, Calendar, Star, ChevronDown, Printer, Trash, ArrowLeft } from "lucide-react"
import { getAuthorizationById } from "@/lib/authorization-data"

export default function AuthorizationDetailPage() {
  const router = useRouter()
  const params = useParams()
  const [searchQuery, setSearchQuery] = useState("")
  const [showSearchTooltip, setShowSearchTooltip] = useState(false)

  const authorizationDetail = getAuthorizationById(params.id as string)

  if (!authorizationDetail) {
    return (
      <div className="min-h-screen bg-gray-50">
        <DashboardHeader />
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Authorization Not Found</h1>
            <p className="text-gray-600 mb-4">The authorization record you're looking for doesn't exist.</p>
            <button
              onClick={() => router.push("/authorization-dashboard")}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Return to Dashboard
            </button>
          </div>
        </div>
      </div>
    )
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Search functionality would be implemented here
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch(e as any)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Search Bar */}
        <div className="mb-6">
          <div className="flex items-center space-x-4">
            <div className="relative flex-1 max-w-md">
              <form onSubmit={handleSearch}>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
                  placeholder="Search..."
                  onFocus={() => setShowSearchTooltip(true)}
                  onBlur={() => setTimeout(() => setShowSearchTooltip(false), 200)}
                />
              </form>
              {showSearchTooltip && (
                <div className="absolute top-full left-0 mt-1 bg-gray-700 text-white text-sm rounded-md p-3 z-10 w-64">
                  <div className="font-medium mb-1">Search Includes:</div>
                  <ul className="space-y-1">
                    <li>• Patient Name</li>
                    <li>• Cert #</li>
                    <li>• Member ID</li>
                    <li>• Requesting Provider NPI</li>
                  </ul>
                </div>
              )}
            </div>
            <button
              onClick={handleSearch}
              className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 flex items-center space-x-2"
            >
              <Search className="w-4 h-4" />
              <span>Search</span>
            </button>
            <button className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 flex items-center space-x-2">
              <Filter className="w-4 h-4" />
              <span>Filter List</span>
            </button>
            <button className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 flex items-center space-x-2">
              <Calendar className="w-4 h-4" />
              <span>Last Updated Date</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-6">
          <div className="flex space-x-8">
            <button className="pb-2 border-b-2 border-blue-600 text-blue-600 font-medium">All Items</button>
            <button className="pb-2 text-gray-600 hover:text-gray-800 flex items-center space-x-1">
              <Star className="w-4 h-4" />
              <span>Followed Items</span>
            </button>
            <button className="pb-2 text-gray-600 hover:text-gray-800">Drafts</button>
            <button className="pb-2 text-gray-600 hover:text-gray-800">Trash</button>
          </div>
        </div>

        {/* Results and Action Buttons */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">25 Results</span>
            <div className="flex items-center space-x-2">
              <span className="text-sm">1</span>
              <span className="text-sm">2</span>
              <button className="text-sm text-blue-600 hover:underline">Next</button>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="px-3 py-1 bg-gray-200 text-gray-700 rounded-md text-sm hover:bg-gray-300">
              All Orgs
            </button>
            <button className="px-3 py-1 bg-gray-200 text-gray-700 rounded-md text-sm hover:bg-gray-300">
              All Payers
            </button>
            <button className="px-3 py-1 bg-gray-200 text-gray-700 rounded-md text-sm hover:bg-gray-300">
              OP, IP, REF
            </button>
            <button className="px-3 py-1 bg-gray-200 text-gray-700 rounded-md text-sm hover:bg-gray-300">
              All Statuses
            </button>
          </div>
        </div>

        {/* Action Buttons Row */}
        <div className="flex justify-end space-x-2 mb-6">
          <button className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 flex items-center space-x-2">
            <Printer className="w-4 h-4" />
            <span>Print</span>
          </button>
          <button className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600">UnFollow</button>
          <button className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 flex items-center space-x-2">
            <Trash className="w-4 h-4" />
            <span>Trash</span>
          </button>
          <button
            onClick={() => router.push("/authorization-dashboard")}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center space-x-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to List</span>
          </button>
        </div>

        {/* Main Content */}
        <div className="flex space-x-6">
          {/* Left Card */}
          <div className="w-1/3">
            <div className="bg-yellow-50 border-2 border-yellow-300 rounded-md p-4">
              <div className="text-lg font-semibold mb-2">{authorizationDetail.payer}</div>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="font-medium">{authorizationDetail.type}</span>
                  <div className="text-gray-600">{authorizationDetail.subType}</div>
                </div>
                <div>
                  <span className="font-medium">Certificate Number</span>
                  <div className="text-gray-600">{authorizationDetail.certificateNumber}</div>
                </div>
                <div className="flex justify-between">
                  <div>
                    <span className="font-medium">Last updated</span>
                    <div className="text-gray-600">{authorizationDetail.lastUpdated}</div>
                  </div>
                  <div>
                    <span className="font-medium">Submitted</span>
                    <div className="text-gray-600">{authorizationDetail.submitted}</div>
                  </div>
                </div>
                <div className="mt-4">
                  {authorizationDetail.payerLogo === "aetna" && (
                    <div className="text-purple-600 font-bold text-lg">aetna</div>
                  )}
                  {authorizationDetail.payerLogo === "anthem" && (
                    <div className="text-blue-600 font-bold text-lg">Anthem</div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="flex-1">
            <div className="bg-white rounded-md shadow p-6">
              {/* Header Info */}
              <div className="grid grid-cols-3 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Transaction ID</label>
                  <div className="text-sm text-gray-900">{authorizationDetail.transactionId}</div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Customer ID</label>
                  <div className="text-sm text-gray-900">{authorizationDetail.customerId}</div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Transaction Date</label>
                  <div className="text-sm text-gray-900">{authorizationDetail.transactionDate}</div>
                  <div className="mt-2">
                    {authorizationDetail.payerLogo === "aetna" && (
                      <div className="text-purple-600 font-bold text-lg">aetna</div>
                    )}
                    {authorizationDetail.payerLogo === "anthem" && (
                      <div className="text-blue-600 font-bold text-lg">Anthem</div>
                    )}
                  </div>
                </div>
              </div>

              {/* Patient Section */}
              <div className="grid grid-cols-3 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Patient</label>
                  <div className="text-sm text-gray-900">
                    {authorizationDetail.patient.firstName} {authorizationDetail.patient.lastName}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                  <div className="text-sm text-gray-900">{authorizationDetail.patient.dob}</div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                  <div className="text-sm text-gray-900">{authorizationDetail.patient.gender}</div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Member ID</label>
                  <input
                    type="text"
                    value={authorizationDetail.patient.memberId}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
                    readOnly
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Organization</label>
                  <div className="text-sm text-gray-900">{authorizationDetail.organization}</div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Payer</label>
                  <div className="text-sm text-gray-900">{authorizationDetail.payerFull}</div>
                </div>
              </div>

              {/* Transaction Type */}
              <div className="mb-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Transaction Type</label>
                    <div className="text-sm text-gray-900">Outpatient Authorization</div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 mb-6">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Update</button>
                <button className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700">Void</button>
                <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
                  Add Attachments
                </button>
              </div>

              {/* Certificate Information */}
              <div className="bg-gray-50 rounded-md p-4 mb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Certificate Information</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Certification Number</label>
                    <div className="text-sm text-gray-900">{authorizationDetail.certificateNumber}</div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-md ${authorizationDetail.statusColor}`}
                    >
                      {authorizationDetail.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Service Information */}
              <div className="bg-gray-50 rounded-md p-4">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Service Information</h3>
                <div className="grid grid-cols-2 gap-6 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Service Type</label>
                    <div className="text-sm text-gray-900">{authorizationDetail.serviceType}</div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Place of Service</label>
                    <div className="text-sm text-gray-900">{authorizationDetail.placeOfService}</div>
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Diagnosis Code 1</label>
                  <div className="text-sm text-gray-900">{authorizationDetail.diagnosisCode}</div>
                </div>
                <div className="grid grid-cols-3 gap-6 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Procedure Code 1 (CPT/HCPCS)</label>
                    <div className="text-sm text-gray-900">{authorizationDetail.procedureCode}</div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
                    <div className="text-sm text-gray-900">{authorizationDetail.quantity}</div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Procedure From - To Date</label>
                    <div className="text-sm text-gray-900">{authorizationDetail.procedureFromTo}</div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <div className="text-sm text-gray-900">{authorizationDetail.status}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-500">
          clinical-dash v6.1.0 © Copyright 2025 Availity, L.L.C
        </div>
      </div>
    </div>
  )
}
