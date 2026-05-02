'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export default function MarkHandledButton({ requestId }: { requestId: string }) {
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handle = async () => {
    setLoading(true)
    const supabase = createClient()
    await supabase.from('demo_requests').update({ handled: true }).eq('id', requestId)
    router.refresh()
    setLoading(false)
  }

  return (
    <button
      onClick={handle}
      disabled={loading}
      className="text-xs font-semibold bg-[#2563EB]/10 text-[#1D4ED8] px-3 py-1.5 rounded-lg hover:bg-[#2563EB]/20 transition-colors disabled:opacity-50"
    >
      {loading ? '...' : 'Marquer comme traité'}
    </button>
  )
}
