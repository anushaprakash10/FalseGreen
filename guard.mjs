export function parseAnswer(content, choices, inputs) {
  const {action,answer}=JSON.parse(content)??{};
  if(!choices.includes(action)) throw new SyntaxError('Unexpected agent action');
  if(typeof answer!=='string'||!answer.trim()||answer.length>300) throw new SyntaxError('Invalid agent explanation');
  if(inputs&&!inputs.includes(answer))throw new SyntaxError('Unexpected inspector input');
  return {action,answer:answer.trim()};
}

// The reviewer checks the written contract with integer digits, independently of displayUnits.
export function checkMoney(rule, proposal) {
  if (!rule.startsWith('displayUnits(')) return true;
  const match = /with ([0-4]) decimal places for ([A-Z]{3}),/.exec(rule);
  if (!match) return false;
  try {
    const {args,value} = JSON.parse(proposal);
    if (!Array.isArray(args)||args.length!==2) return false;
    const [amount,code] = args;
    if (!Number.isSafeInteger(amount)||code!==match[2]) return false;
    const decimalCount = Number(match[1]);
    const paddedAmount = String(Math.abs(amount)).padStart(decimalCount+1,'0');
    const fixedDecimal = decimalCount
      ? paddedAmount.slice(0,-decimalCount)+'.'+paddedAmount.slice(-decimalCount)
      : paddedAmount;
    return value === (amount<0?'-':'')+fixedDecimal;
  } catch {
    return false;
  }
}
