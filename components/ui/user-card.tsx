"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

interface UserCardProps {
  name: string
  email?: string
  phone?: string
  avatar?: string
  status: string
  statusVariant?: "default" | "secondary" | "destructive" | "success" | "warning" | "info"
  metadata?: Array<{ label: string; value: string | number }>
  onClick?: () => void
}

export function UserCard({
  name,
  email,
  phone,
  avatar,
  status,
  statusVariant = "default",
  metadata,
  onClick,
}: UserCardProps) {
  return (
    <Card className={`transition-all hover:shadow-md ${onClick ? "cursor-pointer" : ""}`} onClick={onClick}>
      <CardContent className="p-4">
        <div className="flex items-start space-x-4">
          <Avatar className="h-12 w-12">
            <AvatarImage src={avatar || "/placeholder.svg"} alt={name} />
            <AvatarFallback>
              {name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-1">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-semibold">{name}</h4>
              <Badge variant={statusVariant}>{status}</Badge>
            </div>
            {email && <p className="text-xs text-muted-foreground">{email}</p>}
            {phone && <p className="text-xs text-muted-foreground">{phone}</p>}
            {metadata && (
              <div className="grid grid-cols-2 gap-2 mt-2">
                {metadata.map((item, index) => (
                  <div key={index} className="text-xs">
                    <span className="text-muted-foreground">{item.label}: </span>
                    <span className="font-medium">{item.value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
