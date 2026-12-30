const base=new URL('.',document.currentScript.src).href;
const $=s=>document.querySelector(s);
for(let i=0;i<147;i++){
 const y=1-2*(i+.5)/147,r=Math.sqrt(1-y*y),a=i*2.399963;
 const dot=document.createElementNS("http://www.w3.org/2000/svg","circle");
 for(const [key,value] of Object.entries({cx:14*r*Math.cos(a),cy:14*y,r:.94,fill:"#195bc6",opacity:.6+.4*r*Math.sin(a)}))dot.setAttribute(key,value);
 $('#sphere').append(dot);
}
const img=$('#pipeline'),motion=$('#motion');
let playing=false;
function play(on){
 playing=on;
 img.src=base+(on?'assets/nebula.png':'assets/architecture.png');
 motion.textContent=on?'Show still':'Play animation';
}
motion.onclick=()=>play(!playing);
play(!matchMedia('(prefers-reduced-motion: reduce)').matches);
const sets=document.querySelectorAll('[data-set]'),modes=document.querySelectorAll('[data-mode]');
let dataset='matterport',mode='7';
const names={matterport:'Matterport3D',stanford:'Stanford 2D-3D-S',s3d:'Structured3D'};
const inputs=['ERP RGB','RGB<sub>P</sub>'];
const uncertainty=['Aleatoric uncertainty<sub>P</sub>','Epistemic uncertainty<sub>P</sub>'];
const compare=[...inputs,'ERP depth GT','Depth GT<sub>P</sub>','U-Net †','U-Net ‡','ViT–DPT †','ViT–DPT ‡','NEBULA †<sub>P</sub>','NEBULA †<sub>I</sub>'];
const depth=[...inputs,'Predicted depth<sub>P</sub>','Depth GT<sub>P</sub>',...uncertainty,'Predicted depth<sub>I</sub>','ERP depth GT'];
const seg=[...inputs,'Predicted semantic<sub>P</sub>','GT semantic<sub>P</sub>',...uncertainty,'Predicted semantic<sub>I</sub>','ERP semantic GT'];
const expanded={depth:false,seg:false};
function render(id){
 const semantic=id==='seg',unc=!semantic&&mode==='unc';
 const labels=semantic?seg:unc?depth:compare;
 const groups=semantic?['stanford']:dataset==='all'?['s3d','stanford','matterport']:[dataset];
 const page=semantic?40:unc?{stanford:42,matterport:43,s3d:44}[dataset]:mode;
 const grid=$('#'+id+'grid'),toggle=$('#'+id+'more');
 const total=catalog[page+'-'+groups[0]].length;
 toggle.hidden=total<=3;
 toggle.textContent=expanded[id]?'Show first 3 scenes':'Show all '+total+' scenes';
 toggle.setAttribute('aria-expanded',String(expanded[id]));
 const row=labels.map((s,i)=>'<th scope="col">'+s+'</th>').join('');
 let html='<table class="matrix '+(labels===compare?'models':'')+'"><thead><tr>'+row+'</tr></thead>';
 for(const ds of groups){
  const key=page+'-'+ds;
  html+='<tbody><tr><th scope="rowgroup" colspan="'+labels.length+'">'+names[ds]+'</th></tr>';
  for(const n of catalog[key].slice(0,expanded[id]?total:3)){
   html+='<tr>'+labels.map((s,i)=>'<td><img src="'+base+'assets/scenes/'+key+'-'+n+'-'+i+'.png" width="512" height="256" loading="lazy" alt="'+names[ds]+' '+n+' · '+s.replace(/<[^>]+>/g,'')+'"></td>').join('')+'</tr>';
  }
  html+='</tbody>';
 }
 grid.innerHTML=html+'</table>';
 grid.scrollLeft=0;
 $('#'+id+'note').textContent='Paper p. '+page+' · '+(semantic?'Class probabilities are interpolated before assigning the final class.':unc?'Depth and uncertainty are shown at the sampled points alongside the interpolated depth map.':'† Fibonacci supervision · ‡ ERP supervision. Both NEBULA views use the same point predictions.');
}
function show(){
 if(mode!=='7'&&dataset==='all')dataset='matterport';
 sets.forEach(b=>{b.hidden=b.dataset.set==='all'&&mode!=='7';b.setAttribute('aria-pressed',String(b.dataset.set===dataset))});
 modes.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
 $('#examples h2').textContent=mode==='unc'?'Depth and uncertainty':'Depth predictions across models';
 expanded.depth=false;render('depth');
}
sets.forEach(b=>b.onclick=()=>{dataset=b.dataset.set;show()});
modes.forEach(b=>b.onclick=()=>{mode=b.dataset.mode;show()});
for(const id of ['depth','seg'])$('#'+id+'more').onclick=()=>{expanded[id]=!expanded[id];render(id)};
show();render('seg');
$('#copy').onclick=async function(){
 try{await navigator.clipboard.writeText($('pre').textContent);this.textContent='Copied'}
 catch{const range=document.createRange();range.selectNodeContents($('pre'));const s=getSelection();s.removeAllRanges();s.addRange(range);this.textContent='Selected for copy'}
 setTimeout(()=>this.textContent='Copy BibTeX',2500)
}

// Match anchor offsets to the actual header, including enlarged text.
if (typeof ResizeObserver !== 'undefined') {
  const header = document.querySelector('body > header');
  if (header) {
    const syncHeader = () => document.documentElement.style.setProperty('--header-height', header.offsetHeight + 'px');
    syncHeader();
    new ResizeObserver(syncHeader).observe(header);
  }
}
