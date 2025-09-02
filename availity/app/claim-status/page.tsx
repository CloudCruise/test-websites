"use client"

import { useState, useEffect } from "react"
import { ChevronDown, Info, Loader2, ExternalLink, RotateCcw } from "lucide-react"
import { DashboardHeader } from "@/components/dashboard-header"

export default function ClaimStatusPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [selectedOrganization, setSelectedOrganization] = useState("")
  const [selectedPayer, setSelectedPayer] = useState("")
  const [orgSearchTerm, setOrgSearchTerm] = useState("")
  const [payerSearchTerm, setPayerSearchTerm] = useState("")
  const [showOrgDropdown, setShowOrgDropdown] = useState(false)
  const [showPayerDropdown, setShowPayerDropdown] = useState(false)

  const [activeTab, setActiveTab] = useState("Member")
  const [memberSearchOption, setMemberSearchOption] = useState("Member Last Name, Date of Birth")
  const [memberLastName, setMemberLastName] = useState("")
  const [dateOfBirth, setDateOfBirth] = useState("")
  const [showMemberSearchDropdown, setShowMemberSearchDropdown] = useState(false)

  const [submissionDates, setSubmissionDates] = useState("Last 90 Days")
  const [fromDate, setFromDate] = useState("")
  const [toDate, setToDate] = useState("")
  const [showSubmissionDropdown, setShowSubmissionDropdown] = useState(false)

  const [showSearchResults, setShowSearchResults] = useState(false)
  const [selectedPatient, setSelectedPatient] = useState("")
  const [memberId, setMemberId] = useState("")
  const [patientLastName, setPatientLastName] = useState("")
  const [patientFirstName, setPatientFirstName] = useState("")
  const [patientDateOfBirth, setPatientDateOfBirth] = useState("")
  const [billedAmount, setBilledAmount] = useState("")
  const [npi, setNpi] = useState("")
  const [taxId, setTaxId] = useState("")
  const [claimType, setClaimType] = useState("")
  const [showPatientDropdown, setShowPatientDropdown] = useState(false)
  const [showClaimTypeDropdown, setShowClaimTypeDropdown] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  const organizations = ["Test Organization", "CloudCruise Organization"]
  const payers = ["Test Payer", "CloudCruise Payer"]

  const filteredOrganizations = organizations.filter((org) => org.toLowerCase().includes(orgSearchTerm.toLowerCase()))
  const filteredPayers = payers.filter((payer) => payer.toLowerCase().includes(payerSearchTerm.toLowerCase()))

  const showPlaceholder = selectedOrganization && selectedPayer

  const memberSearchOptions = ["Member Last Name, Date of Birth", "Member ID", "Social Security Number"]
  const submissionDateOptions = ["Last 90 Days", "Last 30 Days", "Last 7 Days", "Custom Range"]
  const claimTypes = ["Type A", "Type B", "Type C"]

  const handleClear = () => {
    setMemberLastName("")
    setDateOfBirth("")
    setSelectedPatient("")
    setMemberId("")
    setPatientLastName("")
    setPatientFirstName("")
    setPatientDateOfBirth("")
    setBilledAmount("")
    setNpi("")
    setTaxId("")
    setClaimType("")
  }

  const handleSearch = () => {
    console.log("Searching with:", { memberLastName, dateOfBirth })
    setShowSearchResults(true)
  }

  const handleClaimTrackerSearch = () => {
    console.log("Claim Tracker Search:", { submissionDates, fromDate, toDate })
    setShowSearchResults(true)
  }

  const handleResetSearch = () => {
    setSubmissionDates("Last 90 Days")
    setFromDate("")
    setToDate("")
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <DashboardHeader />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="flex items-center space-x-3">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            <span className="text-lg text-gray-700">Loading Claim Status...</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />

      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-blue-600 mb-6">
          <span className="hover:underline cursor-pointer">Home</span>
          <span className="text-gray-400">{">"}</span>
          <span className="text-gray-600">Select</span>
        </div>

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-orange-600 text-white text-sm font-bold flex items-center justify-center rounded">
              CS
            </div>
            <h1 className="text-2xl font-semibold text-gray-800">Claim Status</h1>
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">
              Need Help? <span className="text-blue-600 hover:underline cursor-pointer">Learn More</span>
            </span>
            <button className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded text-sm">
              Give Feedback
            </button>
          </div>
        </div>

        {/* Dropdowns */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          {/* Organization Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Organization</label>
            <div className="relative">
              <input
                type="text"
                value={selectedOrganization || orgSearchTerm}
                onChange={(e) => {
                  setOrgSearchTerm(e.target.value)
                  setSelectedOrganization("")
                  setShowOrgDropdown(true)
                }}
                onFocus={() => setShowOrgDropdown(true)}
                placeholder="Select..."
                className="w-full bg-white border border-gray-300 rounded px-3 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />

              {showOrgDropdown && (
                <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-b shadow-lg z-10 max-h-40 overflow-y-auto">
                  {filteredOrganizations.length > 0 ? (
                    filteredOrganizations.map((org) => (
                      <button
                        key={org}
                        onClick={() => {
                          setSelectedOrganization(org)
                          setOrgSearchTerm("")
                          setShowOrgDropdown(false)
                        }}
                        className="w-full text-left px-3 py-2 hover:bg-gray-50 text-gray-900"
                      >
                        {org}
                      </button>
                    ))
                  ) : (
                    <div className="px-3 py-2 text-gray-500 text-sm">No results found</div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Payer Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-1">
              <span>Payer</span>
              <Info className="w-4 h-4 text-blue-500" />
            </label>
            <div className="relative">
              <input
                type="text"
                value={selectedPayer || payerSearchTerm}
                onChange={(e) => {
                  setPayerSearchTerm(e.target.value)
                  setSelectedPayer("")
                  setShowPayerDropdown(true)
                }}
                onFocus={() => setShowPayerDropdown(true)}
                placeholder="Select..."
                className="w-full bg-white border border-gray-300 rounded px-3 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />

              {showPayerDropdown && (
                <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-b shadow-lg z-10 max-h-40 overflow-y-auto">
                  {filteredPayers.length > 0 ? (
                    filteredPayers.map((payer) => (
                      <button
                        key={payer}
                        onClick={() => {
                          setSelectedPayer(payer)
                          setPayerSearchTerm("")
                          setShowPayerDropdown(false)
                        }}
                        className="w-full text-left px-3 py-2 hover:bg-gray-50 text-gray-900"
                      >
                        {payer}
                      </button>
                    ))
                  ) : (
                    <div className="px-3 py-2 text-gray-500 text-sm">No results found</div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {showPlaceholder && !showSearchResults && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            {/* Tabs */}
            <div className="border-b border-gray-200">
              <div className="flex">
                <button
                  onClick={() => setActiveTab("Claim Tracker")}
                  className={`px-6 py-3 text-sm font-medium border-b-2 ${
                    activeTab === "Claim Tracker"
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Claim Tracker
                </button>
                <button
                  onClick={() => setActiveTab("Member")}
                  className={`px-6 py-3 text-sm font-medium border-b-2 ${
                    activeTab === "Member"
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Member
                </button>
                <button
                  onClick={() => setActiveTab("HIPAA Standard")}
                  className={`px-6 py-3 text-sm font-medium border-b-2 flex items-center space-x-1 ${
                    activeTab === "HIPAA Standard"
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <span>HIPAA Standard</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              {activeTab === "Member" && (
                <>
                  {/* Blue Banner */}
                  <div className="bg-blue-600 text-white p-3 rounded mb-6 text-sm">
                    For Federal Employee Program or other Blue plan members, please use the HIPAA Standard option
                  </div>

                  {/* Member Search Form */}
                  <div className="space-y-4">
                    {/* Member Search Options Dropdown */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-1">
                        <span>Member Search Option(s)</span>
                        <Info className="w-4 h-4 text-blue-500" />
                      </label>
                      <div className="relative">
                        <button
                          onClick={() => setShowMemberSearchDropdown(!showMemberSearchDropdown)}
                          className="w-full bg-white border border-gray-300 rounded px-3 py-2 pr-8 text-left focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                          {memberSearchOption}
                        </button>
                        <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />

                        {showMemberSearchDropdown && (
                          <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-b shadow-lg z-10">
                            {memberSearchOptions.map((option) => (
                              <button
                                key={option}
                                onClick={() => {
                                  setMemberSearchOption(option)
                                  setShowMemberSearchDropdown(false)
                                }}
                                className="w-full text-left px-3 py-2 hover:bg-gray-50 text-gray-900"
                              >
                                {option}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Member Last Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Member Last Name</label>
                      <input
                        type="text"
                        value={memberLastName}
                        onChange={(e) => setMemberLastName(e.target.value)}
                        placeholder="Enter Last Name"
                        className="w-full bg-white border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>

                    {/* Date of Birth */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
                      <input
                        type="text"
                        value={dateOfBirth}
                        onChange={(e) => setDateOfBirth(e.target.value)}
                        placeholder="mm/dd/yyyy"
                        className="w-full bg-white border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-between items-center pt-4">
                      <span className="text-sm text-gray-600">Claim Status Version 3.0</span>
                      <div className="flex space-x-3">
                        <button
                          onClick={handleClear}
                          className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded text-sm"
                        >
                          Clear
                        </button>
                        <button
                          onClick={handleSearch}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded text-sm"
                        >
                          Search
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {activeTab === "Claim Tracker" && (
                <div className="space-y-6">
                  <h2 className="text-lg font-medium text-gray-900">Claim Tracker</h2>

                  <div className="grid grid-cols-2 gap-8">
                    {/* Submission Dates */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <span className="text-red-500">*</span> Submission Dates
                      </label>
                      <div className="relative">
                        <button
                          onClick={() => setShowSubmissionDropdown(!showSubmissionDropdown)}
                          className="w-full bg-white border border-gray-300 rounded px-3 py-2 pr-8 text-left focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                          {submissionDates}
                        </button>
                        <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />

                        {showSubmissionDropdown && (
                          <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-b shadow-lg z-10">
                            {submissionDateOptions.map((option) => (
                              <button
                                key={option}
                                onClick={() => {
                                  setSubmissionDates(option)
                                  setShowSubmissionDropdown(false)
                                }}
                                className="w-full text-left px-3 py-2 hover:bg-gray-50 text-gray-900"
                              >
                                {option}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Service Dates */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Service Dates (from - to)</label>
                      <div className="flex space-x-2">
                        <input
                          type="text"
                          value={fromDate}
                          onChange={(e) => setFromDate(e.target.value)}
                          placeholder="From Date"
                          className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                        <span className="flex items-center text-gray-500">-</span>
                        <input
                          type="text"
                          value={toDate}
                          onChange={(e) => setToDate(e.target.value)}
                          placeholder="To Date"
                          className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Dates must be within a three month period</p>
                    </div>
                  </div>

                  {/* Buttons and Version */}
                  <div className="flex justify-between items-center pt-4">
                    <span className="text-sm text-gray-600">Claim Status Version 3.0</span>
                    <div className="flex space-x-3">
                      <button
                        onClick={handleClaimTrackerSearch}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded text-sm"
                      >
                        Search
                      </button>
                      <button
                        onClick={handleResetSearch}
                        className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded text-sm flex items-center space-x-2"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>Reset Search</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "HIPAA Standard" && (
                <div className="text-center py-8">
                  <p className="text-gray-500">HIPAA Standard content would be displayed here</p>
                </div>
              )}
            </div>
          </div>
        )}

        {showPlaceholder && showSearchResults && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            {/* Tabs */}
            <div className="border-b border-gray-200">
              <div className="flex">
                <button
                  onClick={() => setActiveTab("Claim Tracker")}
                  className={`px-6 py-3 text-sm font-medium border-b-2 ${
                    activeTab === "Claim Tracker"
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Claim Tracker
                </button>
                <button
                  onClick={() => setActiveTab("Member")}
                  className={`px-6 py-3 text-sm font-medium border-b-2 ${
                    activeTab === "Member"
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Member
                </button>
                <button
                  onClick={() => setActiveTab("HIPAA Standard")}
                  className={`px-6 py-3 text-sm font-medium border-b-2 flex items-center space-x-1 ${
                    activeTab === "HIPAA Standard"
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <span>HIPAA Standard</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Search Results Layout */}
            <div className="flex">
              {/* Sidebar - 1/6 width */}
              <div className="w-1/6 border-r border-gray-200 p-4 bg-gray-50">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-600">Filter</span>
                  <button className="text-sm text-blue-600 hover:underline">Collapse</button>
                </div>

                {/* Patient Information Section */}
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-gray-700 mb-3">PATIENT INFORMATION</h3>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs text-gray-600 mb-1 flex items-center space-x-1">
                        <span>Select a Patient</span>
                        <Info className="w-3 h-3 text-blue-500" />
                      </label>
                      <div className="relative">
                        <button
                          onClick={() => setShowPatientDropdown(!showPatientDropdown)}
                          className="w-full bg-white border border-gray-300 rounded px-2 py-1 text-left text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                        >
                          {selectedPatient || "Select..."}
                        </button>
                        <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs text-gray-600 mb-1 flex items-center space-x-1">
                        <span>Member ID</span>
                        <Info className="w-3 h-3 text-blue-500" />
                      </label>
                      <input
                        type="text"
                        value={memberId}
                        onChange={(e) => setMemberId(e.target.value)}
                        className="w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Patient Last Name</label>
                      <input
                        type="text"
                        value={patientLastName}
                        onChange={(e) => setPatientLastName(e.target.value)}
                        className="w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Patient First Name</label>
                      <input
                        type="text"
                        value={patientFirstName}
                        onChange={(e) => setPatientFirstName(e.target.value)}
                        className="w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Patient Date of Birth</label>
                      <input
                        type="text"
                        value={patientDateOfBirth}
                        onChange={(e) => setPatientDateOfBirth(e.target.value)}
                        placeholder="mm/dd/yyyy"
                        className="w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Claim Information Section */}
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-gray-700 mb-3">CLAIM INFORMATION</h3>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Billed Amount</label>
                      <input
                        type="text"
                        value={billedAmount}
                        onChange={(e) => setBilledAmount(e.target.value)}
                        className="w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-gray-600 mb-1 flex items-center space-x-1">
                        <span>NPI</span>
                        <Info className="w-3 h-3 text-blue-500" />
                      </label>
                      <input
                        type="text"
                        value={npi}
                        onChange={(e) => setNpi(e.target.value)}
                        className="w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-gray-600 mb-1 flex items-center space-x-1">
                        <span>Tax ID</span>
                        <Info className="w-3 h-3 text-blue-500" />
                      </label>
                      <input
                        type="text"
                        value={taxId}
                        onChange={(e) => setTaxId(e.target.value)}
                        className="w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Claim Type</label>
                      <div className="relative">
                        <button
                          onClick={() => setShowClaimTypeDropdown(!showClaimTypeDropdown)}
                          className="w-full bg-white border border-gray-300 rounded px-2 py-1 text-left text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                        >
                          {claimType || "Select..."}
                        </button>
                        <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col space-y-2">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs">
                    Save Search
                  </button>
                  <button className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded text-xs">Clear</button>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs">Filter</button>
                </div>
              </div>

              {/* Main Content - 5/6 width */}
              <div className="flex-1 p-6">
                <h2 className="text-lg font-medium text-gray-900 mb-4">Claims Results</h2>

                {/* Placeholder Table */}
                <div className="overflow-x-auto">
                  <table className="w-full border border-gray-200 rounded-lg">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                          Claim ID
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                          Patient Name
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                          Service Date
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                          Provider
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                          Billed Amount
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                          Paid Amount
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                          Status
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                          Payer
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                          Submission Date
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {[...Array(5)].map((_, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="px-4 py-3 text-sm text-gray-900">CLM-{1000 + index}</td>
                          <td className="px-4 py-3 text-sm text-gray-900">Patient {index + 1}</td>
                          <td className="px-4 py-3 text-sm text-gray-900">08/22/2025</td>
                          <td className="px-4 py-3 text-sm text-gray-900">Provider {index + 1}</td>
                          <td className="px-4 py-3 text-sm text-gray-900">
                            ${(Math.random() * 1000 + 100).toFixed(2)}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-900">${(Math.random() * 800 + 50).toFixed(2)}</td>
                          <td className="px-4 py-3 text-sm">
                            <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                              Paid
                            </span>
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-900">Insurance Co.</td>
                          <td className="px-4 py-3 text-sm text-gray-900">08/20/2025</td>
                          <td className="px-4 py-3 text-sm">
                            <button className="text-blue-600 hover:underline">View</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-4 text-sm text-gray-600">Claim Status Version 3.0</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
