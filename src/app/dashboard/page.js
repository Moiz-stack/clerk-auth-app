// app/dashboard/page.js
import { auth, currentUser } from "@clerk/nextjs/server"

export default async function DashboardPage() {
  const { userId } = auth()
  const user = await currentUser()

  if (!userId) return <div>You must sign in</div>

  return <div>Welcome, {user.firstName} 👋</div>
}
