Game.DirSymlinkExclusions = [
  "Engine\\Binaries\\ThirdParty\\Steamworks\\Steamv151\\Win64",
  "LiesofP\\Saved\\Config",
  "LiesofP\\Saved\\Logs",
  "LiesofP\\Saved\\Crashes",
  "LiesofP\\Saved\\SaveGames"
  // Si dejaste alguna carpeta vieja de Lop-Coop dentro de la carpeta del juego, agregala aqui.
];

Game.FileSymlinkExclusions = [
  "steam_api64.dll",
  "steam_appid.txt",
  "LopCoopLauncher.exe",
  "LopFocusPulse.exe",
  "lop_instance.ini",
  "LopCoopLauncher.log",
  "abseil_dll.dll",
  "crashpad_handler.exe",
  "crashpad_wer.dll",
  "crashpad_wer.lib",
  "GameNetworkingSockets.dll",
  "libcrypto-3-x64.dll",
  "libprotobuf-lite.dll",
  "libprotobuf.dll",
  "sentry.dll",
  "XInput1_3.dll",
  "XInput1_4.dll",
  "XInput9_1_0.dll",
  "XInputPlus.ini"
];

Game.NeedsSteamEmulation = false;
Game.HandlerInterval = 100;
Game.SymlinkExe = false;
Game.SymlinkGame = true;
Game.SymlinkFolders = true;
Game.SupportsKeyboard = false;
Game.ExecutableName = "LOP-Win64-Shipping.exe";
Game.ExecutableToLaunch = "LopCoopLauncher.exe";
Game.BinariesFolder = "LiesofP\\Binaries\\Win64";
Game.WorkingFolder = "LiesofP\\Binaries\\Win64";
Game.SteamID = "1627720";
Game.GUID = "LIESOFP";
Game.GameName = "Lies of P";
Game.MaxPlayers = 2;
Game.MaxPlayersOneMonitor = 2;

Game.UseGoldberg = true;
Game.GoldbergExperimental = false;
Game.GoldbergNoWarning = true;
Game.GoldbergWriteSteamIDAndAccount = true;
Game.CreateSteamAppIdByExe = true;
// SteamID64 genericos para aislar los perfiles de Goldberg (podes cambiarlos por los tuyos si queres).
Game.PlayerSteamIDs = ["76561198000000001", "76561198000000002"];
Game.UseHandlerSteamIds = true;

Game.SupportsPositioning = true;
Game.Hook.ForceFocus = false;
Game.Hook.ForceFocusWindowName = "Lies of P";
Game.SetForegroundWindowElsewhere = false;
Game.SetTopMostAtEnd = false;
Game.NotTopMost = true;
Game.Hook.DInputEnabled = false;
Game.Hook.DInputForceDisable = true;
Game.Hook.XInputEnabled = true;
Game.Hook.CustomDllEnabled = false;
Game.Hook.XInputReroute = false;
Game.XInputPlusDll = ["xinput1_3.dll", "xinput1_4.dll", "xinput9_1_0.dll"];

// Margenes calibrados para LopCoopLauncher.exe (~4.5-4.8 s con UDP 8080).
// Si tu disco es lento y Nucleus agarra el lanzador en vez del juego, subi PauseBetweenProcessGrab a 20-24.
Game.PauseBetweenContextAndLaunch = 3;
Game.PauseBetweenProcessGrab = 18;
Game.PauseBetweenStarts = 20;
Game.KillProcessesOnClose = ["LOPCoopServer", "LopFocusPulse", "crashpad_handler"];

// Scroll Lock (0x91) para no chocar con End (0x23) / Home (0x24) en teclados con remapeo de volumen.
Game.LockInputAtStart = false;
Game.LockInputSuspendsExplorer = false;
Game.LockInputToggleKey = 0x91;

Game.Description =
  "Handler local para Lies of P con Lop-Coop v2.0.0-beta (mod NO incluido; todos los creditos al autor original de Lop-Coop). " +
  "Configura tus rutas en handlers\\Lies of P\\lop_paths.ini y compila LopCoopLauncher.cs + LopFocusPulse.cs con compilar_ayudantes.ps1. " +
  "Incluye pulso unico WM_ACTIVATE (crucetas libres), NotTopMost = true (Alt+Tab libre) y SetWindowPosHook = true (resoluciones 16:10). " +
  "LockInput usa Scroll Lock (0x91).";

Game.SupportsMultipleKeyboardsAndMice = false;
Game.ProtoInput.InjectStartup = false;
Game.ProtoInput.InjectRuntime_RemoteLoadMethod = false;
Game.ProtoInput.InjectRuntime_EasyHookMethod = true;
Game.ProtoInput.InjectRuntime_EasyHookStealthMethod = false;
Game.ProtoInput.RegisterRawInputHook = false;
Game.ProtoInput.GetRawInputDataHook = false;
Game.ProtoInput.MessageFilterHook = true;
Game.ProtoInput.GetCursorPosHook = false;
Game.ProtoInput.SetCursorPosHook = false;
Game.ProtoInput.GetKeyStateHook = false;
Game.ProtoInput.GetAsyncKeyStateHook = false;
Game.ProtoInput.GetKeyboardStateHook = false;
Game.ProtoInput.CursorVisibilityHook = false;
Game.ProtoInput.ClipCursorHook = true;
Game.ProtoInput.ClipCursorHookCreatesFakeClip = true;
Game.ProtoInput.FocusHooks = true;
Game.ProtoInput.RenameHandlesHook = false;
Game.ProtoInput.SetWindowPosHook = true;
Game.ProtoInput.SetWindowStyleHook = false;
Game.ProtoInput.DrawFakeCursor = false;
Game.ProtoInput.AutoHideTaskbar = false;

Game.ProtoInput.RawInputFilter = false;
Game.ProtoInput.MouseMoveFilter = false;
Game.ProtoInput.MouseActivateFilter = false;
Game.ProtoInput.WindowActivateFilter = true;
Game.ProtoInput.WindowActvateAppFilter = true;
Game.ProtoInput.MouseWheelFilter = false;
Game.ProtoInput.MouseButtonFilter = false;
Game.ProtoInput.KeyboardButtonFilter = false;

Game.ProtoInput.SendMouseWheelMessages = false;
Game.ProtoInput.SendMouseButtonMessages = false;
Game.ProtoInput.SendMouseMovementMessages = false;
Game.ProtoInput.SendKeyboardButtonMessages = false;
Game.ProtoInput.SendMouseDblClkMessages = false;

Game.ProtoInput.XinputHook = false;
Game.ProtoInput.UseOpenXinput = false;
Game.ProtoInput.UseDinputRedirection = false;
Game.ProtoInput.DinputDeviceHook = false;
Game.ProtoInput.DinputHookAlsoHooksGetDeviceState = false;

// Bucle activo SIN FocusLoop_WM_ACTIVATE (el pulso unico al cambiar de foco lo manda LopFocusPulse.exe)
Game.ProtoInput.EnableFocusMessageLoop = true;
Game.ProtoInput.FocusLoopIntervalMilliseconds = 50;
Game.ProtoInput.FocusLoop_WM_ACTIVATE = false;
Game.ProtoInput.FocusLoop_WM_ACTIVATEAPP = true;
Game.ProtoInput.FocusLoop_WM_NCACTIVATE = true;
Game.ProtoInput.FocusLoop_WM_SETFOCUS = true;
Game.ProtoInput.FocusLoop_WM_MOUSEACTIVATE = false;
Game.ProtoInput.BlockedMessages = [0x0008];

Game.Play = function() {
  function readSimpleIni(path) {
    var map = {};
    if (!System.IO.File.Exists(path)) {
      return map;
    }
    var lines = System.IO.File.ReadAllLines(path);
    for (var i = 0; i < lines.length; i++) {
      var line = (lines[i] + "").replace(/^\s+|\s+$/g, "");
      if (line.length === 0 || line.charAt(0) === "#" || line.charAt(0) === ";" || line.charAt(0) === "[") {
        continue;
      }
      var eq = line.indexOf("=");
      if (eq <= 0) {
        continue;
      }
      var key = line.substring(0, eq).replace(/^\s+|\s+$/g, "").toLowerCase();
      var val = line.substring(eq + 1).replace(/^\s+|\s+$/g, "");
      map[key] = val;
    }
    return map;
  }

  function getIniVal(map, key, fallback) {
    var k = key.toLowerCase();
    if (map.hasOwnProperty(k) && map[k].length > 0) {
      return map[k];
    }
    return fallback;
  }

  var pathsIni = System.IO.Path.Combine(Context.ScriptFolder, "lop_paths.ini");
  if (!System.IO.File.Exists(pathsIni)) {
    throw "Falta handlers\\Lies of P\\lop_paths.ini. Copia lop_paths.example.ini como lop_paths.ini y completa tus rutas.";
  }

  var paths = readSimpleIni(pathsIni);
  var p1ModDir = getIniVal(paths, "P1_ModDir", "");
  var p2ModDir = getIniVal(paths, "P2_ModDir", "");
  if (p1ModDir.length === 0 || p2ModDir.length === 0) {
    throw "Completa P1_ModDir y P2_ModDir dentro de handlers\\Lies of P\\lop_paths.ini.";
  }

  var launcherSrc = System.IO.Path.Combine(Context.ScriptFolder, "LopCoopLauncher.exe");
  var focusSrc = System.IO.Path.Combine(Context.ScriptFolder, "LopFocusPulse.exe");
  if (!System.IO.File.Exists(launcherSrc) || !System.IO.File.Exists(focusSrc)) {
    throw "Faltan LopCoopLauncher.exe o LopFocusPulse.exe en handlers\\Lies of P\\. Ejecuta compilar_ayudantes.ps1 primero.";
  }

  Game.ProtoInput.MultipleProtoControllers = true;
  for (var i = 0; i < PlayerList.Count; i++) {
    var player = PlayerList[i];
    player.ProtoController1 = Context.GamepadId;
    player.ProtoController2 = Context.GamepadId;
    player.ProtoController3 = Context.GamepadId;
    player.ProtoController4 = Context.GamepadId;
    player.ProtoController5 = Context.GamepadId;
  }

  var isHost = Context.PlayerID == 0;
  var instancedRoot = Context.GetFolder(Nucleus.Folder.InstancedGameFolder);
  var instancedBin = System.IO.Path.Combine(instancedRoot, "LiesofP\\Binaries\\Win64");
  System.IO.Directory.CreateDirectory(instancedBin);

  var modDir = isHost ? p1ModDir : p2ModDir;
  if (!System.IO.Directory.Exists(modDir)) {
    throw "No existe la carpeta del mod configurada: " + modDir;
  }

  var defaultAppData = isHost
    ? System.Environment.GetFolderPath(System.Environment.SpecialFolder.ApplicationData)
    : System.IO.Path.Combine(modDir, "P2_AppData");
  var appData = isHost
    ? getIniVal(paths, "P1_AppData", defaultAppData)
    : getIniVal(paths, "P2_AppData", defaultAppData);
  var dllDir = System.IO.Path.Combine(modDir, "dlls");
  var injectDelayMs = getIniVal(paths, "InjectDelayMs", "4000");

  // 1. Copiar ayudantes compilados en la raiz de la instancia
  System.IO.File.Copy(launcherSrc, System.IO.Path.Combine(instancedRoot, "LopCoopLauncher.exe"), true);
  System.IO.File.Copy(focusSrc, System.IO.Path.Combine(instancedRoot, "LopFocusPulse.exe"), true);

  // 2. Copiar dependencias de Lop-Coop (salvo LOPCoop.dll, que se inyecta al arrancar)
  var dllFiles = System.IO.Directory.GetFiles(dllDir);
  for (var f = 0; f < dllFiles.length; f++) {
    var fName = System.IO.Path.GetFileName(dllFiles[f]);
    if (fName.toLowerCase() !== "lopcoop.dll") {
      System.IO.File.Copy(dllFiles[f], System.IO.Path.Combine(instancedBin, fName), true);
    }
  }

  // 3. Configurar GameUserSettings.ini aislado por instancia
  var cfgDir = System.IO.Path.Combine(instancedRoot, "LiesofP\\Saved\\Config\\WindowsNoEditor");
  System.IO.Directory.CreateDirectory(cfgDir);
  var cfgDst = System.IO.Path.Combine(cfgDir, "GameUserSettings.ini");
  var cfgSrc = System.IO.Path.Combine(Context.RootInstallFolder, "LiesofP\\Saved\\Config\\WindowsNoEditor\\GameUserSettings.ini");
  if (!System.IO.File.Exists(cfgDst) && System.IO.File.Exists(cfgSrc)) {
    System.IO.File.Copy(cfgSrc, cfgDst, false);
  }
  if (System.IO.File.Exists(cfgDst)) {
    Context.ModifySaveFile(cfgDst, cfgDst, Nucleus.SaveType.INI, [
      new Nucleus.IniSaveInfo("/Script/ProjectP.LGameUserSettings", "ResolutionSizeX", Context.Width),
      new Nucleus.IniSaveInfo("/Script/ProjectP.LGameUserSettings", "ResolutionSizeY", Context.Height),
      new Nucleus.IniSaveInfo("/Script/ProjectP.LGameUserSettings", "LastUserConfirmedResolutionSizeX", Context.Width),
      new Nucleus.IniSaveInfo("/Script/ProjectP.LGameUserSettings", "LastUserConfirmedResolutionSizeY", Context.Height),
      new Nucleus.IniSaveInfo("/Script/ProjectP.LGameUserSettings", "DesiredScreenWidth", Context.Width),
      new Nucleus.IniSaveInfo("/Script/ProjectP.LGameUserSettings", "DesiredScreenHeight", Context.Height),
      new Nucleus.IniSaveInfo("/Script/ProjectP.LGameUserSettings", "FullscreenMode", "2"),
      new Nucleus.IniSaveInfo("/Script/ProjectP.LGameUserSettings", "LastConfirmedFullscreenMode", "2"),
      new Nucleus.IniSaveInfo("/Script/ProjectP.LGameUserSettings", "PreferredFullscreenMode", "2")
    ]);
  }

  // 4. Copiar SaveGames existentes solo si se configuraron en lop_paths.ini y aun no existen en la instancia
  var saveSrc = isHost
    ? getIniVal(paths, "P1_SaveSource", "")
    : getIniVal(paths, "P2_SaveSource", "");
  var saveFolderId = isHost
    ? getIniVal(paths, "P1_SaveFolderId", "")
    : getIniVal(paths, "P2_SaveFolderId", "");
  if (saveSrc.length > 0 && System.IO.Directory.Exists(saveSrc)) {
    if (saveFolderId.length === 0) {
      saveFolderId = System.IO.Path.GetFileName(saveSrc.replace(/[\\\/]+$/, ""));
    }
    var saveDst = System.IO.Path.Combine(instancedRoot, "LiesofP\\Saved\\SaveGames\\" + saveFolderId);
    System.IO.Directory.CreateDirectory(saveDst);
    var sFiles = System.IO.Directory.GetFiles(saveSrc);
    for (var s = 0; s < sFiles.length; s++) {
      var sName = System.IO.Path.GetFileName(sFiles[s]);
      if (sName.toLowerCase() !== "steam_autocloud.vdf") {
        var target = System.IO.Path.Combine(saveDst, sName);
        if (!System.IO.File.Exists(target)) {
          System.IO.File.Copy(sFiles[s], target, false);
        }
      }
    }
  }

  // 5. Escribir lop_instance.ini para LopCoopLauncher.exe
  var serverExe = System.IO.Path.Combine(p1ModDir, "LOPCoopServer.exe");
  var iniContent =
    "Role=" + (isHost ? "host" : "joiner") + "\r\n" +
    "ModDir=" + modDir + "\r\n" +
    "AppData=" + appData + "\r\n" +
    "DllPath=" + System.IO.Path.Combine(dllDir, "LOPCoop.dll") + "\r\n" +
    "ServerExe=" + serverExe + "\r\n" +
    "FocusPulseExe=" + System.IO.Path.Combine(instancedRoot, "LopFocusPulse.exe") + "\r\n" +
    "GameExe=" + System.IO.Path.Combine(instancedBin, "LOP-Win64-Shipping.exe") + "\r\n" +
    "GameArgs=-windowed -ResX=" + Context.Width + " -ResY=" + Context.Height + "\r\n" +
    "InjectDelayMs=" + injectDelayMs + "\r\n";

  System.IO.File.WriteAllText(
    System.IO.Path.Combine(instancedRoot, "lop_instance.ini"),
    iniContent,
    new System.Text.UTF8Encoding(false)
  );
};