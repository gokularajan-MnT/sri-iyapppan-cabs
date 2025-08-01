"use client"

import { useState } from "react"
import { AppSidebar } from "@/components/app-sidebar"
import { EnhancedDashboard } from "@/components/enhanced-dashboard"
import { EnhancedUserManagement } from "@/components/enhanced-user-management"
import { EnhancedVehicleManagement } from "@/components/enhanced-vehicle-management"
import { EnhancedBookingManagement } from "@/components/enhanced-booking-management"
import { FareManagement } from "@/components/fare-management"
import { EnhancedInvoiceManagement } from "@/components/enhanced-invoice-management"
import { ReportsAnalytics } from "@/components/reports-analytics"
import { NotificationsFeedback } from "@/components/notifications-feedback"
import { WhatsAppIntegration } from "@/components/whatsapp-integration"
import { Settings } from "@/components/settings"

export default function AdminPortal() {
  const [activeSection, setActiveSection] = useState("dashboard")

  const renderContent = () => {
    switch (activeSection) {
      case "dashboard":
        return <EnhancedDashboard setActiveSection={setActiveSection} />
      case "users":
        return <EnhancedUserManagement />
      case "vehicles":
        return <EnhancedVehicleManagement />
      case "bookings":
        return <EnhancedBookingManagement />
      case "fares":
        return <FareManagement />
      case "invoices":
        return <EnhancedInvoiceManagement />
      case "reports":
        return <ReportsAnalytics />
      case "notifications":
        return <NotificationsFeedback />
      case "whatsapp":
        return <WhatsAppIntegration />
      case "settings":
        return <Settings />
      default:
        return <EnhancedDashboard setActiveSection={setActiveSection} />
    }
  }

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <AppSidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      <div className="flex flex-col">{renderContent()}</div>
    </div>
  )
}
