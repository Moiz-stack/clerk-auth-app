// app/components/Navbar.js
"use client"

import { UserButton } from "@clerk/nextjs"

export default function Navbar() {
  return (
    <nav className="p-4 flex justify-between bg-gray-100">
      <h1 className="font-bold">My App</h1>
      <UserButton afterSignOutUrl="/" />
    </nav>
  )
}
