const $ = id => document.getElementById(id);
const modal = $('case');
const menu = document.querySelector('.menu');
function toggleMenu(open) {
  $('mobile').hidden = !open;
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close' : 'Menu';
}
menu.onclick = () => toggleMenu($('mobile').hidden);
$('mobile').onclick = () => toggleMenu(false);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !$('mobile').hidden) { toggleMenu(false); menu.focus(); }
});
const sample = {
  A: {Nov:[[8,1,0],[12,2,0],[10,0,1],[16,3,0],[19,2,1],[11,1,0]],Oct:[[13,2,1],[15,1,0],[11,3,0],[17,2,1],[20,4,0],[15,2,0]]},
  B: {Nov:[[18,4,1],[22,3,0],[16,2,1],[28,4,0],[32,5,0],[20,4,2]],Oct:[[24,2,0],[21,3,2],[29,5,0],[30,2,1],[36,4,1],[27,3,0]]}
};
const header = title => '<span class="sheet"><span class="title">'+title+'<small>Sample data</small></span>';
const row = (a,head=false) => '<span class="row'+(head?' hd':'')+'">'+a.map(v=>'<span>'+v+'</span>').join('')+'</span>';
const band = s => '<span class="band">'+s+'</span>';
function report(cover=false) {
  const sales = [ ['Total orders','1,000','1,200','+20%'],['Completed','900','1,110','+23.3%'],['Cancelled','100','90','−10%'],['Cancellation rate','10.0%','7.5%','−2.5 pp'],['Net sales','72,000,000','86,400,000','+20%'] ];
  const costs = [['Campaign discount','2,000,000','2,400,000','+20%'],['Product ads','4,500,000','5,400,000','+20%'],['Other marketing','2,500,000','3,000,000','+20%'],['Marketing cost','9,000,000','10,800,000','+20%'],['Marketing ratio','12.5%','12.5%','0 pp']];
  return header('Before &amp; After')+row(['Metric','Before','After','Change'],true)+band('Sales performance')+sales.map(a=>row(a)).join('')+band('Marketing performance')+costs.slice(cover?3:0).map(a=>row(a)).join('')+'</span>';
}
function log() {
  const runs = [['Before + After','Success','26.4 s','3,140'],['Before','Success','14.2 s','1,250'],['After','Success','18.6 s','1,874'],['Before + After','Blocked','0.0 s','0'],['Before + After','Success','35.8 s','5,460']];
  return header('Execution log')+row(['Action','Status','Duration','Rows'],true)+runs.map(a=>row(a)).join('')+'</span>';
}
function chart(sku='A',month='Nov') {
  const vals = sample[sku][month], days=[1,4,8,14,21,28], colors=['#137c73','#f58565','#e8b735'], names=['Completed','Cancelled','Returned'];
  const totals = vals.reduce((a,b)=>a.map((v,i)=>v+b[i]),[0,0,0]);
  const max = Math.ceil(Math.max(...vals.flat())/10)*10;
  const grid = Array.from({length:5},(_,i)=>'<path d="M40 '+(16+i*44)+'h548" stroke="#dce3e9"/><text x="30" y="'+(21+i*44)+'" text-anchor="end">'+(max-i*max/4)+'</text>').join('');
  const bars = vals.map((d,i)=>{
    const x = 86+i*91;
    return '<g><title>'+days[i]+' '+month+' · '+d.map((v,j)=>v+' '+names[j].toLowerCase()).join(', ')+'</title>'+d.map((v,j)=>{
      const h=v/max*176;
      return '<rect x="'+(x-29+j*21)+'" y="'+(192-h)+'" width="17" height="'+h+'" rx="1" fill="'+colors[j]+'"/>';
    }).join('')+'<text text-anchor="middle" x="'+x+'" y="217">'+days[i]+' '+month+'</text></g>';
  }).join('');
  const counts=[totals.reduce((a,b)=>a+b,0),...totals];
  return header('Clearance by SKU · '+sku)+'<span class="leg">'+names.map((s,i)=>'<span style="--key:'+colors[i]+'">'+s+'</span>').join('')+'</span><svg class="chart" viewBox="0 0 600 238" role="img" aria-label="Units by order status on six selected dates in '+month+'" fill="#44536a" font-size="16">'+grid+bars+'</svg><span class="stats">'+['Ordered',...names].map((s,i)=>'<span><b>'+counts[i]+'</b>'+s+'</span>').join('')+'</span></span>';
}
$('neoCover').innerHTML=report(true);
$('trackerCover').innerHTML=chart();
const neo = `<div class="story"><h2 id="caseName">NEO Profit Analysis</h2>
<p>At AHA Commerce, comparing two periods meant preparing marketplace order exports twice. A change in sales could hide a change in costs, so I needed both periods to use the same calculations.</p>
<h3>What I built</h3><p>I wrote the Apps Script automation for the existing AnProf spreadsheet. It prepares Shopee and TikTok Shop data, checks prices and runs either period separately or both together. I added an execution log to trace failed runs.</p></div>
<div class="controls"><button id="report" aria-pressed="true">Report</button><button id="log" aria-pressed="false">Execution log</button></div>
<div class="demo" id="panel" tabindex="0" aria-live="polite"></div>
<p class="note">Recreated workbook with fictional figures. Amounts are in IDR. “pp” means percentage points.</p>
<div class="story"><h3>What the example shows</h3><p>Net sales rose 20%, but marketing costs rose at the same pace. The team still spent Rp125 on marketing for every Rp1,000 in net sales.</p>
<h3>From the actual execution log</h3><p>Between 11 August and 22 December 2026, 414 of 426 runs completed successfully. Eight ended in errors and four were blocked. The median time for 184 successful combined runs was 32.2 seconds.</p>
<p class="note">The log recorded 1,936,871 processed rows across repeated runs. A successful run records script completion, not the accuracy of the financial calculations.</p></div>`;
const tracker = `<div class="story"><h2 id="caseName">Clearance Tracker</h2>
<p>How many clearance units actually sold? The two marketplaces used different status labels. Counting every order as a sale would include products that were cancelled or returned.</p>
<h3>What I built</h3><p>I created a Google Sheets tracker that standardizes dates, SKU codes and order statuses. The team can compare two SKUs by day or month and check why customers cancelled.</p></div>
<div class="controls"><label>SKU <select id="sku"><option value="A">A</option><option value="B">B</option></select></label><label>Month <select id="month"><option value="Nov">November</option><option value="Oct">October</option></select></label></div>
<div class="demo" id="panel" tabindex="0" aria-live="polite"></div>
<p class="note">Recreated chart with fictional quantities from six dates. Totals cover only the dates shown.</p>
<div class="story"><h3>Reading the selection</h3><p id="finding" aria-live="polite"></p>
<h3>Source data</h3><p>The source sheets contained 12,287 Shopee rows and 2,720 TikTok Shop rows with an order status. Those 15,007 rows include products outside the clearance selection and may contain several lines per order.</p></div>`;
function showCase(id){
  const first = id==='neo';
  $('detail').innerHTML=first?neo:tracker;
  if(first){
    function change(isReport){
      $('report').setAttribute('aria-pressed',String(isReport));
      $('log').setAttribute('aria-pressed',String(!isReport));
      $('panel').innerHTML=isReport?report():log();
    }
    $('report').onclick=()=>change(true);
    $('log').onclick=()=>change(false);
    change(true);
  } else {
    function change(){
      const s=$('sku').value,m=$('month').value;
      $('panel').innerHTML=chart(s,m);
      const data=sample[s][m], c=data.reduce((a,v)=>a+v[1],0),r=data.reduce((a,v)=>a+v[2],0),total=data.flat().reduce((a,v)=>a+v,0);
      $('finding').textContent='Of '+total+' units ordered for SKU '+s+', '+(total-c-r)+' were completed, '+c+' were cancelled and '+r+' were returned. Counting all ordered units as sold would overstate completed sales by '+(c+r)+' units.';
    }
    $('sku').onchange=$('month').onchange=change;
    change();
  }
  modal.showModal();
  modal.scrollTop=0;
}
document.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>showCase(b.dataset.id));
$('close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
