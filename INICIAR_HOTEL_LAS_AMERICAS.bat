@echo off
title HOTEL LAS AMERICAS - Sistema de Recepcion y Puente Automatico Booking.com (ID 7742084)
cd /d "%~dp0"
echo ============================================================================
echo   HOTEL LAS AMERICAS - INICIANDO PUENTE EN TIEMPO REAL BOOKING.COM (#7742084)
echo ============================================================================
start "" "http://localhost:3847"
node server_booking_bridge.js
pause
