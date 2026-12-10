@echo off
chcp 65001 >nul
cd /d "%~dp0"

if not exist "tools\hugo.exe" (
  echo 没找到 tools\hugo.exe
  echo 把 hugo.exe 复制到本目录下的 tools 文件夹里再运行我。
  pause
  exit /b 1
)

echo 启动本地预览：http://localhost:1313/
echo 关闭接下来弹出的那个黑窗口，就等于停止预览。
start "Hugo 本地预览" "%~dp0tools\hugo.exe" server --port 1313 --disableFastRender
ping -n 6 127.0.0.1 >nul
start "" http://localhost:1313/
exit