export function matrix(codes) {
  const [originalBefore, mutatedBefore, originalAfter, mutatedAfter] = codes;
  const table = document.createElement('table');
  table.className = 'matrix-table';

  const headerRow = table.createTHead().insertRow();
  const headers = ['Implementation', 'Existing suite', 'With proposal'];
  headers.forEach((headerText) => {
    const th = document.createElement('th');
    th.scope='col';
    th.textContent = headerText;
    headerRow.appendChild(th);
  });

  const body=table.createTBody();
  for(const [name,before,after] of [['Original',originalBefore,originalAfter],['Mutant',mutatedBefore,mutatedAfter]]){
    const row=body.insertRow();
    const heading=document.createElement('th');
    heading.scope='row';
    heading.textContent=name;
    row.append(heading);
    for(const code of [before,after]){
      const td=row.insertCell();
      td.textContent=({0:'✓ Pass',1:'× Fail'})[code]??'Not run';
      td.className=({0:'pass',1:'fail'})[code]??'skipped';
    }
  }
  return table;
}
