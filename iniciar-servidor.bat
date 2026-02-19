@echo off
REM Script para iniciar el servidor web del Instituto Médico Marinelli
REM Presiona Ctrl+C para detener el servidor

echo.
echo =========================================
echo Instituto Médico Marinelli - Servidor Web
echo =========================================
echo.
echo Iniciando servidor en puerto 5173...
echo.

REM Cambiar al directorio del proyecto
cd /d "%~dp0"

REM Iniciar servidor con Python (si está disponible)
python -m http.server 5173

REM Si Python no está disponible, intenta con Node.js
if %errorlevel% neq 0 (
    echo Python no encontrado. Intentando con Node.js http-server...
    npx http-server . -p 5173
)

pause
