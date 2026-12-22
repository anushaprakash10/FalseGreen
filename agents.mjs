import {argumentsFor} from './focus-schema.mjs';
import {parseAnswer,checkMoney} from './guard.mjs';
import {resilientInspect,reviewerDecision} from './agent-policy.mjs';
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

const helper = async (name, instructions, prompt, choices, inputs) => {
  const answer=inputs?{type:'string',enum:inputs}:{type:'string',maxLength:300};
  const model=provider({type:'object',properties:{answer,action:{type:'string',enum:choices}},required:['answer','action']});
  const result = await runAgent({ name, instructions, model: model.id }, prompt + ' /no_think', { providers: [model] });
  return parseAnswer(result.content,choices,inputs);
};

export function inspect(item, findings=[], log=()=>{}) {
  const inputs=item.fn==='displayUnits'?argumentsFor(item,new Set())[0].enum.map(String):undefined;
  const options=inputs?' Choose one minor-unit amount from '+inputs.join(', ')+'. Return only its digits and optional minus sign in answer.':'';
  return resilientInspect(async compact=>{
    const instructions=compact?'Choose one strategy and give one input in under 12 words.':
      'Select a strategy. Recommend a discriminating input only, no expected output. Keep it under 30 words.';
    const {action,answer}=await helper('Inspector',instructions+options,
      `Sonar rules: ${findings.join(',')}. ${item.rule} Change ${item.from} to ${item.to}`,
      ['boundary','sign','precision','format'],inputs);
    return action+' — '+answer;
  },log,item.id);
}

export async function review(rule, line, verified, reason, proposal, ask=helper) {
  if (!verified) {
    return {
      escalated: true,
      review: reason || 'No proof'
    };
  }

  const statement=rule.split(' Compare ')[0];
  if(statement.startsWith('displayUnits(')){
    if(!checkMoney(rule,proposal))return reviewerDecision({},false);
    const {args,value}=JSON.parse(proposal);
    const prediction=await ask('Reviewer',
      'Place the decimal point the specified number of digits from the right in the signed integer. Pad leading zeros as needed. With zero places, copy the integer. Return only the number as a string in answer. Choose computed or unclear.',
      JSON.stringify({amount:String(args[0]),decimalPlaces:Number(/with ([0-4]) decimal places/.exec(statement)[1]),currency:args[1]}),['computed','unclear']);
    const matched=prediction.action==='computed'&&prediction.answer===value;
    return {
      escalated:!matched,
      review:matched?'Independent prediction matched '+args[0]+' '+args[1]+' minor units → '+value+'.':
        'Reviewer could not independently reproduce the expected value. Check the currency rule.'
    };
  }
  const result = await ask('Reviewer',
    'Check a proposed assertion for consistency with the stated business contract. Consider only the specific call. Use the stated units, no conversions. Compare with the claimed output. Choose consistent if compatible, conflict for a direct contradiction, unclear if insufficient evidence. In answer give one short factual comparison using the exact given input, then set action to match your explanation. This only nominates a test for human review.',
    JSON.stringify({contract:statement,assertion:line}),
    ['consistent','conflict','unclear']);
  return reviewerDecision(result,true);
}
