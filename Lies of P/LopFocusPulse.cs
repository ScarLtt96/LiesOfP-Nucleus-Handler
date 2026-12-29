using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Runtime.InteropServices;
using System.Threading;

namespace LopCoopTools
{
    static class LopFocusPulse
    {
        private const uint WM_ACTIVATE = 0x0006;
        private const int WA_ACTIVE = 1;

        [DllImport("user32.dll")]
        private static extern bool PostMessage(IntPtr hWnd, uint msg, IntPtr wParam, IntPtr lParam);

        [DllImport("user32.dll")]
        private static extern IntPtr GetForegroundWindow();

        [STAThread]
        static void Main()
        {
            bool createdNew;
            using (Mutex mutex = new Mutex(true, "Local\\LopCoopFocusPulseMutex", out createdNew))
            {
                if (!createdNew)
                {
                    return;
                }

                IntPtr lastFg = IntPtr.Zero;
                string lastHwnds = "";
                bool sawGame = false;
                int emptyChecks = 0;

                while (true)
                {
                    try
                    {
                        List<IntPtr> handles = GetActiveHandles();
                        if (handles.Count > 0)
                        {
                            sawGame = true;
                            emptyChecks = 0;

                            IntPtr fg = GetForegroundWindow();
                            string hwndKey = BuildKey(handles);

                            if (fg != lastFg || hwndKey != lastHwnds)
                            {
                                bool windowsChanged = (hwndKey != lastHwnds);
                                Thread.Sleep(200);

                                fg = GetForegroundWindow();
                                handles = GetActiveHandles();

                                for (int i = 0; i < handles.Count; i++)
                                {
                                    IntPtr h = handles[i];
                                    if (windowsChanged || h != fg)
                                    {
                                        PostMessage(h, WM_ACTIVATE, new IntPtr(WA_ACTIVE), IntPtr.Zero);
                                    }
                                }

                                lastFg = fg;
                                lastHwnds = BuildKey(handles);
                            }
                        }
                        else
                        {
                            lastFg = IntPtr.Zero;
                            lastHwnds = "";
                            emptyChecks++;

                            // Cierra solo ~6 s despues de que ambos juegos se cerraron
                            // (o ~3 min si el juego nunca llego a abrir ventana).
                            if ((sawGame && emptyChecks >= 40) || (!sawGame && emptyChecks >= 1200))
                            {
                                break;
                            }
                        }
                    }
                    catch
                    {
                        // Si un proceso se cierra a mitad del ciclo, continua sin caerse.
                    }

                    Thread.Sleep(150);
                }
            }
        }

        private static List<IntPtr> GetActiveHandles()
        {
            List<IntPtr> list = new List<IntPtr>();
            Process[] procs = Process.GetProcessesByName("LOP-Win64-Shipping");
            for (int i = 0; i < procs.Length; i++)
            {
                try
                {
                    IntPtr h = procs[i].MainWindowHandle;
                    if (h != IntPtr.Zero)
                    {
                        list.Add(h);
                    }
                }
                catch
                {
                }
                finally
                {
                    procs[i].Dispose();
                }
            }
            return list;
        }

        private static string BuildKey(List<IntPtr> handles)
        {
            List<long> ids = new List<long>(handles.Count);
            for (int i = 0; i < handles.Count; i++)
            {
                ids.Add(handles[i].ToInt64());
            }
            ids.Sort();
            string[] parts = new string[ids.Count];
            for (int i = 0; i < ids.Count; i++)
            {
                parts[i] = ids[i].ToString();
            }
            return string.Join(",", parts);
        }
    }
}