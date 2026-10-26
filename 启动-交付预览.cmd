@echo off
setlocal
cd /d "%~dp0"

set PORT=4173
set URL=http://127.0.0.1:4173/

echo.
echo ============================================================
echo   纳嘉科技 / 智研工坊
echo   WorkBuddy 全链路教学 —— 交付预览
echo ============================================================
echo.
echo   模式  先重新构建，再看构建产物
echo   特点  看到的就是交付出去的样子，但没有热刷新
echo   用途  录制前、交付前最后验收，平时不用它
echo.
echo   注意  每次都会重新构建，约 1.5 到 2 分钟
echo   注意  跑之前请先关掉实时预览那个窗口
echo.
echo   地址  %URL%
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

rem 实时预览会锁住 dist 目录，导致构建失败，先检查
netstat -ano | findstr ":5173" | findstr "LISTENING" >nul 2>nul
if not errorlevel 1 (
  echo [ERROR] 检测到 5173 端口还在运行，说明实时预览窗口没关
  echo         它会锁住 dist 目录，构建一定失败
  echo         请先关掉那个窗口，再重新双击本文件
  echo.
  pause
  exit /b 1
)

if not exist "node_modules\vitepress" (
  echo [1/3] 首次运行，正在安装依赖，约 3 到 5 分钟...
  call npm install --no-audit --no-fund
  if errorlevel 1 (
    echo.
    echo [ERROR] 依赖安装失败，请检查网络后重试
    pause
    exit /b 1
  )
) else (
  echo [1/3] 依赖已就绪
)

echo [2/3] 正在构建，约 1.5 到 2 分钟，请勿关闭窗口...
call npm run docs:build
if errorlevel 1 (
  echo.
  echo [ERROR] 构建失败，请往上翻看报错
  echo         常见原因 实时预览没关、dist 被占用、某个 .md 里有语法错误
  echo.
  pause
  exit /b 1
) else (
  echo [2/3] 构建完成
)

echo [3/3] 正在启动预览服务，3 秒后自动打开浏览器...
echo.
echo       URL: %URL%
echo       关闭窗口即可停止服务
echo ------------------------------------------------------------

start "" cmd /c "ping -n 3 127.0.0.1 >nul & start %URL%"

call "node_modules\.bin\vitepress.cmd" preview docs --host 127.0.0.1 --port %PORT%

echo.
echo   服务已停止
pause
endlocal
