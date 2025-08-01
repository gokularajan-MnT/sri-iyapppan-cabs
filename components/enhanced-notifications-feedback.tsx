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
import {
  Bell,
  Send,
  MessageSquare,
  AlertTriangle,
  CheckCircle,
  Clock,
  Users,
  Smartphone,
  Mail,
  MessageCircle,
} from "lucide-react"
import { PageHeader } from "./page-header"

const notifications = [
  {
    id: "N001",
    type: "System",
    title: "Payment Gateway Maintenance",
    message: "Payment gateway will be under maintenance from 2:00 AM to 4:00 AM",
    channel: "Push",
    recipients: "All Users",
    status: "Sent",
    sentAt: "2024-07-30 10:30 AM",
    deliveryRate: "98.5%",
    priority: "High",
  },
  {
    id: "N002",
    type: "Booking",
    title: "Booking Confirmation",
    message: "Your booking BK1001 has been confirmed. Driver: Karthik Raja",
    channel: "SMS",
    recipients: "John Doe",
    status: "Delivered",
    sentAt: "2024-07-30 09:15 AM",
    deliveryRate: "100%",
    priority: "Medium",
  },
  {
    id: "N003",
    type: "Payment",
    title: "Payment Received",
    message: "Payment of ₹1,250 received for trip BK1001",
    channel: "WhatsApp",
    recipients: "Karthik Raja",
    status: "Delivered",
    sentAt: "2024-07-30 12:45 PM",
    deliveryRate: "100%",
    priority: "Low",
  },
  {
    id: "N004",
    type: "User",
    title: "New Driver Registration",
    message: "New driver Rajesh Kumar has registered and pending approval",
    channel: "Email",
    recipients: "Admin Team",
    status: "Failed",
    sentAt: "2024-07-29 04:20 PM",
    deliveryRate: "0%",
    priority: "Medium",
  },
]

const feedbackData = [
  {
    id: "FB001",
    customer: "John Doe",
    driver: "Karthik Raja",
    tripId: "BK1001",
    rating: 5,
    feedback: "Excellent service! Driver was very professional and punctual. The vehicle was clean and comfortable.",
    date: "2024-07-30",
    status: "New",
    category: "Service Quality",
    response: null,
  },
  {
    id: "FB002",
    customer: "Jane Smith",
    driver: "Mani Kandan",
    tripId: "BK1002",
    rating: 4,
    feedback: "Good service overall, but the driver was 10 minutes late. Vehicle condition was good.",
    date: "2024-07-29",
    status: "Responded",
    category: "Punctuality",
    response: "Thank you for your feedback. We have spoken with the driver about punctuality.",
  },
  {
    id: "FB003",
    customer: "Peter Jones",
    driver: "Ganesh Moorthy",
    tripId: "BK1003",
    rating: 5,
    feedback: "Amazing experience! Will definitely book again. Driver was friendly and knew all the routes well.",
    date: "2024-07-28",
    status: "New",
    category: "Service Quality",
    response: null,
  },
  {
    id: "FB004",
    customer: "Suresh Kumar",
    driver: "Saravanan Selvam",
    tripId: "BK1004",
    rating: 3,
    feedback: "Service was okay, but the vehicle AC was not working properly. Driver was polite though.",
    date: "2024-07-27",
    status: "In Progress",
    category: "Vehicle Condition",
    response: null,
  },
]

export function EnhancedNotificationsFeedback() {
  const [selectedTab, setSelectedTab] = useState("notifications")
  const [isNewNotificationOpen, setNewNotificationOpen] = useState(false)
  const [isFeedbackResponseOpen, setFeedbackResponseOpen] = useState(false)
  const [selectedFeedback, setSelectedFeedback] = useState<any>(null)
  const [notificationForm, setNotificationForm] = useState({
    type: "System",
    title: "",
    message: "",
    channel: "Push",
    recipients: "All Users",
    priority: "Medium",
    scheduleNow: true,
    scheduleDate: "",
    scheduleTime: "",
  })
  const [responseForm, setResponseForm] = useState({
    response: "",
    followUpAction: "None",
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Sent":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">{status}</Badge>
      case "Delivered":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">{status}</Badge>
      case "Failed":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">{status}</Badge>
      case "Pending":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">{status}</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getFeedbackStatusBadge = (status: string) => {
    switch (status) {
      case "New":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">{status}</Badge>
      case "Responded":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">{status}</Badge>
      case "In Progress":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">{status}</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "High":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">{priority}</Badge>
      case "Medium":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">{priority}</Badge>
      case "Low":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">{priority}</Badge>
      default:
        return <Badge variant="secondary">{priority}</Badge>
    }
  }

  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case "Push":
        return <Smartphone className="h-4 w-4" />
      case "SMS":
        return <MessageSquare className="h-4 w-4" />
      case "Email":
        return <Mail className="h-4 w-4" />
      case "WhatsApp":
        return <MessageCircle className="h-4 w-4" />
      default:
        return <Bell className="h-4 w-4" />
    }
  }

  const getRatingStars = (rating: number) => {
    return "★".repeat(rating) + "☆".repeat(5 - rating)
  }

  const handleSendNotification = () => {
    console.log("Sending notification:", notificationForm)
    setNewNotificationOpen(false)
    // Reset form
    setNotificationForm({
      type: "System",
      title: "",
      message: "",
      channel: "Push",
      recipients: "All Users",
      priority: "Medium",
      scheduleNow: true,
      scheduleDate: "",
      scheduleTime: "",
    })
  }

  const handleRespondToFeedback = (feedback: any) => {
    setSelectedFeedback(feedback)
    setFeedbackResponseOpen(true)
  }

  const handleSubmitResponse = () => {
    console.log("Submitting response:", responseForm, "for feedback:", selectedFeedback?.id)
    setFeedbackResponseOpen(false)
    setResponseForm({
      response: "",
      followUpAction: "None",
    })
  }

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <PageHeader
        title="Notifications & Feedback"
        description="Manage system notifications, customer communications, and feedback responses."
      >
        <Button onClick={() => setNewNotificationOpen(true)} className="bg-primary hover:bg-primary/90">
          <Send className="h-4 w-4 mr-2" />
          Send Notification
        </Button>
      </PageHeader>

      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="feedback">Customer Feedback</TabsTrigger>
        </TabsList>

        <TabsContent value="notifications" className="space-y-4">
          {/* Notification Statistics */}
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Sent</CardTitle>
                <Send className="h-4 w-4 text-muted-foreground" />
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
                <div className="text-2xl font-bold">96.8%</div>
                <p className="text-xs text-muted-foreground">Average delivery rate</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Failed</CardTitle>
                <AlertTriangle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">42</div>
                <p className="text-xs text-muted-foreground">Requires attention</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pending</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8</div>
                <p className="text-xs text-muted-foreground">Scheduled notifications</p>
              </CardContent>
            </Card>
          </div>

          {/* Notifications Table */}
          <Card>
            <CardHeader>
              <CardTitle>Notification History</CardTitle>
              <CardDescription>
                Track all sent notifications and their delivery status across different channels.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Channel</TableHead>
                    <TableHead>Recipients</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Delivery Rate</TableHead>
                    <TableHead>Sent At</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {notifications.map((notification) => (
                    <TableRow key={notification.id} className="hover:bg-muted/50">
                      <TableCell>
                        <Badge variant="outline">{notification.type}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="font-medium">{notification.title}</div>
                          <div className="text-sm text-muted-foreground truncate max-w-[200px]">
                            {notification.message}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getChannelIcon(notification.channel)}
                          <span>{notification.channel}</span>
                        </div>
                      </TableCell>
                      <TableCell>{notification.recipients}</TableCell>
                      <TableCell>{getPriorityBadge(notification.priority)}</TableCell>
                      <TableCell>{getStatusBadge(notification.status)}</TableCell>
                      <TableCell>
                        <div className="text-sm">{notification.deliveryRate}</div>
                      </TableCell>
                      <TableCell>{notification.sentAt}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="feedback" className="space-y-4">
          {/* Feedback Statistics */}
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Reviews</CardTitle>
                <MessageSquare className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1,847</div>
                <p className="text-xs text-muted-foreground">This month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4.7</div>
                <p className="text-xs text-muted-foreground">⭐ Out of 5 stars</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pending Response</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">23</div>
                <p className="text-xs text-muted-foreground">Requires attention</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Response Rate</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">87%</div>
                <p className="text-xs text-muted-foreground">Within 24 hours</p>
              </CardContent>
            </Card>
          </div>

          {/* Feedback Table */}
          <Card>
            <CardHeader>
              <CardTitle>Customer Feedback & Reviews</CardTitle>
              <CardDescription>
                Manage customer feedback, ratings, and provide responses to improve service quality.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Customer</TableHead>
                    <TableHead>Driver</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Feedback</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {feedbackData.map((feedback) => (
                    <TableRow key={feedback.id} className="hover:bg-muted/50">
                      <TableCell>
                        <div className="space-y-1">
                          <div className="font-medium">{feedback.customer}</div>
                          <div className="text-sm text-muted-foreground">Trip: {feedback.tripId}</div>
                        </div>
                      </TableCell>
                      <TableCell>{feedback.driver}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <span className="text-yellow-500">{getRatingStars(feedback.rating)}</span>
                          <span className="text-sm text-muted-foreground">({feedback.rating})</span>
                        </div>
                      </TableCell>
                      <TableCell className="max-w-[300px]">
                        <p className="truncate text-sm">{feedback.feedback}</p>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{feedback.category}</Badge>
                      </TableCell>
                      <TableCell>{feedback.date}</TableCell>
                      <TableCell>{getFeedbackStatusBadge(feedback.status)}</TableCell>
                      <TableCell className="text-right">
                        {feedback.status === "New" && (
                          <Button
                            size="sm"
                            onClick={() => handleRespondToFeedback(feedback)}
                            className="bg-primary hover:bg-primary/90"
                          >
                            Respond
                          </Button>
                        )}
                        {feedback.status === "Responded" && (
                          <Button size="sm" variant="outline" className="bg-transparent">
                            View Response
                          </Button>
                        )}
                        {feedback.status === "In Progress" && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleRespondToFeedback(feedback)}
                            className="bg-transparent"
                          >
                            Update
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Send Notification Dialog */}
      <Dialog open={isNewNotificationOpen} onOpenChange={setNewNotificationOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Send New Notification</DialogTitle>
            <DialogDescription>Create and send notifications to users via different channels.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="notification-type">Notification Type</Label>
                <Select
                  value={notificationForm.type}
                  onValueChange={(value) => setNotificationForm({ ...notificationForm, type: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="System">System</SelectItem>
                    <SelectItem value="Booking">Booking</SelectItem>
                    <SelectItem value="Payment">Payment</SelectItem>
                    <SelectItem value="User">User</SelectItem>
                    <SelectItem value="Promotional">Promotional</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="notification-channel">Channel</Label>
                <Select
                  value={notificationForm.channel}
                  onValueChange={(value) => setNotificationForm({ ...notificationForm, channel: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Push">Push Notification</SelectItem>
                    <SelectItem value="SMS">SMS</SelectItem>
                    <SelectItem value="Email">Email</SelectItem>
                    <SelectItem value="WhatsApp">WhatsApp</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="recipients">Recipients</Label>
                <Select
                  value={notificationForm.recipients}
                  onValueChange={(value) => setNotificationForm({ ...notificationForm, recipients: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All Users">All Users</SelectItem>
                    <SelectItem value="All Customers">All Customers</SelectItem>
                    <SelectItem value="All Drivers">All Drivers</SelectItem>
                    <SelectItem value="Admin Team">Admin Team</SelectItem>
                    <SelectItem value="Custom">Custom Selection</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="priority">Priority</Label>
                <Select
                  value={notificationForm.priority}
                  onValueChange={(value) => setNotificationForm({ ...notificationForm, priority: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Low">Low</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                placeholder="Enter notification title..."
                value={notificationForm.title}
                onChange={(e) => setNotificationForm({ ...notificationForm, title: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                placeholder="Enter notification message..."
                rows={4}
                value={notificationForm.message}
                onChange={(e) => setNotificationForm({ ...notificationForm, message: e.target.value })}
              />
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Switch
                  id="schedule-now"
                  checked={notificationForm.scheduleNow}
                  onCheckedChange={(checked) => setNotificationForm({ ...notificationForm, scheduleNow: checked })}
                />
                <Label htmlFor="schedule-now">Send immediately</Label>
              </div>
              {!notificationForm.scheduleNow && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="schedule-date">Schedule Date</Label>
                    <Input
                      id="schedule-date"
                      type="date"
                      value={notificationForm.scheduleDate}
                      onChange={(e) => setNotificationForm({ ...notificationForm, scheduleDate: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="schedule-time">Schedule Time</Label>
                    <Input
                      id="schedule-time"
                      type="time"
                      value={notificationForm.scheduleTime}
                      onChange={(e) => setNotificationForm({ ...notificationForm, scheduleTime: e.target.value })}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setNewNotificationOpen(false)} className="bg-transparent">
              Cancel
            </Button>
            <Button onClick={handleSendNotification}>
              {notificationForm.scheduleNow ? "Send Now" : "Schedule Notification"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Feedback Response Dialog */}
      <Dialog open={isFeedbackResponseOpen} onOpenChange={setFeedbackResponseOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Respond to Customer Feedback</DialogTitle>
            <DialogDescription>
              Provide a response to customer feedback and take appropriate follow-up actions.
            </DialogDescription>
          </DialogHeader>
          {selectedFeedback && (
            <div className="space-y-4 py-4">
              {/* Feedback Details */}
              <div className="p-4 bg-muted rounded-lg">
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold">{selectedFeedback.customer}</h4>
                      <p className="text-sm text-muted-foreground">
                        Trip: {selectedFeedback.tripId} • Driver: {selectedFeedback.driver}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500">{getRatingStars(selectedFeedback.rating)}</span>
                      <span className="text-sm">({selectedFeedback.rating})</span>
                    </div>
                  </div>
                  <p className="text-sm">{selectedFeedback.feedback}</p>
                  <div className="flex gap-2">
                    <Badge variant="outline">{selectedFeedback.category}</Badge>
                    <Badge variant="outline">{selectedFeedback.date}</Badge>
                  </div>
                </div>
              </div>

              {/* Response Form */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="response">Your Response</Label>
                  <Textarea
                    id="response"
                    placeholder="Thank you for your feedback. We appreciate your comments and will..."
                    rows={4}
                    value={responseForm.response}
                    onChange={(e) => setResponseForm({ ...responseForm, response: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="follow-up">Follow-up Action</Label>
                  <Select
                    value={responseForm.followUpAction}
                    onValueChange={(value) => setResponseForm({ ...responseForm, followUpAction: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="None">No follow-up required</SelectItem>
                      <SelectItem value="Driver Training">Schedule driver training</SelectItem>
                      <SelectItem value="Vehicle Inspection">Schedule vehicle inspection</SelectItem>
                      <SelectItem value="Customer Call">Call customer directly</SelectItem>
                      <SelectItem value="Refund">Process refund</SelectItem>
                      <SelectItem value="Discount">Offer discount on next trip</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setFeedbackResponseOpen(false)} className="bg-transparent">
              Cancel
            </Button>
            <Button onClick={handleSubmitResponse}>Submit Response</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  )
}
