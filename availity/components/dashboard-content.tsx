"use client"

import { AlertTriangle, Mail, User } from "lucide-react"

export function DashboardContent() {
  return (
    <div className="flex bg-gray-50 min-h-screen">
      {/* Main content */}
      <div className="flex-1 p-6">
        {/* Notification Center */}
        <div className="bg-white rounded-md shadow-sm border mb-6">
          <div className="bg-slate-600 text-white px-4 py-3 rounded-t-md flex items-center">
            <span className="bg-slate-700 text-white px-2 py-1 rounded text-xs mr-3 font-medium">N</span>
            <span className="font-medium">Notification Center</span>
          </div>

          <div className="p-4 space-y-4">
            <div className="flex items-start justify-between border-b border-gray-200 pb-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                <div className="flex-1">
                  <h3 className="text-blue-600 font-medium leading-tight">
                    You verified your provider directory information last quarter. Thank you!
                  </h3>
                  <p className="text-gray-600 text-sm mt-1">
                    Get a jump on the new quarter and check your profile today.
                  </p>
                </div>
              </div>
              <div className="text-right text-sm text-gray-500 flex-shrink-0 ml-4">
                <div className="mb-2">8/21/2025 3:41 am</div>
                <button className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-xs font-medium">
                  Take Action
                </button>
              </div>
            </div>

            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <div className="flex-1">
                  <h3 className="text-blue-600 font-medium leading-tight">
                    Review your open Attachment's requests in your work queue.
                  </h3>
                  <p className="text-gray-600 text-sm mt-1">
                    Please review your work queue and submit the requested documentation.
                  </p>
                </div>
              </div>
              <div className="text-right text-sm text-gray-500 flex-shrink-0 ml-4">
                <div>8/19/2025 11:33 pm</div>
              </div>
            </div>
          </div>
        </div>

        {/* My Top Applications */}
        <div className="mb-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">My Top Applications</h2>
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-white border border-gray-200 rounded-md p-6 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-slate-600 text-white w-16 h-16 rounded-md mx-auto mb-3 flex items-center justify-center text-xl font-bold">
                CS
              </div>
              <h3 className="font-medium text-gray-900 text-sm">Claim Status</h3>
            </div>

            <div className="bg-white border border-gray-200 rounded-md p-6 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-slate-600 text-white w-16 h-16 rounded-md mx-auto mb-3 flex items-center justify-center">
                <div className="w-8 h-6 border-2 border-white rounded-sm"></div>
              </div>
              <h3 className="font-medium text-gray-900 text-sm">Manage My Organization</h3>
            </div>

            <div className="bg-white border border-gray-200 rounded-md p-6 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-slate-600 text-white w-16 h-16 rounded-md mx-auto mb-3 flex items-center justify-center text-xl font-bold">
                PDM
              </div>
              <h3 className="font-medium text-gray-900 text-sm">Provider Data Management</h3>
            </div>

            <div className="bg-white border border-gray-200 rounded-md p-6 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-orange-600 text-white w-16 h-16 rounded-md mx-auto mb-3 flex items-center justify-center text-xl font-bold">
                A&R
              </div>
              <h3 className="font-medium text-gray-900 text-sm">Authorizations & Referrals</h3>
            </div>
          </div>
        </div>

        {/* News and Announcements */}
        <div className="bg-white rounded-md shadow-sm border">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">News and Announcements</h2>
            <span className="bg-red-600 text-white px-2 py-1 rounded text-xs font-medium">NEW ALERT</span>
          </div>

          <div className="p-4 space-y-4">
            <div className="flex items-start justify-between border-b border-gray-200 pb-4">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
                <div>
                  <h3 className="font-medium text-gray-900">Humana Production Maintenance - 08/24/2025</h3>
                  <p className="text-gray-600 text-sm mt-1">
                    Claims, Eligibility & Benefit, Claim Status, AuthReferral transactions will be unavailable Sun,
                    8/24/2025, from 12:00am ET to 4:00am ET.
                  </p>
                  <button className="text-blue-600 text-sm mt-1">More...</button>
                </div>
              </div>
              <div className="text-sm text-gray-500">08/22/2025</div>
            </div>

            <div className="flex items-start justify-between border-b border-gray-200 pb-4">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
                <div>
                  <h3 className="font-medium text-gray-900">Molina Healthcare Maintenance</h3>
                  <p className="text-gray-600 text-sm mt-1">
                    The Availity Provider Portal will be unavailable due to system maintenance on Friday August 22nd,
                    2025, from 6:00 pm PDT until Saturday August 23rd, 2025, at 1:00 am PDT. We apologize
                  </p>
                  <button className="text-blue-600 text-sm mt-1">More...</button>
                </div>
              </div>
              <div className="text-sm text-gray-500">08/20/2025</div>
            </div>

            <div className="flex items-start justify-between border-b border-gray-200 pb-4">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
                <div>
                  <h3 className="font-medium text-gray-900">Humana Production Maintenance 8/22/2025</h3>
                  <p className="text-gray-600 text-sm mt-1">
                    Authorization and Referral transactions will be unavailable from Fri, 8/22/2025, at 10pm to Sat,
                    8/23/2025 at 9:30am ET. If you have an urgent request during this time, please call 1-800-523-
                  </p>
                  <button className="text-blue-600 text-sm mt-1">More...</button>
                </div>
              </div>
              <div className="text-sm text-gray-500">08/19/2025</div>
            </div>

            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-blue-600 font-medium">Essentials 2-Step Authentication Is Changing</h3>
                <p className="text-gray-600 text-sm mt-1">
                  To enhance security, SMS and voice 2-step authentication methods will be phased out in Essentials over
                  the coming months. Watch a quick demo to update your method today.
                </p>
              </div>
              <div className="text-sm text-gray-500">08/19/2025</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right sidebar */}
      <div className="w-80 p-6 space-y-6">
        {/* Messaging */}
        <div className="bg-white rounded-md shadow-sm border">
          <div className="bg-gray-100 px-4 py-3 border-b border-gray-200 rounded-t-md">
            <h3 className="font-medium text-gray-900">Messaging</h3>
          </div>
          <div className="p-4">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-slate-600 text-white w-12 h-12 rounded-md flex items-center justify-center font-bold">
                AM
              </div>
              <div className="text-sm space-y-1">
                <div className="text-blue-600 hover:text-blue-800 cursor-pointer">Unassigned</div>
                <div className="text-blue-600 hover:text-blue-800 cursor-pointer">Unread</div>
                <div className="text-blue-600 hover:text-blue-800 cursor-pointer">Pending</div>
                <div className="text-blue-600 hover:text-blue-800 cursor-pointer">Recently Resolved</div>
              </div>
            </div>
          </div>
        </div>

        {/* Digital Correspondence */}
        <div className="bg-white rounded-md shadow-sm border">
          <div className="bg-gray-100 px-4 py-3 border-b border-gray-200 rounded-t-md flex items-center space-x-2">
            <Mail className="h-4 w-4" />
            <h3 className="font-medium text-gray-900">Digital Correspondence</h3>
          </div>
          <div className="p-4">
            <p className="text-blue-600 text-sm mb-2">You have 0 unread letters received in the last 30 days</p>
            <button className="text-blue-600 hover:text-blue-800 text-sm">View Inbox</button>
          </div>
        </div>

        {/* My Account Dashboard */}
        <div className="bg-white rounded-md shadow-sm border">
          <div className="bg-gray-100 px-4 py-3 border-b border-gray-200 rounded-t-md">
            <h3 className="font-medium text-gray-900">My Account Dashboard</h3>
          </div>
          <div className="p-4 space-y-2 text-sm">
            <div className="text-blue-600 hover:text-blue-800 cursor-pointer">Add User (Retiring soon)</div>
            <div className="text-blue-600 hover:text-blue-800 cursor-pointer">Manage My Organization</div>
            <div className="text-blue-600 hover:text-blue-800 cursor-pointer">'How To' Guide for Dental Providers</div>
            <div className="text-blue-600 hover:text-blue-800 cursor-pointer">Enrollments Center</div>
            <div className="text-blue-600 hover:text-blue-800 cursor-pointer">FTP and EDI Connection Services</div>
            <div className="text-blue-600 hover:text-blue-800 cursor-pointer">EDI Companion Guide</div>
            <div className="text-blue-600 hover:text-blue-800 cursor-pointer">Invite Users</div>
            <div className="text-blue-600 hover:text-blue-800 cursor-pointer">My Account</div>
            <div className="text-blue-600 hover:text-blue-800 cursor-pointer">Manage My Teams</div>
            <div className="flex items-center justify-end mt-4">
              <div className="bg-gray-200 w-12 h-12 rounded-full flex items-center justify-center">
                <User className="h-6 w-6 text-gray-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Stay Connected Banner */}
        <div className="bg-gradient-to-br from-blue-900 to-blue-700 text-white rounded-md p-4 relative overflow-hidden shadow-sm">
          <div className="relative z-10">
            <h3 className="text-yellow-400 font-bold text-lg mb-1">Stay Connected with</h3>
            <h3 className="text-yellow-400 font-bold text-lg mb-2">Availity Insider</h3>
            <p className="text-sm opacity-90">Your provider newsletter with tips, sneak peeks, and more!</p>
          </div>
          <div className="absolute inset-0 opacity-20">
            <div className="w-full h-full bg-gradient-to-br from-blue-400 to-transparent"></div>
          </div>
        </div>
      </div>
    </div>
  )
}
