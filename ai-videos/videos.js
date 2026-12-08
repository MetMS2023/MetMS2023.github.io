/*
 * AI 视频列表（中英文共用）
 * 每条视频只需填一个 B 站或 YouTube 链接，页面自动识别平台并直接嵌入播放。
 * category 可选：
 *   - "explainer" : 原理教学（神经网络、Transformer、大模型机制等）
 *   - "news"      : 动态速递（前沿趋势与最新动态视频）
 */
window.AI_VIDEOS = [
  {
    category: "explainer",
    date: "2026-12-08",
    duration: "04:41",
    url: "https://www.bilibili.com/video/BV1d1CFz9EXn",
    zh: {
      title: "潜在推理与循环 Transformer 架构",
      desc: "动画拆解潜在空间推理与循环 Transformer：为什么自然语言思维链存在表征瓶颈、Prelude→循环核心→Coda 三明治架构、SMELT 算力对齐缩放律、端到端稳定性与 KV-Cache 工程，以及 2026 前沿混合推理范式。"
    },
    en: {
      title: "Latent Reasoning & Looped Transformers Explained",
      desc: "An intuitive visual breakdown of latent reasoning and Looped Transformers: why text tokens bottleneck Chain-of-Thought, Prelude-Core-Coda sandwich loops, SMELT compute-matched scaling laws, end-to-end stability and KV-cache design, and the 2026 hybrid reasoning frontier."
    }
  },
  {
    category: "explainer",
    date: "2026-12-07",
    duration: "03:14",
    url: "https://www.bilibili.com/video/BV1hckQzQEB7",
    zh: {
      title: "vLLM 与 SGLang：AI 推理引擎如何榨干 GPU？",
      desc: "动画拆解 vLLM 与 SGLang 核心原理：显存分页、Radix 前缀树与 LRU、Prefill/Decode 分块搭顺风车、PD 分离与投机解码如何榨干 GPU。"
    },
    en: {
      title: "vLLM & SGLang: How AI Inference Engines Saturate GPUs",
      desc: "A visual simulation of how modern LLM inference engines multiply GPU throughput: PagedAttention virtual memory, RadixAttention prefix trees & LRU eviction, Prefill vs. Decode chunked piggybacking, PD disaggregation, quantization, and MTP speculative decoding."
    }
  },
  {
    category: "news",
    date: "2026-12-05",
    duration: "05:41",
    url: "https://www.bilibili.com/video/BV16Skaz7ECt",
    zh: {
      title: "Transformer 之后的新范式",
      desc: "直观拆解后 Transformer 新范式：稀疏与白板记忆、循环静默深思、TTT 活体学习，及三大特种新赛道。"
    },
    en: {
      title: "Post-Transformer Paradigms in 2026",
      desc: "A visual overview of AI beyond classic Transformers: sparse vs. whiteboard memory, looped silent reasoning, Test-Time Training live weights, and three specialized frontiers."
    }
  },
  {
    category: "explainer",
    date: "2026-12-04",
    duration: "05:13",
    url: "https://www.bilibili.com/video/BV1vykWzUEKx",
    zh: {
      title: "神经网络和 Transformer 架构",
      desc: "用直观的动态可视化，拆解神经网络如何通过前向传播预测、反向传播与梯度下降从错误中学习，以及 Transformer 如何凭借词嵌入、位置编码与自注意力（Q·K·V）让全句并行互联。"
    },
    en: {
      title: "Neural Networks & Transformer Architecture Explained",
      desc: "An intuitive visual walkthrough of how neural networks predict and learn through forward and backpropagation, and how Transformers connect every word in parallel with embeddings, positional waves, and Q·K·V self-attention."
    }
  }
];
