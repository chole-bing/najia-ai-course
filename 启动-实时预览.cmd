@echo off
setlocal
cd /d "%~dp0"

set PORT=5173
set URL=http://127.0.0.1:5173/

echo.
echo ============================================================
echo   纳嘉科技 / 智研工坊
echo   WorkBuddy 全链路教学 —— 实时预览
echo ============================================================
echo.
echo   模式  直接读源码 .md，带热刷新
echo   特点  不用构建，改完一个文件浏览器自动刷新
echo   用途  日常改稿、看效果，一律用这个
echo.
echo   地址  %URL%
echo   关闭  关掉本窗口即可停止服务
echo ------------------------------------------------------------
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] 没找到 Node.js，本工程需要 Node 20 到 24
  echo         请先安装 Node.js，再重新双击本文件
  echo.
  pause
  exit /b 1
)

if not exist "node_modules\vitepress" (
  echo [1/2] 首次运行，正在安装依赖，约 3 到 5 分钟...
  call npm install --no-audit --no-fund
  if errorlevel 1 (
    echo.
    echo [ERROR] 依赖安装失败，请检查网络后重试
    pause
    exit /b 1
  )
) else (
  echo [1/2] 依赖已就绪
)

echo [2/2] 正在启动，3 秒后自动打开浏览器...

start "" cmd /c "ping -n 3 127.0.0.1 >nul & start %URL%"

call "node_modules\.bin\vitepress.cmd" dev docs --host 127.0.0.1 --port %PORT%

echo.
echo   服务已停止
pause
endlocal
