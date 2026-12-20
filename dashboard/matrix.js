export function matrix(codes) {
  const [originalBefore, mutatedBefore, originalAfter, mutatedAfter] = codes;
  const table = document.createElement('table');
  table.className = 'matrix-table';

  const headerRow = table.createTHead().insertRow();
  const headers = ['Code tested', 'Old tests', 'With new test'];
  headers.forEach((headerText) => {
    const th = document.createElement('th');
    th.scope='col';
    th.textContent = headerText;
    headerRow.appendChild(th);
  });

  const body=table.createTBody();
  for(const [name,before,after] of [['Original',originalBefore,originalAfter],['Deliberate bug',mutatedBefore,mutatedAfter]]){
    const row=body.insertRow();
    const heading=document.createElement('th');
    heading.scope='row';
    heading.textContent=name;
    row.append(heading);
    for(const code of [before,after]){
      const td=row.insertCell();
      const labels=name==='Original'?['✓ Passed','Failed']:['Missed bug','✓ Caught bug'];
      td.textContent=labels[code]??'Not run';
      td.className=code===(name==='Original'?0:1)?'pass':'skipped';
    }
  }
  return table;
}
