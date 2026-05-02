import { NextRequest, NextResponse } from 'next/server'
import { createClient as createServiceClient } from '@supabase/supabase-js'
import { createClient } from '@/lib/supabase/server'

export async function POST(req: NextRequest) {
  try {
    // Verify requester is admin
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })

    const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
    if (profile?.role !== 'admin') return NextResponse.json({ error: 'Non autorisé' }, { status: 403 })

    const { company_name, email, password } = await req.json()

    if (!company_name || !email || !password) {
      return NextResponse.json({ error: 'Champs manquants' }, { status: 400 })
    }

    // Use service role client for admin operations
    const adminSupabase = createServiceClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    // Create auth user
    const { data: newUser, error: authError } = await adminSupabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    })

    if (authError) {
      return NextResponse.json({ error: authError.message }, { status: 400 })
    }

    // Create company record
    const { data: company, error: companyError } = await adminSupabase
      .from('companies')
      .insert({ name: company_name, email, status: 'active' })
      .select()
      .single()

    if (companyError) {
      return NextResponse.json({ error: companyError.message }, { status: 400 })
    }

    // Create profile linking user to company
    await adminSupabase.from('profiles').insert({
      id: newUser.user.id,
      company_id: company.id,
      role: 'client',
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('create-client error:', err)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
