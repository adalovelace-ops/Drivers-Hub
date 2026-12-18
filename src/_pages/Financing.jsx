"use client"

import { useState } from "react"
import { Calculator, FileText, DollarSign, Clock, Shield } from "lucide-react"

const Financing = () => {
  const [loanAmount, setLoanAmount] = useState(75000)
  const [downPayment, setDownPayment] = useState(15000)
  const [loanTerm, setLoanTerm] = useState(60)
  const [interestRate, setInterestRate] = useState(4.9)

  const calculatePayment = () => {
    const principal = loanAmount - downPayment
    const monthlyRate = interestRate / 100 / 12
    const numPayments = loanTerm
    const payment =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1)
    return payment.toFixed(2)
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Hero Section */}
      <div className="bg-black py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">FINANCING MADE EASY</h1>
          <p className="text-xl text-gray-300 mb-8">
            Get pre-approved in minutes with competitive rates and flexible terms. We work with multiple lenders to find
            you the best deal.
          </p>
          <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors">
            Apply Now
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-black rounded-lg p-8 text-center">
            <Clock className="h-12 w-12 text-orange-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-4">Quick Approval</h3>
            <p className="text-gray-400">
              Get pre-approved in as little as 60 seconds with our streamlined application process.
            </p>
          </div>
          <div className="bg-black rounded-lg p-8 text-center">
            <DollarSign className="h-12 w-12 text-orange-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-4">Competitive Rates</h3>
            <p className="text-gray-400">Interest rates starting at 3.9% APR with terms up to 84 months available.</p>
          </div>
          <div className="bg-black rounded-lg p-8 text-center">
            <Shield className="h-12 w-12 text-orange-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-4">All Credit Welcome</h3>
            <p className="text-gray-400">
              We work with customers of all credit backgrounds to find financing solutions.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Payment Calculator */}
          <div className="bg-black rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Calculator className="h-6 w-6 text-orange-500" />
              Payment Calculator
            </h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Vehicle Price</label>
                <input
                  type="number"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-3"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Down Payment</label>
                <input
                  type="number"
                  value={downPayment}
                  onChange={(e) => setDownPayment(Number(e.target.value))}
                  className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-3"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Loan Term (months)</label>
                <select
                  value={loanTerm}
                  onChange={(e) => setLoanTerm(Number(e.target.value))}
                  className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-3"
                >
                  <option value={36}>36 months</option>
                  <option value={48}>48 months</option>
                  <option value={60}>60 months</option>
                  <option value={72}>72 months</option>
                  <option value={84}>84 months</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Interest Rate (%)</label>
                <input
                  type="number"
                  step="0.1"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-3"
                />
              </div>

              <div className="bg-orange-500 rounded-lg p-6 text-center">
                <p className="text-sm text-orange-100 mb-2">Estimated Monthly Payment</p>
                <p className="text-3xl font-bold">${calculatePayment()}</p>
              </div>
            </div>
          </div>

          {/* Application Form */}
          <div className="bg-black rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <FileText className="h-6 w-6 text-orange-500" />
              Quick Application
            </h2>

            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">First Name</label>
                  <input type="text" className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-3" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Last Name</label>
                  <input type="text" className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-3" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input type="email" className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-3" />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Phone</label>
                <input type="tel" className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-3" />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Annual Income</label>
                <select className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-3">
                  <option>Select Income Range</option>
                  <option>$25,000 - $50,000</option>
                  <option>$50,000 - $75,000</option>
                  <option>$75,000 - $100,000</option>
                  <option>$100,000+</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Employment Status</label>
                <select className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-3">
                  <option>Select Status</option>
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Self-employed</option>
                  <option>Retired</option>
                </select>
              </div>

              <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-6 rounded-lg transition-colors">
                Submit Application
              </button>

              <p className="text-xs text-gray-400 text-center">
                By submitting this form, you agree to our terms and conditions. Your information is secure and will not
                be shared.
              </p>
            </form>
          </div>
        </div>

        {/* Process Steps */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center mb-12">Simple 4-Step Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-orange-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">1</span>
              </div>
              <h3 className="text-lg font-bold mb-2">Apply Online</h3>
              <p className="text-gray-400">Fill out our quick application form in just a few minutes.</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">2</span>
              </div>
              <h3 className="text-lg font-bold mb-2">Get Approved</h3>
              <p className="text-gray-400">Receive instant pre-approval with competitive rates.</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">3</span>
              </div>
              <h3 className="text-lg font-bold mb-2">Choose Vehicle</h3>
              <p className="text-gray-400">Browse our inventory and select your perfect truck.</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">4</span>
              </div>
              <h3 className="text-lg font-bold mb-2">Drive Away</h3>
              <p className="text-gray-400">Complete paperwork and drive away in your new truck!</p>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16 bg-black rounded-lg p-8">
          <h2 className="text-3xl font-bold mb-8">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold mb-2">What credit score do I need?</h3>
              <p className="text-gray-400">
                We work with all credit scores. While higher scores get better rates, we have programs for customers
                with challenged credit.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-2">How long does approval take?</h3>
              <p className="text-gray-400">
                Most applications are approved within 60 seconds. Some may require additional documentation and take
                24-48 hours.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-2">Can I trade in my current vehicle?</h3>
              <p className="text-gray-400">
                Yes! We accept trade-ins and will provide a fair market value assessment to reduce your loan amount.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-2">What documents do I need?</h3>
              <p className="text-gray-400">
                You'll need a valid driver's license, proof of income, and proof of residence. Additional documents may
                be required based on your situation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Financing
