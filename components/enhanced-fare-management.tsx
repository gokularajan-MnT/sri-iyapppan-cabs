"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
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
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Edit, Trash2, Clock, Calculator, Car, Route, Settings } from "lucide-react"
import { PageHeader } from "./page-header"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/components/ui/use-toast"

const vehicleTypes = [
  { id: "sedan", name: "Sedan", description: "4-seater comfortable cars", capacity: 4 },
  { id: "suv", name: "SUV", description: "7-seater spacious vehicles", capacity: 7 },
  { id: "hatchback", name: "Hatchback", description: "Compact 4-seater cars", capacity: 4 },
  { id: "luxury", name: "Luxury", description: "Premium vehicles with luxury features", capacity: 4 },
  { id: "tempo", name: "Tempo Traveller", description: "12-seater for group travel", capacity: 12 },
]

const defaultTripTypes = [
  { id: "one-way", name: "One Way", description: "Single journey from pickup to destination", isDefault: true },
  { id: "round-trip", name: "Round Trip", description: "Return journey included", isDefault: true },
  { id: "multi-city", name: "Multi City", description: "Multiple stops in one trip", isDefault: false },
  { id: "hourly", name: "Hourly Rental", description: "Rent by the hour", isDefault: false },
]

const fareStructures = [
  {
    id: "FS001",
    name: "Sedan One Way Standard",
    vehicleType: "sedan",
    tripType: "one-way",
    basePriceRange: { min: 0, max: 200 },
    basePricePerKm: 12,
    beyondRangePerKm: 15,
    nightChargePercentage: 15,
    minimumFare: 100,
    waitingCharges: 3,
    tollCharges: true,
    cancellationFee: 25,
    status: "Active",
    createdDate: "2024-07-01",
  },
  {
    id: "FS002",
    name: "SUV Round Trip Premium",
    vehicleType: "suv",
    tripType: "round-trip",
    basePriceRange: { min: 0, max: 150 },
    basePricePerKm: 18,
    beyondRangePerKm: 22,
    nightChargePercentage: 20,
    minimumFare: 200,
    waitingCharges: 5,
    tollCharges: true,
    cancellationFee: 50,
    status: "Active",
    createdDate: "2024-07-01",
  },
  {
    id: "FS003",
    name: "Hatchback One Way Economy",
    vehicleType: "hatchback",
    tripType: "one-way",
    basePriceRange: { min: 0, max: 250 },
    basePricePerKm: 10,
    beyondRangePerKm: 12,
    nightChargePercentage: 10,
    minimumFare: 80,
    waitingCharges: 2,
    tollCharges: true,
    cancellationFee: 20,
    status: "Active",
    createdDate: "2024-07-01",
  },
  {
    id: "FS004",
    name: "Luxury Multi City Premium",
    vehicleType: "luxury",
    tripType: "multi-city",
    basePriceRange: { min: 0, max: 100 },
    basePricePerKm: 25,
    beyondRangePerKm: 30,
    nightChargePercentage: 25,
    minimumFare: 500,
    waitingCharges: 8,
    tollCharges: true,
    cancellationFee: 100,
    status: "Active",
    createdDate: "2024-07-01",
  },
]

export function EnhancedFareManagement() {
  const { toast } = useToast()
  const [selectedVehicleType, setSelectedVehicleType] = useState("all")
  const [selectedTripType, setSelectedTripType] = useState("all")
  const [isAddFareOpen, setAddFareOpen] = useState(false)
  const [isEditFareOpen, setEditFareOpen] = useState(false)
  const [isAddTripTypeOpen, setAddTripTypeOpen] = useState(false)
  const [isManageTripTypesOpen, setManageTripTypesOpen] = useState(false)
  const [isDeleteAlertOpen, setDeleteAlertOpen] = useState(false)
  const [selectedFare, setSelectedFare] = useState<any>(null)
  const [fareToDelete, setFareToDelete] = useState<string | null>(null)
  const [tripTypes, setTripTypes] = useState(defaultTripTypes)
  const [newTripType, setNewTripType] = useState({ name: "", description: "" })
  const [editingTripType, setEditingTripType] = useState<any>(null)

  // Calculator state
  const [calculatorData, setCalculatorData] = useState({
    vehicleType: "sedan",
    tripType: "one-way",
    distance: 120,
    isNightTime: false,
    tollCharges: 0,
    waitingTime: 0,
  })
  const [calculatedFare, setCalculatedFare] = useState<any>(null)

  const [fareForm, setFareForm] = useState<any>({
    name: "",
    vehicleType: "",
    tripType: "",
    basePriceRange: { min: 0, max: 200 },
    basePricePerKm: 0,
    beyondRangePerKm: 0,
    nightChargePercentage: 0,
    minimumFare: 0,
    waitingCharges: 0,
    tollCharges: true,
    cancellationFee: 0,
  })

  const filteredFares = fareStructures.filter((fare) => {
    const vehicleMatch = selectedVehicleType === "all" || fare.vehicleType === selectedVehicleType
    const tripMatch = selectedTripType === "all" || fare.tripType === selectedTripType
    return vehicleMatch && tripMatch
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Active":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">{status}</Badge>
      case "Inactive":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">{status}</Badge>
      case "Draft":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">{status}</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const handleAddFare = () => {
    setFareForm({
      name: "",
      vehicleType: "",
      tripType: "",
      basePriceRange: { min: 0, max: 200 },
      basePricePerKm: 0,
      beyondRangePerKm: 0,
      nightChargePercentage: 0,
      minimumFare: 0,
      waitingCharges: 0,
      tollCharges: true,
      cancellationFee: 0,
    })
    setAddFareOpen(true)
  }

  const handleEditFare = (fare: any) => {
    setSelectedFare(fare)
    setFareForm(fare)
    setEditFareOpen(true)
  }

  const handleSaveFare = () => {
    if (!fareForm.name || !fareForm.vehicleType || !fareForm.tripType) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    console.log("Saving fare structure:", fareForm)
    toast({
      title: "Success",
      description: `Fare structure ${isEditFareOpen ? "updated" : "created"} successfully.`,
    })
    setAddFareOpen(false)
    setEditFareOpen(false)
  }

  const handleDeleteFare = (fareId: string) => {
    setFareToDelete(fareId)
    setDeleteAlertOpen(true)
  }

  const confirmDeleteFare = () => {
    if (fareToDelete) {
      console.log(`Deleting fare structure with ID: ${fareToDelete}`)
      toast({
        title: "Success",
        description: "Fare structure deleted successfully.",
      })
    }
    setDeleteAlertOpen(false)
    setFareToDelete(null)
  }

  const handleAddTripType = () => {
    if (!newTripType.name || !newTripType.description) {
      toast({
        title: "Validation Error",
        description: "Please fill in all fields for the trip type.",
        variant: "destructive",
      })
      return
    }

    const newType = {
      id: newTripType.name.toLowerCase().replace(/\s+/g, "-"),
      name: newTripType.name,
      description: newTripType.description,
      isDefault: false,
    }

    setTripTypes([...tripTypes, newType])
    setNewTripType({ name: "", description: "" })
    setAddTripTypeOpen(false)
    toast({
      title: "Success",
      description: "Trip type added successfully.",
    })
  }

  const handleEditTripType = (tripType: any) => {
    setEditingTripType(tripType)
    setNewTripType({ name: tripType.name, description: tripType.description })
  }

  const handleUpdateTripType = () => {
    if (!newTripType.name || !newTripType.description) {
      toast({
        title: "Validation Error",
        description: "Please fill in all fields for the trip type.",
        variant: "destructive",
      })
      return
    }

    setTripTypes(
      tripTypes.map((type) =>
        type.id === editingTripType.id
          ? { ...type, name: newTripType.name, description: newTripType.description }
          : type,
      ),
    )
    setEditingTripType(null)
    setNewTripType({ name: "", description: "" })
    toast({
      title: "Success",
      description: "Trip type updated successfully.",
    })
  }

  const handleDeleteTripType = (tripTypeId: string) => {
    const tripType = tripTypes.find((t) => t.id === tripTypeId)
    if (tripType?.isDefault) {
      toast({
        title: "Cannot Delete",
        description: "Default trip types cannot be deleted.",
        variant: "destructive",
      })
      return
    }

    setTripTypes(tripTypes.filter((type) => type.id !== tripTypeId))
    toast({
      title: "Success",
      description: "Trip type deleted successfully.",
    })
  }

  const calculateFare = () => {
    const fare = fareStructures.find(
      (f) => f.vehicleType === calculatorData.vehicleType && f.tripType === calculatorData.tripType,
    )

    if (!fare) {
      toast({
        title: "No Fare Structure",
        description: "No fare structure found for selected vehicle and trip type.",
        variant: "destructive",
      })
      return
    }

    let totalFare = 0
    const breakdown = {
      baseFare: 0,
      beyondRangeFare: 0,
      nightCharge: 0,
      waitingCharges: calculatorData.waitingTime * fare.waitingCharges,
      tollCharges: calculatorData.tollCharges,
      total: 0,
    }

    // Calculate base fare
    if (calculatorData.distance <= fare.basePriceRange.max) {
      breakdown.baseFare = calculatorData.distance * fare.basePricePerKm
    } else {
      breakdown.baseFare = fare.basePriceRange.max * fare.basePricePerKm
      breakdown.beyondRangeFare = (calculatorData.distance - fare.basePriceRange.max) * fare.beyondRangePerKm
    }

    totalFare = breakdown.baseFare + breakdown.beyondRangeFare + breakdown.waitingCharges + breakdown.tollCharges

    // Apply night charge
    if (calculatorData.isNightTime) {
      breakdown.nightCharge = (totalFare * fare.nightChargePercentage) / 100
      totalFare += breakdown.nightCharge
    }

    // Apply minimum fare
    if (totalFare < fare.minimumFare) {
      totalFare = fare.minimumFare
    }

    breakdown.total = totalFare

    setCalculatedFare({
      fare,
      breakdown,
      total: totalFare,
    })
  }

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <PageHeader
        title="Fare Management"
        description="Configure fare structures, pricing rules, and trip types for different vehicles."
      >
        <div className="flex gap-2">
          <Button onClick={() => setAddTripTypeOpen(true)} variant="outline" className="bg-transparent">
            <Plus className="h-4 w-4 mr-2" />
            Add Trip Type
          </Button>
          <Button onClick={() => setManageTripTypesOpen(true)} variant="outline" className="bg-transparent">
            <Settings className="h-4 w-4 mr-2" />
            Manage Trip Types
          </Button>
          <Button onClick={handleAddFare} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add Fare Structure
          </Button>
        </div>
      </PageHeader>

      <Tabs defaultValue="fare-structures" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="fare-structures">Fare Structures</TabsTrigger>
          <TabsTrigger value="fare-calculator">Fare Calculator</TabsTrigger>
        </TabsList>

        <TabsContent value="fare-structures" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Label htmlFor="vehicle-filter">Vehicle Type:</Label>
                  <Select value={selectedVehicleType} onValueChange={setSelectedVehicleType}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="All vehicles" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Vehicle Types</SelectItem>
                      {vehicleTypes.map((type) => (
                        <SelectItem key={type.id} value={type.id}>
                          {type.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center gap-2">
                  <Label htmlFor="trip-filter">Trip Type:</Label>
                  <Select value={selectedTripType} onValueChange={setSelectedTripType}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="All trip types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Trip Types</SelectItem>
                      {tripTypes.map((type) => (
                        <SelectItem key={type.id} value={type.id}>
                          {type.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Fare Structures Table */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Car className="h-5 w-5" />
                Fare Structures ({filteredFares.length})
              </CardTitle>
              <CardDescription>
                Vehicle and trip type specific pricing structures with base ranges and night charges.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Fare Name</TableHead>
                    <TableHead>Vehicle Type</TableHead>
                    <TableHead>Trip Type</TableHead>
                    <TableHead>Base Range</TableHead>
                    <TableHead>Base Rate</TableHead>
                    <TableHead>Beyond Range</TableHead>
                    <TableHead>Night Charge</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredFares.map((fare) => (
                    <TableRow key={fare.id} className="hover:bg-muted/50">
                      <TableCell>
                        <div className="space-y-1">
                          <div className="font-medium">{fare.name}</div>
                          <div className="text-sm text-muted-foreground">ID: {fare.id}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="capitalize">
                          {vehicleTypes.find((v) => v.id === fare.vehicleType)?.name || fare.vehicleType}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="capitalize">
                          {tripTypes.find((t) => t.id === fare.tripType)?.name || fare.tripType}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {fare.basePriceRange.min}-{fare.basePriceRange.max} km
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">₹{fare.basePricePerKm}/km</TableCell>
                      <TableCell className="font-medium">₹{fare.beyondRangePerKm}/km</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />+{fare.nightChargePercentage}%
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(fare.status)}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEditFare(fare)}
                            className="bg-transparent"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDeleteFare(fare.id)}
                            className="bg-transparent text-red-600 hover:text-red-700 hover:bg-red-50"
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
        </TabsContent>

        <TabsContent value="fare-calculator" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5" />
                Fare Calculator
              </CardTitle>
              <CardDescription>
                Calculate fare estimates based on vehicle type, trip type, distance, and conditions.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Trip Details</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Vehicle Type</Label>
                      <Select
                        value={calculatorData.vehicleType}
                        onValueChange={(value) => setCalculatorData({ ...calculatorData, vehicleType: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {vehicleTypes.map((type) => (
                            <SelectItem key={type.id} value={type.id}>
                              {type.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Trip Type</Label>
                      <Select
                        value={calculatorData.tripType}
                        onValueChange={(value) => setCalculatorData({ ...calculatorData, tripType: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {tripTypes.map((type) => (
                            <SelectItem key={type.id} value={type.id}>
                              {type.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Distance (km)</Label>
                    <Input
                      type="number"
                      value={calculatorData.distance}
                      onChange={(e) => setCalculatorData({ ...calculatorData, distance: Number(e.target.value) })}
                      placeholder="120"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Waiting Time (minutes)</Label>
                    <Input
                      type="number"
                      value={calculatorData.waitingTime}
                      onChange={(e) => setCalculatorData({ ...calculatorData, waitingTime: Number(e.target.value) })}
                      placeholder="0"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Toll Charges (₹)</Label>
                    <Input
                      type="number"
                      value={calculatorData.tollCharges}
                      onChange={(e) => setCalculatorData({ ...calculatorData, tollCharges: Number(e.target.value) })}
                      placeholder="0"
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="night-time"
                      checked={calculatorData.isNightTime}
                      onCheckedChange={(checked) => setCalculatorData({ ...calculatorData, isNightTime: checked })}
                    />
                    <Label htmlFor="night-time">Night time (22:00 - 06:00)</Label>
                  </div>
                  <Button onClick={calculateFare} className="w-full bg-blue-600 hover:bg-blue-700">
                    <Calculator className="h-4 w-4 mr-2" />
                    Calculate Fare
                  </Button>
                </div>
                <div className="space-y-4">
                  <h4 className="font-semibold">Fare Breakdown</h4>
                  {calculatedFare ? (
                    <div className="p-4 bg-muted rounded-lg space-y-3">
                      <div className="text-sm space-y-2">
                        <div className="flex justify-between">
                          <span>
                            Base Fare ({calculatedFare.fare.basePriceRange.min}-{calculatedFare.fare.basePriceRange.max}{" "}
                            km):
                          </span>
                          <span>₹{calculatedFare.breakdown.baseFare.toFixed(2)}</span>
                        </div>
                        {calculatedFare.breakdown.beyondRangeFare > 0 && (
                          <div className="flex justify-between">
                            <span>Beyond Range Fare:</span>
                            <span>₹{calculatedFare.breakdown.beyondRangeFare.toFixed(2)}</span>
                          </div>
                        )}
                        {calculatedFare.breakdown.waitingCharges > 0 && (
                          <div className="flex justify-between">
                            <span>Waiting Charges:</span>
                            <span>₹{calculatedFare.breakdown.waitingCharges.toFixed(2)}</span>
                          </div>
                        )}
                        {calculatedFare.breakdown.tollCharges > 0 && (
                          <div className="flex justify-between">
                            <span>Toll Charges:</span>
                            <span>₹{calculatedFare.breakdown.tollCharges.toFixed(2)}</span>
                          </div>
                        )}
                        {calculatedFare.breakdown.nightCharge > 0 && (
                          <div className="flex justify-between text-orange-600">
                            <span>Night Charge (+{calculatedFare.fare.nightChargePercentage}%):</span>
                            <span>₹{calculatedFare.breakdown.nightCharge.toFixed(2)}</span>
                          </div>
                        )}
                        <div className="border-t pt-2 mt-2">
                          <div className="flex justify-between font-semibold text-lg">
                            <span>Total Fare:</span>
                            <span className="text-blue-600">₹{calculatedFare.total.toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 bg-muted rounded-lg text-center text-muted-foreground">
                      Enter trip details and click "Calculate Fare" to see the breakdown
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Add/Edit Fare Structure Dialog */}
      <Dialog
        open={isAddFareOpen || isEditFareOpen}
        onOpenChange={(open) => {
          if (!open) {
            setAddFareOpen(false)
            setEditFareOpen(false)
          }
        }}
      >
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{isEditFareOpen ? "Edit Fare Structure" : "Add New Fare Structure"}</DialogTitle>
            <DialogDescription>
              Configure pricing rules for specific vehicle and trip type combinations.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-6 py-4">
            {/* Basic Information */}
            <div className="space-y-4">
              <h4 className="font-semibold">Basic Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fare-name">Fare Structure Name *</Label>
                  <Input
                    id="fare-name"
                    placeholder="Sedan One Way Standard"
                    value={fareForm.name || ""}
                    onChange={(e) => setFareForm({ ...fareForm, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="vehicle-type">Vehicle Type *</Label>
                  <Select
                    value={fareForm.vehicleType || ""}
                    onValueChange={(value) => setFareForm({ ...fareForm, vehicleType: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select vehicle type" />
                    </SelectTrigger>
                    <SelectContent>
                      {vehicleTypes.map((type) => (
                        <SelectItem key={type.id} value={type.id}>
                          {type.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="trip-type">Trip Type *</Label>
                  <Select
                    value={fareForm.tripType || ""}
                    onValueChange={(value) => setFareForm({ ...fareForm, tripType: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select trip type" />
                    </SelectTrigger>
                    <SelectContent>
                      {tripTypes.map((type) => (
                        <SelectItem key={type.id} value={type.id}>
                          {type.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Base Price Range */}
            <div className="space-y-4">
              <h4 className="font-semibold">Base Price Range</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="base-range-min">Range Start (km)</Label>
                  <Input
                    id="base-range-min"
                    type="number"
                    placeholder="0"
                    value={fareForm.basePriceRange?.min || 0}
                    onChange={(e) =>
                      setFareForm({
                        ...fareForm,
                        basePriceRange: {
                          ...fareForm.basePriceRange,
                          min: Number(e.target.value),
                        },
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="base-range-max">Range End (km) *</Label>
                  <Input
                    id="base-range-max"
                    type="number"
                    placeholder="200"
                    value={fareForm.basePriceRange?.max || 200}
                    onChange={(e) =>
                      setFareForm({
                        ...fareForm,
                        basePriceRange: {
                          ...fareForm.basePriceRange,
                          max: Number(e.target.value),
                        },
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="base-per-km">Base Rate (₹/km) *</Label>
                  <Input
                    id="base-per-km"
                    type="number"
                    step="0.1"
                    placeholder="12"
                    value={fareForm.basePricePerKm || ""}
                    onChange={(e) => setFareForm({ ...fareForm, basePricePerKm: Number(e.target.value) })}
                  />
                </div>
              </div>
            </div>

            {/* Beyond Range Pricing */}
            <div className="space-y-4">
              <h4 className="font-semibold">Beyond Range Pricing</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="beyond-range-rate">Beyond Range Rate (₹/km) *</Label>
                  <Input
                    id="beyond-range-rate"
                    type="number"
                    step="0.1"
                    placeholder="15"
                    value={fareForm.beyondRangePerKm || ""}
                    onChange={(e) => setFareForm({ ...fareForm, beyondRangePerKm: Number(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="night-charge">Night Charge (%) *</Label>
                  <Input
                    id="night-charge"
                    type="number"
                    step="0.1"
                    placeholder="15"
                    value={fareForm.nightChargePercentage || ""}
                    onChange={(e) => setFareForm({ ...fareForm, nightChargePercentage: Number(e.target.value) })}
                  />
                </div>
              </div>
            </div>

            {/* Additional Charges */}
            <div className="space-y-4">
              <h4 className="font-semibold">Additional Charges</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="minimum-fare">Minimum Fare (₹)</Label>
                  <Input
                    id="minimum-fare"
                    type="number"
                    placeholder="100"
                    value={fareForm.minimumFare || ""}
                    onChange={(e) => setFareForm({ ...fareForm, minimumFare: Number(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="waiting-charges">Waiting Charges (₹/min)</Label>
                  <Input
                    id="waiting-charges"
                    type="number"
                    step="0.1"
                    placeholder="3"
                    value={fareForm.waitingCharges || ""}
                    onChange={(e) => setFareForm({ ...fareForm, waitingCharges: Number(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cancellation-fee">Cancellation Fee (₹)</Label>
                  <Input
                    id="cancellation-fee"
                    type="number"
                    placeholder="25"
                    value={fareForm.cancellationFee || ""}
                    onChange={(e) => setFareForm({ ...fareForm, cancellationFee: Number(e.target.value) })}
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="toll-charges"
                  checked={fareForm.tollCharges || false}
                  onCheckedChange={(checked) => setFareForm({ ...fareForm, tollCharges: checked })}
                />
                <Label htmlFor="toll-charges">Include toll charges in fare calculation</Label>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setAddFareOpen(false)
                setEditFareOpen(false)
              }}
              className="bg-transparent"
            >
              Cancel
            </Button>
            <Button onClick={handleSaveFare} className="bg-blue-600 hover:bg-blue-700">
              {isEditFareOpen ? "Update Fare Structure" : "Create Fare Structure"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Trip Type Dialog */}
      <Dialog open={isAddTripTypeOpen} onOpenChange={setAddTripTypeOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add Trip Type</DialogTitle>
            <DialogDescription>Create a new trip type for fare structures.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="trip-type-name">Trip Type Name *</Label>
              <Input
                id="trip-type-name"
                placeholder="Airport Transfer"
                value={newTripType.name}
                onChange={(e) => setNewTripType({ ...newTripType, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="trip-type-description">Description *</Label>
              <Textarea
                id="trip-type-description"
                placeholder="Dedicated airport pickup and drop service"
                value={newTripType.description}
                onChange={(e) => setNewTripType({ ...newTripType, description: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddTripTypeOpen(false)} className="bg-transparent">
              Cancel
            </Button>
            <Button onClick={handleAddTripType} className="bg-blue-600 hover:bg-blue-700">
              Add Trip Type
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Manage Trip Types Dialog */}
      <Dialog open={isManageTripTypesOpen} onOpenChange={setManageTripTypesOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Route className="h-5 w-5" />
              Manage Trip Types
            </DialogTitle>
            <DialogDescription>View, edit, and delete trip types used in fare structures.</DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Trip Type</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tripTypes.map((tripType) => (
                  <TableRow key={tripType.id}>
                    <TableCell className="font-medium">{tripType.name}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{tripType.description}</TableCell>
                    <TableCell>
                      <Badge variant={tripType.isDefault ? "default" : "secondary"}>
                        {tripType.isDefault ? "Default" : "Custom"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEditTripType(tripType)}
                          className="bg-transparent"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        {!tripType.isDefault && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDeleteTripType(tripType.id)}
                            className="bg-transparent text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <DialogFooter>
            <Button onClick={() => setManageTripTypesOpen(false)} className="bg-blue-600 hover:bg-blue-700">
              Done
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Trip Type Dialog */}
      {editingTripType && (
        <Dialog open={!!editingTripType} onOpenChange={() => setEditingTripType(null)}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Edit Trip Type</DialogTitle>
              <DialogDescription>Update the trip type details.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="edit-trip-type-name">Trip Type Name *</Label>
                <Input
                  id="edit-trip-type-name"
                  value={newTripType.name}
                  onChange={(e) => setNewTripType({ ...newTripType, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-trip-type-description">Description *</Label>
                <Textarea
                  id="edit-trip-type-description"
                  value={newTripType.description}
                  onChange={(e) => setNewTripType({ ...newTripType, description: e.target.value })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setEditingTripType(null)} className="bg-transparent">
                Cancel
              </Button>
              <Button onClick={handleUpdateTripType} className="bg-blue-600 hover:bg-blue-700">
                Update Trip Type
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteAlertOpen} onOpenChange={setDeleteAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the fare structure.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDeleteFare} className="bg-destructive hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  )
}
