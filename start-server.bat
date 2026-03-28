@echo off
REM Start the API server for local Playwright API tests
cd /d "%~dp0my-api"
if not exist node_modules\ (echo Installing dependencies... & npm.cmd install)
echo Starting server on http://localhost:3000 ...
npm.cmd start
