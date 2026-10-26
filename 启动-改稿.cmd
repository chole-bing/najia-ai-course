@echo off
setlocal
cd /d "%~dp0"

set "DEVURL=http://127.0.0.1:5173/"
set "EDITORURL=http://127.0.0.1:8900/editor.html"
set "EDITORSRV=E:\workbuddy—project\AI授课（课程内容、自媒体宣传链路）\03-课程\课程附件\Deepseek大模型\课件MD化产物\_任务\tools\editor_server.py"
set "LOG=%~dp0_editor.log"

echo.
echo ============================================================
echo   纳嘉科技 / 智研工坊
echo   WorkBuddy 全链路教学 —— 改稿工作台
echo ============================================================
echo.
echo   一次起两样东西
echo     1  修改器 8900  在网页里直接改 md 正文、画圈批注
echo     2  实时预览 5173  改完立刻能看效果
echo.
echo   改稿  %EDITORURL%
echo   预览  %DEVURL%
echo.
echo   关掉本窗口 = 两个服务一起停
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

set "PY="
if exist "E:\python\3.14.7\python.exe" set "PY=E:\python\3.14.7\python.exe"
if not defined PY for /f "delims=" %%p in ('where python 2^>nul') do if not defined PY set "PY=%%p"
if not defined PY (
  echo [ERROR] 没找到 Python，修改器需要 Python 3
  echo         请先安装 Python，再重新双击本文件
  echo.
  pause
  exit /b 1
)

if not exist "%EDITORSRV%" (
  echo [ERROR] 找不到修改器脚本
  echo         预期位置 03-课程\课程附件\...\_任务\tools\editor_server.py
  echo         可能是目录被移动或改名了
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

netstat -ano | findstr ":8900" | findstr "LISTENING" >nul 2>nul
if errorlevel 1 (
  echo [2/3] 启动修改器 8900...
  start "" /b cmd /c ""%PY%" "%EDITORSRV%" --port 8900 1>>"%LOG%" 2>&1"
) else (
  echo [2/3] 修改器已在运行，跳过
)

echo [3/3] 启动实时预览 5173，3 秒后自动打开浏览器...
echo.

start "" cmd /c "ping -n 3 127.0.0.1 >nul & start %EDITORURL% & start %DEVURL%"

call "node_modules\.bin\vitepress.cmd" dev docs --host 127.0.0.1 --port 5173

echo.
echo   实时预览已停止。修改器如果还开着，请关掉它所在的那个后台进程，或直接重启电脑。
pause
endlocal
