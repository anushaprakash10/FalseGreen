import {tirionPath} from './paths.mjs';
import {spawnSync} from 'node:child_process';
export function repair(rule, suggestion) {
  const fn=rule.split('(')[0];
  const prompt = `Write a single line of JavaScript test code for a Node 24 ES module that uses the 'assert' module. The test should be a single assert.equal call that matches the given rule and suggestion. The rule is: ${rule}. Input hint only: ${suggestion}. Use exactly assert.equal(${fn}(...), expectedValue); The only available function is ${fn}. Do not include any prose, markdown, or extra text. Only return the test line for the exact threshold or supplied example (preserve string case and spaces), using the named function directly. /no_think`;
  const result = spawnSync(tirionPath(), [
    '--mode', 'ask',
    '--deny-tool', '*',
    '--reasoning-effort', 'none',
    '--prompt', prompt,
    '--format', 'result-json',
    '--prompt-permission-mode', 'fail-on-ask'
  ], {
    timeout: 180000,
    encoding: 'utf8'
  });
  if (result.status !== 0) {
    throw new Error(`Command failed with status ${result.status}`);
  }
  const finalText = JSON.parse(result.stdout).final_text.split('</think>').at(-1).trim();
  return finalText.replace(/^```(?:javascript|js)?\s*|```$/g, "").trim();
}