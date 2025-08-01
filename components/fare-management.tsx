"use client"

import { useState } from "react"
import { PlusCircle, Edit, Trash2, MapPin, Clock, DollarSign } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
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
import { Switch } from "@/components/ui/switch"
import { PageHeader } from "./page-header"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

const fareStructures = [
  {
    id: "FARE001",
    name: "Sedan - City Rides",
    vehicleType: "sedan",
    baseFare: 50,
    perKmRate: 12,
    perMinRate: 2,
    nightSurcharge: 1.2,
    peakHourSurcharge: 1.3,
    status: "Active",
    applicableHours: "24/7",
    description: "Standard fare for sedan vehicles within city limits",
  },
  {
    id: "FARE002",
    name: "SUV - Outstation",
    vehicleType: "suv",
    baseFare: 100,
    perKmRate: 18,
    perMinRate: 3,
    nightSurcharge: 1.5,
    peakHourSurcharge: 1.4,
    status: "Active",
    applicableHours: "6 AM - 10 PM",
    description: "Premium fare for SUV outstation trips",
  },
  {
    id: "FARE003",
    name: "Hatchback - Economy",
    vehicleType: "hatchback",
    baseFare: 40,
    perKmRate: 10,
    perMinRate: 1.5,
    nightSurcharge: 1.1,
    peakHourSurcharge: 1.2,
    status: "Active",
    applicableHours: "24/7",
    description: "Budget-friendly fare for hatchback vehicles",
  },
  {
    id: "FARE004",
    name: "Luxury - Premium Service",
    vehicleType: "luxury",
    baseFare: 150,
    perKmRate: 25,
    perMinRate: 5,
    nightSurcharge: 1.3,
    peakHourSurcharge: 1.5,
    status: "Active",
    applicableHours: "24/7",
    description: "Premium fare for luxury vehicles with enhanced service",
  },
]

const surgeSettings = {
  enabled: true,
  peakHours: "8-10 AM, 6-8 PM",
  multiplier: 1.5,
  minimumDemand: 5,
}

export function FareManagement() {
  const [isAddFareOpen, setAddFareOpen] = useState(false)
  const [isEditFareOpen, setEditFareOpen] = useState(false)
  const [isDeleteAlertOpen, setDeleteAlertOpen] = useState(false)
  const [selectedFare, setSelectedFare] = useState<any>(null)
  const [fareToDelete, setFareToDelete] = useState<string | null>(null)

  const handleEditClick = (fare: any) => {
    setSelectedFare(fare)
    setEditFareOpen(true)
  }

  const handleDeleteClick = (id: string) => {
    setFareToDelete(id)
    setDeleteAlertOpen(true)
  }

  const confirmDelete = () => {
    if (fareToDelete) {
      console.log(`Deleting fare structure with ID: ${fareToDelete}`)
      // Add actual deletion logic here
    }
    setDeleteAlertOpen(false)
    setFareToDelete(null)
  }

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <PageHeader title="Fare Management" description="Configure and manage fare structures and pricing rules." />

      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Base Fare</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹50</div>
            <p className="text-xs text-muted-foreground">Average across all categories</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Per KM Rate</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹15</div>
            <p className="text-xs text-muted-foreground">Average rate per kilometer</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Surge Multiplier</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1.5x</div>
            <p className="text-xs text-muted-foreground">Current peak hour rate</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Structures</CardTitle>
            <Badge className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{fareStructures.filter((f) => f.status === "Active").length}</div>
            <p className="text-xs text-muted-foreground">Currently in use</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="structures" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="structures">Fare Structures</TabsTrigger>
          <TabsTrigger value="surge">Surge Pricing</TabsTrigger>
        </TabsList>

        <TabsContent value="structures">
          <Card>
            <CardHeader>
              <CardTitle>Fare Structures</CardTitle>
              <CardDescription>Manage different fare categories and pricing rules.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-end mb-4">
                <Button onClick={() => setAddFareOpen(true)}>
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Fare Structure
                </Button>
              </div>
              <FareTable onEditClick={handleEditClick} onDeleteClick={handleDeleteClick} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="surge">
          <Card>
            <CardHeader>
              <CardTitle>Surge Pricing Settings</CardTitle>
              <CardDescription>Configure dynamic pricing based on demand and time.</CardDescription>
            </CardHeader>
            <CardContent>
              <SurgePricingSettings />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <AddFareDialog isOpen={isAddFareOpen} onOpenChange={setAddFareOpen} />
      <EditFareDialog isOpen={isEditFareOpen} onOpenChange={setEditFareOpen} fare={selectedFare} />
      <DeleteConfirmationDialog
        isOpen={isDeleteAlertOpen}
        onOpenChange={setDeleteAlertOpen}
        onConfirm={confirmDelete}
      />
    </main>
  )
}

function FareTable({
  onEditClick,
  onDeleteClick,
}: { onEditClick: (fare: any) => void; onDeleteClick: (id: string) => void }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Fare Name</TableHead>
          <TableHead>Vehicle Type</TableHead>
          <TableHead>Base Fare</TableHead>
          <TableHead>Per KM</TableHead>
          <TableHead>Night Surcharge</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {fareStructures.map((fare) => (
          <TableRow key={fare.id}>
            <TableCell>
              <div className="font-medium">{fare.name}</div>
              <div className="text-sm text-muted-foreground">{fare.description}</div>
            </TableCell>
            <TableCell>
              <Badge variant="outline" className="capitalize">
                {fare.vehicleType}
              </Badge>
            </TableCell>
            <TableCell>₹{fare.baseFare}</TableCell>
            <TableCell>₹{fare.perKmRate}</TableCell>
            <TableCell>{fare.nightSurcharge}x</TableCell>
            <TableCell>
              <Badge variant={fare.status === "Active" ? "success" : "secondary"}>{fare.status}</Badge>
            </TableCell>
            <TableCell>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => onEditClick(fare)}>
                  <Edit className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline" onClick={() => onDeleteClick(fare.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

function SurgePricingSettings() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <Label className="text-base">Enable Surge Pricing</Label>
          <div className="text-sm text-muted-foreground">Automatically adjust prices based on demand</div>
        </div>
        <Switch defaultChecked={surgeSettings.enabled} />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="peak-hours">Peak Hours</Label>
          <Input id="peak-hours" defaultValue={surgeSettings.peakHours} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="multiplier">Surge Multiplier</Label>
          <Input id="multiplier" type="number" step="0.1" defaultValue={surgeSettings.multiplier} />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="min-demand">Minimum Demand Threshold</Label>
        <Input id="min-demand" type="number" defaultValue={surgeSettings.minimumDemand} />
      </div>

      <Button>Save Surge Settings</Button>
    </div>
  )
}

function AddFareDialog({ isOpen, onOpenChange }: { isOpen: boolean; onOpenChange: (isOpen: boolean) => void }) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Create Fare Structure</DialogTitle>
          <DialogDescription>Define pricing rules for specific vehicle types and service categories.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4 max-h-[400px] overflow-y-auto">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="fare-name" className="text-right">
              Fare Name
            </Label>
            <Input id="fare-name" placeholder="e.g. Sedan City Rides" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="vehicle-type" className="text-right">
              Vehicle Type
            </Label>
            <Select>
              <SelectTrigger className="col-span-3">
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
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="base-fare" className="text-right">
              Base Fare (₹)
            </Label>
            <Input id="base-fare" type="number" placeholder="50" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="per-km-rate" className="text-right">
              Per KM Rate (₹)
            </Label>
            <Input id="per-km-rate" type="number" placeholder="12" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="per-min-rate" className="text-right">
              Per Min Rate (₹)
            </Label>
            <Input id="per-min-rate" type="number" placeholder="2" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4"></div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="night-surcharge" className="text-right">
              Night Surcharge
            </Label>
            <Input id="night-surcharge" type="number" step="0.1" placeholder="1.2" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="peak-surcharge" className="text-right">
              Peak Hour Surcharge
            </Label>
            <Input id="peak-surcharge" type="number" step="0.1" placeholder="1.3" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-start gap-4">
            <Label htmlFor="description" className="text-right">
              Description
            </Label>
            <Textarea id="description" placeholder="Brief description of this fare structure" className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">Create Fare Structure</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function EditFareDialog({
  isOpen,
  onOpenChange,
  fare,
}: { isOpen: boolean; onOpenChange: (isOpen: boolean) => void; fare: any }) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Fare Structure</DialogTitle>
          <DialogDescription>Update the fare structure details.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="edit-name" className="text-right">
              Name
            </Label>
            <Input id="edit-name" defaultValue={fare?.name} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="edit-base-fare" className="text-right">
              Base Fare
            </Label>
            <Input id="edit-base-fare" type="number" defaultValue={fare?.baseFare} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="edit-per-km" className="text-right">
              Per KM
            </Label>
            <Input id="edit-per-km" type="number" defaultValue={fare?.perKmRate} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="edit-per-min" className="text-right">
              Per Min
            </Label>
            <Input id="edit-per-min" type="number" defaultValue={fare?.perMinRate} className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">Update Fare Structure</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function DeleteConfirmationDialog({
  isOpen,
  onOpenChange,
  onConfirm,
}: { isOpen: boolean; onOpenChange: (isOpen: boolean) => void; onConfirm: () => void }) {
  return (
    <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the fare structure.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm} className="bg-destructive hover:bg-destructive/90">
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
