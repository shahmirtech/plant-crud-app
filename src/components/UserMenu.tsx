"use client"

import { useSession, signOut } from "@/lib/auth-client"

export function UserMenu() {
  const { data: session, isPending } = useSession()

  if (isPending) return <p>Loading...</p>
  if (!session) return <a href="/sign-in">Sign In</a>

  return (
    <div>
      <p>{session.user.name}</p>
      <button onClick={() => signOut()}>Sign Out</button>
    </div>
  )
}