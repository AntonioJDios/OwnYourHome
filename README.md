# 🏆 Clasificación de los peques

App para dar puntos a tus hijos según las tareas que hacen cada día, ver el ranking y enseñárselo. Al final del verano, según los puntos **totales de la familia**, decidís la actividad.

Hecha con **Ionic** (componentes web) para que funcione como web y, cuando quieras, se pueda empaquetar como **app móvil** (Android/iOS) con Capacitor. Los datos se guardan en **Supabase** (nube compartida) con copia local de seguridad.

## Cómo se usa

1. **⚙️ Ajustes** → añade tus hijos y las tareas con sus puntos (los puntos pueden ser negativos para penalizaciones). Arriba verás si está en modo nube (compartido) o local.
2. **➕ Puntos de hoy** → elige la fecha y pulsa las tareas que ha hecho cada uno. Lo ya registrado ese día aparece marcado. También hay "ajuste manual" y "deshacer".
3. **🏅 Ranking** → total de la familia arriba y ranking individual con medallas 🥇🥈🥉. Esta es la pantalla para enseñarles cada día.
4. **📜 Historial** → movimientos agrupados por día y ordenados por niño.

## Datos: Supabase (compartido entre dispositivos)

Sin configurar Supabase, la app funciona en **modo local** (cada dispositivo guarda sus propios datos). Para que los puntos sean **los mismos en el móvil, la tablet y el PC**, configura Supabase:

1. Crea un proyecto gratis en https://supabase.com
2. Ve a **SQL Editor → New query**, pega el contenido de `supabase_setup.sql` y pulsa **Run**. Esto crea la tabla `estado` y sus permisos.
3. Ve a **Settings → API** y copia:
   - **Project URL** (algo como `https://xxxx.supabase.co`)
   - **anon public** key
4. Abre `www/index.html` y pega esos dos valores al principio del `<script>`:

   ```js
   const SUPABASE_URL = 'https://xxxx.supabase.co';
   const SUPABASE_ANON_KEY = 'ey....';
   ```

5. Recarga la app. En ⚙️ Ajustes debe aparecer **☁️ Conectado a la nube**.

Los cambios se guardan en la nube y, gracias a *Realtime*, aparecen al instante en los demás dispositivos.

> **Nota de seguridad:** la clave `anon` es pública (va dentro de la web). Con las políticas del script, cualquiera que conozca tu URL de la app podría leer/escribir los datos. Para uso familiar es suficiente. Si quisieras protegerlo más, se puede añadir un login de Supabase o una clave de familia.

## Desplegar en Vercel

La app es un sitio estático (`www/index.html`).

**Desde GitHub (recomendado):** importa el repo en vercel.com → **Add New → Project**, pon **Framework Preset = Other** y **Root Directory = `www`**, deja Build/Output vacíos y **Deploy**. Cada `git push` la actualiza sola.

**Con Vercel CLI:**

```
npm i -g vercel
cd www
vercel        # y luego  vercel --prod
```

> La app carga Ionic y Supabase desde un CDN, así que necesita conexión a internet.

## Convertirla en app móvil (Capacitor)

```
npm install @capacitor/core @capacitor/cli
npx cap init            # ya hay capacitor.config.json
npm run cap:add:android # o cap:add:ios (Mac)
npx cap open android
```

## Estructura

```
clasificacion/
├─ www/
│  └─ index.html          ← toda la app (interfaz + lógica + Supabase)
├─ supabase_setup.sql     ← script para crear la base de datos
├─ package.json
├─ capacitor.config.json
├─ .gitignore
└─ README.md
```
