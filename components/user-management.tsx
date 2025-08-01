"use client"

import { useState } from "react"
import { MoreHorizontal, PlusCircle, Users, UserCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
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

const customersData = [
  { id: "CUST001", name: "John Doe", email: "john.doe@example.com", phone: "9876543210", trips: 25, status: "Active" },
  {
    id: "CUST002",
    name: "Jane Smith",
    email: "jane.smith@example.com",
    phone: "9876543211",
    trips: 12,
    status: "Active",
  },
  {
    id: "CUST003",
    name: "Suresh Kumar",
    email: "suresh.k@example.com",
    phone: "9876543212",
    trips: 5,
    status: "Inactive",
  },
]

const driversData = [
  {
    id: "DRV001",
    name: "Karthik Raja",
    phone: "8765432109",
    vehicle: "TN 58 AB 1234",
    trips: 120,
    rating: 4.8,
    status: "Available",
  },
  {
    id: "DRV002",
    name: "Mani Kandan",
    phone: "8765432108",
    vehicle: "TN 59 CD 5678",
    trips: 95,
    rating: 4.5,
    status: "On Trip",
  },
  {
    id: "DRV003",
    name: "Ganesh Moorthy",
    phone: "8765432107",
    vehicle: "TN 60 EF 9012",
    trips: 210,
    rating: 4.9,
    status: "Offline",
  },
]

export function UserManagement() {
  const [isAddCustomerOpen, setAddCustomerOpen] = useState(false)
  const [isAddDriverOpen, setAddDriverOpen] = useState(false)
  const [isDeleteAlertOpen, setDeleteAlertOpen] = useState(false)
  const [userToDelete, setUserToDelete] = useState<{ type: "customer" | "driver"; id: string } | null>(null)

  const handleDeleteClick = (type: "customer" | "driver", id: string) => {
    setUserToDelete({ type, id })
    setDeleteAlertOpen(true)
  }

  const confirmDelete = () => {
    if (userToDelete) {
      console.log(`Deleting ${userToDelete.type} with ID: ${userToDelete.id}`)
      // Add actual deletion logic here
    }
    setDeleteAlertOpen(false)
    setUserToDelete(null)
  }

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <PageHeader title="User Management" description="Manage customer and driver accounts." />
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
          <Card className="mt-4">
            <CardHeader>
              <CardTitle>Customers</CardTitle>
              <CardDescription>A list of all customer accounts.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-end mb-4">
                <Button onClick={() => setAddCustomerOpen(true)}>
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Customer
                </Button>
              </div>
              <CustomerTable onDeleteClick={(id) => handleDeleteClick("customer", id)} />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="drivers">
          <Card className="mt-4">
            <CardHeader>
              <CardTitle>Drivers</CardTitle>
              <CardDescription>A list of all driver accounts.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-end mb-4">
                <Button onClick={() => setAddDriverOpen(true)}>
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Driver
                </Button>
              </div>
              <DriverTable onDeleteClick={(id) => handleDeleteClick("driver", id)} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      <AddCustomerDialog isOpen={isAddCustomerOpen} onOpenChange={setAddCustomerOpen} />
      <AddDriverDialog isOpen={isAddDriverOpen} onOpenChange={setAddDriverOpen} />
      <DeleteConfirmationDialog
        isOpen={isDeleteAlertOpen}
        onOpenChange={setDeleteAlertOpen}
        onConfirm={confirmDelete}
        userType={userToDelete?.type}
      />
    </main>
  )
}

function CustomerTable({ onDeleteClick }: { onDeleteClick: (id: string) => void }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead className="hidden md:table-cell">Trips</TableHead>
          <TableHead className="hidden md:table-cell">Status</TableHead>
          <TableHead>
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {customersData.map((customer) => (
          <TableRow key={customer.id}>
            <TableCell>
              <div className="font-medium">{customer.name}</div>
              <div className="text-sm text-muted-foreground">{customer.email}</div>
            </TableCell>
            <TableCell className="hidden md:table-cell">{customer.trips}</TableCell>
            <TableCell className="hidden md:table-cell">
              <Badge variant={customer.status === "Active" ? "success" : "secondary"}>{customer.status}</Badge>
            </TableCell>
            <TableCell>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button aria-haspopup="true" size="icon" variant="ghost">
                    <MoreHorizontal className="h-4 w-4" />
                    <span className="sr-only">Toggle menu</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                  <DropdownMenuItem>Edit</DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive" onClick={() => onDeleteClick(customer.id)}>
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

function DriverTable({ onDeleteClick }: { onDeleteClick: (id: string) => void }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead className="hidden md:table-cell">Rating</TableHead>
          <TableHead className="hidden md:table-cell">Status</TableHead>
          <TableHead>
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {driversData.map((driver) => (
          <TableRow key={driver.id}>
            <TableCell>
              <div className="font-medium">{driver.name}</div>
              <div className="text-sm text-muted-foreground">{driver.vehicle}</div>
            </TableCell>
            <TableCell className="hidden md:table-cell">{driver.rating} ★</TableCell>
            <TableCell className="hidden md:table-cell">
              <Badge
                variant={driver.status === "Available" ? "success" : driver.status === "On Trip" ? "info" : "secondary"}
              >
                {driver.status}
              </Badge>
            </TableCell>
            <TableCell>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button aria-haspopup="true" size="icon" variant="ghost">
                    <MoreHorizontal className="h-4 w-4" />
                    <span className="sr-only">Toggle menu</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                  <DropdownMenuItem>Edit</DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive" onClick={() => onDeleteClick(driver.id)}>
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

function AddCustomerDialog({ isOpen, onOpenChange }: { isOpen: boolean; onOpenChange: (isOpen: boolean) => void }) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Customer</DialogTitle>
          <DialogDescription>Fill in the details to create a new customer profile.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Name
            </Label>
            <Input id="name" placeholder="e.g. John Doe" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="email" className="text-right">
              Email
            </Label>
            <Input id="email" type="email" placeholder="e.g. john.doe@example.com" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="phone" className="text-right">
              Phone
            </Label>
            <Input id="phone" type="tel" placeholder="e.g. 9876543210" className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">Save Customer</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function AddDriverDialog({ isOpen, onOpenChange }: { isOpen: boolean; onOpenChange: (isOpen: boolean) => void }) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Driver</DialogTitle>
          <DialogDescription>Fill in the details to create a new driver profile.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="driver-name" className="text-right">
              Name
            </Label>
            <Input id="driver-name" placeholder="e.g. Karthik Raja" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="driver-phone" className="text-right">
              Phone
            </Label>
            <Input id="driver-phone" type="tel" placeholder="e.g. 8765432109" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="driver-vehicle" className="text-right">
              Vehicle No.
            </Label>
            <Input id="driver-vehicle" placeholder="e.g. TN 58 AB 1234" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="driver-status" className="text-right">
              Status
            </Label>
            <Select>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="available">Available</SelectItem>
                <SelectItem value="on-trip">On Trip</SelectItem>
                <SelectItem value="offline">Offline</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">Save Driver</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function DeleteConfirmationDialog({
  isOpen,
  onOpenChange,
  onConfirm,
  userType,
}: {
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  onConfirm: () => void
  userType?: "customer" | "driver"
}) {
  return (
    <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the {userType}'s account and remove their data
            from our servers.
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
