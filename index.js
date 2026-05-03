import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://qjftuzazdbtvbbwkkpzt.supabase.co'
const supabaseKey = 'sb_publishable_OZvOkrJf203W2thpJljjbg_zd_1p-2v'

const supabase = createClient(supabaseUrl, supabaseKey)

async function obtenerEstudiantes() {
  const { data, error } = await supabase
    .from('estudiantes')
    .select('*')

  if (error) {
    console.log('Error:', error)
  } else {
    console.log('Datos:', data)
  }
}

obtenerEstudiantes()