export function neighborhood(item, used) {
  const numbers = new Set();
  const { from, to } = item;
  const regex = /-?\d+/g;
  const matches = String(from).match(regex) || [];
  const numbersFrom = matches.map(Number);
  const numbersTo = String(to).match(regex) || [];
  const numbersToNum = numbersTo.map(Number);

  // Combine all numbers from both ranges
  const allNumbers = [...numbersFrom, ...numbersToNum];

  // Add n-1, n, n+1 for each number
  for (const num of allNumbers) {
    if (num >= 0) {
      numbers.add(num);
      if(num>0)numbers.add(num - 1);
      numbers.add(num + 1);
    }
  }

  if(!numbers.size){numbers.add(0);numbers.add(1);}
  for (const num of used) {
    numbers.delete(num);
  }

  // Convert to array and remove duplicates
  return Array.from(numbers);
}