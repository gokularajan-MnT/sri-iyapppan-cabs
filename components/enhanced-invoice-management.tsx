"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Download, FileText, Calendar, User, Car } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"

// Sample invoice data
const sampleInvoices = [
  {
    id: "INV-001",
    bookingId: "BK-2024-001",
    customerName: "Rajesh Kumar",
    customerPhone: "+91 98765 43210",
    vehicle: "TN 58 AB 1234 (Maruti Dzire)",
    tripType: "Outstation",
    route: "Madurai → Kodaikanal",
    fare: 2500,
    invoiceDate: "2024-01-15",
    status: "Paid",
    paymentMethod: "UPI",
  },
  {
    id: "INV-002",
    bookingId: "BK-2024-002",
    customerName: "Priya Sharma",
    customerPhone: "+91 87654 32109",
    vehicle: "TN 58 CD 5678 (Toyota Innova)",
    tripType: "Local",
    route: "Madurai Railway Station → Airport",
    fare: 800,
    invoiceDate: "2024-01-16",
    status: "Paid",
    paymentMethod: "Cash",
  },
  {
    id: "INV-003",
    bookingId: "BK-2024-003",
    customerName: "Arun Krishnan",
    customerPhone: "+91 76543 21098",
    vehicle: "TN 58 EF 9012 (Maruti Swift)",
    tripType: "Outstation",
    route: "Madurai → Ooty",
    fare: 3200,
    invoiceDate: "2024-01-17",
    status: "Pending",
    paymentMethod: "Online",
  },
  {
    id: "INV-004",
    bookingId: "BK-2024-004",
    customerName: "Meera Devi",
    customerPhone: "+91 65432 10987",
    vehicle: "TN 58 GH 3456 (Honda City)",
    tripType: "Local",
    route: "Madurai Bus Stand → Hospital",
    fare: 450,
    invoiceDate: "2024-01-18",
    status: "Paid",
    paymentMethod: "UPI",
  },
  {
    id: "INV-005",
    bookingId: "BK-2024-005",
    customerName: "Suresh Babu",
    customerPhone: "+91 54321 09876",
    vehicle: "TN 58 IJ 7890 (Toyota Etios)",
    tripType: "Outstation",
    route: "Madurai → Rameswaram",
    fare: 2800,
    invoiceDate: "2024-01-19",
    status: "Paid",
    paymentMethod: "Card",
  },
  {
    id: "INV-006",
    bookingId: "BK-2024-006",
    customerName: "Lakshmi Narayanan",
    customerPhone: "+91 43210 98765",
    vehicle: "TN 58 KL 2345 (Maruti Dzire)",
    tripType: "Local",
    route: "Madurai → Temple Tour",
    fare: 1200,
    invoiceDate: "2024-01-20",
    status: "Overdue",
    paymentMethod: "Cash",
  },
]

export function EnhancedInvoiceManagement() {
  const [searchTerm, setSearchTerm] = useState("")
  const [invoices] = useState(sampleInvoices)
  const { toast } = useToast()

  // Filter invoices based on search term
  const filteredInvoices = invoices.filter(
    (invoice) =>
      invoice.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.bookingId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.invoiceDate.includes(searchTerm) ||
      invoice.vehicle.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleDownloadInvoice = (invoice: (typeof sampleInvoices)[0]) => {
    toast({
      title: "Invoice Downloaded",
      description: `Invoice ${invoice.id} for ${invoice.customerName} has been downloaded.`,
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Paid":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Paid</Badge>
      case "Pending":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending</Badge>
      case "Overdue":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Overdue</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getTripTypeBadge = (tripType: string) => {
    return tripType === "Outstation" ? (
      <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Outstation</Badge>
    ) : (
      <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-100">Local</Badge>
    )
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-blue-900">Invoice Management</h2>
          <p className="text-muted-foreground">Manage and download booking invoices</p>
        </div>
      </div>

      {/* Search Bar */}
      <Card>
        <CardHeader>
          <CardTitle className="text-blue-800">Search Invoices</CardTitle>
          <CardDescription>Search by customer name, booking ID, invoice ID, date, or vehicle</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search invoices..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="mt-2 text-sm text-muted-foreground">
            Showing {filteredInvoices.length} of {invoices.length} invoices
          </div>
        </CardContent>
      </Card>

      {/* Invoices Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-800">
            <FileText className="h-5 w-5" />
            All Invoices
          </CardTitle>
          <CardDescription>Complete list of booking invoices with download options</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-blue-100">
                  <th className="text-left p-4 font-semibold text-blue-900">Invoice ID</th>
                  <th className="text-left p-4 font-semibold text-blue-900">Booking ID</th>
                  <th className="text-left p-4 font-semibold text-blue-900">Customer</th>
                  <th className="text-left p-4 font-semibold text-blue-900">Vehicle</th>
                  <th className="text-left p-4 font-semibold text-blue-900">Trip Type</th>
                  <th className="text-left p-4 font-semibold text-blue-900">Route</th>
                  <th className="text-left p-4 font-semibold text-blue-900">Fare</th>
                  <th className="text-left p-4 font-semibold text-blue-900">Date</th>
                  <th className="text-left p-4 font-semibold text-blue-900">Status</th>
                  <th className="text-left p-4 font-semibold text-blue-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredInvoices.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="text-center p-8 text-muted-foreground">
                      <div className="flex flex-col items-center gap-2">
                        <FileText className="h-8 w-8 text-muted-foreground" />
                        <p>No invoices found matching your search criteria</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredInvoices.map((invoice) => (
                    <tr key={invoice.id} className="border-b hover:bg-blue-50/50 transition-colors">
                      <td className="p-4">
                        <div className="font-medium text-blue-900">{invoice.id}</div>
                      </td>
                      <td className="p-4">
                        <div className="font-medium">{invoice.bookingId}</div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-blue-600" />
                          <div>
                            <div className="font-medium">{invoice.customerName}</div>
                            <div className="text-sm text-muted-foreground">{invoice.customerPhone}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <Car className="h-4 w-4 text-blue-600" />
                          <div className="text-sm">{invoice.vehicle}</div>
                        </div>
                      </td>
                      <td className="p-4">{getTripTypeBadge(invoice.tripType)}</td>
                      <td className="p-4">
                        <div className="text-sm">{invoice.route}</div>
                      </td>
                      <td className="p-4">
                        <div className="font-semibold text-green-700">₹{invoice.fare}</div>
                        <div className="text-xs text-muted-foreground">{invoice.paymentMethod}</div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-blue-600" />
                          <div className="text-sm">{invoice.invoiceDate}</div>
                        </div>
                      </td>
                      <td className="p-4">{getStatusBadge(invoice.status)}</td>
                      <td className="p-4">
                        <Button
                          size="sm"
                          onClick={() => handleDownloadInvoice(invoice)}
                          className="bg-blue-600 hover:bg-blue-700 text-white"
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-blue-800">Total Invoices</CardTitle>
            <FileText className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900">{invoices.length}</div>
            <p className="text-xs text-muted-foreground">All time invoices</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-green-800">Paid Invoices</CardTitle>
            <FileText className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900">
              {invoices.filter((inv) => inv.status === "Paid").length}
            </div>
            <p className="text-xs text-muted-foreground">Successfully paid</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-yellow-800">Pending Invoices</CardTitle>
            <FileText className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-900">
              {invoices.filter((inv) => inv.status === "Pending").length}
            </div>
            <p className="text-xs text-muted-foreground">Awaiting payment</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-red-800">Overdue Invoices</CardTitle>
            <FileText className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-900">
              {invoices.filter((inv) => inv.status === "Overdue").length}
            </div>
            <p className="text-xs text-muted-foreground">Payment overdue</p>
          </CardContent>
        </Card>
      </div>

      {/* Total Revenue Card */}
      <Card>
        <CardHeader>
          <CardTitle className="text-blue-800">Revenue Summary</CardTitle>
          <CardDescription>Total revenue from all invoices</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-green-700">
            ₹{invoices.reduce((total, invoice) => total + invoice.fare, 0).toLocaleString()}
          </div>
          <div className="grid grid-cols-3 gap-4 mt-4">
            <div>
              <div className="text-sm text-muted-foreground">Paid Amount</div>
              <div className="text-lg font-semibold text-green-600">
                ₹
                {invoices
                  .filter((inv) => inv.status === "Paid")
                  .reduce((total, invoice) => total + invoice.fare, 0)
                  .toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Pending Amount</div>
              <div className="text-lg font-semibold text-yellow-600">
                ₹
                {invoices
                  .filter((inv) => inv.status === "Pending")
                  .reduce((total, invoice) => total + invoice.fare, 0)
                  .toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Overdue Amount</div>
              <div className="text-lg font-semibold text-red-600">
                ₹
                {invoices
                  .filter((inv) => inv.status === "Overdue")
                  .reduce((total, invoice) => total + invoice.fare, 0)
                  .toLocaleString()}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
