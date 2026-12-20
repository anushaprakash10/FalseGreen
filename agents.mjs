// agents.mjs
import { createOllamaChatProvider, runAgent } from '@future-agi/omega-core';

const provider = format => createOllamaChatProvider({
  baseUrl: 'http://127.0.0.1:11434',
  model: 'qwen3:4b',
  think: false,
  format,
  timeoutMs: 240000,
  options: {num_predict: 512,temperature:0.1},
  numCtx: 16384
});

const helper = async (name, instructions, prompt, choices) => {
  const model=provider({type:'object',properties:{action:{type:'string',enum:choices},answer:{type:'string',maxLength:180}},required:['action','answer']});
  const result = await runAgent({ name, instructions, model: model.id }, prompt + ' /no_think', { providers: [model] });
  const data=JSON.parse(result.content);
  if(!choices.includes(data.action)||typeof data.answer!=='string')throw new SyntaxError('Invalid agent response');
  return data;
};

export async function inspect(item, findings=[]) {
  const {action,answer}=await helper('Inspector','Select a strategy. Recommend a discriminating input only, no expected output.',
    `Sonar rules: ${findings.join(',')}. ${item.rule} Change ${item.from} to ${item.to}`,
    ['boundary','sign','precision','format']);
  return action+' — '+answer;
}

export async function review(rule, line, verified, reason) {
  const result=await helper('Reviewer','Escalate if unverified or contract is ambiguous. Otherwise recommend review. Briefly explain.',
    JSON.stringify({rule,line,verified,reason}),['review','escalate']);
  return {escalated:!verified||result.action!=='review',review:result.answer};
}
