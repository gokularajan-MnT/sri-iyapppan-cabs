"use client"

import type React from "react"

import { Bell, Book, Car, Home, LineChart, Menu, Settings, Users, Wallet, MessageSquare, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import Link from "next/link"

type AppSidebarProps = {
  activeSection: string
  setActiveSection: (section: string) => void
}

export function AppSidebar({ activeSection, setActiveSection }: AppSidebarProps) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "bookings", label: "Bookings", icon: Book },
    { id: "users", label: "Users", icon: Users },
    { id: "vehicles", label: "Vehicles", icon: Car },
    { id: "fares", label: "Fares", icon: Wallet },
    { id: "invoices", label: "Invoices", icon: FileText },
    { id: "reports", label: "Reports", icon: LineChart },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "whatsapp", label: "WhatsApp", icon: MessageSquare },
    { id: "settings", label: "Settings", icon: Settings },
  ]

  const NavLink = ({ id, label, icon: Icon }: { id: string; label: string; icon: React.ElementType }) => (
    <button
      onClick={() => setActiveSection(id)}
      className={`flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted/50 ${activeSection === id ? "bg-muted text-primary font-medium" : ""}`}
    >
      <Icon className="h-4 w-4" />
      {label}
    </button>
  )

  const SidebarContent = () => (
    <>
      <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Car className="h-6 w-6 text-primary" />
          <span className="">Sri Ayyappan Cabs</span>
        </Link>
      </div>
      <div className="flex-1">
        <nav className="grid items-start px-2 text-sm font-medium lg:px-4 py-2">
          {navItems.map((item) => (
            <NavLink key={item.id} {...item} />
          ))}
        </nav>
      </div>
    </>
  )

  return (
    <>
      <div className="hidden border-r bg-muted/40 md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <SidebarContent />
        </div>
      </div>
      <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6 md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="shrink-0 bg-transparent">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="flex flex-col">
            <SidebarContent />
          </SheetContent>
        </Sheet>
        <div className="w-full flex-1">
          <h1 className="text-lg font-semibold">
            {navItems.find((item) => item.id === activeSection)?.label || "Dashboard"}
          </h1>
        </div>
      </header>
    </>
  )
}
