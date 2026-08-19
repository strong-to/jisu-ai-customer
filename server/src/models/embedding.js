// server/src/models/embedding.js
// 方式一：智谱 AI — https://open.bigmodel.cn
// 方式二：阿里云百炼 — https://bailian.console.aliyun.com
import { OpenAIEmbeddings } from '@langchain/openai';
import 'dotenv/config';

const useDashScope = Boolean(process.env.DASHSCOPE_API_KEY);

// 有百炼 Key 时优先用百炼；否则走智谱
export const embeddings = useDashScope
  ? new OpenAIEmbeddings({
      model: process.env.EMBEDDING_MODEL || 'text-embedding-v3',
      apiKey: process.env.DASHSCOPE_API_KEY,
      // text-embedding-v3 默认 1024 维；需与库表 vector(n) 一致
      dimensions: Number(process.env.EMBEDDING_DIMENSIONS || 1024),
      configuration: {
        baseURL:
          process.env.DASHSCOPE_BASE_URL ||
          'https://dashscope.aliyuncs.com/compatible-mode/v1',
      },
    })
  : new OpenAIEmbeddings({
      model: 'embedding-3',
      apiKey: process.env.ZHIPU_API_KEY,
      configuration: {
        baseURL: 'https://open.bigmodel.cn/api/paas/v4',
      },
    });
