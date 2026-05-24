"use client"

import { authClient } from "@/lib/auth-client"
import { useRouter } from "next/navigation"

export default function SignOutButton() {
  const router = useRouter()

  const handleSignOut = async () => {
    await authClient.signOut()
    router.push("/sign-in")
    router.refresh()
  }

  return (
    <button
      onClick={handleSignOut}
      className="rounded-xl bg-red-500 px-4 py-2 text-white cursor-pointer"
    >
      Sign Out
    </button>
  )
}