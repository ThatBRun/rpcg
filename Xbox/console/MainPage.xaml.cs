using System;
using System.Globalization;
using System.Text;
using Microsoft.UI.Xaml.Controls;
using Microsoft.Web.WebView2.Core;
using Windows.Gaming.Input;
using Windows.UI.Xaml;
using Windows.UI.Xaml.Controls;

namespace Untitled
{
    public sealed partial class MainPage : Page
    {
        const string Home = "https://thatbrun.github.io/rpcg/games/untitled/";
        readonly DispatcherTimer pad = new DispatcherTimer { Interval = TimeSpan.FromMilliseconds(15) };
        string last = ""; int quiet; bool ready, failed;

        public MainPage()
        {
            InitializeComponent();
            Loaded += async (s, e) => { try { await Web.EnsureCoreWebView2Async(); } catch (Exception x) { Note.Text = "UNTITLED\n\nThis console couldn't start the game window. Update the Xbox, then try again.\n" + x.Message; Web.Visibility = Visibility.Collapsed; } };
            Web.CoreWebView2Initialized += OnReady;
            pad.Tick += (s, e) => Poll();
        }

        void OnReady(WebView2 sender, CoreWebView2InitializedEventArgs e)
        {
            var c = Web.CoreWebView2; if (c == null) return;
            c.Settings.AreDefaultContextMenusEnabled = false; c.Settings.IsStatusBarEnabled = false; c.Settings.IsZoomControlEnabled = false; c.Settings.AreDevToolsEnabled = false;
            c.NewWindowRequested += (s, a) => a.Handled = true;
            c.NavigationStarting += (s, a) => { if (!a.Uri.StartsWith(Home)) a.Cancel = true; };
            c.NavigationCompleted += (s, a) => { if (!a.IsSuccess && a.WebErrorStatus == CoreWebView2WebErrorStatus.OperationCanceled) return; failed = !a.IsSuccess; if (failed) { Web.Opacity = 0; Note.Text = "UNTITLED\n\nThe first time you play, this needs the internet.\nConnect, then press A to try again."; } else { Web.Opacity = 1; Web.Focus(FocusState.Programmatic); } };
            c.WebMessageReceived += (s, a) => Told(a.TryGetWebMessageAsString());
            ready = true; Go(); pad.Start();
        }

        void Go() { failed = false; Web.CoreWebView2.Navigate(Home + "index.html?app=xbox&tv"); }

        void Told(string m)
        {
            if (m == "quit") { Application.Current.Exit(); return; }
            var p = m.Split('|'); if (p[0] != "rumble" || p.Length < 4 || Gamepad.Gamepads.Count == 0) return;
            double a, b; int ms; var n = CultureInfo.InvariantCulture; if (!double.TryParse(p[1], NumberStyles.Float, n, out a) || !double.TryParse(p[2], NumberStyles.Float, n, out b) || !int.TryParse(p[3], out ms)) return;
            var g = Gamepad.Gamepads[0]; g.Vibration = new GamepadVibration { LeftMotor = Math.Min(1, a), RightMotor = Math.Min(1, b) };
            var t = new DispatcherTimer { Interval = TimeSpan.FromMilliseconds(Math.Min(1000, Math.Max(20, ms))) }; t.Tick += (s, e) => { t.Stop(); g.Vibration = new GamepadVibration(); }; t.Start();
        }

        // Hands the controller to the page as well, in case the web view keeps it to itself.
        void Poll()
        {
            if (!ready) return; var gs = Gamepad.Gamepads; if (gs.Count == 0) { if (last != "") { last = ""; Web.CoreWebView2.PostWebMessageAsString("GP|"); } return; }
            GamepadReading r = gs[0].GetCurrentReading(); for (int i = 1; i < gs.Count && r.Buttons == 0 && Math.Abs(r.LeftThumbstickX) + Math.Abs(r.LeftThumbstickY) < .3; i++) r = gs[i].GetCurrentReading();
            if (failed) { if ((r.Buttons & GamepadButtons.A) != 0) Go(); return; }
            var n = CultureInfo.InvariantCulture; Func<GamepadButtons, string> B = b => (r.Buttons & b) != 0 ? "1" : "0"; Func<double, string> F = v => v.ToString("0.###", n);
            var s = new StringBuilder("GP|"); s.Append(string.Join(",", B(GamepadButtons.A), B(GamepadButtons.B), B(GamepadButtons.X), B(GamepadButtons.Y), B(GamepadButtons.LeftShoulder), B(GamepadButtons.RightShoulder), F(r.LeftTrigger), F(r.RightTrigger), B(GamepadButtons.View), B(GamepadButtons.Menu), B(GamepadButtons.LeftThumbstick), B(GamepadButtons.RightThumbstick), B(GamepadButtons.DPadUp), B(GamepadButtons.DPadDown), B(GamepadButtons.DPadLeft), B(GamepadButtons.DPadRight)));
            s.Append('|').Append(string.Join(",", F(r.LeftThumbstickX), F(-r.LeftThumbstickY), F(r.RightThumbstickX), F(-r.RightThumbstickY)));
            var q = s.ToString(); if (q == last && ++quiet < 30) return; quiet = 0; last = q; Web.CoreWebView2.PostWebMessageAsString(q);
        }
    }
}
