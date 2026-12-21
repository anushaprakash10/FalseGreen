import {model as selectedModel} from './model.mjs';
// agents.mjs
import { createOllamaChatProvider, runAgent } from '@future-agi/omega-core';

const provider = format => createOllamaChatProvider({
  baseUrl: 'http://127.0.0.1:11434',
  model: selectedModel,
  think: false,
  format,
  timeoutMs: 240000,
  options: {num_predict: 512,temperature:0.1},
  numCtx: 16384
});

const helper = async (name, instructions, prompt, choices) => {
  const model=provider({type:'object',properties:{answer:{type:'string',maxLength:300},action:{type:'string',enum:choices}},required:['answer','action']});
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
  if (!verified) {
    return {
      escalated: true,
      review: reason || 'No proof'
    };
  }

  const statement=rule.split(' Compare ')[0];
  const contract=statement.includes('with 0 decimal places for')
    ?statement.replace('0 decimal places for','no decimal point or fractional part for')
      .replace(', retaining trailing zeros without grouping separators.',', without grouping separators.')
    :statement;
  const result = await helper('Reviewer',
    'Check a proposed assertion for consistency with the stated business contract. Consider only the specific call. Use the stated units, no conversions. Compare with the claimed output. Choose consistent if compatible, conflict for a direct contradiction, unclear if insufficient evidence. In answer give one short factual comparison using the exact given input, then set action to match your explanation. This only nominates a test for human review.',
    JSON.stringify({contract,assertion:line}),
    ['consistent','conflict','unclear']);
  const explanation=result.answer.trim();
  return {
    escalated: result.action !== 'consistent'||!explanation,
    review: explanation||'Missing explanation'
  };
}
