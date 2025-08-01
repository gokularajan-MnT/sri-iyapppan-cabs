"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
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
import { toast } from "@/components/ui/use-toast"
import { Car, Plus, Edit, Trash2, User, Calendar, Eye, Phone, Mail, ArrowLeft, Search, Settings } from "lucide-react"
import { PageHeader } from "./page-header"

// Sample data for vehicle types
const initialVehicleTypes = [
  { id: "sedan", name: "Sedan", baseRate: 12, description: "4-seater comfortable cars" },
  { id: "suv", name: "SUV", baseRate: 18, description: "7-seater spacious vehicles" },
  { id: "hatchback", name: "Hatchback", baseRate: 10, description: "Compact 4-seater cars" },
  { id: "luxury", name: "Luxury", baseRate: 25, description: "Premium vehicles with luxury features" },
]

// Sample data
const initialVehicles = [
  {
    id: "V001",
    registrationNumber: "TN 58 AB 1234",
    type: "Sedan",
    model: "Maruti Dzire",
    year: "2022",
    assignedDriver: "Karthik Raja",
    driverPhone: "+91 98765 43210",
    driverEmail: "karthik@example.com",
    status: "Active",
    lastService: "2024-06-15",
    nextService: "2024-12-15",
    mileage: "45,230 km",
    fuelType: "Petrol",
    seatingCapacity: 5,
    color: "White",
    insuranceExpiry: "2025-03-20",
    pucExpiry: "2024-11-30",
  },
  {
    id: "V002",
    registrationNumber: "TN 58 CD 5678",
    type: "SUV",
    model: "Mahindra Scorpio",
    year: "2021",
    assignedDriver: "Mani Kandan",
    driverPhone: "+91 98765 43211",
    driverEmail: "mani@example.com",
    status: "On Trip",
    lastService: "2024-07-10",
    nextService: "2025-01-10",
    mileage: "38,450 km",
    fuelType: "Diesel",
    seatingCapacity: 7,
    color: "Black",
    insuranceExpiry: "2025-05-15",
    pucExpiry: "2024-12-20",
  },
  {
    id: "V003",
    registrationNumber: "TN 58 EF 9012",
    type: "Hatchback",
    model: "Hyundai i20",
    year: "2023",
    assignedDriver: "Suresh Kumar",
    driverPhone: "+91 98765 43212",
    driverEmail: "suresh@example.com",
    status: "Maintenance",
    lastService: "2024-07-25",
    nextService: "2025-01-25",
    mileage: "22,100 km",
    fuelType: "Petrol",
    seatingCapacity: 5,
    color: "Red",
    insuranceExpiry: "2025-08-10",
    pucExpiry: "2025-02-28",
  },
  {
    id: "V004",
    registrationNumber: "TN 58 GH 3456",
    type: "Sedan",
    model: "Honda City",
    year: "2022",
    assignedDriver: "Raj Mohan",
    driverPhone: "+91 98765 43213",
    driverEmail: "raj@example.com",
    status: "Active",
    lastService: "2024-07-05",
    nextService: "2025-01-05",
    mileage: "31,800 km",
    fuelType: "Petrol",
    seatingCapacity: 5,
    color: "Silver",
    insuranceExpiry: "2025-04-12",
    pucExpiry: "2024-10-15",
  },
]

const availableDrivers = [
  { id: "D001", name: "Karthik Raja", phone: "+91 98765 43210", email: "karthik@example.com" },
  { id: "D002", name: "Mani Kandan", phone: "+91 98765 43211", email: "mani@example.com" },
  { id: "D003", name: "Suresh Kumar", phone: "+91 98765 43212", email: "suresh@example.com" },
  { id: "D004", name: "Raj Mohan", phone: "+91 98765 43213", email: "raj@example.com" },
  { id: "D005", name: "Ganesh Moorthy", phone: "+91 98765 43214", email: "ganesh@example.com" },
]

const getStatusBadge = (status: string) => {
  switch (status) {
    case "Active":
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">{status}</Badge>
    case "On Trip":
      return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">{status}</Badge>
    case "Maintenance":
      return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">{status}</Badge>
    case "Inactive":
      return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">{status}</Badge>
    default:
      return <Badge variant="secondary">{status}</Badge>
  }
}

export function EnhancedVehicleManagement() {
  const [vehicles, setVehicles] = useState(initialVehicles)
  const [vehicleTypes, setVehicleTypes] = useState(initialVehicleTypes)
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")

  const [isAddDialogOpen, setAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [isTypeManagementOpen, setTypeManagementOpen] = useState(false)
  const [isAddTypeOpen, setAddTypeOpen] = useState(false)
  const [isEditTypeOpen, setEditTypeOpen] = useState(false)
  const [isDeleteTypeOpen, setDeleteTypeOpen] = useState(false)

  const [selectedVehicle, setSelectedVehicle] = useState<any>(null)
  const [selectedType, setSelectedType] = useState<any>(null)
  const [viewMode, setViewMode] = useState<"list" | "detail">("list")
  const [isLoading, setIsLoading] = useState(false)

  // Form state for add/edit vehicle
  const [formData, setFormData] = useState({
    registrationNumber: "",
    type: "",
    model: "",
    year: "",
    assignedDriver: "",
    fuelType: "",
    seatingCapacity: "",
    color: "",
    insuranceExpiry: "",
    pucExpiry: "",
  })

  // Form state for add/edit vehicle type
  const [typeFormData, setTypeFormData] = useState({
    name: "",
    description: "",
    baseRate: "",
  })

  const resetForm = () => {
    setFormData({
      registrationNumber: "",
      type: "",
      model: "",
      year: "",
      assignedDriver: "",
      fuelType: "",
      seatingCapacity: "",
      color: "",
      insuranceExpiry: "",
      pucExpiry: "",
    })
  }

  const resetTypeForm = () => {
    setTypeFormData({
      name: "",
      description: "",
      baseRate: "",
    })
  }

  // Filter vehicles based on search and filters
  const filteredVehicles = vehicles.filter((vehicle) => {
    const matchesSearch =
      vehicle.registrationNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vehicle.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vehicle.assignedDriver.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesType = typeFilter === "all" || vehicle.type.toLowerCase() === typeFilter.toLowerCase()
    const matchesStatus = statusFilter === "all" || vehicle.status.toLowerCase() === statusFilter.toLowerCase()

    return matchesSearch && matchesType && matchesStatus
  })

  const handleAddVehicle = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const selectedDriverData = availableDrivers.find((d) => d.id === formData.assignedDriver)

      const newVehicle = {
        id: `V${String(vehicles.length + 1).padStart(3, "0")}`,
        ...formData,
        assignedDriver: selectedDriverData?.name || "Unassigned",
        driverPhone: selectedDriverData?.phone || "",
        driverEmail: selectedDriverData?.email || "",
        status: "Active",
        lastService: new Date().toISOString().split("T")[0],
        nextService: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        mileage: "0 km",
        seatingCapacity: Number.parseInt(formData.seatingCapacity),
      }

      setVehicles([...vehicles, newVehicle])
      setAddDialogOpen(false)
      resetForm()

      toast({
        title: "Success",
        description: "Vehicle added successfully!",
        className: "bg-green-50 border-green-200",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add vehicle. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleEditVehicle = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const selectedDriverData = availableDrivers.find((d) => d.id === formData.assignedDriver)

      const updatedVehicles = vehicles.map((vehicle) =>
        vehicle.id === selectedVehicle.id
          ? {
              ...vehicle,
              ...formData,
              assignedDriver: selectedDriverData?.name || vehicle.assignedDriver,
              driverPhone: selectedDriverData?.phone || vehicle.driverPhone,
              driverEmail: selectedDriverData?.email || vehicle.driverEmail,
              seatingCapacity: Number.parseInt(formData.seatingCapacity),
            }
          : vehicle,
      )

      setVehicles(updatedVehicles)
      setEditDialogOpen(false)
      setSelectedVehicle(null)
      resetForm()

      toast({
        title: "Success",
        description: "Vehicle updated successfully!",
        className: "bg-green-50 border-green-200",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update vehicle. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteVehicle = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const updatedVehicles = vehicles.filter((vehicle) => vehicle.id !== selectedVehicle.id)
      setVehicles(updatedVehicles)
      setDeleteDialogOpen(false)
      setSelectedVehicle(null)

      toast({
        title: "Success",
        description: "Vehicle deleted successfully!",
        className: "bg-green-50 border-green-200",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete vehicle. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  // Vehicle Type Management Functions
  const handleAddType = async () => {
    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const newType = {
        id: typeFormData.name.toLowerCase().replace(/\s+/g, "-"),
        name: typeFormData.name,
        description: typeFormData.description,
        baseRate: Number.parseFloat(typeFormData.baseRate),
      }

      setVehicleTypes([...vehicleTypes, newType])
      setAddTypeOpen(false)
      resetTypeForm()

      toast({
        title: "Success",
        description: "Vehicle type added successfully!",
        className: "bg-green-50 border-green-200",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add vehicle type. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleEditType = async () => {
    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const updatedTypes = vehicleTypes.map((type) =>
        type.id === selectedType.id
          ? {
              ...type,
              name: typeFormData.name,
              description: typeFormData.description,
              baseRate: Number.parseFloat(typeFormData.baseRate),
            }
          : type,
      )

      setVehicleTypes(updatedTypes)
      setEditTypeOpen(false)
      setSelectedType(null)
      resetTypeForm()

      toast({
        title: "Success",
        description: "Vehicle type updated successfully!",
        className: "bg-green-50 border-green-200",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update vehicle type. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteType = async () => {
    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const updatedTypes = vehicleTypes.filter((type) => type.id !== selectedType.id)
      setVehicleTypes(updatedTypes)
      setDeleteTypeOpen(false)
      setSelectedType(null)

      toast({
        title: "Success",
        description: "Vehicle type deleted successfully!",
        className: "bg-green-50 border-green-200",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete vehicle type. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const openEditDialog = (vehicle: any) => {
    setSelectedVehicle(vehicle)
    const driverData = availableDrivers.find((d) => d.name === vehicle.assignedDriver)
    setFormData({
      registrationNumber: vehicle.registrationNumber,
      type: vehicle.type,
      model: vehicle.model,
      year: vehicle.year,
      assignedDriver: driverData?.id || "",
      fuelType: vehicle.fuelType,
      seatingCapacity: vehicle.seatingCapacity.toString(),
      color: vehicle.color,
      insuranceExpiry: vehicle.insuranceExpiry,
      pucExpiry: vehicle.pucExpiry,
    })
    setEditDialogOpen(true)
  }

  const openDeleteDialog = (vehicle: any) => {
    setSelectedVehicle(vehicle)
    setDeleteDialogOpen(true)
  }

  const openDetailView = (vehicle: any) => {
    setSelectedVehicle(vehicle)
    setViewMode("detail")
  }

  const openEditTypeDialog = (type: any) => {
    setSelectedType(type)
    setTypeFormData({
      name: type.name,
      description: type.description,
      baseRate: type.baseRate.toString(),
    })
    setEditTypeOpen(true)
  }

  const openDeleteTypeDialog = (type: any) => {
    setSelectedType(type)
    setDeleteTypeOpen(true)
  }

  if (viewMode === "detail" && selectedVehicle) {
    return <VehicleDetailView vehicle={selectedVehicle} onBack={() => setViewMode("list")} />
  }

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <PageHeader title="Vehicle Management" description="Manage your fleet of vehicles and their assignments">
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => setTypeManagementOpen(true)}
            className="bg-transparent border-blue-200 text-blue-600 hover:bg-blue-50"
          >
            <Settings className="h-4 w-4 mr-2" />
            Manage Types
          </Button>
          <Dialog open={isAddDialogOpen} onOpenChange={setAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Add Vehicle
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New Vehicle</DialogTitle>
                <DialogDescription>Add a new vehicle to your fleet with all necessary details.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="registration">Registration Number *</Label>
                    <Input
                      id="registration"
                      placeholder="TN 58 AB 1234"
                      value={formData.registrationNumber}
                      onChange={(e) => setFormData({ ...formData, registrationNumber: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="type">Vehicle Type *</Label>
                    <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        {vehicleTypes.map((type) => (
                          <SelectItem key={type.id} value={type.name}>
                            {type.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="model">Model *</Label>
                    <Input
                      id="model"
                      placeholder="Maruti Dzire"
                      value={formData.model}
                      onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="year">Year *</Label>
                    <Input
                      id="year"
                      placeholder="2023"
                      value={formData.year}
                      onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fuel">Fuel Type *</Label>
                    <Select
                      value={formData.fuelType}
                      onValueChange={(value) => setFormData({ ...formData, fuelType: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select fuel type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Petrol">Petrol</SelectItem>
                        <SelectItem value="Diesel">Diesel</SelectItem>
                        <SelectItem value="CNG">CNG</SelectItem>
                        <SelectItem value="Electric">Electric</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="seating">Seating Capacity *</Label>
                    <Input
                      id="seating"
                      placeholder="5"
                      type="number"
                      value={formData.seatingCapacity}
                      onChange={(e) => setFormData({ ...formData, seatingCapacity: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="color">Color</Label>
                    <Input
                      id="color"
                      placeholder="White"
                      value={formData.color}
                      onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="driver">Assign Driver</Label>
                    <Select
                      value={formData.assignedDriver}
                      onValueChange={(value) => setFormData({ ...formData, assignedDriver: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select driver" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Unassigned">Unassigned</SelectItem>
                        {availableDrivers.map((driver) => (
                          <SelectItem key={driver.id} value={driver.id}>
                            {driver.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="insurance">Insurance Expiry</Label>
                    <Input
                      id="insurance"
                      type="date"
                      value={formData.insuranceExpiry}
                      onChange={(e) => setFormData({ ...formData, insuranceExpiry: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="puc">PUC Expiry</Label>
                    <Input
                      id="puc"
                      type="date"
                      value={formData.pucExpiry}
                      onChange={(e) => setFormData({ ...formData, pucExpiry: e.target.value })}
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setAddDialogOpen(false)} disabled={isLoading}>
                  Cancel
                </Button>
                <Button
                  onClick={handleAddVehicle}
                  disabled={isLoading || !formData.registrationNumber || !formData.type || !formData.model}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  {isLoading ? "Adding..." : "Add Vehicle"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </PageHeader>

      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search by registration, model, or driver..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-gray-200 focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[180px] border-gray-200 focus:border-blue-500 focus:ring-blue-500">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {vehicleTypes.map((type) => (
                  <SelectItem key={type.id} value={type.name.toLowerCase()}>
                    {type.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px] border-gray-200 focus:border-blue-500 focus:ring-blue-500">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="on trip">On Trip</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Vehicle Statistics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Vehicles</CardTitle>
            <Car className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{vehicles.length}</div>
            <p className="text-xs text-muted-foreground">Fleet size</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Vehicles</CardTitle>
            <Car className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{vehicles.filter((v) => v.status === "Active").length}</div>
            <p className="text-xs text-muted-foreground">Available for booking</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">On Trip</CardTitle>
            <Car className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{vehicles.filter((v) => v.status === "On Trip").length}</div>
            <p className="text-xs text-muted-foreground">Currently assigned</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Maintenance</CardTitle>
            <Car className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{vehicles.filter((v) => v.status === "Maintenance").length}</div>
            <p className="text-xs text-muted-foreground">Under service</p>
          </CardContent>
        </Card>
      </div>

      {/* Vehicle List */}
      <Card>
        <CardHeader>
          <CardTitle>Vehicle Fleet ({filteredVehicles.length} vehicles)</CardTitle>
          <CardDescription>Complete list of vehicles with their current status and assignments.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vehicle ID</TableHead>
                <TableHead>Registration</TableHead>
                <TableHead>Type & Model</TableHead>
                <TableHead>Assigned Driver</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Service</TableHead>
                <TableHead>Mileage</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredVehicles.map((vehicle) => (
                <TableRow key={vehicle.id} className="hover:bg-blue-50/50">
                  <TableCell className="font-medium">{vehicle.id}</TableCell>
                  <TableCell>{vehicle.registrationNumber}</TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium">{vehicle.model}</div>
                      <div className="text-sm text-muted-foreground">
                        {vehicle.type} • {vehicle.year}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <User className="h-3 w-3 mr-1" />
                      {vehicle.assignedDriver}
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(vehicle.status)}</TableCell>
                  <TableCell>
                    <div className="flex items-center text-sm">
                      <Calendar className="h-3 w-3 mr-1" />
                      {vehicle.lastService}
                    </div>
                  </TableCell>
                  <TableCell>{vehicle.mileage}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openDetailView(vehicle)}
                        className="bg-transparent border-blue-200 text-blue-600 hover:bg-blue-50"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openEditDialog(vehicle)}
                        className="bg-transparent border-gray-200 text-gray-600 hover:bg-gray-50"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openDeleteDialog(vehicle)}
                        className="bg-transparent border-red-200 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Vehicle</DialogTitle>
            <DialogDescription>Update vehicle details and assignments.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-registration">Registration Number *</Label>
                <Input
                  id="edit-registration"
                  value={formData.registrationNumber}
                  onChange={(e) => setFormData({ ...formData, registrationNumber: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-type">Vehicle Type *</Label>
                <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {vehicleTypes.map((type) => (
                      <SelectItem key={type.id} value={type.name}>
                        {type.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-model">Model *</Label>
                <Input
                  id="edit-model"
                  value={formData.model}
                  onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-year">Year *</Label>
                <Input
                  id="edit-year"
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-fuel">Fuel Type *</Label>
                <Select
                  value={formData.fuelType}
                  onValueChange={(value) => setFormData({ ...formData, fuelType: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Petrol">Petrol</SelectItem>
                    <SelectItem value="Diesel">Diesel</SelectItem>
                    <SelectItem value="CNG">CNG</SelectItem>
                    <SelectItem value="Electric">Electric</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-seating">Seating Capacity *</Label>
                <Input
                  id="edit-seating"
                  type="number"
                  value={formData.seatingCapacity}
                  onChange={(e) => setFormData({ ...formData, seatingCapacity: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-color">Color</Label>
                <Input
                  id="edit-color"
                  value={formData.color}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-driver">Assign Driver</Label>
                <Select
                  value={formData.assignedDriver}
                  onValueChange={(value) => setFormData({ ...formData, assignedDriver: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Unassigned">Unassigned</SelectItem>
                    {availableDrivers.map((driver) => (
                      <SelectItem key={driver.id} value={driver.id}>
                        {driver.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-insurance">Insurance Expiry</Label>
                <Input
                  id="edit-insurance"
                  type="date"
                  value={formData.insuranceExpiry}
                  onChange={(e) => setFormData({ ...formData, insuranceExpiry: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-puc">PUC Expiry</Label>
                <Input
                  id="edit-puc"
                  type="date"
                  value={formData.pucExpiry}
                  onChange={(e) => setFormData({ ...formData, pucExpiry: e.target.value })}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditDialogOpen(false)} disabled={isLoading}>
              Cancel
            </Button>
            <Button onClick={handleEditVehicle} disabled={isLoading} className="bg-blue-600 hover:bg-blue-700">
              {isLoading ? "Updating..." : "Update Vehicle"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the vehicle "
              {selectedVehicle?.registrationNumber}" and remove all associated data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isLoading}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteVehicle}
              disabled={isLoading}
              className="bg-red-600 hover:bg-red-700"
            >
              {isLoading ? "Deleting..." : "Delete Vehicle"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Vehicle Type Management Dialog */}
      <Dialog open={isTypeManagementOpen} onOpenChange={setTypeManagementOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Manage Vehicle Types</DialogTitle>
            <DialogDescription>Configure vehicle types and their base rates for fare calculation.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex justify-between items-center">
              <h4 className="font-medium">Current Vehicle Types</h4>
              <Button size="sm" onClick={() => setAddTypeOpen(true)} className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Add Type
              </Button>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Type Name</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Base Rate (₹/km)</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {vehicleTypes.map((type) => (
                  <TableRow key={type.id} className="hover:bg-blue-50/50">
                    <TableCell className="font-medium">{type.name}</TableCell>
                    <TableCell>{type.description}</TableCell>
                    <TableCell>₹{type.baseRate}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => openEditTypeDialog(type)}
                          className="bg-transparent border-gray-200 text-gray-600 hover:bg-gray-50"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => openDeleteTypeDialog(type)}
                          className="bg-transparent border-red-200 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setTypeManagementOpen(false)} className="bg-transparent">
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Type Dialog */}
      <Dialog open={isAddTypeOpen} onOpenChange={setAddTypeOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Vehicle Type</DialogTitle>
            <DialogDescription>Create a new vehicle type with base rate for fare calculation.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="type-name">Type Name *</Label>
              <Input
                id="type-name"
                placeholder="e.g., Premium SUV"
                value={typeFormData.name}
                onChange={(e) => setTypeFormData({ ...typeFormData, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type-description">Description</Label>
              <Textarea
                id="type-description"
                placeholder="Brief description of the vehicle type..."
                value={typeFormData.description}
                onChange={(e) => setTypeFormData({ ...typeFormData, description: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="base-rate">Base Rate (₹ per km) *</Label>
              <Input
                id="base-rate"
                type="number"
                min="0"
                step="0.5"
                placeholder="12"
                value={typeFormData.baseRate}
                onChange={(e) => setTypeFormData({ ...typeFormData, baseRate: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddTypeOpen(false)} disabled={isLoading}>
              Cancel
            </Button>
            <Button
              onClick={handleAddType}
              disabled={isLoading || !typeFormData.name || !typeFormData.baseRate}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {isLoading ? "Adding..." : "Add Type"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Type Dialog */}
      <Dialog open={isEditTypeOpen} onOpenChange={setEditTypeOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Vehicle Type</DialogTitle>
            <DialogDescription>Update vehicle type information and base rate.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-type-name">Type Name *</Label>
              <Input
                id="edit-type-name"
                value={typeFormData.name}
                onChange={(e) => setTypeFormData({ ...typeFormData, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-type-description">Description</Label>
              <Textarea
                id="edit-type-description"
                value={typeFormData.description}
                onChange={(e) => setTypeFormData({ ...typeFormData, description: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-base-rate">Base Rate (₹ per km) *</Label>
              <Input
                id="edit-base-rate"
                type="number"
                min="0"
                step="0.5"
                value={typeFormData.baseRate}
                onChange={(e) => setTypeFormData({ ...typeFormData, baseRate: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditTypeOpen(false)} disabled={isLoading}>
              Cancel
            </Button>
            <Button onClick={handleEditType} disabled={isLoading} className="bg-blue-600 hover:bg-blue-700">
              {isLoading ? "Updating..." : "Update Type"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Type Confirmation Dialog */}
      <AlertDialog open={isDeleteTypeOpen} onOpenChange={setDeleteTypeOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Vehicle Type</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete the "{selectedType?.name}" vehicle type? This action cannot be undone and
              may affect existing vehicles of this type.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isLoading}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteType} disabled={isLoading} className="bg-red-600 hover:bg-red-700">
              {isLoading ? "Deleting..." : "Delete Type"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  )
}

// Vehicle Detail View Component
function VehicleDetailView({ vehicle, onBack }: { vehicle: any; onBack: () => void }) {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          onClick={onBack}
          className="flex items-center gap-2 bg-transparent border-blue-200 text-blue-600 hover:bg-blue-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Fleet
        </Button>
        <div>
          <h1 className="text-2xl font-bold">{vehicle.registrationNumber}</h1>
          <p className="text-muted-foreground">
            {vehicle.model} • {vehicle.type}
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Vehicle Information */}
        <Card>
          <CardHeader>
            <CardTitle>Vehicle Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium text-muted-foreground">Registration Number</Label>
                <p className="font-medium">{vehicle.registrationNumber}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-muted-foreground">Status</Label>
                <div className="mt-1">{getStatusBadge(vehicle.status)}</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium text-muted-foreground">Type</Label>
                <p className="font-medium">{vehicle.type}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-muted-foreground">Model</Label>
                <p className="font-medium">{vehicle.model}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium text-muted-foreground">Year</Label>
                <p className="font-medium">{vehicle.year}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-muted-foreground">Color</Label>
                <p className="font-medium">{vehicle.color}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium text-muted-foreground">Fuel Type</Label>
                <p className="font-medium">{vehicle.fuelType}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-muted-foreground">Seating Capacity</Label>
                <p className="font-medium">{vehicle.seatingCapacity} seats</p>
              </div>
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Current Mileage</Label>
              <p className="font-medium">{vehicle.mileage}</p>
            </div>
          </CardContent>
        </Card>

        {/* Driver Information */}
        <Card>
          <CardHeader>
            <CardTitle>Assigned Driver</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {vehicle.assignedDriver !== "Unassigned" ? (
              <>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <User className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium">{vehicle.assignedDriver}</p>
                    <p className="text-sm text-muted-foreground">Driver</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{vehicle.driverPhone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{vehicle.driverEmail}</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="text-center py-8">
                <User className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                <p className="text-muted-foreground">No driver assigned</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Service Information */}
        <Card>
          <CardHeader>
            <CardTitle>Service Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium text-muted-foreground">Last Service</Label>
                <p className="font-medium">{vehicle.lastService}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-muted-foreground">Next Service</Label>
                <p className="font-medium">{vehicle.nextService}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Document Information */}
        <Card>
          <CardHeader>
            <CardTitle>Documents & Compliance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium text-muted-foreground">Insurance Expiry</Label>
                <p className="font-medium">{vehicle.insuranceExpiry}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-muted-foreground">PUC Expiry</Label>
                <p className="font-medium">{vehicle.pucExpiry}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
