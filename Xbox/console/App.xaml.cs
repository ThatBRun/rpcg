using System;
using Windows.ApplicationModel.Activation;
using Windows.UI.Core;
using Windows.UI.ViewManagement;
using Windows.UI.Xaml;
using Windows.UI.Xaml.Controls;

namespace Untitled
{
    // Untitled on an Xbox in Developer Mode: the whole TV screen, no pointer, straight into the game.
    sealed partial class App : Application
    {
        public App()
        {
            // sound from the first frame, without waiting for a click
            Environment.SetEnvironmentVariable("WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS", "--autoplay-policy=no-user-gesture-required");
            InitializeComponent();
        }

        protected override void OnLaunched(LaunchActivatedEventArgs e)
        {
            var frame = Window.Current.Content as Frame;
            if (frame == null)
            {
                frame = new Frame();
                Window.Current.Content = frame;
                ApplicationView.GetForCurrentView().SetDesiredBoundsMode(ApplicationViewBoundsMode.UseCoreWindow);
                // without this an Xbox shows everything twice as big, on a page half the size
                ApplicationViewScaling.TrySetDisableLayoutScaling(true);
                // B is a game button here. It must never close the app
                SystemNavigationManager.GetForCurrentView().BackRequested += (s, a) => { a.Handled = true; };
            }
            if (e.PrelaunchActivated) return;
            if (frame.Content == null) frame.Navigate(typeof(MainPage));
            Window.Current.Activate();
        }
    }
}
