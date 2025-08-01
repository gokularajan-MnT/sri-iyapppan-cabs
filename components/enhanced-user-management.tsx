"use client"

import { useState } from "react"
import {
  PlusCircle,
  Users,
  UserCircle,
  Eye,
  Edit,
  Trash2,
  Phone,
  Mail,
  Star,
  ArrowLeft,
  Save,
  Upload,
  FileText,
  Calendar,
  MapPin,
  DollarSign,
  Car,
  Plus,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { PageHeader } from "./page-header"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DataTable } from "./ui/data-table"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"

const customersData = [
  {
    id: "CUST001",
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "9876543210",
    trips: 25,
    totalSpend: 31250,
    status: "Active",
    joinDate: "2024-01-15",
    lastTrip: "2024-07-30",
    rating: 4.8,
    supportRequests: 2,
    preferredVehicle: "Sedan",
    address: "123 Main Street, Madurai",
    tripHistory: [
      {
        id: "BK1001",
        date: "2024-07-30",
        route: "Madurai → Kodaikanal",
        amount: 1250,
        status: "Completed",
        driver: "Karthik Raja",
        rating: 5,
      },
      {
        id: "BK0998",
        date: "2024-07-25",
        route: "Madurai → Ooty",
        amount: 2850,
        status: "Completed",
        driver: "Mani Kandan",
        rating: 4,
      },
      {
        id: "BK0995",
        date: "2024-07-20",
        route: "Airport → City Center",
        amount: 450,
        status: "Completed",
        driver: "Ganesh Moorthy",
        rating: 5,
      },
      {
        id: "BK0992",
        date: "2024-07-15",
        route: "Madurai → Rameswaram",
        amount: 1800,
        status: "Completed",
        driver: "Karthik Raja",
        rating: 4,
      },
      {
        id: "BK0989",
        date: "2024-07-10",
        route: "Railway Station → Hotel",
        amount: 350,
        status: "Completed",
        driver: "Mani Kandan",
        rating: 5,
      },
    ],
  },
  {
    id: "CUST002",
    name: "Jane Smith",
    email: "jane.smith@example.com",
    phone: "9876543211",
    trips: 12,
    totalSpend: 15600,
    status: "Active",
    joinDate: "2024-03-20",
    lastTrip: "2024-07-28",
    rating: 4.5,
    supportRequests: 0,
    preferredVehicle: "SUV",
    address: "456 Oak Avenue, Madurai",
    tripHistory: [
      {
        id: "BK1002",
        date: "2024-07-28",
        route: "Madurai → Munnar",
        amount: 3200,
        status: "Completed",
        driver: "Saravanan Selvam",
        rating: 5,
      },
      {
        id: "BK0996",
        date: "2024-07-22",
        route: "Temple → Airport",
        amount: 650,
        status: "Completed",
        driver: "Karthik Raja",
        rating: 4,
      },
    ],
  },
  {
    id: "CUST003",
    name: "Suresh Kumar",
    email: "suresh.k@example.com",
    phone: "9876543212",
    trips: 5,
    totalSpend: 6250,
    status: "Inactive",
    joinDate: "2024-05-10",
    lastTrip: "2024-06-15",
    rating: 4.2,
    supportRequests: 1,
    preferredVehicle: "Hatchback",
    address: "789 Park Road, Madurai",
    tripHistory: [
      {
        id: "BK0985",
        date: "2024-06-15",
        route: "Madurai → Thanjavur",
        amount: 1500,
        status: "Completed",
        driver: "Ganesh Moorthy",
        rating: 4,
      },
    ],
  },
]

const driversData = [
  {
    id: "DRV001",
    name: "Karthik Raja",
    phone: "8765432109",
    email: "karthik.raja@example.com",
    vehicle: "TN 58 AB 1234",
    vehicleType: "Sedan",
    trips: 120,
    earnings: 156000,
    rating: 4.8,
    status: "Available",
    joinDate: "2023-12-01",
    lastActive: "2024-07-30 14:30",
    documentsStatus: "Verified",
    availability: "Online",
    licenseNumber: "TN1234567890",
    address: "12 Gandhi Street, Madurai",
    experience: "5 years",
    languages: ["Tamil", "English"],
    tripHistory: [
      {
        id: "BK1001",
        date: "2024-07-30",
        route: "Madurai → Kodaikanal",
        amount: 1250,
        status: "Completed",
        customer: "John Doe",
        rating: 5,
      },
      {
        id: "BK0997",
        date: "2024-07-29",
        route: "Airport → City",
        amount: 450,
        status: "Completed",
        customer: "Jane Smith",
        rating: 4,
      },
    ],
  },
  {
    id: "DRV002",
    name: "Mani Kandan",
    phone: "8765432108",
    email: "mani.kandan@example.com",
    vehicle: "TN 59 CD 5678",
    vehicleType: "SUV",
    trips: 95,
    earnings: 123500,
    rating: 4.5,
    status: "On Trip",
    joinDate: "2024-01-15",
    lastActive: "2024-07-30 13:45",
    documentsStatus: "Verified",
    availability: "Busy",
    licenseNumber: "TN2345678901",
    address: "34 Temple Street, Madurai",
    experience: "3 years",
    languages: ["Tamil", "English", "Hindi"],
    tripHistory: [
      {
        id: "BK1002",
        date: "2024-07-30",
        route: "Madurai → Ooty",
        amount: 2850,
        status: "Ongoing",
        customer: "Jane Smith",
        rating: null,
      },
    ],
  },
  {
    id: "DRV003",
    name: "Ganesh Moorthy",
    phone: "8765432107",
    email: "ganesh.moorthy@example.com",
    vehicle: "TN 60 EF 9012",
    vehicleType: "Sedan",
    trips: 210,
    earnings: 273000,
    rating: 4.9,
    status: "Offline",
    joinDate: "2023-10-20",
    lastActive: "2024-07-29 18:20",
    documentsStatus: "Verified",
    availability: "Offline",
    licenseNumber: "TN3456789012",
    address: "56 Market Street, Madurai",
    experience: "7 years",
    languages: ["Tamil", "English"],
    tripHistory: [
      {
        id: "BK1003",
        date: "2024-07-29",
        route: "Airport → Rameswaram",
        amount: 1800,
        status: "Completed",
        customer: "Peter Jones",
        rating: 5,
      },
    ],
  },
]

export function EnhancedUserManagement() {
  const [isAddCustomerOpen, setAddCustomerOpen] = useState(false)
  const [isAddDriverOpen, setAddDriverOpen] = useState(false)
  const [isDeleteAlertOpen, setDeleteAlertOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<any>(null)
  const [viewMode, setViewMode] = useState<"list" | "detail" | "edit">("list")
  const [userToDelete, setUserToDelete] = useState<{ type: "customer" | "driver"; id: string } | null>(null)
  const [editForm, setEditForm] = useState<any>({})
  const [customersState, setCustomersState] = useState(customersData)
  const [driversState, setDriversState] = useState(driversData)

  // Add Customer Form State
  const [newCustomerForm, setNewCustomerForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    preferredVehicle: "",
  })

  // Add Driver Form State
  const [newDriverForm, setNewDriverForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    licenseNumber: "",
    vehicle: "",
    vehicleType: "",
    experience: "",
    languages: "",
    photo: null as File | null,
    licenseDoc: null as File | null,
    vehicleDoc: null as File | null,
  })

  const handleViewUser = (user: any, type: "customer" | "driver") => {
    setSelectedUser({ ...user, type })
    setViewMode("detail")
  }

  const handleEditUser = (user: any, type: "customer" | "driver") => {
    setSelectedUser({ ...user, type })
    setEditForm({ ...user })
    setViewMode("edit")
  }

  const handleBackToList = () => {
    setViewMode("list")
    setSelectedUser(null)
    setEditForm({})
  }

  const handleSaveEdit = () => {
    if (selectedUser.type === "customer") {
      const updatedCustomers = customersState.map((customer) =>
        customer.id === editForm.id ? { ...customer, ...editForm } : customer,
      )
      setCustomersState(updatedCustomers)
    } else {
      const updatedDrivers = driversState.map((driver) =>
        driver.id === editForm.id ? { ...driver, ...editForm } : driver,
      )
      setDriversState(updatedDrivers)
    }
    setSelectedUser({ ...selectedUser, ...editForm })
    setViewMode("detail")
  }

  const handleDeleteClick = (type: "customer" | "driver", id: string) => {
    setUserToDelete({ type, id })
    setDeleteAlertOpen(true)
  }

  const confirmDelete = () => {
    if (userToDelete) {
      if (userToDelete.type === "customer") {
        setCustomersState(customersState.filter((c) => c.id !== userToDelete.id))
      } else {
        setDriversState(driversState.filter((d) => d.id !== userToDelete.id))
      }
    }
    setDeleteAlertOpen(false)
    setUserToDelete(null)
  }

  const handleCreateCustomer = () => {
    const newId = `CUST${(customersState.length + 1).toString().padStart(3, "0")}`
    const newCustomer = {
      id: newId,
      name: newCustomerForm.name,
      email: newCustomerForm.email,
      phone: newCustomerForm.phone,
      trips: 0,
      totalSpend: 0,
      status: "Active",
      joinDate: new Date().toISOString().split("T")[0],
      lastTrip: null,
      rating: 0,
      supportRequests: 0,
      preferredVehicle: newCustomerForm.preferredVehicle,
      address: newCustomerForm.address,
      tripHistory: [],
    }

    setCustomersState([newCustomer, ...customersState])
    setAddCustomerOpen(false)
    setNewCustomerForm({
      name: "",
      email: "",
      phone: "",
      address: "",
      preferredVehicle: "",
    })
  }

  const handleCreateDriver = () => {
    const newId = `DRV${(driversState.length + 1).toString().padStart(3, "0")}`
    const newDriver = {
      id: newId,
      name: newDriverForm.name,
      phone: newDriverForm.phone,
      email: newDriverForm.email,
      vehicle: newDriverForm.vehicle,
      vehicleType: newDriverForm.vehicleType,
      trips: 0,
      earnings: 0,
      rating: 0,
      status: "Available",
      joinDate: new Date().toISOString().split("T")[0],
      lastActive: new Date().toISOString(),
      documentsStatus: "Pending Verification",
      availability: "Online",
      licenseNumber: newDriverForm.licenseNumber,
      address: newDriverForm.address,
      experience: newDriverForm.experience,
      languages: newDriverForm.languages.split(",").map((lang) => lang.trim()),
      tripHistory: [],
    }

    setDriversState([newDriver, ...driversState])
    setAddDriverOpen(false)
    setNewDriverForm({
      name: "",
      email: "",
      phone: "",
      address: "",
      licenseNumber: "",
      vehicle: "",
      vehicleType: "",
      experience: "",
      languages: "",
      photo: null,
      licenseDoc: null,
      vehicleDoc: null,
    })
  }

  const customerColumns = [
    {
      accessorKey: "name",
      header: "Customer",
      cell: ({ row }: any) => (
        <div className="flex items-center space-x-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback>
              {row.original.name
                .split(" ")
                .map((n: string) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="font-medium">{row.original.name}</div>
            <div className="text-sm text-muted-foreground">{row.original.email}</div>
          </div>
        </div>
      ),
    },
    {
      accessorKey: "trips",
      header: "Trips",
    },
    {
      accessorKey: "totalSpend",
      header: "Total Spend",
      cell: ({ row }: any) => `₹${row.original.totalSpend.toLocaleString()}`,
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }: any) => (
        <Badge variant={row.original.status === "Active" ? "success" : "secondary"}>{row.original.status}</Badge>
      ),
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }: any) => (
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleViewUser(row.original, "customer")}
            className="bg-transparent"
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleEditUser(row.original, "customer")}
            className="bg-transparent"
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleDeleteClick("customer", row.original.id)}
            className="bg-transparent text-red-600 hover:text-red-700 hover:bg-red-50"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ]

  const driverColumns = [
    {
      accessorKey: "name",
      header: "Driver",
      cell: ({ row }: any) => (
        <div className="flex items-center space-x-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback>
              {row.original.name
                .split(" ")
                .map((n: string) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="font-medium">{row.original.name}</div>
            <div className="text-sm text-muted-foreground">{row.original.vehicle}</div>
          </div>
        </div>
      ),
    },
    {
      accessorKey: "trips",
      header: "Trips",
    },
    {
      accessorKey: "earnings",
      header: "Earnings",
      cell: ({ row }: any) => `₹${row.original.earnings.toLocaleString()}`,
    },
    {
      accessorKey: "rating",
      header: "Rating",
      cell: ({ row }: any) => (
        <div className="flex items-center">
          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
          {row.original.rating}
        </div>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }: any) => (
        <Badge
          variant={
            row.original.status === "Available" ? "success" : row.original.status === "On Trip" ? "info" : "secondary"
          }
        >
          {row.original.status}
        </Badge>
      ),
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }: any) => (
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleViewUser(row.original, "driver")}
            className="bg-transparent"
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleEditUser(row.original, "driver")}
            className="bg-transparent"
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleDeleteClick("driver", row.original.id)}
            className="bg-transparent text-red-600 hover:text-red-700 hover:bg-red-50"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ]

  // Edit Mode View
  if (viewMode === "edit" && selectedUser) {
    return (
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={handleBackToList} className="bg-transparent">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Users
          </Button>
          <div>
            <h1 className="text-2xl font-bold">
              Edit {selectedUser.type === "customer" ? "Customer" : "Driver"} - {selectedUser.name}
            </h1>
            <p className="text-muted-foreground">Update user information and details</p>
          </div>
        </div>

        <div className="max-w-4xl">
          <Card>
            <CardHeader>
              <CardTitle>{selectedUser.type === "customer" ? "Customer" : "Driver"} Information</CardTitle>
              <CardDescription>Update the user details below</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-name">Full Name</Label>
                  <Input
                    id="edit-name"
                    value={editForm.name || ""}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-email">Email</Label>
                  <Input
                    id="edit-email"
                    type="email"
                    value={editForm.email || ""}
                    onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-phone">Phone Number</Label>
                  <Input
                    id="edit-phone"
                    value={editForm.phone || ""}
                    onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-status">Status</Label>
                  <Select
                    value={editForm.status || ""}
                    onValueChange={(value) => setEditForm({ ...editForm, status: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedUser.type === "customer" ? (
                        <>
                          <SelectItem value="Active">Active</SelectItem>
                          <SelectItem value="Inactive">Inactive</SelectItem>
                          <SelectItem value="Suspended">Suspended</SelectItem>
                        </>
                      ) : (
                        <>
                          <SelectItem value="Available">Available</SelectItem>
                          <SelectItem value="On Trip">On Trip</SelectItem>
                          <SelectItem value="Offline">Offline</SelectItem>
                          <SelectItem value="Suspended">Suspended</SelectItem>
                        </>
                      )}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-address">Address</Label>
                <Textarea
                  id="edit-address"
                  value={editForm.address || ""}
                  onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                  placeholder="Enter full address"
                />
              </div>

              {/* Customer Specific Fields */}
              {selectedUser.type === "customer" && (
                <>
                  <Separator />
                  <div className="space-y-2">
                    <Label htmlFor="edit-preferred-vehicle">Preferred Vehicle Type</Label>
                    <Select
                      value={editForm.preferredVehicle || ""}
                      onValueChange={(value) => setEditForm({ ...editForm, preferredVehicle: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select preferred vehicle" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Sedan">Sedan</SelectItem>
                        <SelectItem value="SUV">SUV</SelectItem>
                        <SelectItem value="Hatchback">Hatchback</SelectItem>
                        <SelectItem value="Luxury">Luxury</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </>
              )}

              {/* Driver Specific Fields */}
              {selectedUser.type === "driver" && (
                <>
                  <Separator />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="edit-license">License Number</Label>
                      <Input
                        id="edit-license"
                        value={editForm.licenseNumber || ""}
                        onChange={(e) => setEditForm({ ...editForm, licenseNumber: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="edit-vehicle">Vehicle Number</Label>
                      <Input
                        id="edit-vehicle"
                        value={editForm.vehicle || ""}
                        onChange={(e) => setEditForm({ ...editForm, vehicle: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="edit-vehicle-type">Vehicle Type</Label>
                      <Select
                        value={editForm.vehicleType || ""}
                        onValueChange={(value) => setEditForm({ ...editForm, vehicleType: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select vehicle type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Sedan">Sedan</SelectItem>
                          <SelectItem value="SUV">SUV</SelectItem>
                          <SelectItem value="Hatchback">Hatchback</SelectItem>
                          <SelectItem value="Luxury">Luxury</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="edit-experience">Experience</Label>
                      <Input
                        id="edit-experience"
                        value={editForm.experience || ""}
                        onChange={(e) => setEditForm({ ...editForm, experience: e.target.value })}
                        placeholder="e.g., 5 years"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="edit-languages">Languages (comma separated)</Label>
                    <Input
                      id="edit-languages"
                      value={
                        Array.isArray(editForm.languages) ? editForm.languages.join(", ") : editForm.languages || ""
                      }
                      onChange={(e) =>
                        setEditForm({
                          ...editForm,
                          languages: e.target.value.split(",").map((lang: string) => lang.trim()),
                        })
                      }
                      placeholder="Tamil, English, Hindi"
                    />
                  </div>
                </>
              )}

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

  // Detail View
  if (viewMode === "detail" && selectedUser) {
    return (
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={handleBackToList} className="bg-transparent">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Users
          </Button>
          <div>
            <h1 className="text-2xl font-bold">
              {selectedUser.type === "customer" ? "Customer" : "Driver"} Profile - {selectedUser.name}
            </h1>
            <p className="text-muted-foreground">Complete user information and trip history</p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Main Details */}
          <div className="md:col-span-2 space-y-6">
            {/* Profile Overview */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarFallback className="text-lg">
                        {selectedUser.name
                          .split(" ")
                          .map((n: string) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-xl">{selectedUser.name}</CardTitle>
                      <CardDescription>{selectedUser.email}</CardDescription>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge
                          variant={
                            selectedUser.status === "Active" || selectedUser.status === "Available"
                              ? "success"
                              : "secondary"
                          }
                        >
                          {selectedUser.status}
                        </Badge>
                        {selectedUser.type === "driver" && (
                          <Badge variant="outline" className="text-blue-600 border-blue-200">
                            {selectedUser.documentsStatus}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <p className="font-medium">{selectedUser.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-medium">{selectedUser.email}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-muted-foreground mt-1" />
                  <div>
                    <p className="text-sm text-muted-foreground">Address</p>
                    <p className="font-medium">{selectedUser.address}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Key Metrics */}
            <Card>
              <CardHeader>
                <CardTitle>Key Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">Total Trips</p>
                    <p className="text-2xl font-bold">{selectedUser.trips}</p>
                  </div>
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      {selectedUser.type === "customer" ? "Total Spend" : "Total Earnings"}
                    </p>
                    <p className="text-2xl font-bold">
                      ₹{(selectedUser.totalSpend || selectedUser.earnings)?.toLocaleString()}
                    </p>
                  </div>
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">Rating</p>
                    <div className="flex items-center justify-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-2xl font-bold">{selectedUser.rating}</span>
                    </div>
                  </div>
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      {selectedUser.type === "customer" ? "Support Requests" : "Experience"}
                    </p>
                    <p className="text-2xl font-bold">{selectedUser.supportRequests || selectedUser.experience}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Driver Specific Information */}
            {selectedUser.type === "driver" && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Car className="h-5 w-5" />
                    Vehicle & License Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Vehicle Number</p>
                      <p className="font-medium">{selectedUser.vehicle}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Vehicle Type</p>
                      <p className="font-medium">{selectedUser.vehicleType}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">License Number</p>
                      <p className="font-medium">{selectedUser.licenseNumber}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Languages</p>
                      <p className="font-medium">{selectedUser.languages?.join(", ")}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Join Date</p>
                      <p className="font-medium">{selectedUser.joinDate}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Last Active</p>
                      <p className="font-medium">{selectedUser.lastActive}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Customer Specific Information */}
            {selectedUser.type === "customer" && (
              <Card>
                <CardHeader>
                  <CardTitle>Account Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Join Date</p>
                      <p className="font-medium">{selectedUser.joinDate}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Last Trip</p>
                      <p className="font-medium">{selectedUser.lastTrip || "No trips yet"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Preferred Vehicle</p>
                      <p className="font-medium">{selectedUser.preferredVehicle}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Average Trip Value</p>
                      <p className="font-medium">
                        ₹{selectedUser.trips > 0 ? Math.round(selectedUser.totalSpend / selectedUser.trips) : 0}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Trip History */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Trip History
                </CardTitle>
              </CardHeader>
              <CardContent>
                {selectedUser.tripHistory && selectedUser.tripHistory.length > 0 ? (
                  <div className="space-y-4">
                    {selectedUser.tripHistory.map((trip: any, index: number) => (
                      <div key={trip.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                            <Car className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium">{trip.route}</p>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {trip.date}
                              </span>
                              <span className="flex items-center gap-1">
                                <DollarSign className="h-3 w-3" />₹{trip.amount}
                              </span>
                              {selectedUser.type === "customer" && <span>Driver: {trip.driver}</span>}
                              {selectedUser.type === "driver" && <span>Customer: {trip.customer}</span>}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant={
                              trip.status === "Completed" ? "success" : trip.status === "Ongoing" ? "info" : "secondary"
                            }
                          >
                            {trip.status}
                          </Badge>
                          {trip.rating && (
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm font-medium">{trip.rating}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Car className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No trip history available</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Action Panel */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full" onClick={() => handleEditUser(selectedUser, selectedUser.type)}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit {selectedUser.type === "customer" ? "Customer" : "Driver"}
                </Button>

                <Button
                  variant="outline"
                  className="w-full bg-transparent"
                  onClick={() => window.open(`tel:${selectedUser.phone}`)}
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Call {selectedUser.type === "customer" ? "Customer" : "Driver"}
                </Button>

                <Button
                  variant="outline"
                  className="w-full bg-transparent"
                  onClick={() => window.open(`mailto:${selectedUser.email}`)}
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Send Email
                </Button>

                {selectedUser.type === "customer" && (
                  <Button variant="outline" className="w-full bg-transparent">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Booking
                  </Button>
                )}

                {selectedUser.type === "driver" && selectedUser.status === "Available" && (
                  <Button variant="outline" className="w-full bg-transparent">
                    <Car className="h-4 w-4 mr-2" />
                    Assign Trip
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Account Information */}
            <Card>
              <CardHeader>
                <CardTitle>Account Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">User ID:</span>
                  <span className="text-sm font-medium">{selectedUser.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Member Since:</span>
                  <span className="text-sm font-medium">{selectedUser.joinDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Account Status:</span>
                  <Badge
                    variant={
                      selectedUser.status === "Active" || selectedUser.status === "Available" ? "success" : "secondary"
                    }
                  >
                    {selectedUser.status}
                  </Badge>
                </div>
                {selectedUser.type === "driver" && (
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Documents:</span>
                    <Badge variant="outline" className="text-blue-600 border-blue-200">
                      {selectedUser.documentsStatus}
                    </Badge>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <PageHeader title="User Management" description="Manage customer and driver accounts with detailed insights." />

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{customersState.length}</div>
            <p className="text-xs text-muted-foreground">
              {customersState.filter((c) => c.status === "Active").length} active
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Drivers</CardTitle>
            <UserCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{driversState.length}</div>
            <p className="text-xs text-muted-foreground">
              {driversState.filter((d) => d.status === "Available").length} available
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Customer Lifetime Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹17,700</div>
            <p className="text-xs text-muted-foreground">Average per customer</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Driver Efficiency</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.7</div>
            <p className="text-xs text-muted-foreground">Average rating</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="customers">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="customers">
            <Users className="mr-2 h-4 w-4" />
            Customers
          </TabsTrigger>
          <TabsTrigger value="drivers">
            <UserCircle className="mr-2 h-4 w-4" />
            Drivers
          </TabsTrigger>
        </TabsList>

        <TabsContent value="customers">
          <Card>
            <CardHeader>
              <CardTitle>Customer Management</CardTitle>
              <CardDescription>Comprehensive customer profiles with booking history and insights.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-end mb-4">
                <Button onClick={() => setAddCustomerOpen(true)} className="bg-primary hover:bg-primary/90">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Customer
                </Button>
              </div>

              <DataTable
                columns={customerColumns}
                data={customersState}
                searchKey="name"
                searchPlaceholder="Search customers..."
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="drivers">
          <Card>
            <CardHeader>
              <CardTitle>Driver Management</CardTitle>
              <CardDescription>Complete driver profiles with performance metrics and earnings.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-end mb-4">
                <Button onClick={() => setAddDriverOpen(true)} className="bg-primary hover:bg-primary/90">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Driver
                </Button>
              </div>

              <DataTable
                columns={driverColumns}
                data={driversState}
                searchKey="name"
                searchPlaceholder="Search drivers..."
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Add Customer Dialog */}
      <Dialog open={isAddCustomerOpen} onOpenChange={setAddCustomerOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold text-primary">Add New Customer</DialogTitle>
            <DialogDescription>Create a comprehensive customer profile with all necessary details.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="customer-name" className="text-sm font-medium">
                Full Name *
              </Label>
              <Input
                id="customer-name"
                placeholder="e.g. John Doe"
                value={newCustomerForm.name}
                onChange={(e) => setNewCustomerForm({ ...newCustomerForm, name: e.target.value })}
                className="border-2 focus:border-primary"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="customer-email" className="text-sm font-medium">
                  Email Address *
                </Label>
                <Input
                  id="customer-email"
                  type="email"
                  placeholder="john.doe@example.com"
                  value={newCustomerForm.email}
                  onChange={(e) => setNewCustomerForm({ ...newCustomerForm, email: e.target.value })}
                  className="border-2 focus:border-primary"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="customer-phone" className="text-sm font-medium">
                  Phone Number *
                </Label>
                <Input
                  id="customer-phone"
                  type="tel"
                  placeholder="9876543210"
                  value={newCustomerForm.phone}
                  onChange={(e) => setNewCustomerForm({ ...newCustomerForm, phone: e.target.value })}
                  className="border-2 focus:border-primary"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="customer-address" className="text-sm font-medium">
                Address
              </Label>
              <Textarea
                id="customer-address"
                placeholder="Enter full address"
                value={newCustomerForm.address}
                onChange={(e) => setNewCustomerForm({ ...newCustomerForm, address: e.target.value })}
                className="border-2 focus:border-primary"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="preferred-vehicle" className="text-sm font-medium">
                Preferred Vehicle Type
              </Label>
              <Select
                value={newCustomerForm.preferredVehicle}
                onValueChange={(value) => setNewCustomerForm({ ...newCustomerForm, preferredVehicle: value })}
              >
                <SelectTrigger className="border-2 focus:border-primary">
                  <SelectValue placeholder="Select preferred vehicle type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Sedan">Sedan</SelectItem>
                  <SelectItem value="SUV">SUV</SelectItem>
                  <SelectItem value="Hatchback">Hatchback</SelectItem>
                  <SelectItem value="Luxury">Luxury</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddCustomerOpen(false)} className="bg-transparent">
              Cancel
            </Button>
            <Button
              onClick={handleCreateCustomer}
              disabled={!newCustomerForm.name || !newCustomerForm.email || !newCustomerForm.phone}
              className="bg-primary hover:bg-primary/90"
            >
              Create Customer Profile
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Enhanced Add Driver Dialog */}
      <Dialog open={isAddDriverOpen} onOpenChange={setAddDriverOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold text-primary">Add New Driver</DialogTitle>
            <DialogDescription>
              Create a complete driver profile with all required information and documents.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-6 py-4">
            {/* Personal Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-primary border-b pb-2">Personal Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="driver-name" className="text-sm font-medium">
                    Full Name *
                  </Label>
                  <Input
                    id="driver-name"
                    placeholder="e.g. Karthik Raja"
                    value={newDriverForm.name}
                    onChange={(e) => setNewDriverForm({ ...newDriverForm, name: e.target.value })}
                    className="border-2 focus:border-primary"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="driver-phone" className="text-sm font-medium">
                    Phone Number *
                  </Label>
                  <Input
                    id="driver-phone"
                    type="tel"
                    placeholder="8765432109"
                    value={newDriverForm.phone}
                    onChange={(e) => setNewDriverForm({ ...newDriverForm, phone: e.target.value })}
                    className="border-2 focus:border-primary"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="driver-email" className="text-sm font-medium">
                  Email Address *
                </Label>
                <Input
                  id="driver-email"
                  type="email"
                  placeholder="karthik@example.com"
                  value={newDriverForm.email}
                  onChange={(e) => setNewDriverForm({ ...newDriverForm, email: e.target.value })}
                  className="border-2 focus:border-primary"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="driver-address" className="text-sm font-medium">
                  Address *
                </Label>
                <Textarea
                  id="driver-address"
                  placeholder="Enter full address"
                  value={newDriverForm.address}
                  onChange={(e) => setNewDriverForm({ ...newDriverForm, address: e.target.value })}
                  className="border-2 focus:border-primary"
                />
              </div>
            </div>

            {/* License & Experience */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-primary border-b pb-2">License & Experience</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="license-number" className="text-sm font-medium">
                    License Number *
                  </Label>
                  <Input
                    id="license-number"
                    placeholder="TN1234567890"
                    value={newDriverForm.licenseNumber}
                    onChange={(e) => setNewDriverForm({ ...newDriverForm, licenseNumber: e.target.value })}
                    className="border-2 focus:border-primary"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="experience" className="text-sm font-medium">
                    Driving Experience *
                  </Label>
                  <Input
                    id="experience"
                    placeholder="e.g. 5 years"
                    value={newDriverForm.experience}
                    onChange={(e) => setNewDriverForm({ ...newDriverForm, experience: e.target.value })}
                    className="border-2 focus:border-primary"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="languages" className="text-sm font-medium">
                  Languages Known *
                </Label>
                <Input
                  id="languages"
                  placeholder="Tamil, English, Hindi (comma separated)"
                  value={newDriverForm.languages}
                  onChange={(e) => setNewDriverForm({ ...newDriverForm, languages: e.target.value })}
                  className="border-2 focus:border-primary"
                />
              </div>
            </div>

            {/* Vehicle Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-primary border-b pb-2">Vehicle Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="vehicle-number" className="text-sm font-medium">
                    Vehicle Number *
                  </Label>
                  <Input
                    id="vehicle-number"
                    placeholder="TN 58 AB 1234"
                    value={newDriverForm.vehicle}
                    onChange={(e) => setNewDriverForm({ ...newDriverForm, vehicle: e.target.value })}
                    className="border-2 focus:border-primary"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="vehicle-type" className="text-sm font-medium">
                    Vehicle Type *
                  </Label>
                  <Select
                    value={newDriverForm.vehicleType}
                    onChange={(e) => setNewDriverForm({ ...newDriverForm, vehicleType: e.target.value })}
                  >
                    <SelectTrigger className="border-2 focus:border-primary">
                      <SelectValue placeholder="Select vehicle type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Sedan">Sedan</SelectItem>
                      <SelectItem value="SUV">SUV</SelectItem>
                      <SelectItem value="Hatchback">Hatchback</SelectItem>
                      <SelectItem value="Luxury">Luxury</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Document Upload */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-primary border-b pb-2">Document Upload</h3>
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label htmlFor="photo-upload" className="text-sm font-medium">
                    Profile Photo
                  </Label>
                  <div className="flex items-center gap-4">
                    <Input
                      id="photo-upload"
                      type="file"
                      accept="image/*"
                      onChange={(e) => setNewDriverForm({ ...newDriverForm, photo: e.target.files?.[0] || null })}
                      className="border-2 focus:border-primary"
                    />
                    <Button type="button" variant="outline" size="sm" className="bg-transparent">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload
                    </Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="license-upload" className="text-sm font-medium">
                    Driving License Document
                  </Label>
                  <div className="flex items-center gap-4">
                    <Input
                      id="license-upload"
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={(e) => setNewDriverForm({ ...newDriverForm, licenseDoc: e.target.files?.[0] || null })}
                      className="border-2 focus:border-primary"
                    />
                    <Button type="button" variant="outline" size="sm" className="bg-transparent">
                      <FileText className="h-4 w-4 mr-2" />
                      Upload
                    </Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="vehicle-upload" className="text-sm font-medium">
                    Vehicle Registration Document
                  </Label>
                  <div className="flex items-center gap-4">
                    <Input
                      id="vehicle-upload"
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={(e) => setNewDriverForm({ ...newDriverForm, vehicleDoc: e.target.files?.[0] || null })}
                      className="border-2 focus:border-primary"
                    />
                    <Button type="button" variant="outline" size="sm" className="bg-transparent">
                      <FileText className="h-4 w-4 mr-2" />
                      Upload
                    </Button>
                  </div>
                </div>
              </div>
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Note:</strong> All documents will be verified before the driver account is activated.
                  Supported formats: PDF, JPG, PNG (Max 5MB each)
                </p>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddDriverOpen(false)} className="bg-transparent">
              Cancel
            </Button>
            <Button
              onClick={handleCreateDriver}
              disabled={
                !newDriverForm.name ||
                !newDriverForm.email ||
                !newDriverForm.phone ||
                !newDriverForm.licenseNumber ||
                !newDriverForm.vehicle ||
                !newDriverForm.vehicleType
              }
              className="bg-primary hover:bg-primary/90"
            >
              Create Driver Profile
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteAlertOpen} onOpenChange={setDeleteAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the {userToDelete?.type}'s account and remove
              their data from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  )
}
