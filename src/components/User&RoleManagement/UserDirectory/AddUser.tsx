"use client"

import * as React from "react"
import {
  X,
  ChevronRight,
  ArrowLeft,
  User,
  Building2,
  Shield,
  Lock,
  Check,
  Eye,
  UserPlus,
} from "lucide-react"
import { COLORS, FONTS } from "../../../constant/index" 

interface AddUserModalProps {
  isOpen: boolean
  onClose: () => void
}

export function AddUserModal({ isOpen, onClose }: AddUserModalProps) {
  const [step, setStep] = React.useState(1)
  const [formData, setFormData] = React.useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    role: "Super-Admin",
    department: "IT",
    username: "",
  })

  if (!isOpen) return null

  const totalSteps = 4
  const progress = (step / totalSteps) * 100

  const nextStep = () => setStep((prev) => Math.min(prev + 1, totalSteps))
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1))

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">

        {/* Header */}
        <div className="p-6 border-b border-gray-100 flex justify-between items-start bg-white sticky top-0 z-10">
          <div>
            <h2 style={FONTS.headers} className="text-gray-900">Add New User</h2>
            <p style={FONTS.headers_description} className="text-gray-500 mt-1">Create a new user account with role-based access control</p>
          </div>
          <button 
            onClick={onClose} 
            className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-lg hover:bg-gray-100 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-6 py-5 bg-gray-50 border-b border-gray-200">
          <div className="flex justify-between text-sm mb-3">
            <span style={FONTS.card_subDescripription} className="text-gray-600 font-medium">
              Step {step} of {totalSteps}
            </span>
            <span style={FONTS.card_subDescripription} className="text-blue-600 font-medium">{Math.round(progress)}% Complete</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full mb-6">
            <div 
              className="h-full rounded-full transition-all duration-300" 
              style={{ 
                width: `${progress}%`,
                backgroundColor: COLORS.primary_black
              }} 
            />
          </div>

          <div className="relative flex items-center justify-between px-12">
            <div className="absolute left-20 right-20 top-1/3 -translate-y-1/2 h-0.5 bg-gray-900 z-0" />

            <StepIndicator currentStep={step} stepNumber={1} icon={User} label="Personal Info" />
            <StepIndicator currentStep={step} stepNumber={2} icon={Building2} label="Organization" />
            <StepIndicator currentStep={step} stepNumber={3} icon={Shield} label="Role & Access" />
            <StepIndicator currentStep={step} stepNumber={4} icon={Lock} label="Account Setup" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="p-8">
            {step === 1 && <StepPersonalInfo formData={formData} setFormData={setFormData} />}
            {step === 2 && <StepOrganization />}
            {step === 3 && <StepRoleAccess />}
            {step === 4 && <StepAccountSetup formData={formData} />}
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100 flex justify-between items-center bg-white sticky bottom-0">
          <button
            onClick={step === 1 ? onClose : prevStep}
            style={FONTS.button_Text}
            className="h-11 px-6 border border-gray-300 rounded-lg bg-white text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2 cursor-pointer"
          >
            {step === 1 ? "Cancel" : (
              <>
                <ArrowLeft className="h-4 w-4" />
                Back
              </>
            )}
          </button>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              style={FONTS.button_Text}
              className="h-11 px-6 border border-gray-300 rounded-lg bg-white text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              Cancel
            </button>

            {step < 4 ? (
              <button 
                onClick={nextStep} 
                style={{ ...FONTS.button_Text, backgroundColor: COLORS.button_black }}
                className="h-11 px-6 rounded-lg text-white hover:bg-gray-800 transition-colors flex items-center gap-2 cursor-pointer"
              >
                Next Step
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button 
                onClick={onClose} 
                style={{ ...FONTS.button_Text, backgroundColor: COLORS.button_black }}
                className="h-11 px-6 rounded-lg text-white hover:bg-gray-800 transition-colors flex items-center gap-2 cursor-pointer"
              >
                <UserPlus className="h-4 w-4" />
                Create User
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function StepIndicator({ currentStep, stepNumber, icon: Icon, label }: any) {
  const isActive = currentStep === stepNumber
  const isCompleted = currentStep > stepNumber

  return (
    <div className="flex flex-col items-center gap-2 bg-transparent z-10">
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300 cursor-pointer ${
          isActive
            ? "border-green-500 text-white shadow-sm"
            : isCompleted
              ? "border-green-500 text-white"
              : "bg-white border-gray-300 text-gray-400"
        }`}
        style={{ backgroundColor: isActive || isCompleted ? COLORS.sidebar_red : 'white' }}
      >
        {isCompleted ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
      </div>
      <span 
        style={FONTS.card_subDescripription}
        className={`font-medium transition-colors ${isActive || isCompleted ? "text-gray-900" : "text-gray-500"}`}
      >
        {label}
      </span>
    </div>
  )
}

function StepPersonalInfo({ formData, setFormData }: any) {
  return (
    <div className="space-y-6">
      <div>
        <h3 style={FONTS.card_headers} className="text-gray-900 mb-1">Personal Information</h3>
        <p style={FONTS.headers_description} className="text-gray-500">Basic details about the user</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label style={FONTS.Table_Body} className="text-gray-700">First Name</label>
          <input
            value={formData.firstName}
            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
            style={FONTS.Table_Body}
            className="w-full h-11 border border-gray-300 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent"
          />
        </div>

        <div className="space-y-2">
          <label style={FONTS.Table_Body} className="text-gray-700">Last Name</label>
          <input
            value={formData.lastName}
            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
            style={FONTS.Table_Body}
            className="w-full h-11 border border-gray-300 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent"
          />
        </div>

        <div className="space-y-2">
          <label style={FONTS.Table_Body} className="text-gray-700">Email</label>
          <input
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            style={FONTS.Table_Body}
            className="w-full h-11 border border-gray-300 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent"
          />
        </div>

        <div className="space-y-2">
          <label style={FONTS.Table_Body} className="text-gray-700">Phone Number</label>
          <input 
            defaultValue="+1 9876543567" 
            style={FONTS.Table_Body}
            className="w-full h-11 border border-gray-300 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent" 
          />
        </div>

        <div className="space-y-2">
          <label style={FONTS.Table_Body} className="text-gray-700">Date Of Birth</label>
          <input 
            type="date" 
            style={FONTS.Table_Body}
            className="w-full h-11 border border-gray-300 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent" 
          />
        </div>

        <div className="space-y-2">
          <label style={FONTS.Table_Body} className="text-gray-700">Gender</label>
          <select style={FONTS.Table_Body} className="w-full h-11 border border-gray-300 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent cursor-pointer">
            <option>Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </div>

        <div className="space-y-2">
          <label style={FONTS.Table_Body} className="text-gray-700">Nationality</label>
          <input 
            defaultValue="American" 
            style={FONTS.Table_Body}
            className="w-full h-11 border border-gray-300 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent" 
          />
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <h4 style={FONTS.card_headers} className="text-blue-900">Information</h4>
        <p style={FONTS.headers_description} className="text-blue-700 mt-1">
          Personal information is used for identification and communication purposes. Ensure all details are accurate.
        </p>
      </div>
    </div>
  )
}

function StepOrganization() {
  return (
    <div className="space-y-6">
      <div>
        <h3 style={FONTS.card_headers} className="text-gray-900 mb-1">Organization Information</h3>
        <p style={FONTS.headers_description} className="text-gray-500">Company and employment details</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label style={FONTS.Table_Body} className="text-gray-700">Organization</label>
          <select style={FONTS.Table_Body} className="w-full h-11 border border-gray-300 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent cursor-pointer">
            <option>Select Organization</option>
            <option>Acme Corp</option>
            <option>Global Solutions</option>
          </select>
        </div>

        <div className="space-y-2">
          <label style={FONTS.Table_Body} className="text-gray-700">Employee ID</label>
          <input 
            style={FONTS.Table_Body}
            className="w-full h-11 border border-gray-300 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent" 
            placeholder="Auto-generated" 
          />
        </div>

        <div className="space-y-2">
          <label style={FONTS.Table_Body} className="text-gray-700">Department</label>
          <select style={FONTS.Table_Body} className="w-full h-11 border border-gray-300 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent cursor-pointer">
            <option>Select Department</option>
            <option>IT</option>
            <option>HR</option>
            <option>Finance</option>
          </select>
        </div>

        <div className="space-y-2">
          <label style={FONTS.Table_Body} className="text-gray-700">Designation</label>
          <input 
            defaultValue="Senior Software Engineer" 
            style={FONTS.Table_Body}
            className="w-full h-11 border border-gray-300 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent" 
          />
        </div>

        <div className="space-y-2">
          <label style={FONTS.Table_Body} className="text-gray-700">Reporting Manager</label>
          <select style={FONTS.Table_Body} className="w-full h-11 border border-gray-300 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent cursor-pointer">
            <option>Select Manager</option>
            <option>Sarah Johnson</option>
            <option>Mike Brown</option>
          </select>
        </div>

        <div className="space-y-2">
          <label style={FONTS.Table_Body} className="text-gray-700">Office Location</label>
          <select style={FONTS.Table_Body} className="w-full h-11 border border-gray-300 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent cursor-pointer">
            <option>Select Location</option>
            <option>New York</option>
            <option>London</option>
          </select>
        </div>

        <div className="space-y-2">
          <label style={FONTS.Table_Body} className="text-gray-700">Joining Date</label>
          <input 
            type="date" 
            style={FONTS.Table_Body}
            className="w-full h-11 border border-gray-300 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent" 
          />
        </div>

        <div className="space-y-2">
          <label style={FONTS.Table_Body} className="text-gray-700">Employment Type</label>
          <select style={FONTS.Table_Body} className="w-full h-11 border border-gray-300 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent cursor-pointer">
            <option>Select Type</option>
            <option>Full Time</option>
            <option>Contract</option>
          </select>
        </div>
      </div>
    </div>
  )
}

function StepRoleAccess() {
  return (
    <div className="space-y-8">
      <div>
        <h3 style={FONTS.card_headers} className="text-gray-900 mb-1">Role & Access Control</h3>
        <p style={FONTS.headers_description} className="text-gray-500">Define user permissions and access levels</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label style={FONTS.Table_Body} className="text-gray-700">User Role</label>
          <select style={FONTS.Table_Body} className="w-full h-11 border border-gray-300 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent cursor-pointer">
            <option>Select Role</option>
            <option>Admin</option>
            <option>User</option>
          </select>
        </div>

        <div className="space-y-2">
          <label style={FONTS.Table_Body} className="text-gray-700">Access Level</label>
          <select style={FONTS.Table_Body} className="w-full h-11 border border-gray-300 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent cursor-pointer">
            <option>Select Level</option>
            <option>Level 1</option>
            <option>Level 2</option>
          </select>
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 style={FONTS.card_headers} className="text-gray-900">Module Access</h3>
          <span style={FONTS.headers_description} className="text-gray-500">0 of 12 Selected</span>
        </div>

        <div className="space-y-6">
          <div>
            <h4 style={FONTS.Table_Header} className="text-gray-700 mb-3">HR</h4>
            <div className="grid grid-cols-2 gap-3">
              {[
                "Recruitment",
                "Leave Management",
                "Performance Appraisal",
                "Learning & Development",
                "Employee Onboarding",
                "Exit Management",
              ].map((item) => (
                <label
                  key={item}
                  className="flex items-center gap-3 border border-gray-200 rounded-lg p-3 cursor-pointer hover:bg-gray-50 transition-colors"
                >
                  <input type="checkbox" className="h-4 w-4 text-blue-600 rounded focus:ring-blue-500" />
                  <span style={FONTS.Table_Body} className="text-gray-700">{item}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h4 style={FONTS.Table_Header} className="text-gray-700 mb-3">Finance</h4>
            <div className="grid grid-cols-2 gap-3">
              {["Recruitment", "Asset Management", "Document Management", "Task Management"].map((item, idx) => (
                <label 
                  key={idx} 
                  className="flex items-center gap-3 border border-gray-200 rounded-lg p-3 cursor-pointer hover:bg-gray-50 transition-colors"
                >
                  <input type="checkbox" className="h-4 w-4 text-blue-600 rounded focus:ring-blue-500" />
                  <span style={FONTS.Table_Body} className="text-gray-700">{item}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h4 style={FONTS.Table_Header} className="text-gray-700 mb-3">Analytics</h4>
            <label className="flex items-center gap-3 border border-gray-200 rounded-lg p-3 cursor-pointer hover:bg-gray-50 transition-colors">
              <input type="checkbox" className="h-4 w-4 text-blue-600 rounded focus:ring-blue-500" />
              <span style={FONTS.Table_Body} className="text-gray-700">HR Analytics</span>
            </label>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button style={FONTS.car_buttons} className="h-10 px-4 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer">
            Select All
          </button>
          <button style={FONTS.car_buttons} className="h-10 px-4 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer">
            Clear All
          </button>
        </div>
      </div>
    </div>
  )
}

function StepAccountSetup({ formData }: any) {
  return (
    <div className="space-y-8">
      <div>
        <h3 style={FONTS.card_headers} className="text-gray-900 mb-1">Account Settings</h3>
        <p style={FONTS.headers_description} className="text-gray-500">Configure login credentials and preferences</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label style={FONTS.Table_Body} className="text-gray-700">User Name</label>
          <input 
            defaultValue="John Deo" 
            style={FONTS.Table_Body}
            className="w-full h-11 border border-gray-300 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent" 
          />
          <p style={FONTS.card_subDescripription} className="text-gray-500">Username for login</p>
        </div>

        <div className="space-y-2">
          <label style={FONTS.Table_Body} className="text-gray-700">Password</label>
          <div className="relative">
            <input
              type="password"
              defaultValue="0000000000"
              style={FONTS.Table_Body}
              className="w-full h-11 border border-gray-300 rounded-lg px-3 pr-10 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent" 
            />
            <Eye className="absolute right-3 top-3 h-5 w-5 text-gray-400 cursor-pointer hover:text-gray-600" />
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {[
          "Generate temporary password",
          "Require password change on first login",
          "Send welcome email",
        ].map((label, idx) => (
          <label key={idx} className="flex items-start gap-3 bg-gray-50 p-4 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
            <input type="checkbox" defaultChecked className="mt-0.5 h-4 w-4 text-gray-800 rounded focus:ring-gray-500" />
            <div className="flex-1">
              <p style={FONTS.Table_Body} className="text-gray-700">{label}</p>
              <p style={FONTS.card_subDescripription} className="text-gray-500 mt-1">Description about {label.toLowerCase()}</p>
            </div>
          </label>
        ))}
      </div>

      <div className="border border-green-200 bg-green-50 rounded-xl p-6">
        <h4 style={FONTS.card_headers} className="text-green-800 mb-4">USER SUMMARY</h4>
        <div className="grid grid-cols-3 gap-y-4">
          <div>
            <p style={FONTS.card_subDescripription} className="text-green-700 mb-1">Name:</p>
            <p style={FONTS.Table_Body_2} className="text-green-900">{formData.firstName} {formData.lastName}</p>
          </div>
          <div>
            <p style={FONTS.card_subDescripription} className="text-green-700 mb-1">Email:</p>
            <p style={FONTS.Table_Body_2} className="text-green-900">{formData.email}</p>
          </div>
          <div>
            <p style={FONTS.card_subDescripription} className="text-green-700 mb-1">Role:</p>
            <p style={FONTS.Table_Body_2} className="text-green-900">{formData.role}</p>
          </div>
          <div>
            <p style={FONTS.card_subDescripription} className="text-green-700 mb-1">Department:</p>
            <p style={FONTS.Table_Body_2} className="text-green-900">{formData.department}</p>
          </div>
          <div>
            <p style={FONTS.card_subDescripription} className="text-green-700 mb-1">Modules:</p>
            <p style={FONTS.Table_Body_2} className="text-green-900">12 selected</p>
          </div>
          <div>
            <p style={FONTS.card_subDescripription} className="text-green-700 mb-1">Username:</p>
            <p style={FONTS.Table_Body_2} className="text-green-900">Not set</p>
          </div>
        </div>
      </div>
    </div>
  )
}
