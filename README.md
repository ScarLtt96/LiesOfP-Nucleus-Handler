# Lies of P — Nucleus Co-op Handler (para Lop-Coop v2.0.0-beta)

**[English Guide & Quick Start](#english-guide--quick-start)** | **[Guía en Español](#instalación-paso-a-paso)**

Handler local de **Nucleus Co-op** para jugar **Lies of P** en pantalla dividida o doble monitor utilizando el mod **Lop-Coop v2.0.0-beta**.

> **Aviso de derechos y privacidad:** Este paquete **no incluye** archivos, DLLs ni binarios de *Lop-Coop* (ni ejecutables `.exe` precompilados). Todos los créditos por el mod cooperativo corresponden a sus autores originales. **No compartas tus archivos `config.json` de `LOPMP`** porque contienen identificadores personales de sesión.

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

1. **Requisitos previos:** Tener instalados *Lies of P*, **Nucleus Co-op** y **dos instalaciones independientes** de *Lop-Coop v2.0.0-beta* ya configuradas en `legacy-ip` (`127.0.0.1:8080`) dentro de cada `LOPMP\config.json` (P1 con `isHost: true`, y P2 con `isHost: false` y `APPDATA` aislado).
2. **Descargar el paquete:** Bajá `LiesOfP-Nucleus-Handler-Public.zip` desde la sección **Releases → `v1.0.0`** (a la derecha de este repositorio; no hace falta usar *Code → Download ZIP*).
3. **Copiar archivos:** Copiá `Lies of P.js` y la carpeta `Lies of P\` dentro de `C:\NucleusCo-op\handlers\`.
4. **Configurar rutas:** Duplicá `handlers\Lies of P\lop_paths.example.ini` como `lop_paths.ini` y completá `P1_ModDir` y `P2_ModDir` (y opcionalmente `P1_AppData`, `P2_AppData` y las rutas de `SaveGames`).
5. **Compilar ayudantes:** Abrí PowerShell dentro de `C:\NucleusCo-op\handlers\Lies of P\` y ejecutá:
   ```powershell
   .\compilar_ayudantes.ps1
   ```
   Se generan `LopCoopLauncher.exe` y `LopFocusPulse.exe` sin consola. *(Si Windows bloquea la ejecución de scripts en PowerShell, ejecutá `powershell -ExecutionPolicy Bypass -File .\compilar_ayudantes.ps1`. Si tu antivirus marca los `.exe` recién compilados, suele ser un falso positivo por la inyección local de `LOPCoop.dll`.)*
6. **Agregar y lanzar:**
   - **Cerrá Steam por completo** antes de iniciar (clic derecho en el ícono junto al reloj → *Salir de Steam*). Aunque desactives Steam Input por juego, con Goldberg en segundo plano Steam puede aplicar el perfil de escritorio o interferir con el foco.
   - Si mezclás un mando nativo con uno emulado en `XOutput`, activá en `XOutput` **únicamente** el mando emulado para no duplicar slots XInput.
   - Abrí `NucleusCoop.exe` como administrador → `Search Games` → seleccioná `LiesofP\Binaries\Win64\LOP-Win64-Shipping.exe`, asigná ambos mandos manualmente y pulsá **PLAY**. *(Opcional: podés poner una portada JPEG propia en `C:\NucleusCo-op\gui\covers\LIESOFP.jpeg`.)*
   - Para pantalla dividida en **un solo monitor**: antes de arrastrar el mando 2, dejá ambos mandos arriba, hacé clic en el cuadradito de la esquina del monitor vacío para cambiar al diseño dividido vertical u horizontal y recién ahí soltá un mando en cada mitad.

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
- **Soporte:** Si encontrás algún error o bug, abrí un **Issue** en este repositorio.

---

## English Guide & Quick Start

Unofficial open-source **Nucleus Co-op** handler for a legitimate Steam copy of **Lies of P (`1.14.0.0`)** using **Lop-Coop `v2.0.0-beta`** (dual monitors or single-monitor borderless split-screen).

> **Rights & Privacy:** Mod files (`LOPCoop.dll`, `LOPCoopServer.exe`) and precompiled `.exe` helpers are **NOT included**. Download *Lop-Coop* strictly from its official channels. Full credit for the co-op mod goes to its original developers. **Never share your `LOPMP/config.json` files**, as they contain personal session identifiers.

### Step-by-step installation

1. **Prerequisites:** Install *Lies of P* (Steam `1.14.0.0`), **Nucleus Co-op `2.4.2`**, and **two separate `Lop-Coop v2.0.0-beta` setups** configured for `legacy-ip` (`127.0.0.1`, UDP `8080` / TCP `8082`) in each `LOPMP/config.json` — **P1** with `isHost: true`, **P2** with `isHost: false` and isolated `APPDATA`.
2. **Download the handler:** Grab `LiesOfP-Nucleus-Handler-Public.zip` from **Releases → `v1.0.0`** on the right sidebar (avoid using *Code → Download ZIP*).
3. **Copy files:** Place `Lies of P.js` and the `Lies of P\` folder inside `C:\NucleusCo-op\handlers\`.
4. **Configure local paths:** Duplicate `handlers\Lies of P\lop_paths.example.ini` as `lop_paths.ini`, then fill in `P1_ModDir` and `P2_ModDir` (plus optional `P1_AppData`, `P2_AppData`, and `SaveGames` paths).
5. **Compile the console-free helpers:** Open PowerShell inside `C:\NucleusCo-op\handlers\Lies of P\` and run:
   ```powershell
   .\compilar_ayudantes.ps1
   ```
   This builds console-free `winexe` binaries `LopCoopLauncher.exe` and `LopFocusPulse.exe` using Windows' built-in .NET Framework 4.x `csc.exe`. *(If Windows blocks scripts, run `powershell -ExecutionPolicy Bypass -File .\compilar_ayudantes.ps1` instead. If your antivirus flags the freshly compiled `.exe` files, it is typically a false positive caused by local `LOPCoop.dll` injection.)*
6. **Add and launch:**
   - **Close Steam completely** first (system tray icon → Exit Steam). Even with per-game Steam Input disabled, Steam in the background can apply desktop layouts or interfere with focus.
   - If mixing a native XInput controller with an emulated one in **XOutput**, enable **only** the emulated controller in XOutput to avoid duplicate slots.
   - Open `NucleusCoop.exe` **as Administrator** → **Search Games** → pick `LiesofP\Binaries\Win64\LOP-Win64-Shipping.exe`, assign both controllers manually, and click **PLAY**. *(Optional: put a custom JPEG cover at `C:\NucleusCo-op\gui\covers\LIESOFP.jpeg`.)*
   - For **single-monitor split-screen**, leave both controllers at the top first, click the small corner square on the target monitor to switch to a vertical or horizontal split layout, then drop P1 and P2 into each half and click **PLAY**.
   - Wait **~10 s** after `Handler profile saved` / `Setup finished`. Click **Play Coop** in **P1** (host) first, wait for connected status, then click **Play Coop** in **P2**. Press `F1` on each screen to hide the mod overlay.
   - **Exit order:** Close **P2** first, then **P1**, then Nucleus Co-op (`LopFocusPulse.exe` and `LOPCoopServer.exe` terminate automatically).

### Tested environment & technical summary

- **Reference rig (not minimum specs):** AMD Ryzen 7 9700X, AMD Radeon RX 7800 XT, 48 GB DDR5 (6000 MT/s CL30), NVMe SSD (`Corsair MP600 Pro LPX 1 TB`), Windows 11, dual monitors (`1920x1080` at `125%` + `1440x900` at `100%`).
- **Controllers:** Validated with **2 XInput controllers** (native PS3 Bluetooth + PS2 via `XOutput`). `1 KB/M + 1 controller` is planned for a future `v1.1.0`.
- **Controller isolation (`XInputPlus`):** `Game.Hook.XInputEnabled = true`, `Game.Hook.CustomDllEnabled = false`, `Game.XInputPlusDll = ["xinput1_3.dll", "xinput1_4.dll", "xinput9_1_0.dll"]`, `Game.ProtoInput.XinputHook = false`.
- **Focus & window hooks:** `FocusLoop_WM_ACTIVATE = false` (`WindowActivateFilter = true`, `FocusLoop_WM_ACTIVATEAPP = true`) paired with `LopFocusPulse.exe` (single `WM_ACTIVATE` pulse on focus change so D-pads keep working), `Game.NotTopMost = true` (clean Alt+Tab), `Game.ProtoInput.SetWindowPosHook = true` (proper `16:10` fill), `Game.LockInputToggleKey = 0x91` (Scroll Lock), and timings `PauseBetweenContextAndLaunch = 3`, `PauseBetweenProcessGrab = 18` (`20–24` on slower drives), `PauseBetweenStarts = 20`.
- **Known quirks:** `Play Coop` requires one initial mouse click per instance; a harmless `LowLevelFatalError` / `FMallocBinned2` (`canary == 0x64 != 0xe3`) dialog can appear on exit after saving (may trigger a "did not close properly" notice next launch); avoid spamming `Ctrl + H` (`Game windows unfocused`); single-monitor borderless half-split slightly crops part of the HUD due to the narrow aspect ratio.
- **Support:** Please open a **GitHub Issue** for bug reports.
