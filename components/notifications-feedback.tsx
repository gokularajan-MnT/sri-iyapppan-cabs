"use client"

import { useState } from "react"
import { Bell, Send, Star, MessageSquare, AlertCircle, CheckCircle, Clock, Mail } from "lucide-react"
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
import { PageHeader } from "./page-header"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const notifications = [
  {
    id: "NOT001",
    title: "Driver Assignment Alert",
    message: "No available drivers for booking BK1004",
    type: "system",
    channel: "push",
    priority: "high",
    timestamp: "2024-07-30 14:30",
    status: "unread",
    recipient: "Admin",
  },
  {
    id: "NOT002",
    title: "Payment Failed",
    message: "Payment failed for booking BK1002 - ₹850",
    type: "payment",
    channel: "sms",
    priority: "high",
    timestamp: "2024-07-30 13:15",
    status: "read",
    recipient: "Customer",
  },
  {
    id: "NOT003",
    title: "New Customer Registration",
    message: "New customer registered: Priya Sharma",
    type: "user",
    channel: "email",
    priority: "low",
    timestamp: "2024-07-30 12:45",
    status: "read",
    recipient: "Admin",
  },
  {
    id: "NOT004",
    title: "Trip Completed",
    message: "Trip BK1001 completed successfully",
    type: "booking",
    channel: "whatsapp",
    priority: "medium",
    timestamp: "2024-07-30 11:20",
    status: "read",
    recipient: "Customer",
  },
]

const feedbacks = [
  {
    id: "FB001",
    customer: "John Doe",
    driver: "Karthik Raja",
    booking: "BK1001",
    rating: 5,
    comment: "Excellent service! Driver was very professional and the car was clean.",
    timestamp: "2024-07-30 15:30",
    status: "new",
  },
  {
    id: "FB002",
    customer: "Jane Smith",
    driver: "Mani Kandan",
    booking: "BK1002",
    rating: 4,
    comment: "Good service, but the driver was a bit late.",
    timestamp: "2024-07-30 14:15",
    status: "reviewed",
  },
  {
    id: "FB003",
    customer: "Peter Jones",
    driver: "Ganesh Moorthy",
    booking: "BK1003",
    rating: 5,
    comment: "Amazing experience! Will definitely book again.",
    timestamp: "2024-07-29 18:45",
    status: "reviewed",
  },
  {
    id: "FB004",
    customer: "Suresh Kumar",
    driver: "Saravanan Selvam",
    booking: "BK1005",
    rating: 3,
    comment: "Service was okay, but the vehicle could be better maintained.",
    timestamp: "2024-07-29 16:20",
    status: "new",
  },
]

function getNotificationIcon(type: string) {
  switch (type) {
    case "warning":
      return <AlertCircle className="h-4 w-4 text-warning" />
    case "error":
      return <AlertCircle className="h-4 w-4 text-destructive" />
    case "success":
      return <CheckCircle className="h-4 w-4 text-success" />
    default:
      return <Bell className="h-4 w-4 text-info" />
  }
}

function getNotificationBadge(type: string) {
  switch (type) {
    case "warning":
      return <Badge variant="warning">{type}</Badge>
    case "error":
      return <Badge variant="destructive">{type}</Badge>
    case "success":
      return <Badge variant="success">{type}</Badge>
    default:
      return <Badge variant="info">{type}</Badge>
  }
}

export function NotificationsFeedback() {
  const [isSendNotificationOpen, setSendNotificationOpen] = useState(false)
  const [selectedFeedback, setSelectedFeedback] = useState<any>(null)
  const [isFeedbackDetailOpen, setFeedbackDetailOpen] = useState(false)

  const handleFeedbackClick = (feedback: any) => {
    setSelectedFeedback(feedback)
    setFeedbackDetailOpen(true)
  }

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <PageHeader title="Notifications & Feedback" description="Manage system notifications and customer feedback." />

      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Unread Notifications</CardTitle>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{notifications.filter((n) => n.status === "unread").length}</div>
            <p className="text-xs text-muted-foreground">Require attention</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Feedback</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{feedbacks.filter((f) => f.status === "new").length}</div>
            <p className="text-xs text-muted-foreground">Pending review</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.3</div>
            <p className="text-xs text-muted-foreground">Based on recent feedback</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Response Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2.5h</div>
            <p className="text-xs text-muted-foreground">Average response time</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="notifications" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="feedback">Customer Feedback</TabsTrigger>
        </TabsList>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>System Notifications</CardTitle>
              <CardDescription>Monitor system alerts and important updates.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-end mb-4">
                <Button onClick={() => setSendNotificationOpen(true)}>
                  <Send className="mr-2 h-4 w-4" />
                  Send Notification
                </Button>
              </div>
              <NotificationTable />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="feedback">
          <Card>
            <CardHeader>
              <CardTitle>Customer Feedback</CardTitle>
              <CardDescription>Review and respond to customer feedback and ratings.</CardDescription>
            </CardHeader>
            <CardContent>
              <FeedbackTable onFeedbackClick={handleFeedbackClick} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <SendNotificationDialog isOpen={isSendNotificationOpen} onOpenChange={setSendNotificationOpen} />
      <FeedbackDetailDialog
        isOpen={isFeedbackDetailOpen}
        onOpenChange={setFeedbackDetailOpen}
        feedback={selectedFeedback}
      />
    </main>
  )
}

function NotificationTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Notification</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Channel</TableHead>
          <TableHead>Priority</TableHead>
          <TableHead>Recipient</TableHead>
          <TableHead>Time</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {notifications.map((notification) => (
          <TableRow key={notification.id} className={notification.status === "unread" ? "bg-muted/50" : ""}>
            <TableCell>
              <div>
                <div className="font-medium">{notification.title}</div>
                <div className="text-sm text-muted-foreground max-w-xs truncate">{notification.message}</div>
              </div>
            </TableCell>
            <TableCell>
              <Badge variant="outline" className="capitalize">
                {notification.type}
              </Badge>
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                {getChannelIcon(notification.channel)}
                <span className="capitalize">{notification.channel}</span>
              </div>
            </TableCell>
            <TableCell>
              <Badge
                variant={
                  notification.priority === "high"
                    ? "destructive"
                    : notification.priority === "medium"
                      ? "warning"
                      : "secondary"
                }
              >
                {notification.priority}
              </Badge>
            </TableCell>
            <TableCell>{notification.recipient}</TableCell>
            <TableCell>{notification.timestamp}</TableCell>
            <TableCell>
              <Badge variant={notification.status === "unread" ? "warning" : "secondary"}>{notification.status}</Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

function FeedbackTable({ onFeedbackClick }: { onFeedbackClick: (feedback: any) => void }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Customer</TableHead>
          <TableHead>Driver</TableHead>
          <TableHead>Rating</TableHead>
          <TableHead>Comment</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {feedbacks.map((feedback) => (
          <TableRow key={feedback.id}>
            <TableCell className="font-medium">{feedback.customer}</TableCell>
            <TableCell>{feedback.driver}</TableCell>
            <TableCell>
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span>{feedback.rating}</span>
              </div>
            </TableCell>
            <TableCell className="max-w-xs truncate">{feedback.comment}</TableCell>
            <TableCell>
              <Badge variant={feedback.status === "new" ? "warning" : "success"}>{feedback.status}</Badge>
            </TableCell>
            <TableCell>
              <Button size="sm" variant="outline" onClick={() => onFeedbackClick(feedback)}>
                View Details
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

function SendNotificationDialog({
  isOpen,
  onOpenChange,
}: { isOpen: boolean; onOpenChange: (isOpen: boolean) => void }) {
  const [selectedChannel, setSelectedChannel] = useState("")
  const [selectedRecipient, setSelectedRecipient] = useState("")
  const [notificationTitle, setNotificationTitle] = useState("")
  const [notificationMessage, setNotificationMessage] = useState("")

  const handleSendNotification = () => {
    const newNotification = {
      id: `NOT${Date.now()}`,
      title: notificationTitle,
      message: notificationMessage,
      type: "manual",
      channel: selectedChannel,
      priority: "medium",
      timestamp: new Date().toLocaleString(),
      status: "sent",
      recipient: selectedRecipient,
    }

    console.log("Sending notification:", newNotification)
    // Add actual send logic here

    // Reset form
    setNotificationTitle("")
    setNotificationMessage("")
    setSelectedChannel("")
    setSelectedRecipient("")
    onOpenChange(false)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Send Notification</DialogTitle>
          <DialogDescription>Send a targeted notification through your preferred channel.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="recipient" className="text-right">
              Recipient
            </Label>
            <Select value={selectedRecipient} onValueChange={setSelectedRecipient}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select recipient" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-drivers">All Drivers</SelectItem>
                <SelectItem value="all-customers">All Customers</SelectItem>
                <SelectItem value="admins">Admin Team</SelectItem>
                <SelectItem value="specific">Specific User</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="channel" className="text-right">
              Channel
            </Label>
            <Select value={selectedChannel} onValueChange={setSelectedChannel}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select channel" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="push">Push Notification</SelectItem>
                <SelectItem value="sms">SMS</SelectItem>
                <SelectItem value="email">Email</SelectItem>
                <SelectItem value="whatsapp">WhatsApp</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="title" className="text-right">
              Title
            </Label>
            <Input
              id="title"
              placeholder="Notification title"
              className="col-span-3"
              value={notificationTitle}
              onChange={(e) => setNotificationTitle(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-4 items-start gap-4">
            <Label htmlFor="message" className="text-right">
              Message
            </Label>
            <Textarea
              id="message"
              placeholder="Notification message"
              className="col-span-3"
              value={notificationMessage}
              onChange={(e) => setNotificationMessage(e.target.value)}
            />
          </div>
        </div>
        <DialogFooter>
          <Button
            type="submit"
            onClick={handleSendNotification}
            disabled={!selectedChannel || !selectedRecipient || !notificationTitle || !notificationMessage}
          >
            Send Notification
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function FeedbackDetailDialog({
  isOpen,
  onOpenChange,
  feedback,
}: {
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  feedback: any
}) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Feedback Details</DialogTitle>
          <DialogDescription>Review and respond to customer feedback.</DialogDescription>
        </DialogHeader>
        {feedback && (
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right font-medium">Customer:</Label>
              <span className="col-span-3">{feedback.customer}</span>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right font-medium">Driver:</Label>
              <span className="col-span-3">{feedback.driver}</span>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right font-medium">Rating:</Label>
              <div className="col-span-3 flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${i < feedback.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                  />
                ))}
                <span className="ml-2">{feedback.rating}/5</span>
              </div>
            </div>
            <div className="grid grid-cols-4 items-start gap-4">
              <Label className="text-right font-medium">Comment:</Label>
              <p className="col-span-3 text-sm">{feedback.comment}</p>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="response" className="text-right">
                Response:
              </Label>
              <Textarea id="response" placeholder="Type your response..." className="col-span-3" />
            </div>
          </div>
        )}
        <DialogFooter>
          <Button variant="outline">Mark as Reviewed</Button>
          <Button type="submit">Send Response</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function getChannelIcon(channel: string) {
  switch (channel) {
    case "push":
      return <Bell className="h-4 w-4" />
    case "sms":
      return <MessageSquare className="h-4 w-4" />
    case "email":
      return <Mail className="h-4 w-4" />
    case "whatsapp":
      return <MessageSquare className="h-4 w-4 text-green-600" />
    default:
      return <Bell className="h-4 w-4" />
  }
}
