@echo off
setlocal
cd /d "%~dp0"
chcp 65001 >nul
title Clasificacion de los peques - Comandos

:menu
cls
echo ============================================================
echo   CLASIFICACION DE LOS PEQUES  -  por donde vamos
echo ============================================================
echo.
echo   Carpeta: %cd%
echo.
echo   La app esta en  www\index.html  (Ionic + Supabase).
echo   Supabase ya configurado y tabla creada.
echo   Pendiente: subir a GitHub y desplegar en Vercel.
echo.
echo ------------------------------------------------------------
echo   1. Abrir la app en el navegador
echo   2. Servidor local (npx serve www)  [necesita Node]
echo   3. Subir datos locales a Supabase  (node seed_supabase.js)
echo   4. Subir el proyecto a GitHub
echo   5. Desplegar en Vercel (Vercel CLI)
echo   6. Ver el resumen del proyecto (ESTADO_DEL_PROYECTO.md)
echo   0. Salir
echo ------------------------------------------------------------
echo.
set /p op="Elige una opcion y pulsa Enter: "

if "%op%"=="1" goto abrir
if "%op%"=="2" goto servir
if "%op%"=="3" goto seed
if "%op%"=="4" goto github
if "%op%"=="5" goto vercel
if "%op%"=="6" goto estado
if "%op%"=="0" goto fin
goto menu

:abrir
echo Abriendo www\index.html ...
start "" "www\index.html"
pause
goto menu

:servir
echo Iniciando servidor local. Cierra esta ventana (Ctrl+C) para parar.
echo Abre la URL que aparezca (normalmente http://localhost:3000)
npx --yes serve www
pause
goto menu

:seed
echo Subiendo el JSON local mas reciente a Supabase...
echo (Antes exporta desde la app: Ajustes -^> Guardar copia JSON, y dejalo en esta carpeta)
node seed_supabase.js
pause
goto menu

:github
echo ============================================================
echo   Subir a GitHub (repo OwnYourHome)
echo ============================================================
echo Se ejecutaran estos comandos. Necesitas git instalado y
echo un token de acceso de GitHub como contrasena.
echo.
pause
git init
git add .
git commit -m "App Clasificacion de los peques (Ionic + Supabase)"
git branch -M main
git remote add origin https://github.com/AntonioJDios/OwnYourHome.git 2>nul || git remote set-url origin https://github.com/AntonioJDios/OwnYourHome.git
git push -u origin main
echo.
echo Si el push fue rechazado porque el repo ya tenia archivos, ejecuta:
echo   git pull origin main --allow-unrelated-histories
echo   git push -u origin main
pause
goto menu

:vercel
echo Desplegando con Vercel CLI (te pedira login la primera vez)...
npm i -g vercel
cd www
vercel
cd ..
echo Para publicar en produccion:  cd www ^&^& vercel --prod
pause
goto menu

:estado
if exist ESTADO_DEL_PROYECTO.md (
  start "" "ESTADO_DEL_PROYECTO.md"
) else (
  echo No se encontro ESTADO_DEL_PROYECTO.md
)
pause
goto menu

:fin
endlocal
exit /b 0
