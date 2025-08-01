"use client"

import { useState } from "react"
import {
  Search,
  Filter,
  Eye,
  Edit,
  X,
  MapPin,
  User,
  Car,
  CreditCard,
  Phone,
  Navigation,
  Download,
  MapPinIcon,
  Clock,
  ArrowLeft,
  Plus,
  Calendar,
  DollarSign,
  Save,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { PageHeader } from "./page-header"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const bookings = [
  {
    id: "BK1001",
    customer: "John Doe",
    customerPhone: "+91 9876543210",
    customerEmail: "john.doe@email.com",
    driver: "Karthik Raja",
    driverPhone: "+91 9876543211",
    driverId: "DRV001",
    vehicle: "TN 58 AB 1234 - Maruti Dzire",
    vehicleId: "VEH001",
    pickup: "Madurai Railway Station",
    dropoff: "Kodaikanal Bus Stand",
    date: "2024-07-30",
    time: "09:30 AM",
    amount: "₹1,250",
    distance: "120 km",
    duration: "3h 30m",
    status: "Completed",
    paymentMethod: "UPI",
    paymentStatus: "Paid",
    rating: 4.5,
    feedback: "Great service, driver was very professional",
    bookingType: "Outstation",
    fare: {
      baseFare: 500,
      distanceFare: 600,
      timeFare: 150,
      total: 1250,
    },
    tripStartTime: "2024-07-30 09:45 AM",
    tripEndTime: "2024-07-30 01:15 PM",
    invoiceNumber: "INV-2024-001",
    specialInstructions: "Please call before arrival",
  },
  {
    id: "BK1002",
    customer: "Jane Smith",
    customerPhone: "+91 9876543212",
    customerEmail: "jane.smith@email.com",
    driver: "Mani Kandan",
    driverPhone: "+91 9876543213",
    driverId: "DRV002",
    vehicle: "TN 58 CD 5678 - Toyota Innova",
    vehicleId: "VEH002",
    pickup: "Meenakshi Amman Temple",
    dropoff: "Ooty Main Bus Stand",
    date: "2024-07-30",
    time: "02:15 PM",
    amount: "₹2,850",
    distance: "280 km",
    duration: "6h 45m",
    status: "Ongoing",
    paymentMethod: "Cash",
    paymentStatus: "Pending",
    rating: null,
    feedback: null,
    bookingType: "Outstation",
    fare: {
      baseFare: 800,
      distanceFare: 1800,
      timeFare: 250,
      total: 2850,
    },
    tripStartTime: "2024-07-30 02:30 PM",
    tripEndTime: null,
    invoiceNumber: null,
    specialInstructions: "AC required",
  },
  {
    id: "BK1003",
    customer: "Peter Jones",
    customerPhone: "+91 9876543214",
    customerEmail: "peter.jones@email.com",
    driver: "Ganesh Moorthy",
    driverPhone: "+91 9876543215",
    driverId: "DRV003",
    vehicle: "TN 58 EF 9012 - Mahindra Xylo",
    vehicleId: "VEH003",
    pickup: "Madurai Airport",
    dropoff: "Rameswaram Temple",
    date: "2024-07-29",
    time: "06:00 AM",
    amount: "₹1,800",
    distance: "165 km",
    duration: "4h 15m",
    status: "Completed",
    paymentMethod: "Card",
    paymentStatus: "Paid",
    rating: 5.0,
    feedback: "Excellent service, highly recommended!",
    bookingType: "Outstation",
    fare: {
      baseFare: 600,
      distanceFare: 1000,
      timeFare: 200,
      total: 1800,
    },
    tripStartTime: "2024-07-29 06:15 AM",
    tripEndTime: "2024-07-29 10:30 AM",
    invoiceNumber: "INV-2024-002",
    specialInstructions: "Early morning pickup",
  },
  {
    id: "BK1004",
    customer: "Suresh Kumar",
    customerPhone: "+91 9876543216",
    customerEmail: "suresh.kumar@email.com",
    driver: "Unassigned",
    driverPhone: "",
    driverId: null,
    vehicle: "Not Assigned",
    vehicleId: null,
    pickup: "Anna Nagar",
    dropoff: "Thanjavur Big Temple",
    date: "2024-07-29",
    time: "11:00 AM",
    amount: "₹1,500",
    distance: "140 km",
    duration: "3h 45m",
    status: "Pending",
    paymentMethod: "UPI",
    paymentStatus: "Pending",
    rating: null,
    feedback: null,
    bookingType: "Outstation",
    fare: {
      baseFare: 550,
      distanceFare: 800,
      timeFare: 150,
      total: 1500,
    },
    tripStartTime: null,
    tripEndTime: null,
    invoiceNumber: null,
    specialInstructions: "Family trip with children",
  },
]

const availableDrivers = [
  {
    id: "DRV004",
    name: "Rajesh Kumar",
    vehicle: "TN 58 IJ 7890 - Maruti Swift",
    vehicleId: "VEH004",
    status: "Available",
  },
  {
    id: "DRV005",
    name: "Murugan Pillai",
    vehicle: "TN 58 KL 2345 - Hyundai i20",
    vehicleId: "VEH005",
    status: "Available",
  },
  {
    id: "DRV006",
    name: "Venkat Raman",
    vehicle: "TN 58 MN 6789 - Toyota Etios",
    vehicleId: "VEH006",
    status: "Available",
  },
]

const customers = [
  { id: "CUST001", name: "John Doe", phone: "+91 9876543210", email: "john.doe@email.com" },
  { id: "CUST002", name: "Jane Smith", phone: "+91 9876543212", email: "jane.smith@email.com" },
  { id: "CUST003", name: "Peter Jones", phone: "+91 9876543214", email: "peter.jones@email.com" },
  { id: "CUST004", name: "Suresh Kumar", phone: "+91 9876543216", email: "suresh.kumar@email.com" },
]

export function EnhancedBookingManagement() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [paymentFilter, setPaymentFilter] = useState("all")
  const [selectedBooking, setSelectedBooking] = useState<any>(null)
  const [viewMode, setViewMode] = useState<"list" | "detail" | "edit">("list")
  const [isNewBookingOpen, setNewBookingOpen] = useState(false)
  const [isAssignOpen, setAssignOpen] = useState(false)
  const [isCancelAlertOpen, setCancelAlertOpen] = useState(false)
  const [bookingToCancel, setBookingToCancel] = useState<string | null>(null)
  const [selectedDriver, setSelectedDriver] = useState("")
  const [bookingsData, setBookingsData] = useState(bookings)
  const [editForm, setEditForm] = useState<any>({})

  // New booking form state
  const [newBookingForm, setNewBookingForm] = useState({
    customerId: "",
    customerName: "",
    customerPhone: "",
    customerEmail: "",
    pickup: "",
    dropoff: "",
    date: "",
    time: "",
    vehicleType: "",
    specialInstructions: "",
    paymentMethod: "Cash",
  })

  const filteredBookings = bookingsData.filter((booking) => {
    const matchesSearch =
      booking.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.pickup.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.dropoff.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || booking.status.toLowerCase() === statusFilter.toLowerCase()
    const matchesPayment =
      paymentFilter === "all" || booking.paymentStatus.toLowerCase() === paymentFilter.toLowerCase()

    return matchesSearch && matchesStatus && matchesPayment
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Completed":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">{status}</Badge>
      case "Ongoing":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">{status}</Badge>
      case "Pending":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">{status}</Badge>
      case "Cancelled":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">{status}</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getPaymentBadge = (status: string) => {
    switch (status) {
      case "Paid":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">{status}</Badge>
      case "Pending":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">{status}</Badge>
      case "Failed":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">{status}</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const handleViewBooking = (booking: any) => {
    setSelectedBooking(booking)
    setViewMode("detail")
  }

  const handleEditBooking = (booking: any) => {
    setSelectedBooking(booking)
    setEditForm({ ...booking })
    setViewMode("edit")
  }

  const handleBackToList = () => {
    setViewMode("list")
    setSelectedBooking(null)
    setEditForm({})
  }

  const handleSaveEdit = () => {
    const updatedBookings = bookingsData.map((booking) =>
      booking.id === editForm.id ? { ...booking, ...editForm } : booking,
    )
    setBookingsData(updatedBookings)
    setSelectedBooking({ ...selectedBooking, ...editForm })
    setViewMode("detail")
  }

  const handleNewBooking = () => {
    setNewBookingOpen(true)
  }

  const handleCreateBooking = () => {
    // Generate new booking ID
    const newId = `BK${(bookingsData.length + 1).toString().padStart(4, "0")}`

    // Calculate estimated fare (simplified calculation)
    const estimatedFare = Math.floor(Math.random() * 2000) + 500

    const newBooking = {
      id: newId,
      customer: newBookingForm.customerName,
      customerPhone: newBookingForm.customerPhone,
      customerEmail: newBookingForm.customerEmail,
      driver: "Unassigned",
      driverPhone: "",
      driverId: null,
      vehicle: "Not Assigned",
      vehicleId: null,
      pickup: newBookingForm.pickup,
      dropoff: newBookingForm.dropoff,
      date: newBookingForm.date,
      time: newBookingForm.time,
      amount: `₹${estimatedFare}`,
      distance: "Calculating...",
      duration: "Calculating...",
      status: "Pending",
      paymentMethod: newBookingForm.paymentMethod,
      paymentStatus: "Pending",
      rating: null,
      feedback: null,
      bookingType: "Outstation",
      fare: {
        baseFare: Math.floor(estimatedFare * 0.4),
        distanceFare: Math.floor(estimatedFare * 0.5),
        timeFare: Math.floor(estimatedFare * 0.1),
        total: estimatedFare,
      },
      tripStartTime: null,
      tripEndTime: null,
      invoiceNumber: null,
      specialInstructions: newBookingForm.specialInstructions,
    }

    setBookingsData([newBooking, ...bookingsData])
    setNewBookingOpen(false)

    // Reset form
    setNewBookingForm({
      customerId: "",
      customerName: "",
      customerPhone: "",
      customerEmail: "",
      pickup: "",
      dropoff: "",
      date: "",
      time: "",
      vehicleType: "",
      specialInstructions: "",
      paymentMethod: "Cash",
    })
  }

  const handleAssignDriver = (booking: any) => {
    setSelectedBooking(booking)
    setAssignOpen(true)
  }

  const handleAssignDriverSubmit = () => {
    const driver = availableDrivers.find((d) => d.id === selectedDriver)
    if (driver && selectedBooking) {
      const updatedBookings = bookingsData.map((booking) =>
        booking.id === selectedBooking.id
          ? {
              ...booking,
              driver: driver.name,
              driverPhone: "+91 9876543219", // Mock phone
              driverId: driver.id,
              vehicle: driver.vehicle,
              vehicleId: driver.vehicleId,
              status: "Confirmed",
            }
          : booking,
      )
      setBookingsData(updatedBookings)
      setAssignOpen(false)
      setSelectedDriver("")
    }
  }

  const handleCancelBooking = (bookingId: string) => {
    setBookingToCancel(bookingId)
    setCancelAlertOpen(true)
  }

  const confirmCancelBooking = () => {
    if (bookingToCancel) {
      const updatedBookings = bookingsData.map((booking) =>
        booking.id === bookingToCancel ? { ...booking, status: "Cancelled", paymentStatus: "Refunded" } : booking,
      )
      setBookingsData(updatedBookings)

      // If we're viewing the cancelled booking, update the selected booking
      if (selectedBooking && selectedBooking.id === bookingToCancel) {
        const updatedBooking = updatedBookings.find((b) => b.id === bookingToCancel)
        setSelectedBooking(updatedBooking)
      }
    }
    setCancelAlertOpen(false)
    setBookingToCancel(null)
  }

  const handleTrackTrip = (booking: any) => {
    // Mock tracking functionality
    alert(`Tracking trip ${booking.id}. Driver: ${booking.driver}, Vehicle: ${booking.vehicle}`)
  }

  const handleContactCustomer = (booking: any) => {
    // Mock contact functionality
    window.open(`tel:${booking.customerPhone}`)
  }

  const handleContactDriver = (booking: any) => {
    // Mock contact functionality
    if (booking.driverPhone) {
      window.open(`tel:${booking.driverPhone}`)
    }
  }

  const handleDownloadInvoice = (booking: any) => {
    // Mock invoice download
    const invoiceData = {
      bookingId: booking.id,
      customer: booking.customer,
      amount: booking.amount,
      date: booking.date,
      invoiceNumber: booking.invoiceNumber || `INV-${booking.id}`,
    }

    // Create a simple text invoice (in real app, this would be a PDF)
    const invoiceText = `
INVOICE: ${invoiceData.invoiceNumber}
Booking ID: ${invoiceData.bookingId}
Customer: ${invoiceData.customer}
Date: ${invoiceData.date}
Amount: ${invoiceData.amount}
Status: Paid
    `

    const blob = new Blob([invoiceText], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `invoice-${booking.id}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  // Edit Mode View
  if (viewMode === "edit" && selectedBooking) {
    return (
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={handleBackToList} className="bg-transparent">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Bookings
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Edit Booking - {selectedBooking.id}</h1>
            <p className="text-muted-foreground">Update booking details and trip information</p>
          </div>
        </div>

        <div className="max-w-4xl">
          <Card>
            <CardHeader>
              <CardTitle>Booking Information</CardTitle>
              <CardDescription>Update the booking details below</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Customer Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-customer">Customer Name</Label>
                  <Input
                    id="edit-customer"
                    value={editForm.customer || ""}
                    onChange={(e) => setEditForm({ ...editForm, customer: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-phone">Customer Phone</Label>
                  <Input
                    id="edit-phone"
                    value={editForm.customerPhone || ""}
                    onChange={(e) => setEditForm({ ...editForm, customerPhone: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-email">Customer Email</Label>
                <Input
                  id="edit-email"
                  type="email"
                  value={editForm.customerEmail || ""}
                  onChange={(e) => setEditForm({ ...editForm, customerEmail: e.target.value })}
                />
              </div>

              {/* Trip Information */}
              <Separator />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-pickup">Pickup Location</Label>
                  <Input
                    id="edit-pickup"
                    value={editForm.pickup || ""}
                    onChange={(e) => setEditForm({ ...editForm, pickup: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-dropoff">Drop-off Location</Label>
                  <Input
                    id="edit-dropoff"
                    value={editForm.dropoff || ""}
                    onChange={(e) => setEditForm({ ...editForm, dropoff: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-date">Travel Date</Label>
                  <Input
                    id="edit-date"
                    type="date"
                    value={editForm.date || ""}
                    onChange={(e) => setEditForm({ ...editForm, date: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-time">Travel Time</Label>
                  <Input
                    id="edit-time"
                    type="time"
                    value={editForm.time || ""}
                    onChange={(e) => setEditForm({ ...editForm, time: e.target.value })}
                  />
                </div>
              </div>

              {/* Payment Information */}
              <Separator />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-payment-method">Payment Method</Label>
                  <Select
                    value={editForm.paymentMethod || ""}
                    onValueChange={(value) => setEditForm({ ...editForm, paymentMethod: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select payment method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Cash">Cash</SelectItem>
                      <SelectItem value="UPI">UPI</SelectItem>
                      <SelectItem value="Card">Card</SelectItem>
                      <SelectItem value="Net Banking">Net Banking</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-status">Booking Status</Label>
                  <Select
                    value={editForm.status || ""}
                    onValueChange={(value) => setEditForm({ ...editForm, status: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Pending">Pending</SelectItem>
                      <SelectItem value="Confirmed">Confirmed</SelectItem>
                      <SelectItem value="Ongoing">Ongoing</SelectItem>
                      <SelectItem value="Completed">Completed</SelectItem>
                      <SelectItem value="Cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-instructions">Special Instructions</Label>
                <Textarea
                  id="edit-instructions"
                  value={editForm.specialInstructions || ""}
                  onChange={(e) => setEditForm({ ...editForm, specialInstructions: e.target.value })}
                  placeholder="Any special requirements or instructions..."
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <Button onClick={handleSaveEdit} className="bg-primary hover:bg-primary/90">
                  <Save className="h-4 w-4 mr-2" />
                  Save Changes
                </Button>
                <Button variant="outline" onClick={() => setViewMode("detail")} className="bg-transparent">
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    )
  }

  // Detail View (existing code remains the same)
  if (viewMode === "detail" && selectedBooking) {
    return (
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={handleBackToList} className="bg-transparent">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Bookings
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Booking Details - {selectedBooking.id}</h1>
            <p className="text-muted-foreground">Complete trip information and management</p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Main Details */}
          <div className="md:col-span-2 space-y-6">
            {/* Status Overview */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl">{selectedBooking.id}</CardTitle>
                    <CardDescription>
                      Booked on {selectedBooking.date} at {selectedBooking.time}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    {getStatusBadge(selectedBooking.status)}
                    {getPaymentBadge(selectedBooking.paymentStatus)}
                  </div>
                </div>
              </CardHeader>
            </Card>

            {/* Trip Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Navigation className="h-5 w-5" />
                  Trip Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-green-600 mt-1" />
                    <div>
                      <p className="font-medium">Pickup Location</p>
                      <p className="text-sm text-muted-foreground">{selectedBooking.pickup}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-red-600 mt-1" />
                    <div>
                      <p className="font-medium">Drop-off Location</p>
                      <p className="text-sm text-muted-foreground">{selectedBooking.dropoff}</p>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">Distance</p>
                    <p className="font-semibold">{selectedBooking.distance}</p>
                  </div>
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">Duration</p>
                    <p className="font-semibold">{selectedBooking.duration}</p>
                  </div>
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">Type</p>
                    <p className="font-semibold">{selectedBooking.bookingType}</p>
                  </div>
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">Amount</p>
                    <p className="font-semibold text-lg">{selectedBooking.amount}</p>
                  </div>
                </div>

                {selectedBooking.specialInstructions && (
                  <>
                    <Separator />
                    <div>
                      <p className="font-medium mb-2">Special Instructions</p>
                      <p className="text-sm text-muted-foreground bg-muted p-3 rounded-lg">
                        {selectedBooking.specialInstructions}
                      </p>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Customer & Driver Information */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Customer Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback>
                        {selectedBooking.customer
                          .split(" ")
                          .map((n: string) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{selectedBooking.customer}</p>
                      <p className="text-sm text-muted-foreground">{selectedBooking.customerEmail}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{selectedBooking.customerPhone}</span>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleContactCustomer(selectedBooking)}
                    className="w-full bg-transparent"
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Contact Customer
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Car className="h-5 w-5" />
                    Driver & Vehicle
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {selectedBooking.driver !== "Unassigned" ? (
                    <>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback>
                            {selectedBooking.driver
                              .split(" ")
                              .map((n: string) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{selectedBooking.driver}</p>
                          <p className="text-sm text-muted-foreground">{selectedBooking.vehicle}</p>
                        </div>
                      </div>
                      {selectedBooking.driverPhone && (
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{selectedBooking.driverPhone}</span>
                        </div>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleContactDriver(selectedBooking)}
                        className="w-full bg-transparent"
                      >
                        <Phone className="h-4 w-4 mr-2" />
                        Contact Driver
                      </Button>
                    </>
                  ) : (
                    <div className="text-center py-4">
                      <Badge variant="outline" className="text-orange-600 border-orange-200 mb-3">
                        No Driver Assigned
                      </Badge>
                      <Button size="sm" onClick={() => handleAssignDriver(selectedBooking)} className="w-full">
                        Assign Driver
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Payment Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Payment Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Base Fare:</span>
                    <span>₹{selectedBooking.fare.baseFare}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Distance Fare:</span>
                    <span>₹{selectedBooking.fare.distanceFare}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Time Fare:</span>
                    <span>₹{selectedBooking.fare.timeFare}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total Amount:</span>
                    <span>{selectedBooking.amount}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Payment Method:</span>
                    <span>{selectedBooking.paymentMethod}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Payment Status:</span>
                    {getPaymentBadge(selectedBooking.paymentStatus)}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Rating & Feedback */}
            {selectedBooking.rating && (
              <Card>
                <CardHeader>
                  <CardTitle>Customer Feedback</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">Rating:</span>
                      <div className="flex items-center gap-1">
                        <span className="font-medium">{selectedBooking.rating}</span>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <span
                              key={i}
                              className={`text-lg ${i < Math.floor(selectedBooking.rating) ? "text-yellow-500" : "text-gray-300"}`}
                            >
                              ★
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Feedback:</span>
                      <p className="mt-1 p-3 bg-muted rounded-lg">{selectedBooking.feedback}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Action Panel */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {selectedBooking.status === "Ongoing" && (
                  <Button className="w-full" onClick={() => handleTrackTrip(selectedBooking)}>
                    <MapPinIcon className="h-4 w-4 mr-2" />
                    Track Trip
                  </Button>
                )}

                {selectedBooking.status === "Completed" && selectedBooking.paymentStatus === "Paid" && (
                  <Button
                    variant="outline"
                    className="w-full bg-transparent"
                    onClick={() => handleDownloadInvoice(selectedBooking)}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Invoice
                  </Button>
                )}

                {selectedBooking.status === "Pending" && (
                  <Button
                    variant="destructive"
                    className="w-full"
                    onClick={() => handleCancelBooking(selectedBooking.id)}
                  >
                    <X className="h-4 w-4 mr-2" />
                    Cancel Booking
                  </Button>
                )}

                <Button
                  variant="outline"
                  className="w-full bg-transparent"
                  onClick={() => handleEditBooking(selectedBooking)}
                >
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Booking
                </Button>
              </CardContent>
            </Card>

            {/* Trip Timeline */}
            <Card>
              <CardHeader>
                <CardTitle>Trip Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    <div>
                      <p className="text-sm font-medium">Booking Created</p>
                      <p className="text-xs text-muted-foreground">
                        {selectedBooking.date} {selectedBooking.time}
                      </p>
                    </div>
                  </div>

                  {selectedBooking.tripStartTime && (
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      <div>
                        <p className="text-sm font-medium">Trip Started</p>
                        <p className="text-xs text-muted-foreground">{selectedBooking.tripStartTime}</p>
                      </div>
                    </div>
                  )}

                  {selectedBooking.tripEndTime && (
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-gray-500"></div>
                      <div>
                        <p className="text-sm font-medium">Trip Completed</p>
                        <p className="text-xs text-muted-foreground">{selectedBooking.tripEndTime}</p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <PageHeader title="Booking Management" description="Manage all customer bookings, assignments, and trip details.">
        <Button onClick={handleNewBooking} className="bg-primary hover:bg-primary/90">
          <Plus className="h-4 w-4 mr-2" />
          New Booking
        </Button>
      </PageHeader>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{bookingsData.length}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{bookingsData.filter((b) => b.status === "Pending").length}</div>
            <p className="text-xs text-muted-foreground">Awaiting assignment</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ongoing</CardTitle>
            <Car className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{bookingsData.filter((b) => b.status === "Ongoing").length}</div>
            <p className="text-xs text-muted-foreground">In progress</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ₹
              {bookingsData
                .filter((b) => b.paymentStatus === "Paid")
                .reduce((sum, b) => sum + b.fare.total, 0)
                .toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">Collected this month</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search by customer, booking ID, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="ongoing">Ongoing</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <Select value={paymentFilter} onValueChange={setPaymentFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by payment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Payments</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Bookings Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Bookings ({filteredBookings.length})</CardTitle>
          <CardDescription>Complete list of customer bookings with detailed information.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Booking ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Route</TableHead>
                <TableHead>Driver</TableHead>
                <TableHead>Date & Time</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBookings.map((booking) => (
                <TableRow key={booking.id} className="hover:bg-muted/50">
                  <TableCell className="font-medium">{booking.id}</TableCell>
                  <TableCell>
                    <div className="font-medium">{booking.customer}</div>
                    <div className="text-sm text-muted-foreground">{booking.customerPhone}</div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-green-600" />
                        <span className="truncate max-w-[120px]">{booking.pickup}</span>
                      </div>
                      <div className="flex items-center gap-1 mt-1">
                        <MapPin className="h-3 w-3 text-red-600" />
                        <span className="truncate max-w-[120px]">{booking.dropoff}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {booking.driver !== "Unassigned" ? (
                        <>
                          <div className="font-medium">{booking.driver}</div>
                          <div className="text-muted-foreground">{booking.vehicle.split(" - ")[0]}</div>
                        </>
                      ) : (
                        <Badge variant="outline" className="text-orange-600 border-orange-200">
                          Unassigned
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>{booking.date}</div>
                      <div className="text-muted-foreground">{booking.time}</div>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{booking.amount}</TableCell>
                  <TableCell>{getStatusBadge(booking.status)}</TableCell>
                  <TableCell>{getPaymentBadge(booking.paymentStatus)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleViewBooking(booking)}
                        className="bg-transparent"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleEditBooking(booking)}
                        className="bg-transparent"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      {booking.driver === "Unassigned" && (
                        <Button
                          size="sm"
                          onClick={() => handleAssignDriver(booking)}
                          className="bg-primary hover:bg-primary/90"
                        >
                          Assign
                        </Button>
                      )}
                      {booking.status === "Pending" && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleCancelBooking(booking.id)}
                          className="bg-transparent text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* New Booking Dialog */}
      <Dialog open={isNewBookingOpen} onOpenChange={setNewBookingOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New Booking</DialogTitle>
            <DialogDescription>Fill in the details to create a new booking for a customer.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="customer-select">Select Customer</Label>
                <Select
                  value={newBookingForm.customerId}
                  onValueChange={(value) => {
                    const customer = customers.find((c) => c.id === value)
                    if (customer) {
                      setNewBookingForm({
                        ...newBookingForm,
                        customerId: value,
                        customerName: customer.name,
                        customerPhone: customer.phone,
                        customerEmail: customer.email,
                      })
                    }
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select existing customer" />
                  </SelectTrigger>
                  <SelectContent>
                    {customers.map((customer) => (
                      <SelectItem key={customer.id} value={customer.id}>
                        {customer.name} - {customer.phone}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="customer-name">Or Enter New Customer</Label>
                <Input
                  id="customer-name"
                  placeholder="Customer Name"
                  value={newBookingForm.customerName}
                  onChange={(e) =>
                    setNewBookingForm({ ...newBookingForm, customerName: e.target.value, customerId: "" })
                  }
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="customer-phone">Customer Phone</Label>
                <Input
                  id="customer-phone"
                  placeholder="+91 9876543210"
                  value={newBookingForm.customerPhone}
                  onChange={(e) => setNewBookingForm({ ...newBookingForm, customerPhone: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="customer-email">Customer Email</Label>
                <Input
                  id="customer-email"
                  type="email"
                  placeholder="customer@email.com"
                  value={newBookingForm.customerEmail}
                  onChange={(e) => setNewBookingForm({ ...newBookingForm, customerEmail: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="pickup">Pickup Location</Label>
                <Input
                  id="pickup"
                  placeholder="Enter pickup location"
                  value={newBookingForm.pickup}
                  onChange={(e) => setNewBookingForm({ ...newBookingForm, pickup: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dropoff">Drop-off Location</Label>
                <Input
                  id="dropoff"
                  placeholder="Enter drop-off location"
                  value={newBookingForm.dropoff}
                  onChange={(e) => setNewBookingForm({ ...newBookingForm, dropoff: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Travel Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={newBookingForm.date}
                  onChange={(e) => setNewBookingForm({ ...newBookingForm, date: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">Travel Time</Label>
                <Input
                  id="time"
                  type="time"
                  value={newBookingForm.time}
                  onChange={(e) => setNewBookingForm({ ...newBookingForm, time: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="vehicle-type">Vehicle Type</Label>
                <Select
                  value={newBookingForm.vehicleType}
                  onValueChange={(value) => setNewBookingForm({ ...newBookingForm, vehicleType: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select vehicle type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sedan">Sedan</SelectItem>
                    <SelectItem value="suv">SUV</SelectItem>
                    <SelectItem value="hatchback">Hatchback</SelectItem>
                    <SelectItem value="luxury">Luxury</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="payment-method">Payment Method</Label>
                <Select
                  value={newBookingForm.paymentMethod}
                  onValueChange={(value) => setNewBookingForm({ ...newBookingForm, paymentMethod: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select payment method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Cash">Cash</SelectItem>
                    <SelectItem value="UPI">UPI</SelectItem>
                    <SelectItem value="Card">Card</SelectItem>
                    <SelectItem value="Net Banking">Net Banking</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="special-instructions">Special Instructions</Label>
              <Textarea
                id="special-instructions"
                placeholder="Any special requirements or instructions..."
                value={newBookingForm.specialInstructions}
                onChange={(e) => setNewBookingForm({ ...newBookingForm, specialInstructions: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setNewBookingOpen(false)} className="bg-transparent">
              Cancel
            </Button>
            <Button
              onClick={handleCreateBooking}
              disabled={
                !newBookingForm.customerName ||
                !newBookingForm.pickup ||
                !newBookingForm.dropoff ||
                !newBookingForm.date ||
                !newBookingForm.time
              }
            >
              Create Booking
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Assign Driver Dialog */}
      <Dialog open={isAssignOpen} onOpenChange={setAssignOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign Driver - {selectedBooking?.id}</DialogTitle>
            <DialogDescription>Select an available driver for this booking.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Available Drivers</Label>
              <Select value={selectedDriver} onValueChange={setSelectedDriver}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a driver" />
                </SelectTrigger>
                <SelectContent>
                  {availableDrivers.map((driver) => (
                    <SelectItem key={driver.id} value={driver.id}>
                      <div className="flex flex-col">
                        <span className="font-medium">{driver.name}</span>
                        <span className="text-sm text-muted-foreground">{driver.vehicle}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {selectedBooking && (
              <div className="p-3 bg-muted rounded-lg">
                <h4 className="font-medium mb-2">Trip Details</h4>
                <div className="text-sm space-y-1">
                  <p>
                    <strong>Route:</strong> {selectedBooking.pickup} → {selectedBooking.dropoff}
                  </p>
                  <p>
                    <strong>Distance:</strong> {selectedBooking.distance}
                  </p>
                  <p>
                    <strong>Amount:</strong> {selectedBooking.amount}
                  </p>
                </div>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAssignOpen(false)} className="bg-transparent">
              Cancel
            </Button>
            <Button onClick={handleAssignDriverSubmit} disabled={!selectedDriver}>
              Assign Driver
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Cancel Booking Alert */}
      <AlertDialog open={isCancelAlertOpen} onOpenChange={setCancelAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Cancel Booking</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to cancel this booking? This action cannot be undone and the customer will be
              notified.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep Booking</AlertDialogCancel>
            <AlertDialogAction onClick={confirmCancelBooking} className="bg-destructive hover:bg-destructive/90">
              Cancel Booking
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  )
}
