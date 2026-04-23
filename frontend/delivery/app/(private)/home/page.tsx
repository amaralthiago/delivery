'use client'

import { useRouter } from 'next/navigation'

export default function Home() {
  const router = useRouter()

  async function handleLogout() {
    await fetch('/api/auth/logout', {
      method: 'POST',
    })

    router.push('/login')
  }

  return (
    <div>
    </div>
  )
}