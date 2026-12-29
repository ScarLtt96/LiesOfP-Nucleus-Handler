using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Net;
using System.Net.NetworkInformation;
using System.Runtime.InteropServices;
using System.Text;
using System.Threading;

namespace LopCoopTools
{
    static class LopCoopLauncher
    {
        [DllImport("kernel32.dll", SetLastError = true)]
        private static extern IntPtr OpenProcess(uint a, bool i, int pid);

        [DllImport("kernel32.dll", SetLastError = true)]
        private static extern IntPtr VirtualAllocEx(IntPtr h, IntPtr ad, UIntPtr sz, uint t, uint p);

        [DllImport("kernel32.dll", SetLastError = true)]
        private static extern bool WriteProcessMemory(IntPtr h, IntPtr b, byte[] buf, UIntPtr sz, out UIntPtr w);

        [DllImport("kernel32.dll", SetLastError = true)]
        private static extern IntPtr GetModuleHandle(string n);

        [DllImport("kernel32.dll", SetLastError = true, CharSet = CharSet.Ansi)]
        private static extern IntPtr GetProcAddress(IntPtr m, string p);

        [DllImport("kernel32.dll", SetLastError = true)]
        private static extern IntPtr CreateRemoteThread(IntPtr h, IntPtr ta, UIntPtr ss, IntPtr sa, IntPtr pr, uint f, out uint tid);

        [DllImport("kernel32.dll", SetLastError = true)]
        private static extern uint WaitForSingleObject(IntPtr h, uint ms);

        [DllImport("kernel32.dll", SetLastError = true)]
        private static extern bool GetExitCodeThread(IntPtr h, out uint ec);

        [DllImport("kernel32.dll", SetLastError = true)]
        private static extern bool VirtualFreeEx(IntPtr h, IntPtr ad, UIntPtr sz, uint t);

        [DllImport("kernel32.dll", SetLastError = true)]
        private static extern bool CloseHandle(IntPtr h);

        private static string logPath = "";

        [STAThread]
        static int Main()
        {
            string baseDir = AppDomain.CurrentDomain.BaseDirectory;
            string iniPath = Path.Combine(baseDir, "lop_instance.ini");
            logPath = Path.Combine(baseDir, "LopCoopLauncher.log");

            try
            {
                File.WriteAllText(logPath, "", new UTF8Encoding(false));
                Log("Inicio LopCoopLauncher en: " + baseDir);

                if (!File.Exists(iniPath))
                {
                    Log("ERROR: No existe lop_instance.ini");
                    return 1;
                }

                Dictionary<string, string> cfg = ReadIni(iniPath);
                string role = GetVal(cfg, "Role", "host");
                string modDir = GetVal(cfg, "ModDir", "");
                string appData = GetVal(cfg, "AppData", "");
                string dllPath = GetVal(cfg, "DllPath", "");
                string serverExe = GetVal(cfg, "ServerExe", "");
                string focusExe = GetVal(cfg, "FocusPulseExe", "");
                string gameExe = GetVal(cfg, "GameExe", "");
                string gameArgs = GetVal(cfg, "GameArgs", "-windowed -ResX=1280 -ResY=720");
                int injectDelayMs = 4000;
                int.TryParse(GetVal(cfg, "InjectDelayMs", "4000"), out injectDelayMs);

                Log("Role=" + role + " | ModDir=" + modDir);
                Log("AppData=" + appData);
                Log("GameExe=" + gameExe + " | Args=" + gameArgs);

                if (!Directory.Exists(appData))
                {
                    Directory.CreateDirectory(appData);
                }

                // 1. Iniciar LOPCoopServer.exe sin consola solo en host (si UDP 8080 no escucha todavia)
                if (role == "host" && !string.IsNullOrEmpty(serverExe) && File.Exists(serverExe))
                {
                    if (!IsUdpPortListening(8080))
                    {
                        Log("Iniciando LOPCoopServer.exe sin consola...");
                        ProcessStartInfo srvPsi = new ProcessStartInfo();
                        srvPsi.FileName = serverExe;
                        srvPsi.WorkingDirectory = modDir;
                        srvPsi.UseShellExecute = false;
                        srvPsi.CreateNoWindow = true;
                        Process.Start(srvPsi);

                        bool udpReady = WaitForUdpPort(8080, 5000);
                        Log("UDP 8080 listo: " + udpReady + " | TCP 8082 listo: " + IsTcpPortListening(8082));
                    }
                    else
                    {
                        Log("UDP 8080 ya estaba abierto; no se inicia segundo servidor.");
                    }
                }
                else if (role == "joiner")
                {
                    bool udpReady = WaitForUdpPort(8080, 5000);
                    Log("Joiner verificando UDP 8080 listo: " + udpReady + " | TCP 8082 listo: " + IsTcpPortListening(8082));
                }

                // 2. Iniciar LopFocusPulse.exe (usa Mutex; si ya corre, la segunda copia sale sola)
                if (!string.IsNullOrEmpty(focusExe) && File.Exists(focusExe))
                {
                    ProcessStartInfo fPsi = new ProcessStartInfo();
                    fPsi.FileName = focusExe;
                    fPsi.WorkingDirectory = baseDir;
                    fPsi.UseShellExecute = false;
                    fPsi.CreateNoWindow = true;
                    Process.Start(fPsi);
                    Log("LopFocusPulse.exe lanzado.");
                }

                if (!File.Exists(gameExe))
                {
                    Log("ERROR: No existe GameExe: " + gameExe);
                    return 2;
                }

                // 3. Lanzar LOP-Win64-Shipping.exe con APPDATA y PATH aislados
                string dllDir = Path.GetDirectoryName(dllPath);
                ProcessStartInfo gamePsi = new ProcessStartInfo();
                gamePsi.FileName = gameExe;
                gamePsi.Arguments = gameArgs;
                gamePsi.WorkingDirectory = Path.GetDirectoryName(gameExe);
                gamePsi.UseShellExecute = false;
                gamePsi.EnvironmentVariables["APPDATA"] = appData;
                string existingPath = Environment.GetEnvironmentVariable("PATH") ?? "";
                gamePsi.EnvironmentVariables["PATH"] = dllDir + ";" + existingPath;

                Process gameProc = Process.Start(gamePsi);
                if (gameProc == null)
                {
                    Log("ERROR: Process.Start devolvio null.");
                    return 3;
                }
                Log("Juego PID=" + gameProc.Id + " esperando " + injectDelayMs + "ms antes de inyectar...");

                Thread.Sleep(injectDelayMs);
                if (gameProc.HasExited)
                {
                    Log("ERROR: El juego se cerro antes de inyectar. ExitCode=" + gameProc.ExitCode);
                    return 4;
                }

                // 4. Inyectar LOPCoop.dll (misma logica de LopInj.cs)
                if (!File.Exists(dllPath))
                {
                    Log("ERROR: No existe LOPCoop.dll en: " + dllPath);
                    return 5;
                }

                string res = InjectDll(gameProc.Id, dllPath);
                Log("Inyeccion: " + res);

                // Pausa corta para terminar rapido antes de PauseBetweenProcessGrab de Nucleus
                Thread.Sleep(400);
                gameProc.Refresh();
                bool loaded = false;
                try
                {
                    foreach (ProcessModule m in gameProc.Modules)
                    {
                        if (string.Equals(m.ModuleName, "LOPCoop.dll", StringComparison.OrdinalIgnoreCase))
                        {
                            loaded = true;
                            break;
                        }
                    }
                }
                catch (Exception ex)
                {
                    Log("AVISO al listar modulos: " + ex.Message);
                }
                Log("LOPCoop.dll en modulos: " + loaded);
                return loaded ? 0 : 6;
            }
            catch (Exception ex)
            {
                Log("EXCEPCION: " + ex.ToString());
                return 99;
            }
        }

        private static bool WaitForUdpPort(int port, int maxWaitMs)
        {
            int elapsed = 0;
            while (elapsed < maxWaitMs)
            {
                if (IsUdpPortListening(port)) return true;
                Thread.Sleep(250);
                elapsed += 250;
            }
            return IsUdpPortListening(port);
        }

        private static bool IsUdpPortListening(int port)
        {
            try
            {
                IPEndPoint[] listeners = IPGlobalProperties.GetIPGlobalProperties().GetActiveUdpListeners();
                for (int i = 0; i < listeners.Length; i++)
                {
                    if (listeners[i].Port == port) return true;
                }
            }
            catch
            {
            }
            return false;
        }

        private static bool IsTcpPortListening(int port)
        {
            try
            {
                IPEndPoint[] listeners = IPGlobalProperties.GetIPGlobalProperties().GetActiveTcpListeners();
                for (int i = 0; i < listeners.Length; i++)
                {
                    if (listeners[i].Port == port) return true;
                }
            }
            catch
            {
            }
            return false;
        }

        private static string InjectDll(int pid, string path)
        {
            IntPtr hp = OpenProcess(0x043A, false, pid);
            if (hp == IntPtr.Zero) return "ERROR OpenProcess: " + Marshal.GetLastWin32Error();
            byte[] pb = Encoding.Unicode.GetBytes(path + "\0");
            IntPtr mem = VirtualAllocEx(hp, IntPtr.Zero, (UIntPtr)pb.Length, 0x3000, 0x04);
            if (mem == IntPtr.Zero)
            {
                int e = Marshal.GetLastWin32Error();
                CloseHandle(hp);
                return "ERROR Alloc: " + e;
            }
            UIntPtr w;
            if (!WriteProcessMemory(hp, mem, pb, (UIntPtr)pb.Length, out w))
            {
                int e = Marshal.GetLastWin32Error();
                VirtualFreeEx(hp, mem, UIntPtr.Zero, 0x8000);
                CloseHandle(hp);
                return "ERROR Write: " + e;
            }
            IntPtr ll = GetProcAddress(GetModuleHandle("kernel32.dll"), "LoadLibraryW");
            uint tid;
            IntPtr ht = CreateRemoteThread(hp, IntPtr.Zero, UIntPtr.Zero, ll, mem, 0, out tid);
            if (ht == IntPtr.Zero)
            {
                int e = Marshal.GetLastWin32Error();
                VirtualFreeEx(hp, mem, UIntPtr.Zero, 0x8000);
                CloseHandle(hp);
                return "ERROR Thread: " + e;
            }
            uint wr = WaitForSingleObject(ht, 15000);
            uint ec = 0;
            GetExitCodeThread(ht, out ec);
            CloseHandle(ht);
            if (wr == 0) VirtualFreeEx(hp, mem, UIntPtr.Zero, 0x8000);
            CloseHandle(hp);
            return "wait=" + wr + " exit=0x" + ec.ToString("X");
        }

        private static Dictionary<string, string> ReadIni(string path)
        {
            Dictionary<string, string> dict = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
            string[] lines = File.ReadAllLines(path, Encoding.UTF8);
            for (int i = 0; i < lines.Length; i++)
            {
                string line = lines[i].Trim();
                if (line.Length == 0 || line.StartsWith("#") || line.StartsWith(";")) continue;
                int eq = line.IndexOf('=');
                if (eq <= 0) continue;
                string k = line.Substring(0, eq).Trim();
                string v = line.Substring(eq + 1).Trim();
                dict[k] = v;
            }
            return dict;
        }

        private static string GetVal(Dictionary<string, string> dict, string key, string fallback)
        {
            string val;
            if (dict.TryGetValue(key, out val)) return val;
            return fallback;
        }

        private static void Log(string msg)
        {
            try
            {
                string line = "[" + DateTime.Now.ToString("HH:mm:ss.fff") + "] " + msg + Environment.NewLine;
                File.AppendAllText(logPath, line, new UTF8Encoding(false));
            }
            catch
            {
            }
        }
    }
}