"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeftRight, ChevronDown, CirclePlus, Globe, LogOut, UserRoundCog } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useAccountDetails } from "@/hooks/account/use-profile"
import { useAccountSides, useChangeSide } from "@/hooks/account/use-sides"
import { useAccountProfile, useSignOut } from "@/hooks/site/use-auth"
import { initials } from "@/lib/format"
import { ACCOUNT_ROUTES } from "@/lib/routes"
import { SIDES } from "@/lib/sides"
import SideDialog from "./side-dialog"

const ROLE_LABEL = { USER: "Customer Account", ARTISAN: "Artisan Account" } as const

const UserMenu = () => {
  const [adding, setAdding] = useState(false)
  const profile = useAccountProfile()
  const { data: details } = useAccountDetails()
  const { other, hasOther, canAddOther, otherUnread } = useAccountSides()
  const { mutate: changeSide, isPending, isSuccess } = useChangeSide()
  const signOut = useSignOut()
  const name = profile?.name || "My Account"

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="ghost" className="relative h-9.5 gap-2 rounded-full bg-[#F7F8FF] px-1 hover:bg-[#ECEEFB] sm:pr-3" />}>
          <Avatar className="size-7.5">
            {details?.profile_image && <AvatarImage src={details.profile_image} alt="" />}
            <AvatarFallback className="bg-secondary-blue text-xs font-semibold text-white">{initials(name)}</AvatarFallback>
          </Avatar>
          {other && hasOther && otherUnread > 0 && (
            <span className="absolute -top-0.5 left-6 size-3 rounded-full bg-hw-primary ring-2 ring-white">
              <span className="sr-only">{otherUnread} unread on your {SIDES[other].name} side</span>
            </span>
          )}
          <span className="hidden max-w-36 truncate text-xs font-medium text-[#35383F] sm:inline">{name}</span>
          <ChevronDown className="hidden size-4 text-hw-grey-500 sm:inline" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuGroup>
            <DropdownMenuLabel className="flex flex-col">
              <span className="truncate text-sm font-semibold text-hw-grey-900">{name}</span>
              {profile && <span className="text-xs font-normal text-hw-grey-500">{ROLE_LABEL[profile.role]}</span>}
            </DropdownMenuLabel>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          {other && hasOther && (
            <DropdownMenuItem disabled={isPending || isSuccess} onClick={() => changeSide({ side: other })}>
              <ArrowLeftRight />
              Switch to {SIDES[other].label}
              {otherUnread > 0 && (
                <Badge variant="secondary" className="ml-auto">
                  {otherUnread > 9 ? "9+" : otherUnread} new
                </Badge>
              )}
            </DropdownMenuItem>
          )}
          {other && canAddOther && (
            <DropdownMenuItem onClick={() => setAdding(true)}>
              <CirclePlus />
              Add {other === "USER" ? "a" : "an"} {SIDES[other].label} Side
            </DropdownMenuItem>
          )}
          {(hasOther || canAddOther) && <DropdownMenuSeparator />}
          {profile && (
            <DropdownMenuItem render={<Link href={profile.role === "USER" ? ACCOUNT_ROUTES.customerSettings : ACCOUNT_ROUTES.artisanSettings} />}>
              <UserRoundCog />
              Profile &amp; Settings
            </DropdownMenuItem>
          )}
          <DropdownMenuItem render={<Link href="/" />}>
            <Globe />
            Back to Website
          </DropdownMenuItem>
          <DropdownMenuItem variant="destructive" onClick={signOut}>
            <LogOut />
            Sign Out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      {other && <SideDialog open={adding} onOpenChange={setAdding} side={other} mode="add" />}
    </>
  )
}

export default UserMenu
