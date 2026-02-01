using Microsoft.Web.WebView2.Core;

namespace WinFormsApp1
{
    public partial class Form1 : Form
    {
        public Form1()
        {
            InitializeComponent();
            InitializeWebView();
        }

        private async void InitializeWebView()
        {
            await webView21.EnsureCoreWebView2Async();

            // corrigir path depois 
            string appPath = Path.Combine(
                "C:\\Users\\Thalyson F\\source\\repos\\WinFormsApp1\\WinFormsApp1\\",
                "src"
            );

            webView21.CoreWebView2.SetVirtualHostNameToFolderMapping(
                "app.local",
                appPath,
                CoreWebView2HostResourceAccessKind.Allow
            );

            webView21.Source = new Uri("https://app.local/main.html");
        }
    }
}
