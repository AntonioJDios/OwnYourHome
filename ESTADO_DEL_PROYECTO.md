# 📍 Estado del proyecto — Clasificación de los peques

Resumen de por dónde vamos, para retomarlo en Visual Studio.

## Qué es

App para dar puntos a los hijos por sus tareas diarias, ver el ranking y el
total de la familia. Hecha con **Ionic** (componentes web por CDN) en un único
`www/index.html`. Datos en **Supabase** (nube compartida) con copia local de
seguridad. Preparada para **Capacitor** (app móvil) y para desplegar en **Vercel**.

## ✅ Hecho

- App completa en `www/index.html`:
  - Pestañas: Ranking, Puntos de hoy, Historial, Ajustes.
  - Hijos y tareas totalmente editables (puntos positivos o negativos).
  - Selector de fecha al registrar puntos; lo ya dado ese día aparece marcado.
  - Historial agrupado por día y ordenado por niño.
  - Tarjeta con el TOTAL de la familia en el Ranking.
  - Export / Import de copia JSON.
- Integración con **Supabase** (carga, guardado y tiempo real) con fallback local.
  - URL y clave anon ya puestas en el `index.html`.
- `supabase_setup.sql` **ejecutado** en Supabase → tabla `estado` creada.
- `seed_supabase.js` para subir un JSON local a la nube.
- `vercel.json` (sirve la carpeta `www`), `.gitignore`, `capacitor.config.json`, `package.json`.

## ⏳ Pendiente

1. **Subir a GitHub** el repo `https://github.com/AntonioJDios/OwnYourHome`
   (desde tu equipo; aquí la red está bloqueada). Ver `comandos.cmd` opción 4.
2. **Desplegar en Vercel**: importar el repo, Framework = Other, Root Directory = `www`.
3. (Opcional) **Migrar datos locales** a Supabase con `seed_supabase.js` si ya
   habías metido puntos en la app.
4. (Opcional) Regenerar claves de Supabase si las que circularon fueran reales.

## 🗂️ Estructura

```
clasificacion/
├─ www/
│  └─ index.html          ← toda la app (interfaz + lógica + Supabase)
├─ supabase_setup.sql     ← crea la tabla en Supabase (ya ejecutado)
├─ seed_supabase.js       ← sube un JSON local a la nube
├─ vercel.json            ← config de despliegue (sirve www)
├─ package.json
├─ capacitor.config.json
├─ .gitignore
├─ comandos.cmd           ← atajos (abrir app, servidor, seed, git)
├─ ESTADO_DEL_PROYECTO.md ← este archivo
└─ README.md
```

## ▶️ Cómo probar la app ya

- Doble clic en `www/index.html` (o usa `comandos.cmd` → opción 1/2).
- En ⚙️ Ajustes debe verse **☁️ Conectado a la nube** si Supabase responde.

## 🔑 Configuración de Supabase (en `www/index.html`, arriba del `<script>`)

```js
const SUPABASE_URL = 'https://ouvnsnfldwnyqqcebpbp.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiI...';
```

## 📝 Ideas para más adelante

- Botón "Migrar mis datos locales a la nube" dentro de la app.
- Meta de puntos de fin de verano con barra de progreso.
- Login o clave de familia para proteger el acceso.
- Empaquetar como app Android/iOS con Capacitor.
