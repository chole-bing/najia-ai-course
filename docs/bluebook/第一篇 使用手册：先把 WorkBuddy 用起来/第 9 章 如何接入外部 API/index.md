# 第 10 章 如何接入外部 API

::: tip 课程定位 · T2 进阶版 L13
对应 [[[[T2-L13 接入外部 API 与自动化任务](../../T2%20%E8%BF%9B%E9%98%B6%E7%89%88%EF%BC%9A%E7%B3%BB%E7%BB%9F%E4%B8%8E%E5%8F%AF%E6%8E%A7%E8%BE%93%E5%87%BA/L13%20%E6%8E%A5%E5%85%A5%E5%A4%96%E9%83%A8%20API%20%E4%B8%8E%E8%87%AA%E5%8A%A8%E5%8C%96%E4%BB%BB%E5%8A%A1/) 接入外部 API 与自动化任务](../../T2%20%E8%BF%9B%E9%98%B6%E7%89%88%EF%BC%9A%E7%B3%BB%E7%BB%9F%E4%B8%8E%E5%8F%AF%E6%8E%A7%E8%BE%93%E5%87%BA/L13%20%E6%8E%A5%E5%85%A5%E5%A4%96%E9%83%A8%20API%20%E4%B8%8E%E8%87%AA%E5%8A%A8%E5%8C%96%E4%BB%BB%E5%8A%A1/) 接入外部 API 与自动化任务](../../T2%20%E8%BF%9B%E9%98%B6%E7%89%88%EF%BC%9A%E7%B3%BB%E7%BB%9F%E4%B8%8E%E5%8F%AF%E6%8E%A7%E8%BE%93%E5%87%BA/L13%20%E6%8E%A5%E5%85%A5%E5%A4%96%E9%83%A8%20API%20%E4%B8%8E%E8%87%AA%E5%8A%A8%E5%8C%96%E4%BB%BB%E5%8A%A1/) 接入外部 API 与自动化任务](../../T2%20%E8%BF%9B%E9%98%B6%E7%89%88%EF%BC%9A%E7%B3%BB%E7%BB%9F%E4%B8%8E%E5%8F%AF%E6%8E%A7%E8%BE%93%E5%87%BA/L13%20%E6%8E%A5%E5%85%A5%E5%A4%96%E9%83%A8%20API%20%E4%B8%8E%E8%87%AA%E5%8A%A8%E5%8C%96%E4%BB%BB%E5%8A%A1/)。
:::

你也许没有积分，但是你有自己的LLM API，

WorkBuddy支持接入其他 LLM 的 API，以及 Coding Plan、Token Plan 等套餐。

直接从设置中进入，

![](assets/001_image_CaRmbk2N1o.png)

选择模型选项，

![](assets/002_image_PQxNb3id8o.png)

点击添加模型，

![](assets/003_image_De1fbH0Gho.png)

可以选择各种coding plan或者自定义的api

![](assets/004_image_Fa7pb60ARo.png)

比如，DeepSeek，你只需要输入api key即可，

![](assets/005_image_W9u5bNsaMo.png)

或者接入本地ollama模型，需先本地启动 Ollama（默认端口 11434，OpenAI 兼容接口），本地模型优势为数据不出本机、可离线、零 Token 成本。

![](assets/006_image_BSnBbYupuo.png)