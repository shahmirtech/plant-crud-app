'use client'
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  return (
    <>
    <Button className="cursor-pointer" onClick={() => router.push('/sign-up')}>Sign Up</Button>
    <Button className="cursor-pointer" onClick={() => router.push('/sign-in')}>Sign In</Button>
    </>
  );
}
