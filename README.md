# 🏆 Clasificación de los peques

App local para dar puntos a tus hijos según las tareas que hacen cada día, ver el ranking y enseñárselo. Al final del verano, según los puntos totales, decides la actividad.

Hecha con **Ionic** (componentes web) para que hoy funcione como web y, cuando quieras, se pueda empaquetar como **app móvil** (Android/iOS) sin reescribir nada.

## Cómo usarla ahora (modo web)

Abre `www/index.html` con **Chrome o Edge** (doble clic). Necesita conexión a internet la primera vez para cargar Ionic.

Si quieres que funcione más fluido o sin depender del doble clic, arranca un servidor local (opcional, requiere Node):

```
npm run serve
```

y abre la dirección que te indique (normalmente http://localhost:3000).

## Cómo se usa

1. **⚙️ Ajustes** → añade tus hijos y las tareas con sus puntos (los puntos pueden ser negativos para penalizaciones).
2. **➕ Puntos de hoy** → pulsa las tareas que ha hecho cada uno. También hay "ajuste manual" y "deshacer".
3. **🏅 Ranking** → total de puntos y medallas 🥇🥈🥉. Esta es la pantalla para enseñarles cada día.
4. **📜 Historial** → todos los movimientos, con opción de borrar alguno.
5. Con el botón **📅** de arriba puedes registrar puntos de otro día.

## Los datos ("base de datos")

Los datos se guardan automáticamente en el propio dispositivo (almacenamiento del navegador). No hace falta base de datos.

Para tener una copia segura: **⚙️ Ajustes → Guardar copia (JSON)**. Ese archivo `.json` es tu base de datos; puedes volver a cargarlo con **Cargar copia (JSON)** (útil también para pasarlo a otro dispositivo).

> Consejo: haz una copia JSON de vez en cuando, sobre todo antes de limpiar el navegador.

## Convertirla en app móvil más adelante (Capacitor)

El proyecto ya está preparado. Con Node instalado:

```
npm install @capacitor/core @capacitor/cli
npx cap init            # ya hay capacitor.config.json
npm run cap:add:android # o cap:add:ios (Mac)
npx cap open android    # abre Android Studio para compilar el APK
```

Capacitor empaqueta la carpeta `www` dentro de la app nativa. En el móvil ya no hay problema de CORS, así que puedes incluso servir Ionic localmente si quieres que funcione sin internet.

## Estructura

```
clasificacion/
├─ www/
│  └─ index.html        ← toda la app (interfaz + lógica)
├─ package.json
├─ capacitor.config.json
└─ README.md
```
