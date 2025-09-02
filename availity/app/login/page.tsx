import { LoginForm } from "@/components/login-form"
import { AvailityLogo } from "@/components/availity-logo"

export default function LoginPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left side - centered login */}
      <div className="flex-1 bg-gray-100 flex flex-col">
        {/* Main content (logo + form) */}
        <div className="flex-1 flex flex-col items-center justify-center px-4">
          <div className="mb-6">
            <AvailityLogo />
          </div>
          <LoginForm />
        </div>

        {/* Footer always at bottom */}
        <footer className="py-6 px-4">
          <div className="text-center text-sm text-gray-600">
            © 2025 Availity LLC. All rights reserved.{" "}
            <a href="#" className="text-blue-600 hover:underline">
              Privacy Policy
            </a>
          </div>
        </footer>
      </div>

      {/* Right side */}
      <div className="flex-1 bg-white flex items-center justify-center px-8">
        <div className="max-w-md w-full">
          <h2 className="text-3xl font-semibold text-gray-900 mb-6">New to Availity?</h2>
          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            Create a free account and discover all the benefits of using Availity.
          </p>

          <div className="space-y-4 mb-8">
            {[
              "Free, real-time access to hundreds of payers",
              "Check eligibility, submit claims, collect patient payments and track ERAs",
              "Update your provider profiles",
              "Manage quality-of-care paperwork",
            ].map((text) => (
              <div key={text} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <span className="text-gray-700">{text}</span>
              </div>
            ))}
          </div>

          <button className="w-full py-3 px-6 border border-gray-300 text-gray-700 font-medium rounded-md hover:bg-gray-50 transition-colors">
            Create a Free Account
          </button>
        </div>
      </div>
    </div>
  )
}
