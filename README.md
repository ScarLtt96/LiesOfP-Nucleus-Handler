# Lies of P — Nucleus Co-op Handler (para Lop-Coop v2.0.0-beta)

Handler local de **Nucleus Co-op** para jugar **Lies of P** en pantalla dividida o doble monitor utilizando el mod **Lop-Coop v2.0.0-beta**.

> **Aviso de derechos y privacidad:** Este paquete **no incluye** archivos, DLLs ni binarios de *Lop-Coop* (ni ejecutables `.exe` precompilados). Todos los créditos por el mod cooperativo corresponden a su autor original. **No compartas tus archivos `config.json` de `LOPMP`** porque contienen identificadores personales de sesión.

---

## Capturas / Screenshots

| Modo ventana + Administrador de tareas / Windowed + Task Manager | Dos instancias en modo ventana / Dual windowed instances |
| :---: | :---: |
| ![Modo ventana con Administrador de tareas](assets/windowed-dual-taskmanager.png) | ![Dos instancias en modo ventana](assets/windowed-dual-overview.png) |

| Pantalla dividida sin bordes (1) / Borderless split-screen (1) | Pantalla dividida sin bordes (2) / Borderless split-screen (2) |
| :---: | :---: |
| ![Pantalla dividida sin bordes 1](assets/splitscreen-borderless-01.png) | ![Pantalla dividida sin bordes 2](assets/splitscreen-borderless-02.png) |

> *Nota / Note:* En un solo monitor dividido a la mitad sin bordes, la proporción angosta recorta ligeramente parte del HUD, pero ambos personajes y controles responden con normalidad. *(On a single borderless half-split monitor, the narrow aspect ratio slightly crops part of the HUD, though both players and controllers work normally.)*

---

## Entorno probado

- **Lies of P:** `1.14.0.0` (copia original de Steam)
- **Mod:** `Lop-Coop v2.0.0-beta` (modo `legacy-ip`, `127.0.0.1`, UDP `8080` / TCP `8082`)
- **Nucleus Co-op:** `2.4.2`
- **Sistema:** Windows 11 con doble monitor (`1920x1080` al `125%` y `1440x900` al `100%`)
- **Equipo de prueba (referencia, no requisitos mínimos):** AMD Ryzen 7 9700X, AMD Radeon RX 7800 XT, 48 GB DDR5 (6000 MT/s CL30), SSD NVMe `Corsair MP600 Pro LPX 1 TB`
- **Mandos:** Dos mandos XInput separados vía **XInputPlus** (`Game.Hook.XInputEnabled = true`, `Game.XInputPlusDll = ["xinput1_3.dll", "xinput1_4.dll", "xinput9_1_0.dll"]`, `Game.ProtoInput.XinputHook = false`) — validado con un mando de PS3 por Bluetooth nativo y un mando de PS2 virtualizado con `XOutput`

## Qué incluye este paquete

- `Lies of P.js` — Handler de Nucleus Co-op (lee tus rutas desde `lop_paths.ini`).
- `Lies of P/LopCoopLauncher.cs` — Lanzador C# sin consola (`winexe`) que inicia `LOPCoopServer.exe` oculto en el host (verificando UDP `8080`), aísla `APPDATA`, lanza `LOP-Win64-Shipping.exe`, inyecta `LOPCoop.dll` y escribe `LopCoopLauncher.log`.
- `Lies of P/LopFocusPulse.cs` — Monitor C# sin consola (`winexe`) que envía un pulso único `WM_ACTIVATE` al cambiar de foco (ayuda a evitar crucetas trabadas) y se cierra solo unos segundos después de cerrar ambas instancias.
- `Lies of P/compilar_ayudantes.ps1` — Compila ambos `.cs` con `csc.exe` incluido en Windows (.NET Framework 4.x).
- `Lies of P/lop_paths.example.ini` — Plantilla editable de rutas.

## Instalación paso a paso

1. **Requisitos previos:** Tener instalados *Lies of P*, **Nucleus Co-op** y **dos instalaciones independientes** de *Lop-Coop v2.0.0-beta* ya configuradas en `legacy-ip` (`127.0.0.1:8080`, P1 con `isHost: true` y P2 con `isHost: false` y `APPDATA` aislado).
2. **Copiar archivos:** Copiá `Lies of P.js` y la carpeta `Lies of P\` dentro de `C:\NucleusCo-op\handlers\`.
3. **Configurar rutas:** Duplicá `handlers\Lies of P\lop_paths.example.ini` como `lop_paths.ini` y completá `P1_ModDir` y `P2_ModDir` (y opcionalmente `P1_AppData`, `P2_AppData` y las rutas de `SaveGames`).
4. **Compilar ayudantes:** Abrí PowerShell dentro de `C:\NucleusCo-op\handlers\Lies of P\` y ejecutá `.\compilar_ayudantes.ps1`. Se generan `LopCoopLauncher.exe` y `LopFocusPulse.exe` sin consola.
5. **Agregar y lanzar:**
   - **Cerrá Steam por completo** antes de iniciar (clic derecho en el ícono junto al reloj → *Salir de Steam*). Aunque desactives Steam Input por juego, con Goldberg en segundo plano Steam puede aplicar el perfil de escritorio o interferir con el foco.
   - Si mezclás un mando nativo con uno emulado en `XOutput`, activá en `XOutput` **únicamente** el mando emulado para no duplicar slots XInput.
   - Abrí `NucleusCoop.exe` como administrador → `Search Games` → seleccioná `LiesofP\Binaries\Win64\LOP-Win64-Shipping.exe`, asigná ambos mandos manualmente y pulsá **PLAY**. *(Opcional: podés poner una portada JPEG propia en `C:\NucleusCo-op\gui\covers\LIESOFP.jpeg`.)*

## Orden recomendado al entrar y salir

- **Al iniciar:** Esperá hasta el cartel final **`Handler profile saved` / `Setup finished`** y dejá pasar unos **10 segundos extra** antes de tocar ventanas o botones. Primero entrá a **Play Coop** en **P1 (host)**, esperá el estado conectado y recién después en **P2**.
- **Navegadores u otras ventanas:** Como `NotTopMost = true` está activo, ventanas abiertas como el navegador pueden quedar por encima hasta que las minimices o cambies con `Alt + Tab`; en partida activa ambos mandos responden en simultáneo al alternar clic entre los dos monitores.
- **Reconexión de mandos:** Si un mando inalámbrico se apaga por inactividad (por ejemplo Bluetooth), encenderlo de nuevo suele retomar el mismo slot XInput sin necesidad de cerrar las instancias.
- **Al cerrar:** Salí primero de **P2**, después de **P1** y cerrá Nucleus Co-op. (`LopFocusPulse.exe` y `LOPCoopServer.exe` se cierran solos.)

## Decisiones técnicas clave

- **Separación de mandos con `XInputPlus`:** En Unreal Engine 4, *Lies of P* carga `XINPUT1_3.dll`. Usar `Game.Hook.XInputEnabled = true`, `Game.Hook.CustomDllEnabled = false`, `Game.XInputPlusDll = ["xinput1_3.dll", "xinput1_4.dll", "xinput9_1_0.dll"]` y `Game.ProtoInput.XinputHook = false` coloca el proxy por instancia en `LiesofP\Binaries\Win64\` y aísla cada mando de forma mucho más estable que `ProtoInput.XinputHook`.
- **`FocusLoop_WM_ACTIVATE = false` + `LopFocusPulse.exe`:** El bucle continuo de `WM_ACTIVATE` trababa las crucetas en menús; el pulso único al cambiar de foco mantiene ambas instancias activas y las crucetas libres en partida (`WindowActivateFilter = true` y `FocusLoop_WM_ACTIVATEAPP = true`).
- **`Game.NotTopMost = true`:** Evita que las ventanas queden fijadas siempre encima y permite usar `Alt + Tab` normalmente.
- **`Game.ProtoInput.SetWindowPosHook = true`:** Evita que Unreal Engine recorte resoluciones 16:10 (como `1440x900`) a `1366x768`.
- **Escalado de pantalla:** Funciona en partida con el monitor principal al `125%` y el secundario al `100%` (la barra de tareas puede asomar atrás con `NotTopMost = true`).
- **`Game.LockInputToggleKey = 0x91` (Scroll Lock):** Evita conflictos con teclas `End` (`0x23`) / `Home` (`0x24`).
- **Tiempos calibrados:** `PauseBetweenContextAndLaunch = 3`, `PauseBetweenProcessGrab = 18` y `PauseBetweenStarts = 20`. Si en un disco más lento Nucleus agarra `LopCoopLauncher.exe` en lugar del juego, subí `PauseBetweenProcessGrab` a `20–24`.

## Particularidades conocidas

- **Botón `Play Coop`:** En ambas instancias de *Lop-Coop v2.0.0-beta* requiere un primer clic de mouse para confirmar (el resto de los menús y la partida responden normalmente al mando).
- **Overlay de `F1`:** Aparece en ambas pantallas al iniciar; solo hace falta pulsar `F1` en cada ventana para ocultarlo (los ajustes de sesión se gestionan desde P1).
- **Aviso `LowLevelFatalError ... FMallocBinned2` al cerrar:** Al salir del juego puede aparecer un cuadro de error (`canary == 0x64 != 0xe3`) típico de la descarga de DLLs inyectadas en Unreal Engine 4. No afecta las partidas si cerrás después de guardar, aunque suele provocar el aviso de *"cierre incorrecto"* en el siguiente arranque.
- **Menú principal vs. partida:** Si al inicio una ventana queda sin tomar un botón tras cambiar a otra app, un clic dentro de esa instancia la reactiva. Evitá pulsar `Ctrl + H` repetidamente (`Game windows unfocused` quita el foco de los juegos).

## Pendiente para futuras versiones

- **v1.1.0 (planificado):** Soporte opcional para **1 teclado/mouse + 1 mando** (la versión actual `v1.0.0` está validada únicamente para 2 mandos XInput).

---

## English Summary

Open-source **Nucleus Co-op** handler for a legitimate Steam copy of *Lies of P* (`1.14.0.0`) using **Lop-Coop v2.0.0-beta** (*mod files NOT included; full credit to the original Lop-Coop author*).

- **Tested on (reference rig):** Ryzen 7 9700X, RX 7800 XT, 48 GB DDR5 (6000 MT/s), NVMe SSD, Windows 11, dual monitors (`1920x1080` at `125%` + `1440x900` at `100%`), PS3 Bluetooth + PS2 via `XOutput`. Currently supports **2 XInput controllers** (1 KB/M + 1 controller planned for `v1.1.0`).

- No PowerShell windows or precompiled `.exe` files are shipped: `compilar_ayudantes.ps1` builds both console-free (`winexe`) C# helpers (`LopCoopLauncher.cs` and `LopFocusPulse.cs`) using built-in `csc.exe`.
- All local paths are configured through `handlers/Lies of P/lop_paths.ini` (copied from `lop_paths.example.ini`).
- Uses **XInputPlus** (`Game.Hook.XInputEnabled = true`, `Game.Hook.CustomDllEnabled = false`, `Game.XInputPlusDll = ["xinput1_3.dll", "xinput1_4.dll", "xinput9_1_0.dll"]`, `Game.ProtoInput.XinputHook = false`) to isolate each controller per instance via `LiesofP\Binaries\Win64\`.
- Pairs `FocusLoop_WM_ACTIVATE = false` (`WindowActivateFilter = true`, `FocusLoop_WM_ACTIVATEAPP = true`) with a single-pulse `WM_ACTIVATE` watcher (keeps D-pads working), `Game.NotTopMost = true` (clean `Alt + Tab`), `SetWindowPosHook = true` (proper 16:10 fill), `125%` DPI compatibility in gameplay, timings `3 / 18 / 20`, UDP `8080` host readiness check, and `Scroll Lock (0x91)` as `LockInputToggleKey`.
- Tips & known quirks: close Steam completely before launching (even with per-game Steam Input disabled); wait ~10 s after `Handler profile saved` / `Setup finished`; `Play Coop` needs an initial mouse click per instance; the `F1` overlay shows on both screens at launch; and an `FMallocBinned2` crash dialog can appear on exit (harmless after saving, may trigger a "did not close properly" notice next launch).
