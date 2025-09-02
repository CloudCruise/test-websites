"use client"

import type React from "react"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { Search, Filter, Calendar, Star, Menu, ChevronDown } from "lucide-react"
import { authorizationRecords } from "@/lib/authorization-data"

export default function AuthorizationDashboardPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [showSearchTooltip, setShowSearchTooltip] = useState(false)
  const [filteredResults, setFilteredResults] = useState(authorizationRecords)

  const allResults = authorizationRecords

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (!searchQuery.trim()) {
      setFilteredResults(allResults)
      return
    }

    const filtered = allResults.filter(
      (result) =>
        result.patient.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        result.patient.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        result.patient.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        result.certificateNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        result.payer.toLowerCase().includes(searchQuery.toLowerCase()),
    )
    setFilteredResults(filtered)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch(e as any)
    }
  }

  const handleStatusClick = (result: any) => {
    router.push(`/authorization-detail/${result.id}`)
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
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded focus:outline-none focus:border-blue-500"
                  placeholder="Search..."
                  onFocus={() => setShowSearchTooltip(true)}
                  onBlur={() => setTimeout(() => setShowSearchTooltip(false), 200)}
                />
              </form>
              {showSearchTooltip && (
                <div className="absolute top-full left-0 mt-1 bg-gray-700 text-white text-sm rounded p-3 z-10 w-64">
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
              className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 flex items-center space-x-2"
            >
              <Search className="w-4 h-4" />
              <span>Search</span>
            </button>
            <button className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 flex items-center space-x-2">
              <Filter className="w-4 h-4" />
              <span>Filter List</span>
            </button>
            <button className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 flex items-center space-x-2">
              <Calendar className="w-4 h-4" />
              <span>Last Updated Date</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Breadcrumb */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <span className="text-blue-600 hover:underline cursor-pointer">Home</span>
            <span>›</span>
            <span>Authorization/Referral Dashboard</span>
          </div>
          <div className="text-blue-600 hover:underline cursor-pointer text-sm">
            Need help? Watch a demo about the Auth/Referral Dashboard.
          </div>
        </div>

        {/* Page Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="bg-orange-500 text-white text-sm font-bold px-3 py-2 rounded w-12 h-10 flex items-center justify-center">
              AR
            </div>
            <h1 className="text-3xl font-normal text-gray-800">Authorization/Referral Dashboard</h1>
          </div>
          <div className="flex items-center space-x-3">
            <button className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600">Feedback</button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">New Request</button>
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

        {/* Results and Filters */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">{filteredResults.length} Results</span>
            <div className="flex items-center space-x-2">
              <span className="text-sm">1</span>
              <span className="text-sm">2</span>
              <button className="text-sm text-blue-600 hover:underline">Next</button>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="px-3 py-1 bg-gray-200 text-gray-700 rounded text-sm hover:bg-gray-300">All Orgs</button>
            <button className="px-3 py-1 bg-gray-200 text-gray-700 rounded text-sm hover:bg-gray-300">
              All Payers
            </button>
            <button className="px-3 py-1 bg-gray-200 text-gray-700 rounded text-sm hover:bg-gray-300">
              OP, IP, REF
            </button>
            <button className="px-3 py-1 bg-gray-200 text-gray-700 rounded text-sm hover:bg-gray-300">
              All Statuses
            </button>
          </div>
        </div>

        {/* Results Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status / Last Updated
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Certificate Number
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Patient
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Payer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Submitted
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredResults.map((result) => (
                <tr key={result.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-col">
                      <button
                        onClick={() => handleStatusClick(result)}
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${result.statusColor} mb-1 hover:opacity-80 cursor-pointer`}
                      >
                        {result.status}
                      </button>
                      <span className="text-sm text-gray-500">{result.lastUpdated}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{result.certificateNumber}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div>
                      <div>
                        {result.patient.firstName} {result.patient.lastName}
                      </div>
                      <div className="text-xs text-gray-500">DOB: {result.patient.dob}</div>
                      <div className="text-xs text-gray-500">ID: {result.patient.id}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="text-sm font-medium text-gray-900">{result.payer}</div>
                      {result.payerLogo === "aetna" && (
                        <div className="ml-2 text-purple-600 font-bold text-sm">aetna</div>
                      )}
                      {result.payerLogo === "anthem" && (
                        <div className="ml-2 text-blue-600 font-bold text-sm">Anthem</div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{result.type}</div>
                    <div className="text-sm text-gray-500">{result.subType}</div>
                    <div className="text-yellow-500">⚠</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{result.submitted}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button className="text-gray-400 hover:text-gray-600">
                        <Menu className="w-4 h-4" />
                      </button>
                      <button
                        className={`${result.starred ? "text-yellow-500" : "text-gray-400"} hover:text-yellow-500`}
                      >
                        <Star className={`w-4 h-4 ${result.starred ? "fill-current" : ""}`} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
