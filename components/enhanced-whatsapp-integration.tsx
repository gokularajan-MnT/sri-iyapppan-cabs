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
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MessageCircle, Plus, Edit, Trash2, Send, Eye, Settings, CheckCircle, Clock } from "lucide-react"
import { PageHeader } from "./page-header"
import { extractVariables } from "@/utils/extractVariables" // Import extractVariables function

const messageTemplates = [
  {
    id: "T001",
    name: "Booking Confirmation",
    category: "Booking",
    message:
      "Hi {{customer_name}}, your booking {{booking_id}} has been confirmed! Driver: {{driver_name}}, Vehicle: {{vehicle_number}}. Pickup time: {{pickup_time}}. Have a safe journey!",
    variables: ["customer_name", "booking_id", "driver_name", "vehicle_number", "pickup_time"],
    status: "Active",
    usage: 1247,
    lastUsed: "2024-07-30",
  },
  {
    id: "T002",
    name: "Driver Arrival",
    category: "Trip",
    message:
      "Hello {{customer_name}}, your driver {{driver_name}} has arrived at the pickup location. Vehicle: {{vehicle_number}}. Please come out when ready.",
    variables: ["customer_name", "driver_name", "vehicle_number"],
    status: "Active",
    usage: 892,
    lastUsed: "2024-07-30",
  },
  {
    id: "T003",
    name: "Trip Started",
    category: "Trip",
    message:
      "Your trip {{booking_id}} has started. You can track your journey in real-time. Estimated arrival: {{eta}}. Enjoy your ride!",
    variables: ["booking_id", "eta"],
    status: "Active",
    usage: 856,
    lastUsed: "2024-07-30",
  },
  {
    id: "T004",
    name: "Trip Completed",
    category: "Trip",
    message:
      "Thank you {{customer_name}}! Your trip {{booking_id}} is completed. Total fare: {{total_amount}}. Please rate your experience. Safe travels!",
    variables: ["customer_name", "booking_id", "total_amount"],
    status: "Active",
    usage: 823,
    lastUsed: "2024-07-30",
  },
  {
    id: "T005",
    name: "Payment Received",
    category: "Payment",
    message: "Payment of {{amount}} received for trip {{booking_id}}. Thank you for choosing Sri Ayyappan Cabs!",
    variables: ["amount", "booking_id"],
    status: "Active",
    usage: 756,
    lastUsed: "2024-07-29",
  },
]

const messageHistory = [
  {
    id: "M001",
    recipient: "+91 9876543210",
    recipientName: "John Doe",
    template: "Booking Confirmation",
    message:
      "Hi John Doe, your booking BK1001 has been confirmed! Driver: Karthik Raja, Vehicle: TN 58 AB 1234. Pickup time: 09:30 AM. Have a safe journey!",
    status: "Delivered",
    sentAt: "2024-07-30 09:15 AM",
    deliveredAt: "2024-07-30 09:15 AM",
    failureReason: null,
  },
  {
    id: "M002",
    recipient: "+91 9876543211",
    recipientName: "Karthik Raja",
    template: "Payment Received",
    message: "Payment of ₹1,250 received for trip BK1001. Thank you for choosing Sri Ayyappan Cabs!",
    status: "Delivered",
    sentAt: "2024-07-30 12:45 PM",
    deliveredAt: "2024-07-30 12:46 PM",
    failureReason: null,
  },
  {
    id: "M003",
    recipient: "+91 9876543212",
    recipientName: "Jane Smith",
    template: "Driver Arrival",
    message:
      "Hello Jane Smith, your driver Mani Kandan has arrived at the pickup location. Vehicle: TN 58 CD 5678. Please come out when ready.",
    status: "Failed",
    sentAt: "2024-07-30 02:10 PM",
    deliveredAt: null,
    failureReason: "Invalid phone number",
  },
  {
    id: "M004",
    recipient: "+91 9876543213",
    recipientName: "Peter Jones",
    template: "Trip Completed",
    message:
      "Thank you Peter Jones! Your trip BK1003 is completed. Total fare: ₹1,800. Please rate your experience. Safe travels!",
    status: "Pending",
    sentAt: "2024-07-30 10:30 AM",
    deliveredAt: null,
    failureReason: null,
  },
]

const integrationSettings = {
  apiKey: "whatsapp_api_key_****",
  phoneNumberId: "1234567890",
  businessAccountId: "business_account_****",
  webhookUrl: "https://api.sriayyappancabs.com/webhook/whatsapp",
  isConnected: true,
  lastSync: "2024-07-30 10:00 AM",
  messageQuota: 10000,
  messagesUsed: 3847,
  quotaResetDate: "2024-08-01",
}

export function EnhancedWhatsAppIntegration() {
  const [selectedTab, setSelectedTab] = useState("templates")
  const [isTemplateDialogOpen, setTemplateDialogOpen] = useState(false)
  const [isPreviewDialogOpen, setPreviewDialogOpen] = useState(false)
  const [isSettingsDialogOpen, setSettingsDialogOpen] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [templateForm, setTemplateForm] = useState({
    name: "",
    category: "Booking",
    message: "",
    variables: [] as string[],
  })
  const [previewData, setPreviewData] = useState({
    customer_name: "John Doe",
    booking_id: "BK1001",
    driver_name: "Karthik Raja",
    vehicle_number: "TN 58 AB 1234",
    pickup_time: "09:30 AM",
    eta: "3:45 PM",
    total_amount: "₹1,250",
    amount: "₹1,250",
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Delivered":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">{status}</Badge>
      case "Failed":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">{status}</Badge>
      case "Pending":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">{status}</Badge>
      case "Active":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">{status}</Badge>
      case "Inactive":
        return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">{status}</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const handleAddTemplate = () => {
    setTemplateForm({
      name: "",
      category: "Booking",
      message: "",
      variables: [],
    })
    setIsEditing(false)
    setTemplateDialogOpen(true)
  }

  const handleEditTemplate = (template: any) => {
    setSelectedTemplate(template)
    setTemplateForm({
      name: template.name,
      category: template.category,
      message: template.message,
      variables: template.variables,
    })
    setIsEditing(true)
    setTemplateDialogOpen(true)
  }

  const handlePreviewTemplate = (template: any) => {
    setSelectedTemplate(template)
    setPreviewDialogOpen(true)
  }

  const handleSaveTemplate = () => {
    console.log("Saving template:", templateForm)
    setTemplateDialogOpen(false)
  }

  const handleDeleteTemplate = (templateId: string) => {
    console.log("Deleting template:", templateId)
  }

  const renderPreviewMessage = (template: any) => {
    let message = template.message
    template.variables.forEach((variable: string) => {
      const value = previewData[variable as keyof typeof previewData] || `{{${variable}}}`
      message = message.replace(new RegExp(`\\{\\{${variable}\\}\\}`, "g"), value)
    })
    return message
  }

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <PageHeader
        title="WhatsApp Integration"
        description="Manage WhatsApp message templates, automation, and communication settings."
      >
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setSettingsDialogOpen(true)} className="bg-transparent">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
          <Button onClick={handleAddTemplate} className="bg-primary hover:bg-primary/90">
            <Plus className="h-4 w-4 mr-2" />
            Add Template
          </Button>
        </div>
      </PageHeader>

      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="templates">Message Templates</TabsTrigger>
          <TabsTrigger value="history">Message History</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="templates" className="space-y-4">
          {/* Template Statistics */}
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Templates</CardTitle>
                <MessageCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{messageTemplates.length}</div>
                <p className="text-xs text-muted-foreground">Active templates</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Messages Sent</CardTitle>
                <Send className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4,574</div>
                <p className="text-xs text-muted-foreground">This month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Delivery Rate</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">97.8%</div>
                <p className="text-xs text-muted-foreground">Success rate</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Quota Used</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">38%</div>
                <p className="text-xs text-muted-foreground">
                  {integrationSettings.messagesUsed} / {integrationSettings.messageQuota}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Templates Table */}
          <Card>
            <CardHeader>
              <CardTitle>Message Templates</CardTitle>
              <CardDescription>Manage automated WhatsApp message templates for different scenarios.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Template Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Message Preview</TableHead>
                    <TableHead>Variables</TableHead>
                    <TableHead>Usage</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {messageTemplates.map((template) => (
                    <TableRow key={template.id} className="hover:bg-muted/50">
                      <TableCell className="font-medium">{template.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{template.category}</Badge>
                      </TableCell>
                      <TableCell className="max-w-[300px]">
                        <p className="truncate text-sm">{template.message}</p>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {template.variables.slice(0, 3).map((variable, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {variable}
                            </Badge>
                          ))}
                          {template.variables.length > 3 && (
                            <Badge variant="secondary" className="text-xs">
                              +{template.variables.length - 3}
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div className="font-medium">{template.usage}</div>
                          <div className="text-muted-foreground">Last: {template.lastUsed}</div>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(template.status)}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handlePreviewTemplate(template)}
                            className="bg-transparent"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEditTemplate(template)}
                            className="bg-transparent"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDeleteTemplate(template.id)}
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

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Message History</CardTitle>
              <CardDescription>
                Track all sent WhatsApp messages with delivery status and failure reasons.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Recipient</TableHead>
                    <TableHead>Template</TableHead>
                    <TableHead>Message</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Sent At</TableHead>
                    <TableHead>Delivered At</TableHead>
                    <TableHead>Failure Reason</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {messageHistory.map((message) => (
                    <TableRow key={message.id} className="hover:bg-muted/50">
                      <TableCell>
                        <div className="space-y-1">
                          <div className="font-medium">{message.recipientName}</div>
                          <div className="text-sm text-muted-foreground">{message.recipient}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{message.template}</Badge>
                      </TableCell>
                      <TableCell className="max-w-[300px]">
                        <p className="truncate text-sm">{message.message}</p>
                      </TableCell>
                      <TableCell>{getStatusBadge(message.status)}</TableCell>
                      <TableCell>{message.sentAt}</TableCell>
                      <TableCell>{message.deliveredAt || "-"}</TableCell>
                      <TableCell>
                        {message.failureReason ? (
                          <span className="text-red-600 text-sm">{message.failureReason}</span>
                        ) : (
                          "-"
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Message Performance</CardTitle>
                <CardDescription>Template usage and delivery statistics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {messageTemplates.map((template) => (
                    <div key={template.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">{template.name}</div>
                        <div className="text-sm text-muted-foreground">{template.category}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{template.usage}</div>
                        <div className="text-sm text-muted-foreground">messages</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Integration Status</CardTitle>
                <CardDescription>WhatsApp Business API connection and quota information</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Connection Status</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm font-medium">Connected</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Last Sync</span>
                    <span className="text-sm font-medium">{integrationSettings.lastSync}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Monthly Quota</span>
                    <span className="text-sm font-medium">{integrationSettings.messageQuota.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Messages Used</span>
                    <span className="text-sm font-medium">{integrationSettings.messagesUsed.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Quota Reset</span>
                    <span className="text-sm font-medium">{integrationSettings.quotaResetDate}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full"
                      style={{
                        width: `${(integrationSettings.messagesUsed / integrationSettings.messageQuota) * 100}%`,
                      }}
                    ></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Add/Edit Template Dialog */}
      <Dialog open={isTemplateDialogOpen} onOpenChange={setTemplateDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{isEditing ? "Edit Template" : "Add New Template"}</DialogTitle>
            <DialogDescription>Create or modify WhatsApp message templates with dynamic variables.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="template-name">Template Name</Label>
                <Input
                  id="template-name"
                  placeholder="Booking Confirmation"
                  value={templateForm.name}
                  onChange={(e) => setTemplateForm({ ...templateForm, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="template-category">Category</Label>
                <Select
                  value={templateForm.category}
                  onValueChange={(value) => setTemplateForm({ ...templateForm, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Booking">Booking</SelectItem>
                    <SelectItem value="Trip">Trip</SelectItem>
                    <SelectItem value="Payment">Payment</SelectItem>
                    <SelectItem value="Promotional">Promotional</SelectItem>
                    <SelectItem value="Support">Support</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="template-message">Message Template</Label>
              <Textarea
                id="template-message"
                placeholder="Hi {{customer_name}}, your booking {{booking_id}} has been confirmed..."
                rows={6}
                value={templateForm.message}
                onChange={(e) => {
                  const message = e.target.value
                  const variables = extractVariables(message)
                  setTemplateForm({ ...templateForm, message, variables })
                }}
              />
              <p className="text-xs text-muted-foreground">
                Use {{ variable }} to insert dynamic content. Available variables will be detected automatically.
              </p>
            </div>
            {templateForm.variables.length > 0 && (
              <div className="space-y-2">
                <Label>Detected Variables</Label>
                <div className="flex flex-wrap gap-2">
                  {templateForm.variables.map((variable, index) => (
                    <Badge key={index} variant="secondary">
                      {variable}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setTemplateDialogOpen(false)} className="bg-transparent">
              Cancel
            </Button>
            <Button onClick={handleSaveTemplate}>{isEditing ? "Update Template" : "Create Template"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Preview Template Dialog */}
      <Dialog open={isPreviewDialogOpen} onOpenChange={setPreviewDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Template Preview</DialogTitle>
            <DialogDescription>Preview how the message will look with sample data.</DialogDescription>
          </DialogHeader>
          {selectedTemplate && (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Template Information</Label>
                <div className="p-3 bg-muted rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-medium">{selectedTemplate.name}</h4>
                      <p className="text-sm text-muted-foreground">Category: {selectedTemplate.category}</p>
                    </div>
                    {getStatusBadge(selectedTemplate.status)}
                  </div>
                  <p className="text-sm">Usage: {selectedTemplate.usage} messages</p>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Message Preview</Label>
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <MessageCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm whitespace-pre-wrap">{renderPreviewMessage(selectedTemplate)}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Sample Data Used</Label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {Object.entries(previewData).map(([key, value]) => (
                    <div key={key} className="flex justify-between p-2 bg-muted rounded">
                      <span className="font-medium">{key}:</span>
                      <span>{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setPreviewDialogOpen(false)} className="bg-transparent">
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Integration Settings Dialog */}
      <Dialog open={isSettingsDialogOpen} onOpenChange={setSettingsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>WhatsApp Integration Settings</DialogTitle>
            <DialogDescription>Configure WhatsApp Business API connection and automation settings.</DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            <div className="space-y-4">
              <h4 className="font-semibold">API Configuration</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="api-key">API Key</Label>
                  <Input id="api-key" type="password" value={integrationSettings.apiKey} readOnly />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone-number-id">Phone Number ID</Label>
                  <Input id="phone-number-id" value={integrationSettings.phoneNumberId} readOnly />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="webhook-url">Webhook URL</Label>
                <Input id="webhook-url" value={integrationSettings.webhookUrl} readOnly />
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Automation Settings</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Auto-send booking confirmations</Label>
                    <p className="text-sm text-muted-foreground">
                      Automatically send confirmation when booking is created
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Auto-send driver arrival notifications</Label>
                    <p className="text-sm text-muted-foreground">Notify customers when driver arrives at pickup</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Auto-send trip completion messages</Label>
                    <p className="text-sm text-muted-foreground">Send thank you message after trip completion</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Auto-send payment confirmations</Label>
                    <p className="text-sm text-muted-foreground">Confirm payment receipt to customers and drivers</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Connection Status</h4>
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="font-medium text-green-800">Connected</span>
                </div>
                <p className="text-sm text-green-700">
                  WhatsApp Business API is connected and functioning properly. Last sync: {integrationSettings.lastSync}
                </p>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSettingsDialogOpen(false)} className="bg-transparent">
              Close
            </Button>
            <Button>Save Settings</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  )
}
