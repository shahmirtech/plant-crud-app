"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { signIn } from "@/lib/auth-client"

export default function SignInPage() {
  const router = useRouter()
  const [email, setEmail]       = useState("")
  const [password, setPassword] = useState("")
  const [error, setError]       = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const { error } = await signIn.email({
      email, password,
      callbackURL: "/dashboard",
    })
    if (error) setError(error.message ?? "Sign in failed")
  }

  const handleGithub = () =>
    signIn.social({ provider: "github", callbackURL: "/dashboard" })

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Email"
          required
        />
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Password"
          required
        />
        {error && <p style={{color:"red"}}>{error}</p>}
        <button type="submit">Sign In</button>
      </form>

      <button onClick={handleGithub}>
        Continue with GitHub
      </button>
    </div>
  )
}