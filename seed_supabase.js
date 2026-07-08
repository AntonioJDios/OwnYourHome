/* ============================================================
   Sube tus datos locales a Supabase (tabla "estado", fila id = 1)
   ------------------------------------------------------------
   No necesita instalar nada (usa fetch de Node 18+).

   Cómo obtener tu fichero de datos local:
     1. Abre la app y ve a  ⚙️ Ajustes → ⬇️ Guardar copia (JSON).
     2. Guarda el archivo (se llama  clasificacion_AAAA-MM-DD.json )
        en esta misma carpeta.

   Uso:
     node seed_supabase.js                # coge el clasificacion_*.json más reciente
     node seed_supabase.js miarchivo.json # o indica el archivo que quieras

   Los valores de conexión se toman de las variables de entorno si existen;
   si no, usa los de tu proyecto (los mismos del index.html).
   ============================================================ */

const fs = require('fs');
const path = require('path');

const SUPABASE_URL = process.env.SUPABASE_URL
  || 'https://ouvnsnfldwnyqqcebpbp.supabase.co';
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY
  || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im91dm5zbmZsZHdueXFxY2VicGJwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM1MTE1NzUsImV4cCI6MjA5OTA4NzU3NX0.VWj0cRNJZkhv98MzpYbxjQmvgcJ38Iik-HOzVOKaRCk';

function findDataFile() {
  const arg = process.argv[2];
  if (arg) return arg;
  const candidates = fs.readdirSync(process.cwd())
    .filter(f => /^clasificacion_.*\.json$/i.test(f))
    .sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs);
  return candidates[0] || null;
}

(async () => {
  const file = findDataFile();
  if (!file) {
    console.error('❌ No encontré ningún archivo de datos.');
    console.error('   Exporta primero desde la app (Ajustes → Guardar copia JSON)');
    console.error('   y déjalo en esta carpeta, o indícalo:  node seed_supabase.js archivo.json');
    process.exit(1);
  }

  console.log('📂 Leyendo', path.resolve(file));
  let data;
  try {
    data = JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (e) {
    console.error('❌ El archivo no es un JSON válido:', e.message);
    process.exit(1);
  }

  if (!data || !Array.isArray(data.children) || !Array.isArray(data.tasks) || !Array.isArray(data.entries)) {
    console.error('❌ El JSON no tiene la forma esperada { children, tasks, entries }.');
    process.exit(1);
  }
  console.log(`   ${data.children.length} hijos · ${data.tasks.length} tareas · ${data.entries.length} movimientos`);

  console.log('☁️  Subiendo a Supabase…');
  const res = await fetch(`${SUPABASE_URL}/rest/v1/estado`, {
    method: 'POST',
    headers: {
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': 'resolution=merge-duplicates,return=representation'
    },
    body: JSON.stringify({ id: 1, data, updated_at: new Date().toISOString() })
  });

  if (!res.ok) {
    const txt = await res.text();
    console.error(`❌ Error ${res.status}:`, txt);
    console.error('   Comprueba que ejecutaste supabase_setup.sql y que la URL/clave son correctas.');
    process.exit(1);
  }

  console.log('✅ Listo. Tus datos están ahora en Supabase (tabla "estado", fila id = 1).');
  console.log('   Abre la app en cualquier dispositivo y los verás.');
})();
