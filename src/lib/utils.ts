export async function getOrganizationId(supabase: any, userId: string) {
  const { data } = await supabase
    .from('organization_members')
    .select('organization_id')
    .eq('user_id', userId)
    .single()
  return data?.organization_id
}
