import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.redirect(new URL('/login', req.url))

  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (profile?.role !== 'admin') return NextResponse.redirect(new URL('/login', req.url))

  const formData = await req.formData()
  const companyId = formData.get('company_id') as string
  const currentStatus = formData.get('status') as string

  const newStatus = currentStatus === 'active' ? 'suspended' : 'active'
  await supabase.from('companies').update({ status: newStatus }).eq('id', companyId)

  return NextResponse.redirect(new URL('/admin', req.url))
}
