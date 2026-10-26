# 第 2 章 WorkBuddy的下载、安装、登录与更新

::: tip 课程定位 · T1 基础版 L05 ／ T2 进阶版 L06
对应 [[[[T1-L05 WorkBuddy 初见：装好它，跑通第一件事](../../T1%20%E5%9F%BA%E7%A1%80%E7%89%88%EF%BC%9AAI%20%E8%AE%A4%E7%9F%A5%E4%B8%8E%E4%B8%8A%E6%89%8B/L05%20WorkBuddy%20%E5%88%9D%E8%A7%81/) WorkBuddy 初见：装好它，跑通第一件事](../../T1%20%E5%9F%BA%E7%A1%80%E7%89%88%EF%BC%9AAI%20%E8%AE%A4%E7%9F%A5%E4%B8%8E%E4%B8%8A%E6%89%8B/L05%20WorkBuddy%20%E5%88%9D%E8%A7%81/) WorkBuddy 初见：安装、界面与第一个任务](../../T1%20%E5%9F%BA%E7%A1%80%E7%89%88%EF%BC%9AAI%20%E8%AE%A4%E7%9F%A5%E4%B8%8E%E4%B8%8A%E6%89%8B/L05%20WorkBuddy%20%E5%88%9D%E8%A7%81/) WorkBuddy 初见：安装、界面与第一个任务](../../T1%20%E5%9F%BA%E7%A1%80%E7%89%88%EF%BC%9AAI%20%E8%AE%A4%E7%9F%A5%E4%B8%8E%E4%B8%8A%E6%89%8B/L05%20WorkBuddy%20%E5%88%9D%E8%A7%81/)、[T2-L06 初识与安装：把它真正装好](../../T2%20%E8%BF%9B%E9%98%B6%E7%89%88%EF%BC%9A%E7%B3%BB%E7%BB%9F%E4%B8%8E%E5%8F%AF%E6%8E%A7%E8%BE%93%E5%87%BA/L06%20%E5%88%9D%E8%AF%86%E4%B8%8E%E5%AE%89%E8%A3%85/)。
:::

## WorkBuddy下载

下载WorkBuddy，点击官方地址（https://www.codebuddy.cn/work/），选择WorkBuddy，点击“下载WorkBuddy”即可下载。

![](assets/001_image_GGeabJkE2o.png)

网站会自动检查你当前设备，判断你是什么版本，Mac ARM64、Mac x64或者Windows x64。

![](assets/002_image_HaXcbwaJXo.png)

***切记：从官方入口进入下载，不从网盘或不明镜像获取安装包。***



## Windows 安装

1. 下载完成后双击安装文件。

![](assets/003_image_Ehpebt4Eso.png)

1. 如系统弹出安全提示，先核对发布者与下载来源，再决定是否继续。

![](assets/004_image_LG3MbcWpvo.png)

2. 按安装向导完成安装并启动 WorkBuddy。

![](assets/005_image_CMvYbYWFOo.png)

![](assets/006_image_Wujkbd9eTo.png)

![](assets/007_image_V9L2bhWF2o.png)

![](assets/008_image_DjcGbKYJSo.png)

3. 进入准备运行环境

![](assets/009_image_Q0l3bAkUPo.png)

## macOS 安装

1. 打开安装文件，将 WorkBuddy 拖入“应用程序”；

![](assets/010_image_TmYPbu7Ibo.png)

![](assets/011_image_UlJcbVqX7o.png)

2. 从“应用程序”启动；

![](assets/012_image_LtqPbQ2z6o.png)



## 登录

点击登录按钮

![](assets/013_image_MMIXbZJafo.png)

自动跳转网页登录

![](assets/014_image_MdmYbB2Avo.png)

选择微信扫码登录，也可以手机号登录

![](assets/015_image_WZrBbbWono.png)

完成后，即可使用WorkBuddy进行工作

![](assets/016_image_Pmh8b7xc8o.png)

*PS：若公司电脑禁止安装软件，不要绕过终端安全策略，应联系 IT 管理员确认白名单或企业部署方式。*



## 更新

点击左下角个人中心，选择“检查更新”，检查是否有新版本，若有新版本，可更新

![](assets/017_image_Qt1gbb7J3o.png)





## 常见问题

### 安装包打不开或提示损坏

先删除安装包并从官网重新下载，核对系统和芯片版本。仍失败时记录系统版本、安装包名和报错截图，通过官方反馈渠道处理，不要随意关闭系统安全功能。

### 登录后没有反应

检查默认浏览器是否拦截登录回跳、网络代理是否影响认证、系统时间是否准确。退出应用后重试，并保留日志与截图。

### 无法读取或写入文件

确认任务选择的工作目录是否正确、系统是否授予对应目录权限、文件是否被其他程序锁定。先用一个空白文本文件测试，不要直接拿重要文件反复试错。

### 更新前要不要备份

应用更新一般不应修改工作文件，但长期项目仍应把输入、产物、配置和自定义 Skill 纳入版本管理或定期备份。

## 开课前的环境准备

如果你参加的培训带"上机"环节，开课前把环境一次配好，能省掉上课时一半的折腾。要做的事只有三件，而且**顺序不能乱**。

**先装基础环境，再装编辑器，最后装库。** 以最常见的 Python 环境为例：先装 Anaconda（它已集成 Python 解释器，不必再单独装 Python），再装 PyCharm（写代码的编辑器），最后用 Anaconda 环境里的 pip 装 `torch`、`transformers` 这两个核心库。顺序颠倒会返工——因为 PyCharm 要关联 Anaconda 的解释器，装库又必须用 Anaconda 的 pip。

**装库要显式指定版本，别"装最新版"。** 不写版本号会装上"当时的最新版"，而库的接口随版本变化，同一份课件在不同时间跑，可能装出不兼容的版本、报错还不一样。按课程或官方文档指定的版本装，才能复现。

**安装路径别带中文和空格，装之前把目标目录先清空。** 很多安装报错的根因就出在这两类字符和一个非空目录上。

**遇到报错，先按"现象 → 原因 → 处置"查速查表，别急着乱关系统安全功能。** 大多数安装报错（路径含中文、目录非空、解释器关联错、库装好了却报重复 dll）都有标准处置办法，按现象对号入座即可。

## 装完别急着走：先确认它真的能用

装完不等于能用。**最常见的返工，是环境看着齐了，一跑代码才发现解释器关联错了地方。**

**确认编辑器指向正确的解释器。** PyCharm 只是写代码的工具，真正执行代码的是它背后那个 Python 环境。电脑上不止一个 Python 时，**关联的如果不是 Anaconda 里的那个，后续装的库一个都找不到**。路径不明，命令行输 `where python` 就能查到。

**验一次库是否真装上了。** 输一行 `import torch`，不报错就是装好了。报错分两种：`No module named ...` 是包没装上，重装即可；`OMP: Error #15` 则是**库其实已装好**，只是运行库文件重复——把 Anaconda 下 `Library\bin` 里的 `libiomp5md.dll` 剪切走，重启重试。后一种最易被误判成安装失败。

**下载慢就换镜像。** 加 `-i` 指向国内镜像，如 `pip install torch -i https://pypi.tuna.tsinghua.edu.cn/simple`。清华、中科大、阿里云都有，换一个不行再换一个。

## 报错速查：按现象查处置

| 现象 | 原因 | 处置 |
|---|---|---|
| 目标文件夹不能包含非 ASCII 字符 | 路径有中文 | 改成纯字母目录 |
| 目标文件夹包含空格 | 路径有空格 | 换到不含空格的路径 |
| 所选目录不为空 | 目录已有文件 | 换路径，或先清空 |
| 提示创建菜单失败 | 权限不足 | 先点忽略；不行卸载后用管理员权限重装 |
| Notebook 不自动弹浏览器 | 没配默认浏览器 | 管理员权限运行 `jupyter notebook --generate-config` 后指定浏览器 |
| 忘了关联解释器 | 解释器选错 | 设置里重新添加，指向 Anaconda 的解释器 |
| `import torch` 报 `OMP: Error #15` | 运行库文件重复 | **库已装好**，挪走重复的 dll 后重启 |

::: warning 没有一种情况该靠关闭杀毒软件解决
这七种情况，没有一种的正解是"关掉杀毒软件"或"绕过安全策略"。**装不上，先查表、再问 IT。**
:::