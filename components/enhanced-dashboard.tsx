"use client"

import { useState } from "react"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowUpRight, Users, Wallet, BookOpen, Clock, TrendingUp, AlertTriangle, CheckCircle } from "lucide-react"
import { PageHeader } from "./page-header"
import { DetailDrawer } from "./ui/detail-drawer"
import type { DateRange } from "react-day-picker"
import { DatePickerWithRange } from "./ui/date-range-picker"

const revenueData = [
  { month: "Jan", revenue: 40000, trips: 320, drivers: 25 },
  { month: "Feb", revenue: 30000, trips: 280, drivers: 28 },
  { month: "Mar", revenue: 50000, trips: 380, drivers: 30 },
  { month: "Apr", revenue: 45000, trips: 350, drivers: 32 },
  { month: "May", revenue: 60000, trips: 420, drivers: 35 },
  { month: "Jun", revenue: 55000, trips: 390, drivers: 38 },
  { month: "Jul", revenue: 70000, trips: 450, drivers: 40 },
]

const hourlyData = [
  { month: "1 AM", revenue: 1000, trips: 10, drivers: 2 },
  { month: "2 AM", revenue: 1200, trips: 12, drivers: 3 },
  { month: "3 AM", revenue: 800, trips: 8, drivers: 1 },
  { month: "4 AM", revenue: 900, trips: 9, drivers: 2 },
  { month: "5 AM", revenue: 1500, trips: 15, drivers: 4 },
  { month: "6 AM", revenue: 2000, trips: 20, drivers: 5 },
  { month: "7 AM", revenue: 3000, trips: 30, drivers: 7 },
  { month: "8 AM", revenue: 4000, trips: 40, drivers: 10 },
  { month: "9 AM", revenue: 5000, trips: 50, drivers: 12 },
  { month: "10 AM", revenue: 6000, trips: 60, drivers: 15 },
  { month: "11 AM", revenue: 7000, trips: 70, drivers: 17 },
  { month: "12 PM", revenue: 8000, trips: 80, drivers: 20 },
  { month: "1 PM", revenue: 7500, trips: 75, drivers: 18 },
  { month: "2 PM", revenue: 7000, trips: 70, drivers: 17 },
  { month: "3 PM", revenue: 6500, trips: 65, drivers: 16 },
  { month: "4 PM", revenue: 6000, trips: 60, drivers: 15 },
  { month: "5 PM", revenue: 7000, trips: 70, drivers: 17 },
  { month: "6 PM", revenue: 8000, trips: 80, drivers: 20 },
  { month: "7 PM", revenue: 9000, trips: 90, drivers: 22 },
  { month: "8 PM", revenue: 8500, trips: 85, drivers: 21 },
  { month: "9 PM", revenue: 8000, trips: 80, drivers: 20 },
  { month: "10 PM", revenue: 7000, trips: 70, drivers: 17 },
  { month: "11 PM", revenue: 6000, trips: 60, drivers: 15 },
  { month: "12 AM", revenue: 5000, trips: 50, drivers: 12 },
]

const weeklyData = [
  { month: "Mon", revenue: 35000, trips: 300, drivers: 22 },
  { month: "Tue", revenue: 40000, trips: 320, drivers: 25 },
  { month: "Wed", revenue: 42000, trips: 330, drivers: 26 },
  { month: "Thu", revenue: 45000, trips: 350, drivers: 28 },
  { month: "Fri", revenue: 50000, trips: 380, drivers: 30 },
  { month: "Sat", revenue: 55000, trips: 400, drivers: 32 },
  { month: "Sun", revenue: 60000, trips: 420, drivers: 35 },
]

const monthlyData = [
  { month: "Week 1", revenue: 150000, trips: 1200, drivers: 90 },
  { month: "Week 2", revenue: 160000, trips: 1250, drivers: 95 },
  { month: "Week 3", revenue: 170000, trips: 1300, drivers: 100 },
  { month: "Week 4", revenue: 180000, trips: 1350, drivers: 105 },
]

const quarterlyData = [
  { month: "Q1", revenue: 450000, trips: 3600, drivers: 270 },
  { month: "Q2", revenue: 500000, trips: 4000, drivers: 300 },
  { month: "Q3", revenue: 550000, trips: 4400, drivers: 330 },
]

const customRangeData = (customRange?: DateRange) => {
  // Mock data for custom range
  const startDate = customRange?.from?.toLocaleDateString() || "N/A"
  const endDate = customRange?.to?.toLocaleDateString() || "N/A"

  return [{ month: `${startDate} - ${endDate}`, revenue: 600000, trips: 4800, drivers: 360 }]
}

const recentBookings = [
  {
    id: "BK1001",
    customer: "John Doe",
    date: "2024-07-30",
    amount: "₹1250",
    status: "Completed",
    driver: "Karthik Raja",
  },
  {
    id: "BK1002",
    customer: "Jane Smith",
    date: "2024-07-30",
    amount: "₹850",
    status: "Ongoing",
    driver: "Mani Kandan",
  },
  {
    id: "BK1003",
    customer: "Peter Jones",
    date: "2024-07-29",
    amount: "₹2500",
    status: "Completed",
    driver: "Ganesh Moorthy",
  },
  {
    id: "BK1004",
    customer: "Suresh Kumar",
    date: "2024-07-29",
    amount: "₹500",
    status: "Pending",
    driver: "Unassigned",
  },
  {
    id: "BK1005",
    customer: "Anjali Sharma",
    date: "2024-07-28",
    amount: "₹1800",
    status: "Completed",
    driver: "Saravanan Selvam",
  },
]

const alerts = [
  { id: 1, type: "warning", message: "3 drivers offline for more than 2 hours", time: "5 min ago" },
  { id: 2, type: "error", message: "Payment gateway experiencing issues", time: "15 min ago" },
  { id: 3, type: "info", message: "Peak hour surge pricing activated", time: "1 hour ago" },
]

export function EnhancedDashboard({ setActiveSection }: { setActiveSection: (section: string) => void }) {
  const [selectedPeriod, setSelectedPeriod] = useState("7d")
  const [customDateRange, setCustomDateRange] = useState<DateRange | undefined>()
  const [showCustomRange, setShowCustomRange] = useState(false)
  const [selectedBooking, setSelectedBooking] = useState<any>(null)
  const [isBookingDetailOpen, setBookingDetailOpen] = useState(false)

  const handleBookingClick = (booking: any) => {
    setSelectedBooking(booking)
    setBookingDetailOpen(true)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Completed":
        return <Badge variant="success">{status}</Badge>
      case "Ongoing":
        return <Badge variant="info">{status}</Badge>
      case "Pending":
        return <Badge variant="warning">{status}</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-warning" />
      case "error":
        return <AlertTriangle className="h-4 w-4 text-destructive" />
      case "info":
        return <CheckCircle className="h-4 w-4 text-info" />
      default:
        return <CheckCircle className="h-4 w-4" />
    }
  }

  const getRevenueDataForPeriod = (period: string, customRange?: DateRange) => {
    // Dynamic data based on period selection
    switch (period) {
      case "24h":
        return hourlyData
      case "7d":
        return weeklyData
      case "30d":
        return monthlyData
      case "90d":
        return quarterlyData
      case "custom":
        return customRangeData(customRange)
      default:
        return revenueData
    }
  }

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <PageHeader title="Dashboard" description="Real-time overview of your cab service operations.">
        <Select
          value={selectedPeriod}
          onValueChange={(value) => {
            setSelectedPeriod(value)
            if (value === "custom") {
              setShowCustomRange(true)
            } else {
              setShowCustomRange(false)
            }
          }}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select period" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="24h">Last 24 hours</SelectItem>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="90d">Last 90 days</SelectItem>
            <SelectItem value="custom">Custom Range</SelectItem>
          </SelectContent>
        </Select>
        {showCustomRange && <DatePickerWithRange className="ml-2" />}
      </PageHeader>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => setActiveSection("reports")}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹4,52,318</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="h-3 w-3 mr-1 text-success" />
              +20.1% from last month
            </p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => setActiveSection("users")}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Drivers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">235</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="h-3 w-3 mr-1 text-success" />
              +18.1% from last month
            </p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => setActiveSection("bookings")}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Trips</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12,234</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="h-3 w-3 mr-1 text-success" />
              +19% from last month
            </p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => setActiveSection("bookings")}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Bookings</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">+2 since last hour</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:gap-8 lg:grid-cols-3">
        {/* Revenue Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Revenue & Performance Trends</CardTitle>
            <CardDescription>Track revenue, trips, and driver activity over time.</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={getRevenueDataForPeriod(selectedPeriod, customDateRange)}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="month"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `₹${Number(value) / 1000}K`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--background))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                  }}
                  formatter={(value, name) => [`₹${value.toLocaleString()}`, name]}
                  labelFormatter={(label) => `Period: ${label}`}
                />
                <Legend wrapperStyle={{ paddingTop: "20px" }} iconType="rect" />
                <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Revenue (₹)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* System Alerts */}
        <Card>
          <CardHeader>
            <CardTitle>System Alerts</CardTitle>
            <CardDescription>Important notifications and system status.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {alerts.map((alert) => (
                <div key={alert.id} className="flex items-start space-x-3 p-3 rounded-lg bg-muted/50">
                  {getAlertIcon(alert.type)}
                  <div className="flex-1">
                    <p className="text-sm font-medium">{alert.message}</p>
                    <p className="text-xs text-muted-foreground">{alert.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button
              variant="outline"
              className="w-full mt-4 bg-transparent"
              onClick={() => setActiveSection("notifications")}
            >
              View All Notifications
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Bookings */}
      <Card>
        <CardHeader className="flex flex-row items-center">
          <div className="grid gap-2">
            <CardTitle>Recent Bookings</CardTitle>
            <CardDescription>Latest booking activity and status updates.</CardDescription>
          </div>
          <Button asChild size="sm" className="ml-auto gap-1" onClick={() => setActiveSection("bookings")}>
            <span className="cursor-pointer">
              View All
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Booking ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Driver</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentBookings.map((booking) => (
                <TableRow
                  key={booking.id}
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => handleBookingClick(booking)}
                >
                  <TableCell className="font-medium">{booking.id}</TableCell>
                  <TableCell>
                    <div className="font-medium">{booking.customer}</div>
                    <div className="text-sm text-muted-foreground">{booking.date}</div>
                  </TableCell>
                  <TableCell>{booking.driver}</TableCell>
                  <TableCell className="text-right">{booking.amount}</TableCell>
                  <TableCell className="text-right">{getStatusBadge(booking.status)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Booking Detail Drawer */}
      <DetailDrawer
        isOpen={isBookingDetailOpen}
        onOpenChange={setBookingDetailOpen}
        title={`Booking Details - ${selectedBooking?.id}`}
      >
        {selectedBooking && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold mb-2">Customer Information</h4>
                <p className="text-sm">{selectedBooking.customer}</p>
                <p className="text-xs text-muted-foreground">+91 9876543210</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Driver Information</h4>
                <p className="text-sm">{selectedBooking.driver}</p>
                <p className="text-xs text-muted-foreground">TN 58 AB 1234</p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Trip Details</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Date:</span>
                  <span className="text-sm">{selectedBooking.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Amount:</span>
                  <span className="text-sm font-medium">{selectedBooking.amount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Status:</span>
                  {getStatusBadge(selectedBooking.status)}
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button size="sm" className="flex-1">
                Track Trip
              </Button>
              <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                Contact Customer
              </Button>
            </div>
          </div>
        )}
      </DetailDrawer>
    </main>
  )
}
