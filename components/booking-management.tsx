"use client"

import { useState } from "react"
import { MoreHorizontal, PlusCircle, Clock, CheckCircle2, BookCheck, BookX } from "lucide-react"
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

const bookingsData = [
  {
    id: "BK1001",
    customer: "John Doe",
    driver: "Karthik Raja",
    trip: "Madurai to Kodaikanal",
    date: "2024-07-30",
    fare: 1250,
    status: "Completed",
  },
  {
    id: "BK1002",
    customer: "Jane Smith",
    driver: "Mani Kandan",
    trip: "Airport to City Center",
    date: "2024-07-30",
    fare: 850,
    status: "Ongoing",
  },
  {
    id: "BK1003",
    customer: "Peter Jones",
    driver: "Ganesh Moorthy",
    trip: "Railway Station to Ooty",
    date: "2024-07-29",
    fare: 2500,
    status: "Completed",
  },
  {
    id: "BK1004",
    customer: "Suresh Kumar",
    driver: "Unassigned",
    trip: "Trichy to Madurai",
    date: "2024-07-31",
    fare: 500,
    status: "Pending",
  },
  {
    id: "BK1005",
    customer: "Anjali Sharma",
    driver: "Saravanan Selvam",
    trip: "Chennai to Madurai",
    date: "2024-07-28",
    fare: 1800,
    status: "Cancelled",
  },
]

export function BookingManagement() {
  const [isAddBookingOpen, setAddBookingOpen] = useState(false)
  const [isDeleteAlertOpen, setDeleteAlertOpen] = useState(false)
  const [bookingToDelete, setBookingToDelete] = useState<string | null>(null)

  const handleDeleteClick = (id: string) => {
    setBookingToDelete(id)
    setDeleteAlertOpen(true)
  }

  const confirmDelete = () => {
    if (bookingToDelete) {
      console.log(`Deleting booking with ID: ${bookingToDelete}`)
      // Add actual deletion logic here
    }
    setDeleteAlertOpen(false)
    setBookingToDelete(null)
  }

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <PageHeader title="Booking Management" description="Oversee and manage all trip bookings." />
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{bookingsData.filter((b) => b.status === "Pending").length}</div>
            <p className="text-xs text-muted-foreground">Awaiting driver assignment</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ongoing</CardTitle>
            <BookCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{bookingsData.filter((b) => b.status === "Ongoing").length}</div>
            <p className="text-xs text-muted-foreground">Currently in progress</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{bookingsData.filter((b) => b.status === "Completed").length}</div>
            <p className="text-xs text-muted-foreground">+12% from last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cancelled</CardTitle>
            <BookX className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{bookingsData.filter((b) => b.status === "Cancelled").length}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>All Bookings</CardTitle>
          <CardDescription>A comprehensive list of all bookings.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-end mb-4">
            <Button onClick={() => setAddBookingOpen(true)}>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Booking
            </Button>
          </div>
          <BookingTable onDeleteClick={handleDeleteClick} />
        </CardContent>
      </Card>
      <AddBookingDialog isOpen={isAddBookingOpen} onOpenChange={setAddBookingOpen} />
      <DeleteConfirmationDialog
        isOpen={isDeleteAlertOpen}
        onOpenChange={setDeleteAlertOpen}
        onConfirm={confirmDelete}
      />
    </main>
  )
}

function BookingTable({ onDeleteClick }: { onDeleteClick: (id: string) => void }) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Completed":
        return <Badge variant="success">{status}</Badge>
      case "Ongoing":
        return <Badge variant="info">{status}</Badge>
      case "Pending":
        return <Badge variant="warning">{status}</Badge>
      case "Cancelled":
        return <Badge variant="destructive">{status}</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Booking ID</TableHead>
          <TableHead>Customer</TableHead>
          <TableHead className="hidden md:table-cell">Driver</TableHead>
          <TableHead className="hidden md:table-cell">Trip</TableHead>
          <TableHead className="text-right">Fare</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {bookingsData.map((booking) => (
          <TableRow key={booking.id}>
            <TableCell className="font-medium">{booking.id}</TableCell>
            <TableCell>{booking.customer}</TableCell>
            <TableCell className="hidden md:table-cell">{booking.driver}</TableCell>
            <TableCell className="hidden md:table-cell">
              <div className="font-medium">{booking.trip}</div>
              <div className="text-sm text-muted-foreground">{booking.date}</div>
            </TableCell>
            <TableCell className="text-right">₹{booking.fare.toFixed(2)}</TableCell>
            <TableCell>{getStatusBadge(booking.status)}</TableCell>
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
                  <DropdownMenuItem>View Details</DropdownMenuItem>
                  <DropdownMenuItem>Assign Driver</DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive" onClick={() => onDeleteClick(booking.id)}>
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

function AddBookingDialog({ isOpen, onOpenChange }: { isOpen: boolean; onOpenChange: (isOpen: boolean) => void }) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create New Booking</DialogTitle>
          <DialogDescription>Manually create a new booking for a customer.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="customer" className="text-right">
              Customer
            </Label>
            <Input id="customer" placeholder="Customer Name or ID" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="pickup" className="text-right">
              Pickup
            </Label>
            <Input id="pickup" placeholder="Pickup location" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="dropoff" className="text-right">
              Drop-off
            </Label>
            <Input id="dropoff" placeholder="Drop-off location" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="date" className="text-right">
              Date
            </Label>
            <Input id="date" type="datetime-local" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="fare" className="text-right">
              Fare (₹)
            </Label>
            <Input id="fare" type="number" placeholder="Estimated fare" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="driver" className="text-right">
              Assign Driver
            </Label>
            <Select>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select driver (optional)" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="unassigned">Unassigned</SelectItem>
                <SelectItem value="DRV001">Karthik Raja</SelectItem>
                <SelectItem value="DRV002">Mani Kandan</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">Create Booking</Button>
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
            This action cannot be undone. This will permanently delete the booking data.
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
