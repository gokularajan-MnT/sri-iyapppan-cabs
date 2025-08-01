"use client"

import { useState } from "react"
import { Download, TrendingUp, Users, DollarSign, Car } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DatePickerWithRange } from "@/components/ui/date-range-picker"
import { PageHeader } from "./page-header"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts"

const revenueData = [
  { month: "Jan", revenue: 45000, trips: 320, drivers: 25 },
  { month: "Feb", revenue: 52000, trips: 380, drivers: 28 },
  { month: "Mar", revenue: 48000, trips: 350, drivers: 30 },
  { month: "Apr", revenue: 61000, trips: 420, drivers: 32 },
  { month: "May", revenue: 55000, trips: 390, drivers: 35 },
  { month: "Jun", revenue: 67000, trips: 450, drivers: 38 },
]

const topDrivers = [
  { name: "Karthik Raja", trips: 145, revenue: 18500, rating: 4.9 },
  { name: "Mani Kandan", trips: 132, revenue: 16800, rating: 4.7 },
  { name: "Ganesh Moorthy", trips: 128, revenue: 16200, rating: 4.8 },
  { name: "Saravanan Selvam", trips: 115, revenue: 14750, rating: 4.6 },
  { name: "Rajesh Kumar", trips: 108, revenue: 13800, rating: 4.5 },
]

const customerFeedback = [
  { category: "Service Quality", rating: 4.8, count: 245 },
  { category: "Driver Behavior", rating: 4.6, count: 238 },
  { category: "Vehicle Condition", rating: 4.7, count: 241 },
  { category: "Punctuality", rating: 4.9, count: 252 },
  { category: "Overall Experience", rating: 4.7, count: 248 },
]

export function ReportsAnalytics() {
  const [selectedPeriod, setSelectedPeriod] = useState("monthly")
  const [selectedReport, setSelectedReport] = useState("revenue")
  const [customDateRange, setCustomDateRange] = useState<Date | undefined>(undefined)

  const handleExportReport = (reportType: string) => {
    const filters = {
      period: selectedPeriod,
      dateRange: customDateRange,
      reportType: reportType,
    }

    // Create CSV content based on report type
    let csvContent = ""
    let filename = ""

    switch (reportType) {
      case "revenue":
        csvContent = generateRevenueCSV(revenueData, filters)
        filename = `revenue-report-${new Date().toISOString().split("T")[0]}.csv`
        break
      case "drivers":
        csvContent = generateDriverCSV(topDrivers, filters)
        filename = `driver-report-${new Date().toISOString().split("T")[0]}.csv`
        break
      case "customers":
        csvContent = generateCustomerCSV(revenueData, filters)
        filename = `customer-report-${new Date().toISOString().split("T")[0]}.csv`
        break
      case "feedback":
        csvContent = generateFeedbackCSV(customerFeedback, filters)
        filename = `feedback-report-${new Date().toISOString().split("T")[0]}.csv`
        break
      default:
        csvContent = generateRevenueCSV(revenueData, filters)
        filename = `general-report-${new Date().toISOString().split("T")[0]}.csv`
    }

    // Create and download the file
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    const url = URL.createObjectURL(blob)
    link.setAttribute("href", url)
    link.setAttribute("download", filename)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    console.log(`Exporting ${reportType} report with filters:`, filters)
  }

  // Helper functions for CSV generation
  const generateRevenueCSV = (data: any[], filters: any) => {
    const headers = ["Month", "Revenue", "Trips", "Drivers"]
    const rows = data.map((item) => [item.month, item.revenue, item.trips, item.drivers])
    return [headers, ...rows].map((row) => row.join(",")).join("\n")
  }

  const generateDriverCSV = (data: any[], filters: any) => {
    const headers = ["Driver Name", "Trips", "Revenue", "Rating"]
    const rows = data.map((item) => [item.name, item.trips, item.revenue, item.rating])
    return [headers, ...rows].map((row) => row.join(",")).join("\n")
  }

  const generateCustomerCSV = (data: any[], filters: any) => {
    const headers = ["Month", "Total Trips", "New Customers", "Revenue"]
    const rows = data.map((item) => [item.month, item.trips, Math.floor(item.trips * 0.15), item.revenue])
    return [headers, ...rows].map((row) => row.join(",")).join("\n")
  }

  const generateFeedbackCSV = (data: any[], filters: any) => {
    const headers = ["Category", "Average Rating", "Total Reviews"]
    const rows = data.map((item) => [item.category, item.rating, item.count])
    return [headers, ...rows].map((row) => row.join(",")).join("\n")
  }

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <PageHeader
        title="Reports & Analytics"
        description="Generate detailed reports and analyze business performance."
      />

      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex gap-4">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="daily">Daily</SelectItem>
              <SelectItem value="weekly">Weekly</SelectItem>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="yearly">Yearly</SelectItem>
              <SelectItem value="custom">Custom Range</SelectItem>
            </SelectContent>
          </Select>
          <DatePickerWithRange />
          <Select value={selectedReport} onValueChange={setSelectedReport}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Report type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="revenue">Revenue Report</SelectItem>
              <SelectItem value="drivers">Driver Report</SelectItem>
              <SelectItem value="customers">Customer Report</SelectItem>
              <SelectItem value="feedback">Feedback Report</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button onClick={() => handleExportReport(selectedReport)}>
          <Download className="mr-2 h-4 w-4" />
          Export {selectedReport.charAt(0).toUpperCase() + selectedReport.slice(1)} Report
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹3,28,000</div>
            <p className="text-xs text-muted-foreground">+12.5% from last period</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Trips</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,265</div>
            <p className="text-xs text-muted-foreground">+8.2% from last period</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Drivers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">38</div>
            <p className="text-xs text-muted-foreground">+3 new this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Fleet Utilization</CardTitle>
            <Car className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87%</div>
            <p className="text-xs text-muted-foreground">+5% from last period</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="revenue" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="drivers">Drivers</TabsTrigger>
          <TabsTrigger value="customers">Customers</TabsTrigger>
          <TabsTrigger value="feedback">Feedback</TabsTrigger>
        </TabsList>

        <TabsContent value="revenue">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Analytics</CardTitle>
              <CardDescription>Track revenue trends and performance metrics.</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis tickFormatter={(value) => `₹${value / 1000}K`} />
                  <Tooltip formatter={(value) => [`₹${value}`, "Revenue"]} />
                  <Legend />
                  <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="drivers">
          <Card>
            <CardHeader>
              <CardTitle>Driver Performance</CardTitle>
              <CardDescription>Top performing drivers and their statistics.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Driver Name</TableHead>
                    <TableHead>Trips</TableHead>
                    <TableHead>Revenue</TableHead>
                    <TableHead>Rating</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {topDrivers.map((driver, index) => (
                    <TableRow key={driver.name}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">#{index + 1}</Badge>
                          {driver.name}
                        </div>
                      </TableCell>
                      <TableCell>{driver.trips}</TableCell>
                      <TableCell>₹{driver.revenue.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge variant="success">{driver.rating} ★</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="customers">
          <Card>
            <CardHeader>
              <CardTitle>Customer Analytics</CardTitle>
              <CardDescription>Customer acquisition and retention metrics.</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="trips" stroke="hsl(var(--primary))" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="feedback">
          <Card>
            <CardHeader>
              <CardTitle>Customer Feedback Summary</CardTitle>
              <CardDescription>Average ratings across different service categories.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Category</TableHead>
                    <TableHead>Average Rating</TableHead>
                    <TableHead>Total Reviews</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customerFeedback.map((feedback) => (
                    <TableRow key={feedback.category}>
                      <TableCell className="font-medium">{feedback.category}</TableCell>
                      <TableCell>
                        <Badge variant="success">{feedback.rating} ★</Badge>
                      </TableCell>
                      <TableCell>{feedback.count}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </main>
  )
}
