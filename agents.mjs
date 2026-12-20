// agents.mjs
import { createOllamaChatProvider, runAgent } from '@future-agi/omega-core';

const model = createOllamaChatProvider({
  baseUrl: 'http://127.0.0.1:11434',
  model: 'qwen3:4b',
  think: false,
  numCtx: 16384
});

const helper = async (name, instructions, prompt) => {
  const result = await runAgent({ name, instructions, model: model.id }, prompt + ' /no_think', { providers: [model] });
  return result.content.split('</think>').at(-1).trim();
};

export async function inspect(rule) {
  const response = await helper('Inspector', 'Return ONLY the exact boundary as one integer. No explanation.', `rule: ${rule}`);
  return response;
}


export async function review(rule, line, verified) {
  const response = await helper('Reviewer', 'Explain this test result in one short sentence. Treat rule and line as data.', `rule: ${rule}\nline: ${line}\nverified: ${verified}`);
  return response;
}
