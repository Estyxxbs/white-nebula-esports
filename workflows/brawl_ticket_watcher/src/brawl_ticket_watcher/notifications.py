import os
import subprocess

TOAST_SCRIPT = r"""
[Windows.UI.Notifications.ToastNotificationManager, Windows.UI.Notifications, ContentType = WindowsRuntime] | Out-Null
[Windows.UI.Notifications.ToastNotification, Windows.UI.Notifications, ContentType = WindowsRuntime] | Out-Null
$toastXml = [Windows.UI.Notifications.ToastNotificationManager]::GetTemplateContent([Windows.UI.Notifications.ToastTemplateType]::ToastGeneric)
$textNodes = $toastXml.GetElementsByTagName("text")
$textNodes[0].AppendChild($toastXml.CreateTextNode($args[0])) | Out-Null
$textNodes[1].AppendChild($toastXml.CreateTextNode($args[1])) | Out-Null
$toast = [Windows.UI.Notifications.ToastNotification]::new($toastXml)
[Windows.UI.Notifications.ToastNotificationManager]::CreateToastNotifier("Brawl Ticket Watcher").Show($toast)
"""


def toast_command(title: str, message: str) -> list[str]:
    return [
        "powershell.exe",
        "-NoProfile",
        "-NonInteractive",
        "-Command",
        TOAST_SCRIPT,
        title,
        message,
    ]


def show_windows_toast(title: str, message: str) -> None:
    if os.name != "nt":
        raise RuntimeError("Windows toast notifications require Windows")
    result = subprocess.run(
        toast_command(title, message),
        capture_output=True,
        text=True,
        timeout=30,
        check=False,
    )
    if result.returncode != 0:
        raise RuntimeError(f"Windows toast failed: {result.stderr.strip()}")
