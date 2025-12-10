@echo off
echo ========================================
echo    AI Browser - Build Executavel
echo ========================================
echo.

REM Verificar se Node.js está instalado
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERRO] Node.js nao encontrado!
    echo Por favor, instale o Node.js: https://nodejs.org/
    pause
    exit /b 1
)

REM Verificar se as dependências estão instaladas
if not exist "node_modules\" (
    echo [INFO] Instalando dependencias...
    call npm install
    if %errorlevel% neq 0 (
        echo [ERRO] Falha ao instalar dependencias!
        pause
        exit /b 1
    )
)

echo [INFO] Criando executavel para Windows...
echo [INFO] Isso pode levar alguns minutos...
echo.

call npm run build:win

if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo    Build concluido com sucesso!
    echo ========================================
    echo.
    echo O instalador foi criado em: dist\
    echo.
    explorer dist
) else (
    echo.
    echo [ERRO] Falha ao criar executavel!
    echo Verifique os logs acima para mais detalhes.
)

pause
