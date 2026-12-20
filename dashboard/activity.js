export function renderChart(svg,events,start,end) {
  const counts = new Array(72).fill(0);
  for (const event of events) {
    const timestamp = new Date(event.timestamp).getTime();
    if (timestamp >= start && timestamp <= end) {
      const index = Math.floor((timestamp-start)/Math.max(1,end-start)*72);
      counts[Math.min(71,index)]++;
    }
  }
  svg.replaceChildren();
  svg.setAttribute('viewBox','0 0 720 90');
  const ns='http://www.w3.org/2000/svg';
  const peak=Math.max(1,...counts);
  counts.forEach((n,i)=>{
    const h=n*84/peak;
    const bar=document.createElementNS(ns,'rect');
    bar.setAttribute('x',i*10);
    bar.setAttribute('y',88-Math.max(2,h));
    bar.setAttribute('width',6);
    bar.setAttribute('height',Math.max(2,h));
    bar.setAttribute('rx',2);
    bar.setAttribute('fill',n?'#63dfb0':'#343e52');
    const title=document.createElementNS(ns,'title');
    title.textContent=n+' events at '+new Date(start+(end-start)*i/72).toISOString().slice(11,19)+' UTC';
    bar.append(title);
    svg.append(bar);
  });
}
