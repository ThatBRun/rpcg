// Untitled for Windows: a full screen window that runs the same game as the phone app, so it can sit in the Xbox app's library.
// It always loads the newest version and keeps a copy, so it also works without internet after the first time.
#include <windows.h>
#include <shlobj.h>
#include <shellapi.h>
#include <dwmapi.h>
#include <string>
#include "WebView2.h"

// ---- the few pieces of WebView2 that are newer than the header this is built with
static const GUID kUnknown = { 0, 0, 0, { 0xC0, 0, 0, 0, 0, 0, 0, 0x46 } }, kOptions = { 0x2fde08a8, 0x1e9a, 0x4766, { 0x8c, 0x05, 0x95, 0xa9, 0xce, 0xb9, 0xd1, 0xc5 } }, kSettings3 = { 0xfdb5ab74, 0xaf33, 0x4854, { 0x84, 0xf0, 0x0a, 0x63, 0x1d, 0xeb, 0x5e, 0xba } }, kController2 = { 0xc979903e, 0xd4ca, 0x4228, { 0x92, 0xeb, 0x47, 0xee, 0x3f, 0xa9, 0x6e, 0xab } };
struct Color { BYTE A, R, G, B; };
struct Settings3 : public ICoreWebView2Settings { virtual HRESULT STDMETHODCALLTYPE get_UserAgent(LPWSTR*) = 0; virtual HRESULT STDMETHODCALLTYPE put_UserAgent(LPCWSTR) = 0; virtual HRESULT STDMETHODCALLTYPE get_Keys(BOOL*) = 0; virtual HRESULT STDMETHODCALLTYPE put_Keys(BOOL) = 0; };
struct Controller2 : public ICoreWebView2Controller { virtual HRESULT STDMETHODCALLTYPE get_Back(Color*) = 0; virtual HRESULT STDMETHODCALLTYPE put_Back(Color) = 0; };
static LPWSTR Dup(const wchar_t* t) { size_t n = (wcslen(t) + 1) * sizeof(wchar_t); LPWSTR p = (LPWSTR)CoTaskMemAlloc(n); if (p) memcpy(p, t, n); return p; }
// a callback object out of a lambda
template <class I, class F, class... A> struct Cb final : public I {
    F f; LONG n = 1; Cb(F g) : f(g) {}
    HRESULT STDMETHODCALLTYPE QueryInterface(REFIID, void** p) override { *p = this; AddRef(); return S_OK; }
    ULONG STDMETHODCALLTYPE AddRef() override { return InterlockedIncrement(&n); }
    ULONG STDMETHODCALLTYPE Release() override { LONG k = InterlockedDecrement(&n); if (!k) delete this; return k; }
    HRESULT STDMETHODCALLTYPE Invoke(A... a) override { f(a...); return S_OK; }
};
template <class I, class... A, class F> I* On(HRESULT (STDMETHODCALLTYPE I::*)(A...), F f) { return new Cb<I, F, A...>(f); }
struct Options final : public ICoreWebView2EnvironmentOptions {
    LONG n = 1;
    HRESULT STDMETHODCALLTYPE QueryInterface(REFIID r, void** p) override { if (r == kUnknown || r == kOptions) { *p = this; AddRef(); return S_OK; } *p = nullptr; return E_NOINTERFACE; }
    ULONG STDMETHODCALLTYPE AddRef() override { return InterlockedIncrement(&n); }
    ULONG STDMETHODCALLTYPE Release() override { return InterlockedDecrement(&n); }
    HRESULT STDMETHODCALLTYPE get_AdditionalBrowserArguments(LPWSTR* v) override { *v = Dup(L"--autoplay-policy=no-user-gesture-required --force_high_performance_gpu"); return S_OK; }
    HRESULT STDMETHODCALLTYPE put_AdditionalBrowserArguments(LPCWSTR) override { return S_OK; }
    HRESULT STDMETHODCALLTYPE get_Language(LPWSTR* v) override { *v = Dup(L""); return S_OK; }
    HRESULT STDMETHODCALLTYPE put_Language(LPCWSTR) override { return S_OK; }
    HRESULT STDMETHODCALLTYPE get_TargetCompatibleBrowserVersion(LPWSTR* v) override { *v = Dup(L"92.0.902.49"); return S_OK; }
    HRESULT STDMETHODCALLTYPE put_TargetCompatibleBrowserVersion(LPCWSTR) override { return S_OK; }
    HRESULT STDMETHODCALLTYPE get_AllowSingleSignOnUsingOSPrimaryAccount(BOOL* v) override { *v = FALSE; return S_OK; }
    HRESULT STDMETHODCALLTYPE put_AllowSingleSignOnUsingOSPrimaryAccount(BOOL) override { return S_OK; }
};
static Options g_opt;

static const wchar_t* kUrl = L"https://thatbrun.github.io/rpcg/games/untitled/index.html?app=pc";
static const wchar_t* kHome = L"https://thatbrun.github.io/rpcg/games/untitled/";
static HWND g_wnd; static ICoreWebView2Controller* g_ctl; static ICoreWebView2* g_web; static bool g_full = true; static WINDOWPLACEMENT g_place = { sizeof(g_place) };

// shown only if the very first start has no internet
static const wchar_t* kOffline = LR"(<!DOCTYPE html><html><body style="margin:0;height:100vh;display:grid;place-content:center;text-align:center;background:#05070c;color:#f1f3f7;font:22px 'Segoe UI',sans-serif"><h1 style="font-size:64px;margin:0">UNTITLED</h1><p>The first time you play, this needs the internet.<br>Connect, then press A, Enter or click to try again.</p><script>const go=()=>chrome.webview.postMessage('retry');addEventListener('click',go);addEventListener('keydown',go);setInterval(()=>{for(const g of navigator.getGamepads())if(g&&g.buttons.some(b=>b.pressed))go()},120)</script></body></html>)";

static void SetFull(bool on) {
    DWORD st = GetWindowLongW(g_wnd, GWL_STYLE);
    if (on) { MONITORINFO mi = { sizeof(mi) }; GetWindowPlacement(g_wnd, &g_place); GetMonitorInfoW(MonitorFromWindow(g_wnd, MONITOR_DEFAULTTOPRIMARY), &mi); SetWindowLongW(g_wnd, GWL_STYLE, st & ~WS_OVERLAPPEDWINDOW); SetWindowPos(g_wnd, HWND_TOP, mi.rcMonitor.left, mi.rcMonitor.top, mi.rcMonitor.right - mi.rcMonitor.left, mi.rcMonitor.bottom - mi.rcMonitor.top, SWP_NOOWNERZORDER | SWP_FRAMECHANGED); }
    else { SetWindowLongW(g_wnd, GWL_STYLE, st | WS_OVERLAPPEDWINDOW); SetWindowPlacement(g_wnd, &g_place); SetWindowPos(g_wnd, nullptr, 0, 0, 0, 0, SWP_NOMOVE | SWP_NOSIZE | SWP_NOZORDER | SWP_NOOWNERZORDER | SWP_FRAMECHANGED); }
    g_full = on;
}
static void Fit() { if (g_ctl) { RECT r; GetClientRect(g_wnd, &r); g_ctl->put_Bounds(r); } }
static void Focus() { if (g_ctl) g_ctl->MoveFocus(COREWEBVIEW2_MOVE_FOCUS_REASON_PROGRAMMATIC); }

static LRESULT CALLBACK Proc(HWND w, UINT m, WPARAM a, LPARAM b) {
    switch (m) {
    case WM_SIZE: if (g_ctl) g_ctl->put_IsVisible(a != SIZE_MINIMIZED); Fit(); return 0;
    case WM_MOVE: if (g_ctl) g_ctl->NotifyParentWindowPositionChanged(); return 0;
    case WM_SETFOCUS: Focus(); return 0;
    case WM_ERASEBKGND: { RECT r; GetClientRect(w, &r); FillRect((HDC)a, &r, (HBRUSH)GetStockObject(BLACK_BRUSH)); return 1; }
    case WM_CLOSE: DestroyWindow(w); return 0;
    case WM_DESTROY: if (g_ctl) g_ctl->Close(); PostQuitMessage(0); return 0;
    }
    return DefWindowProcW(w, m, a, b);
}

static void Ready(ICoreWebView2Controller* c) {
    if (!c) { DestroyWindow(g_wnd); return; } g_ctl = c; c->AddRef(); c->get_CoreWebView2(&g_web); Controller2* c2 = nullptr; if (SUCCEEDED(c->QueryInterface(kController2, (void**)&c2)) && c2) { c2->put_Back({ 255, 5, 7, 12 }); c2->Release(); }
    ICoreWebView2Settings* s = nullptr; g_web->get_Settings(&s); s->put_AreDefaultContextMenusEnabled(FALSE); s->put_AreDevToolsEnabled(FALSE); s->put_IsStatusBarEnabled(FALSE); s->put_IsZoomControlEnabled(FALSE); Settings3* s3 = nullptr; if (SUCCEEDED(s->QueryInterface(kSettings3, (void**)&s3)) && s3) { s3->put_Keys(FALSE); s3->Release(); } s->Release();
    EventRegistrationToken t;
    g_web->add_WebMessageReceived(On(&ICoreWebView2WebMessageReceivedEventHandler::Invoke, [](ICoreWebView2*, ICoreWebView2WebMessageReceivedEventArgs* e) { LPWSTR m = nullptr; if (SUCCEEDED(e->TryGetWebMessageAsString(&m)) && m) { std::wstring q = m; CoTaskMemFree(m); if (q == L"quit") PostMessageW(g_wnd, WM_CLOSE, 0, 0); else if (q == L"full") SetFull(!g_full); else if (q == L"retry") g_web->Navigate(kUrl); } }), &t);
    // nothing opens inside the game window except the game
    g_web->add_NavigationStarting(On(&ICoreWebView2NavigationStartingEventHandler::Invoke, [](ICoreWebView2*, ICoreWebView2NavigationStartingEventArgs* e) { LPWSTR u = nullptr; e->get_Uri(&u); std::wstring q = u ? u : L""; CoTaskMemFree(u); if (q.rfind(kHome, 0) != 0 && q.rfind(L"data:", 0) != 0 && q.rfind(L"about:", 0) != 0) e->put_Cancel(TRUE); }), &t);
    g_web->add_NewWindowRequested(On(&ICoreWebView2NewWindowRequestedEventHandler::Invoke, [](ICoreWebView2*, ICoreWebView2NewWindowRequestedEventArgs* e) { e->put_Handled(TRUE); }), &t);
    g_web->add_NavigationCompleted(On(&ICoreWebView2NavigationCompletedEventHandler::Invoke, [](ICoreWebView2*, ICoreWebView2NavigationCompletedEventArgs* e) { BOOL ok = FALSE; e->get_IsSuccess(&ok); COREWEBVIEW2_WEB_ERROR_STATUS st = COREWEBVIEW2_WEB_ERROR_STATUS_UNKNOWN; e->get_WebErrorStatus(&st); if (!ok && st != COREWEBVIEW2_WEB_ERROR_STATUS_OPERATION_CANCELED) g_web->NavigateToString(kOffline); Focus(); }), &t);
    c->add_AcceleratorKeyPressed(On(&ICoreWebView2AcceleratorKeyPressedEventHandler::Invoke, [](ICoreWebView2Controller*, ICoreWebView2AcceleratorKeyPressedEventArgs* e) { COREWEBVIEW2_KEY_EVENT_KIND k; UINT v = 0; e->get_KeyEventKind(&k); e->get_VirtualKey(&v); if ((k == COREWEBVIEW2_KEY_EVENT_KIND_KEY_DOWN && v == VK_F11) || (k == COREWEBVIEW2_KEY_EVENT_KIND_SYSTEM_KEY_DOWN && v == VK_RETURN)) { SetFull(!g_full); e->put_Handled(TRUE); } }), &t);
    Fit(); g_web->Navigate(kUrl); Focus();
}
static void Start() {
    PWSTR base = nullptr; std::wstring dir; if (SUCCEEDED(SHGetKnownFolderPath(FOLDERID_LocalAppData, 0, nullptr, &base))) { dir = std::wstring(base) + L"\\RamPace Games\\Untitled"; CoTaskMemFree(base); SHCreateDirectoryExW(nullptr, dir.c_str(), nullptr); }
    wchar_t me[MAX_PATH] = L""; GetModuleFileNameW(nullptr, me, MAX_PATH); std::wstring p = me; p = p.substr(0, p.find_last_of(L'\\') + 1) + L"WebView2Loader.dll"; HMODULE h = LoadLibraryExW(p.c_str(), nullptr, 0); auto make = h ? (HRESULT (STDAPICALLTYPE*)(PCWSTR, PCWSTR, ICoreWebView2EnvironmentOptions*, ICoreWebView2CreateCoreWebView2EnvironmentCompletedHandler*))(void*)GetProcAddress(h, "CreateCoreWebView2EnvironmentWithOptions") : nullptr;
    if (!make) { MessageBoxW(g_wnd, L"WebView2Loader.dll is missing. It has to stay in the same folder as Untitled.exe.", L"Untitled", MB_ICONERROR); DestroyWindow(g_wnd); return; }
    HRESULT hr = make(nullptr, dir.c_str(), &g_opt, On(&ICoreWebView2CreateCoreWebView2EnvironmentCompletedHandler::Invoke, [](HRESULT r, ICoreWebView2Environment* env) {
        if (FAILED(r) || !env) { MessageBoxW(g_wnd, L"Untitled couldn't start its display window. Restart the PC and try again.", L"Untitled", MB_ICONERROR); DestroyWindow(g_wnd); return; }
        env->CreateCoreWebView2Controller(g_wnd, On(&ICoreWebView2CreateCoreWebView2ControllerCompletedHandler::Invoke, [](HRESULT, ICoreWebView2Controller* c) { Ready(c); })); }));
    if (FAILED(hr)) { if (MessageBoxW(g_wnd, L"Untitled needs Microsoft's WebView2, which this PC doesn't have yet. Open the download page?", L"Untitled", MB_YESNO | MB_ICONINFORMATION) == IDYES) ShellExecuteW(nullptr, L"open", L"https://developer.microsoft.com/microsoft-edge/webview2/", nullptr, nullptr, SW_SHOWNORMAL); DestroyWindow(g_wnd); }
}

int WINAPI WinMain(HINSTANCE inst, HINSTANCE, LPSTR, int) {
    HANDLE one = CreateMutexW(nullptr, TRUE, L"RamPaceUntitledGame"); if (one && GetLastError() == ERROR_ALREADY_EXISTS) { if (HWND w = FindWindowW(L"UntitledGame", nullptr)) { if (IsIconic(w)) ShowWindow(w, SW_RESTORE); SetForegroundWindow(w); } return 0; }
    CoInitializeEx(nullptr, COINIT_APARTMENTTHREADED); WNDCLASSEXW c = { sizeof(c) }; c.lpfnWndProc = Proc; c.hInstance = inst; c.hIcon = LoadIconW(inst, MAKEINTRESOURCEW(1)); c.hIconSm = c.hIcon; c.hCursor = LoadCursorW(nullptr, IDC_ARROW); c.hbrBackground = (HBRUSH)GetStockObject(BLACK_BRUSH); c.lpszClassName = L"UntitledGame"; RegisterClassExW(&c);
    int W = MulDiv(GetSystemMetrics(SM_CXSCREEN), 3, 4), H = MulDiv(W, 9, 16); g_wnd = CreateWindowExW(0, L"UntitledGame", L"Untitled", WS_OVERLAPPEDWINDOW, (GetSystemMetrics(SM_CXSCREEN) - W) / 2, (GetSystemMetrics(SM_CYSCREEN) - H) / 2, W, H, nullptr, nullptr, inst, nullptr);
    BOOL dark = TRUE; DwmSetWindowAttribute(g_wnd, 20, &dark, sizeof(dark)); if (!wcsstr(GetCommandLineW(), L"-windowed")) SetFull(true); else g_full = false; ShowWindow(g_wnd, SW_SHOW); SetForegroundWindow(g_wnd); SetThreadExecutionState(ES_CONTINUOUS | ES_DISPLAY_REQUIRED); Start();
    MSG m; while (GetMessageW(&m, nullptr, 0, 0)) { TranslateMessage(&m); DispatchMessageW(&m); } CoUninitialize(); return 0;
}
