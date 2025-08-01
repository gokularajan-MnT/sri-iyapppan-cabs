"use client"

import { useState } from "react"
import {
  MessageSquare,
  Send,
  Settings,
  Users,
  CheckCircle,
  Clock,
  AlertCircle,
  Eye,
  RefreshCw,
  Edit,
} from "lucide-react"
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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { PageHeader } from "./page-header"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Add message logs and delivery tracking
const messageHistory = [
  {
    id: "MSG001",
    recipient: "John Doe (+91 9876543210)",
    template: "Booking Confirmation",
    content:
      "Hi John, your booking BK1001 has been confirmed. Driver: Karthik Raja, Vehicle: TN 58 AB 1234. ETA: 15 mins",
    status: "Delivered",
    deliveredAt: "2024-07-30 14:32",
    timestamp: "2024-07-30 14:30",
    booking: "BK1001",
    messageId: "wamid.HBgNOTE1234567890",
  },
  {
    id: "MSG002",
    recipient: "Jane Smith (+91 9876543211)",
    template: "Driver Arrival",
    content: "Your driver Mani Kandan has arrived at the pickup location. Vehicle: TN 59 CD 5678",
    status: "Delivered",
    deliveredAt: "2024-07-30 13:47",
    timestamp: "2024-07-30 13:45",
    booking: "BK1002",
    messageId: "wamid.HBgNOTE1234567891",
  },
  {
    id: "MSG003",
    recipient: "Peter Jones (+91 9876543212)",
    template: "Trip Completed",
    content: "Trip completed successfully! Total fare: ₹2500. Thank you for choosing Sri Ayyappan Cabs.",
    status: "Failed",
    failureReason: "Invalid phone number",
    timestamp: "2024-07-30 12:20",
    booking: "BK1003",
    messageId: null,
  },
  {
    id: "MSG004",
    recipient: "Suresh Kumar (+91 9876543213)",
    template: "Booking Confirmation",
    content: "Hi Suresh, your booking BK1004 is confirmed and we're finding the best driver for you.",
    status: "Pending",
    timestamp: "2024-07-30 11:15",
    booking: "BK1004",
    messageId: null,
  },
]

const messageTemplates = [
  {
    id: "TEMP001",
    name: "Booking Confirmation",
    content:
      "Hi {customer_name}, your booking {booking_id} has been confirmed. Driver: {driver_name}, Vehicle: {vehicle_number}. ETA: {eta}",
    status: "Active",
    usage: 245,
  },
  {
    id: "TEMP002",
    name: "Driver Arrival",
    content: "Your driver {driver_name} has arrived at the pickup location. Vehicle: {vehicle_number}",
    status: "Active",
    usage: 198,
  },
  {
    id: "TEMP003",
    name: "Trip Started",
    content: "Your trip has started. Track your ride in real-time. Have a safe journey!",
    status: "Active",
    usage: 187,
  },
  {
    id: "TEMP004",
    name: "Trip Completed",
    content:
      "Trip completed successfully! Total fare: ₹{fare}. Thank you for choosing Sri Ayyappan Cabs. Please rate your experience.",
    status: "Active",
    usage: 156,
  },
]

const whatsappSettings = {
  apiKey: "wa_live_xxxxxxxxxxxxxxxxx",
  webhookUrl: "https://api.sriayyappancabs.com/webhook/whatsapp",
  autoMessages: true,
  businessNumber: "+91 9876543200",
  businessName: "Sri Ayyappan Cabs",
}

export function WhatsAppIntegration() {
  const [isAddTemplateOpen, setAddTemplateOpen] = useState(false)
  const [isSendMessageOpen, setSendMessageOpen] = useState(false)
  const [isSettingsOpen, setSettingsOpen] = useState(false)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Delivered":
        return <CheckCircle className="h-4 w-4 text-success" />
      case "Pending":
        return <Clock className="h-4 w-4 text-warning" />
      case "Failed":
        return <AlertCircle className="h-4 w-4 text-destructive" />
      default:
        return <Clock className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Delivered":
        return <Badge variant="success">{status}</Badge>
      case "Pending":
        return <Badge variant="warning">{status}</Badge>
      case "Failed":
        return <Badge variant="destructive">{status}</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <PageHeader title="WhatsApp Integration" description="Manage WhatsApp messaging and automated notifications." />

      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Messages Sent</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,247</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Delivery Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">98.5%</div>
            <p className="text-xs text-muted-foreground">+2.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Templates</CardTitle>
            <Settings className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{messageTemplates.filter((t) => t.status === "Active").length}</div>
            <p className="text-xs text-muted-foreground">Ready to use</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Response Rate</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24%</div>
            <p className="text-xs text-muted-foreground">Customer engagement</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="templates" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="templates">Message Templates</TabsTrigger>
          <TabsTrigger value="history">Message History</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="templates">
          <Card>
            <CardHeader>
              <CardTitle>Message Templates</CardTitle>
              <CardDescription>
                Create and manage WhatsApp message templates for automated notifications.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-end mb-4">
                <Button onClick={() => setAddTemplateOpen(true)}>
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Add Template
                </Button>
              </div>
              <TemplateTable />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Message History</CardTitle>
              <CardDescription>Track sent messages and their delivery status.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-end mb-4">
                <Button onClick={() => setSendMessageOpen(true)}>
                  <Send className="mr-2 h-4 w-4" />
                  Send Message
                </Button>
              </div>
              <MessageHistoryTable getStatusIcon={getStatusIcon} getStatusBadge={getStatusBadge} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>WhatsApp Settings</CardTitle>
              <CardDescription>Configure WhatsApp API settings and automation preferences.</CardDescription>
            </CardHeader>
            <CardContent>
              <WhatsAppSettings />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <AddTemplateDialog isOpen={isAddTemplateOpen} onOpenChange={setAddTemplateOpen} />
      <SendMessageDialog isOpen={isSendMessageOpen} onOpenChange={setSendMessageOpen} />
    </main>
  )
}

function TemplateTable() {
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null)
  const [isPreviewOpen, setPreviewOpen] = useState(false)

  const handlePreviewTemplate = (template: any) => {
    setSelectedTemplate(template)
    setPreviewOpen(true)
  }

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Template Name</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Content Preview</TableHead>
            <TableHead>Usage Count</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {messageTemplates.map((template) => (
            <TableRow key={template.id}>
              <TableCell className="font-medium">{template.name}</TableCell>
              <TableCell>
                <Badge variant="outline">Booking</Badge>
              </TableCell>
              <TableCell className="max-w-xs truncate">{template.content}</TableCell>
              <TableCell>{template.usage}</TableCell>
              <TableCell>
                <Badge variant={template.status === "Active" ? "success" : "secondary"}>{template.status}</Badge>
              </TableCell>
              <TableCell>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => handlePreviewTemplate(template)}>
                    <Eye className="h-4 w-4 mr-1" />
                    Preview
                  </Button>
                  <Button size="sm" variant="outline">
                    <Edit className="h-4 w-4 mr-1" />
                    Edit
                  </Button>
                  <Button size="sm" variant="outline">
                    <Send className="h-4 w-4 mr-1" />
                    Test
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Template Preview Dialog */}
      <Dialog open={isPreviewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Template Preview - {selectedTemplate?.name}</DialogTitle>
            <DialogDescription>Preview how this template will appear to recipients.</DialogDescription>
          </DialogHeader>
          {selectedTemplate && (
            <div className="space-y-4">
              <div className="p-4 bg-muted rounded-lg">
                <h4 className="font-semibold mb-2">Template Content:</h4>
                <p className="text-sm">{selectedTemplate.content}</p>
              </div>
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <h4 className="font-semibold mb-2 text-green-800">Sample Message:</h4>
                <p className="text-sm text-green-700">
                  {selectedTemplate.content
                    .replace("{customer_name}", "John Doe")
                    .replace("{booking_id}", "BK1001")
                    .replace("{driver_name}", "Karthik Raja")
                    .replace("{vehicle_number}", "TN 58 AB 1234")
                    .replace("{eta}", "15 mins")
                    .replace("{fare}", "1250")}
                </p>
              </div>
              <div className="text-sm text-muted-foreground">
                <p>
                  <strong>Usage:</strong> {selectedTemplate.usage} times
                </p>
                <p>
                  <strong>Status:</strong> {selectedTemplate.status}
                </p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setPreviewOpen(false)}>
              Close
            </Button>
            <Button>Send Test Message</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

function MessageHistoryTable({
  getStatusIcon,
  getStatusBadge,
}: {
  getStatusIcon: (status: string) => JSX.Element
  getStatusBadge: (status: string) => JSX.Element
}) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Recipient</TableHead>
          <TableHead>Template</TableHead>
          <TableHead>Content Preview</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Timestamp</TableHead>
          <TableHead>Booking</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {messageHistory.map((message) => (
          <TableRow key={message.id}>
            <TableCell className="font-medium">{message.recipient}</TableCell>
            <TableCell>
              <Badge variant="outline">{message.template}</Badge>
            </TableCell>
            <TableCell className="max-w-xs">
              <div className="truncate text-sm">{message.content}</div>
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                {getStatusIcon(message.status)}
                {getStatusBadge(message.status)}
              </div>
              {message.status === "Failed" && message.failureReason && (
                <div className="text-xs text-destructive mt-1">{message.failureReason}</div>
              )}
              {message.status === "Delivered" && message.deliveredAt && (
                <div className="text-xs text-muted-foreground mt-1">Delivered: {message.deliveredAt}</div>
              )}
            </TableCell>
            <TableCell>{message.timestamp}</TableCell>
            <TableCell>
              <Badge variant="outline">{message.booking}</Badge>
            </TableCell>
            <TableCell>
              <div className="flex gap-1">
                <Button size="sm" variant="outline" className="bg-transparent">
                  <Eye className="h-3 w-3" />
                </Button>
                {message.status === "Failed" && (
                  <Button size="sm" variant="outline" className="bg-transparent">
                    <RefreshCw className="h-3 w-3" />
                  </Button>
                )}
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

function WhatsAppSettings() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="api-key">WhatsApp API Key</Label>
          <Input id="api-key" type="password" defaultValue={whatsappSettings.apiKey} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="business-number">Business Number</Label>
          <Input id="business-number" defaultValue={whatsappSettings.businessNumber} />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="business-name">Business Name</Label>
          <Input id="business-name" defaultValue={whatsappSettings.businessName} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="webhook-url">Webhook URL</Label>
          <Input id="webhook-url" defaultValue={whatsappSettings.webhookUrl} />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <Label className="text-base">Automated Messages</Label>
          <div className="text-sm text-muted-foreground">Automatically send booking confirmations and updates</div>
        </div>
        <Switch defaultChecked={whatsappSettings.autoMessages} />
      </div>

      <div className="flex gap-4">
        <Button>Save Settings</Button>
        <Button variant="outline">Test Connection</Button>
      </div>
    </div>
  )
}

function AddTemplateDialog({ isOpen, onOpenChange }: { isOpen: boolean; onOpenChange: (isOpen: boolean) => void }) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Add Message Template</DialogTitle>
          <DialogDescription>Create a new WhatsApp message template for automated notifications.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="template-name" className="text-right">
              Name
            </Label>
            <Input id="template-name" placeholder="e.g. Payment Reminder" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-start gap-4">
            <Label htmlFor="template-content" className="text-right">
              Content
            </Label>
            <Textarea
              id="template-content"
              placeholder="Use variables like {customer_name}, {booking_id}, {driver_name}"
              className="col-span-3 min-h-[100px]"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="template-category" className="text-right">
              Category
            </Label>
            <Select>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="booking">Booking Related</SelectItem>
                <SelectItem value="payment">Payment Related</SelectItem>
                <SelectItem value="general">General</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">Create Template</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function SendMessageDialog({ isOpen, onOpenChange }: { isOpen: boolean; onOpenChange: (isOpen: boolean) => void }) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Send WhatsApp Message</DialogTitle>
          <DialogDescription>Send a custom message to customers or drivers.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="recipient" className="text-right">
              Recipient
            </Label>
            <Input id="recipient" placeholder="+91 9876543210" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="template-select" className="text-right">
              Template
            </Label>
            <Select>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select template or custom" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="custom">Custom Message</SelectItem>
                {messageTemplates.map((template) => (
                  <SelectItem key={template.id} value={template.id}>
                    {template.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-start gap-4">
            <Label htmlFor="message-content" className="text-right">
              Message
            </Label>
            <Textarea id="message-content" placeholder="Type your message..." className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">Send Message</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
