"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DatePickerWithRange } from "@/components/ui/date-range-picker"
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  Pie,
  PieChart,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts"
import { Download, FileText, TrendingUp, Users, DollarSign } from "lucide-react"
import { PageHeader } from "./page-header"

const bookingReports = [
  { month: "Jan", bookings: 320, completed: 298, cancelled: 22, revenue: 450000 },
  { month: "Feb", bookings: 280, completed: 265, cancelled: 15, revenue: 380000 },
  { month: "Mar", bookings: 380, completed: 361, cancelled: 19, revenue: 520000 },
  { month: "Apr", bookings: 350, completed: 332, cancelled: 18, revenue: 485000 },
  { month: "May", bookings: 420, completed: 399, cancelled: 21, revenue: 580000 },
  { month: "Jun", bookings: 390, completed: 371, cancelled: 19, revenue: 545000 },
  { month: "Jul", bookings: 450, completed: 428, cancelled: 22, revenue: 625000 },
]

const revenueData = [
  { month: "Jan", totalRevenue: 450000, driverEarnings: 315000, commission: 135000 },
  { month: "Feb", totalRevenue: 380000, driverEarnings: 266000, commission: 114000 },
  { month: "Mar", totalRevenue: 520000, driverEarnings: 364000, commission: 156000 },
  { month: "Apr", totalRevenue: 485000, driverEarnings: 339500, commission: 145500 },
  { month: "May", totalRevenue: 580000, driverEarnings: 406000, commission: 174000 },
  { month: "Jun", totalRevenue: 545000, driverEarnings: 381500, commission: 163500 },
  { month: "Jul", totalRevenue: 625000, driverEarnings: 437500, commission: 187500 },
]

const driverPerformance = [
  {
    id: "D001",
    name: "Karthik Raja",
    totalTrips: 145,
    completedTrips: 142,
    cancelledTrips: 3,
    totalEarnings: "₹85,000",
    avgRating: 4.6,
    totalDistance: "12,500 km",
    onTimePercentage: 94,
  },
  {
    id: "D002",
    name: "Mani Kandan",
    totalTrips: 98,
    completedTrips: 95,
    cancelledTrips: 3,
    totalEarnings: "₹125,000",
    avgRating: 4.8,
    totalDistance: "18,200 km",
    onTimePercentage: 97,
  },
  {
    id: "D003",
    name: "Ganesh Moorthy",
    totalTrips: 203,
    completedTrips: 195,
    cancelledTrips: 8,
    totalEarnings: "₹165,000",
    avgRating: 4.4,
    totalDistance: "25,800 km",
    onTimePercentage: 89,
  },
  {
    id: "D004",
    name: "Saravanan Selvam",
    totalTrips: 67,
    completedTrips: 65,
    cancelledTrips: 2,
    totalEarnings: "₹58,000",
    avgRating: 4.9,
    totalDistance: "8,900 km",
    onTimePercentage: 98,
  },
]

const customerFeedback = [
  {
    id: "FB001",
    customer: "John Doe",
    driver: "Karthik Raja",
    rating: 5,
    feedback: "Excellent service! Driver was very professional and punctual.",
    date: "2024-07-30",
    tripId: "BK1001",
  },
  {
    id: "FB002",
    customer: "Jane Smith",
    driver: "Mani Kandan",
    rating: 4,
    feedback: "Good service, but could improve on vehicle cleanliness.",
    date: "2024-07-29",
    tripId: "BK1002",
  },
  {
    id: "FB003",
    customer: "Peter Jones",
    driver: "Ganesh Moorthy",
    rating: 5,
    feedback: "Amazing experience! Will definitely book again.",
    date: "2024-07-28",
    tripId: "BK1003",
  },
  {
    id: "FB004",
    customer: "Suresh Kumar",
    driver: "Saravanan Selvam",
    rating: 3,
    feedback: "Service was okay, but driver was slightly late.",
    date: "2024-07-27",
    tripId: "BK1004",
  },
]

const vehicleTypeData = [
  { name: "Sedan", value: 45, color: "#3b82f6" },
  { name: "SUV", value: 30, color: "#10b981" },
  { name: "Hatchback", value: 20, color: "#f59e0b" },
  { name: "Luxury", value: 5, color: "#8b5cf6" },
]

export function EnhancedReportsAnalytics() {
  const [selectedPeriod, setSelectedPeriod] = useState("monthly")
  const [selectedReportType, setSelectedReportType] = useState("booking")
  const [isExporting, setIsExporting] = useState(false)

  const handleExportReport = async (reportType: string, format: string) => {
    setIsExporting(true)

    // Simulate export process
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Create and download file
    const data = getReportData(reportType)
    const filename = `${reportType}_report_${new Date().toISOString().split("T")[0]}.${format}`

    if (format === "csv") {
      downloadCSV(data, filename)
    } else if (format === "pdf") {
      // PDF export would be implemented here
      console.log("Exporting PDF:", filename)
    }

    setIsExporting(false)
  }

  const getReportData = (reportType: string) => {
    switch (reportType) {
      case "booking":
        return bookingReports
      case "revenue":
        return revenueData
      case "driver":
        return driverPerformance
      case "feedback":
        return customerFeedback
      default:
        return []
    }
  }

  const downloadCSV = (data: any[], filename: string) => {
    if (data.length === 0) return

    const headers = Object.keys(data[0])
    const csvContent = [headers.join(","), ...data.map((row) => headers.map((header) => row[header]).join(","))].join(
      "\n",
    )

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = filename
    link.click()
    window.URL.revokeObjectURL(url)
  }

  const getRatingStars = (rating: number) => {
    return "★".repeat(rating) + "☆".repeat(5 - rating)
  }

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <PageHeader
        title="Reports & Analytics"
        description="Comprehensive business insights, performance metrics, and detailed reports."
      >
        <div className="flex gap-2">
          <DatePickerWithRange />
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-[150px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="daily">Daily</SelectItem>
              <SelectItem value="weekly">Weekly</SelectItem>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="quarterly">Quarterly</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </PageHeader>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="bookings">Bookings</TabsTrigger>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="drivers">Drivers</TabsTrigger>
          <TabsTrigger value="feedback">Feedback</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {/* Key Metrics Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2,590</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600">+12.5%</span> from last month
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹38,85,000</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600">+18.2%</span> from last month
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Drivers</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">235</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600">+8.1%</span> from last month
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg Rating</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4.7</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600">+0.2</span> from last month
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Booking Trends</CardTitle>
                <CardDescription>Monthly booking statistics and completion rates</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={bookingReports}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="completed" fill="#3b82f6" name="Completed" />
                    <Bar dataKey="cancelled" fill="#ef4444" name="Cancelled" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Vehicle Type Distribution</CardTitle>
                <CardDescription>Breakdown of bookings by vehicle type</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={vehicleTypeData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {vehicleTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="bookings" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Booking Reports</CardTitle>
                <CardDescription>Detailed booking statistics and trends analysis</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => handleExportReport("booking", "csv")}
                  disabled={isExporting}
                  className="bg-transparent"
                >
                  <Download className="h-4 w-4 mr-2" />
                  {isExporting ? "Exporting..." : "Export CSV"}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleExportReport("booking", "pdf")}
                  disabled={isExporting}
                  className="bg-transparent"
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Export PDF
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={bookingReports}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="bookings" stroke="#3b82f6" name="Total Bookings" />
                    <Line type="monotone" dataKey="completed" stroke="#10b981" name="Completed" />
                    <Line type="monotone" dataKey="cancelled" stroke="#ef4444" name="Cancelled" />
                  </LineChart>
                </ResponsiveContainer>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Month</TableHead>
                      <TableHead>Total Bookings</TableHead>
                      <TableHead>Completed</TableHead>
                      <TableHead>Cancelled</TableHead>
                      <TableHead>Completion Rate</TableHead>
                      <TableHead>Revenue</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bookingReports.map((report) => (
                      <TableRow key={report.month}>
                        <TableCell className="font-medium">{report.month}</TableCell>
                        <TableCell>{report.bookings}</TableCell>
                        <TableCell>{report.completed}</TableCell>
                        <TableCell>{report.cancelled}</TableCell>
                        <TableCell>
                          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                            {((report.completed / report.bookings) * 100).toFixed(1)}%
                          </Badge>
                        </TableCell>
                        <TableCell>₹{report.revenue.toLocaleString()}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="revenue" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Revenue Analytics</CardTitle>
                <CardDescription>Revenue breakdown, earnings distribution, and financial insights</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => handleExportReport("revenue", "csv")}
                  disabled={isExporting}
                  className="bg-transparent"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export CSV
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleExportReport("revenue", "pdf")}
                  disabled={isExporting}
                  className="bg-transparent"
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Export PDF
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis tickFormatter={(value) => `₹${value / 1000}K`} />
                    <Tooltip formatter={(value) => [`₹${value.toLocaleString()}`, ""]} />
                    <Legend />
                    <Bar dataKey="driverEarnings" fill="#10b981" name="Driver Earnings" />
                    <Bar dataKey="commission" fill="#3b82f6" name="Commission" />
                  </BarChart>
                </ResponsiveContainer>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Month</TableHead>
                      <TableHead>Total Revenue</TableHead>
                      <TableHead>Driver Earnings</TableHead>
                      <TableHead>Commission</TableHead>
                      <TableHead>Commission %</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {revenueData.map((data) => (
                      <TableRow key={data.month}>
                        <TableCell className="font-medium">{data.month}</TableCell>
                        <TableCell>₹{data.totalRevenue.toLocaleString()}</TableCell>
                        <TableCell>₹{data.driverEarnings.toLocaleString()}</TableCell>
                        <TableCell>₹{data.commission.toLocaleString()}</TableCell>
                        <TableCell>
                          <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
                            {((data.commission / data.totalRevenue) * 100).toFixed(1)}%
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="drivers" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Driver Performance Reports</CardTitle>
                <CardDescription>Individual driver statistics, ratings, and performance metrics</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => handleExportReport("driver", "csv")}
                  disabled={isExporting}
                  className="bg-transparent"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export CSV
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleExportReport("driver", "pdf")}
                  disabled={isExporting}
                  className="bg-transparent"
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Export PDF
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Driver</TableHead>
                    <TableHead>Total Trips</TableHead>
                    <TableHead>Completed</TableHead>
                    <TableHead>Success Rate</TableHead>
                    <TableHead>Avg Rating</TableHead>
                    <TableHead>Total Distance</TableHead>
                    <TableHead>Earnings</TableHead>
                    <TableHead>On-Time %</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {driverPerformance.map((driver) => (
                    <TableRow key={driver.id}>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="font-medium">{driver.name}</div>
                          <div className="text-sm text-muted-foreground">{driver.id}</div>
                        </div>
                      </TableCell>
                      <TableCell>{driver.totalTrips}</TableCell>
                      <TableCell>{driver.completedTrips}</TableCell>
                      <TableCell>
                        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                          {((driver.completedTrips / driver.totalTrips) * 100).toFixed(1)}%
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <span>{driver.avgRating}</span>
                          <span className="text-yellow-500">★</span>
                        </div>
                      </TableCell>
                      <TableCell>{driver.totalDistance}</TableCell>
                      <TableCell className="font-medium">{driver.totalEarnings}</TableCell>
                      <TableCell>
                        <Badge
                          className={
                            driver.onTimePercentage >= 95
                              ? "bg-green-100 text-green-800 hover:bg-green-100"
                              : driver.onTimePercentage >= 90
                                ? "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
                                : "bg-red-100 text-red-800 hover:bg-red-100"
                          }
                        >
                          {driver.onTimePercentage}%
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="feedback" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Customer Feedback & Ratings</CardTitle>
                <CardDescription>Customer reviews, ratings summary, and service quality insights</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => handleExportReport("feedback", "csv")}
                  disabled={isExporting}
                  className="bg-transparent"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export CSV
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleExportReport("feedback", "pdf")}
                  disabled={isExporting}
                  className="bg-transparent"
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Export PDF
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Rating Summary */}
                <div className="grid grid-cols-5 gap-4 mb-6">
                  {[5, 4, 3, 2, 1].map((rating) => {
                    const count = customerFeedback.filter((f) => f.rating === rating).length
                    const percentage = (count / customerFeedback.length) * 100
                    return (
                      <div key={rating} className="text-center">
                        <div className="text-2xl font-bold">{count}</div>
                        <div className="text-sm text-muted-foreground">
                          {rating} {rating === 1 ? "Star" : "Stars"}
                        </div>
                        <div className="text-xs text-muted-foreground">{percentage.toFixed(1)}%</div>
                      </div>
                    )
                  })}
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Customer</TableHead>
                      <TableHead>Driver</TableHead>
                      <TableHead>Rating</TableHead>
                      <TableHead>Feedback</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Trip ID</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {customerFeedback.map((feedback) => (
                      <TableRow key={feedback.id}>
                        <TableCell className="font-medium">{feedback.customer}</TableCell>
                        <TableCell>{feedback.driver}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <span>{feedback.rating}</span>
                            <span className="text-yellow-500">★</span>
                          </div>
                        </TableCell>
                        <TableCell className="max-w-[300px]">
                          <p className="truncate">{feedback.feedback}</p>
                        </TableCell>
                        <TableCell>{feedback.date}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{feedback.tripId}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </main>
  )
}
