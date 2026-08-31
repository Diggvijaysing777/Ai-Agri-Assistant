function scrollTo(id){ document.getElementById(id).scrollIntoView({behavior:'smooth'}); }

// TABS
function swTab(btn, id){
  document.querySelectorAll('.tb').forEach(b=>b.classList.remove('active'));
  document.querySelectorAll('.tc').forEach(c=>c.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(id).classList.add('active');
}

// DISEASE
function analyzeDisease(e){
  const file = e.target.files[0]; if(!file) return;
  const reader = new FileReader();
  reader.onload = function(ev){
    const img = document.getElementById('prevImg');
    img.src = ev.target.result; img.style.display='block';
    document.getElementById('upIcon').textContent='⏳';
    document.getElementById('upText').textContent='Analyzing with AI…';
    setTimeout(showDiseaseResult, 2200);
  };
  reader.readAsDataURL(file);
}
function showDiseaseResult(){
  document.getElementById('upIcon').textContent='✅';
  document.getElementById('upText').textContent='Analysis complete!';
  document.getElementById('dBadge').textContent='🔴 Early Blight Detected • 91% confidence';
  document.getElementById('dBox').innerHTML=`<h4>🦠 Early Blight (Alternaria solani)</h4>
    <p><strong>Severity:</strong> <span style="color:var(--amber)">Moderate</span></p>
    <p style="margin-top:6px"><strong>Cause:</strong> Fungal infection spread in warm, humid weather. Yellow-brown spots with concentric rings on leaves.</p>`;
  document.getElementById('disRes').classList.add('show');
  document.getElementById('treatBox').innerHTML=`
    <div style="margin-bottom:14px"><div style="font-weight:700;color:var(--green);margin-bottom:6px">💊 Chemical Treatment</div>
    <div style="font-size:0.84rem;background:var(--bg);padding:10px;border-radius:8px;line-height:1.6">Spray Mancozeb 75WP @ 2g/L water every 7 days. Apply 3–4 times. Or Chlorothalonil 75WP.</div></div>
    <div style="margin-bottom:14px"><div style="font-weight:700;color:var(--green);margin-bottom:6px">🌿 Natural Remedies</div>
    <ul class="rlist">
      <li>Neem oil spray @ 5ml/L water every 5 days</li>
      <li>Copper-based Bordeaux mixture (1%) spray</li>
      <li>Remove &amp; burn infected leaves immediately</li>
      <li>Apply turmeric-lime paste on stem lesions</li>
    </ul></div>
    <div><div style="font-weight:700;color:var(--green);margin-bottom:6px">🛡 Prevention</div>
    <div style="font-size:0.84rem;color:var(--muted);line-height:1.6">Avoid overhead irrigation. Maintain plant spacing. Rotate crops. Use disease-resistant seeds.</div></div>`;
  const score=62, circ=220, off=circ-(score/100)*circ;
  document.getElementById('hscore').textContent=score+'/100';
  const ring=document.getElementById('hring');
  ring.style.strokeDashoffset=off;
  ring.style.stroke=score>70?'#7ec828':score>45?'#f5a623':'#e05252';
}

// WEATHER
function refreshWeather(){
  const ts=['22°C','24°C','26°C','28°C','30°C','32°C'];
  const ds=['☀️ Clear Sky','⛅ Partly Cloudy','🌤 Mostly Sunny','🌧 Light Rain'];
  document.getElementById('wTemp').textContent=ts[Math.floor(Math.random()*ts.length)];
  document.getElementById('wDesc').textContent=ds[Math.floor(Math.random()*ds.length)];
}

// PRICE CHART
let pChart;
const crops={
  Wheat: {d:[1900,1950,2020,2100,2180,2250,2340],cur:'₹2,180',pred:'₹2,340',msp:'₹2,015',chg:'▲ +3.2%',up:true,adv:'Wheat prices rising. Best sell window: 3rd week of April. Expected +7.3%.'},
  Rice:  {d:[2200,2280,2350,2400,2450,2380,2500],cur:'₹2,450',pred:'₹2,500',msp:'₹2,183',chg:'▲ +2.1%',up:true,adv:'Rice stable. Good time to sell. Watch for import news next month.'},
  Maize: {d:[1400,1480,1550,1620,1680,1700,1750],cur:'₹1,680',pred:'₹1,750',msp:'₹1,590',chg:'▲ +4.0%',up:true,adv:'Maize demand rising due to ethanol policy. Hold 2 more weeks.'},
  Tomato:{d:[800,1200,600,1800,2400,1600,900],cur:'₹2,400',pred:'₹900',msp:'N/A',chg:'▼ -62%',up:false,adv:'Tomato prices will fall sharply. Sell immediately. Oversupply expected.'},
  Onion: {d:[1200,1500,1800,2200,1900,1600,1400],cur:'₹1,900',pred:'₹1,400',msp:'N/A',chg:'▼ -12%',up:false,adv:'Onion prices declining. Release stock in next 10 days.'},
  Potato:{d:[900,1100,1200,1400,1300,1250,1100],cur:'₹1,300',pred:'₹1,100',msp:'N/A',chg:'▼ -5.4%',up:false,adv:'Potato prices moderate. Consider processing (chips, starch) for better margin.'}
};
function selCrop(el,name){
  document.querySelectorAll('.chip').forEach(c=>c.classList.remove('active'));
  el.classList.add('active');
  const d=crops[name];
  document.getElementById('pCur').textContent=d.cur;
  document.getElementById('pPred').textContent=d.pred;
  document.getElementById('pMSP').textContent=d.msp;
  document.getElementById('pChg').textContent=d.chg;
  document.getElementById('pChg').className='pc '+(d.up?'up':'dn');
  document.getElementById('pAdvice').textContent=d.adv;
  if(pChart){pChart.data.datasets[0].data=d.d;pChart.update();}
}
function initPriceChart(){
  const ctx=document.getElementById('priceChart').getContext('2d');
  pChart=new Chart(ctx,{type:'line',data:{
    labels:['Oct','Nov','Dec','Jan','Feb','Mar','Apr (pred)'],
    datasets:[
      {label:'Price ₹/Q',data:crops.Wheat.d,borderColor:'#2d6a1f',backgroundColor:'rgba(126,200,40,0.12)',tension:0.4,fill:true,borderWidth:2.5,pointRadius:4,pointBackgroundColor:'#2d6a1f',pointBorderColor:'#fff',pointBorderWidth:2},
      {label:'MSP',data:[2015,2015,2015,2015,2015,2015,2015],borderColor:'#f5a623',borderDash:[5,4],tension:0,fill:false,borderWidth:1.5,pointRadius:0}
    ]
  },options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'top',labels:{boxWidth:10,font:{size:10}}}},scales:{y:{grid:{color:'rgba(0,0,0,0.05)'},ticks:{font:{size:10}}},x:{grid:{display:false},ticks:{font:{size:10}}}}}});
}

function initYieldChart(){
  new Chart(document.getElementById('yieldChart').getContext('2d'),{type:'bar',data:{labels:['2019','2020','2021','2022','2023','2024'],datasets:[{label:'Wheat',data:[18,20,19,22,24,26],backgroundColor:'#7ec828'},{label:'Rice',data:[22,21,24,25,23,27],backgroundColor:'#2d6a1f'},{label:'Maize',data:[16,18,17,20,22,24],backgroundColor:'#f5a623'}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'top',labels:{boxWidth:10,font:{size:10}}}},scales:{x:{grid:{display:false},ticks:{font:{size:10}}},y:{grid:{color:'rgba(0,0,0,0.05)'},ticks:{font:{size:10}}}}}});
}
function initMktChart(){
  new Chart(document.getElementById('mktChart').getContext('2d'),{type:'radar',data:{labels:['Wheat','Rice','Maize','Tomato','Onion','Potato'],datasets:[{label:'Local Mandi',data:[72,80,58,90,65,55],borderColor:'#7ec828',backgroundColor:'rgba(126,200,40,0.15)',borderWidth:2},{label:'Online/Export',data:[82,75,70,85,78,62],borderColor:'#f5a623',backgroundColor:'rgba(245,166,35,0.1)',borderWidth:2}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'top',labels:{boxWidth:10,font:{size:10}}}},scales:{r:{ticks:{font:{size:9}}}}}});
}
function initWxChart(){
  new Chart(document.getElementById('wxChart').getContext('2d'),{type:'line',data:{labels:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],datasets:[{label:'Temp °C',data:[8,10,16,22,28,32,30,28,24,18,12,8],borderColor:'#e05252',fill:false,tension:0.4,yAxisID:'y',borderWidth:2,pointRadius:3},{label:'Rain mm',data:[25,20,18,12,10,80,180,200,120,40,15,20],borderColor:'#4ab3e8',backgroundColor:'rgba(74,179,232,0.15)',fill:true,tension:0.4,yAxisID:'y1',borderWidth:2,pointRadius:3}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'top',labels:{boxWidth:10,font:{size:10}}}},scales:{y:{type:'linear',position:'left',ticks:{font:{size:9}},grid:{color:'rgba(0,0,0,0.05)'}},y1:{type:'linear',position:'right',ticks:{font:{size:9}},grid:{display:false}},x:{grid:{display:false},ticks:{font:{size:9}}}}}});
}
function initDiseaseChart(){
  new Chart(document.getElementById('diseaseChart').getContext('2d'),{type:'bar',data:{labels:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],datasets:[{label:'Fungal',data:[5,6,8,14,18,22,28,30,20,12,7,5],backgroundColor:'#e05252'},{label:'Bacterial',data:[3,4,5,8,10,15,18,20,12,7,4,3],backgroundColor:'#f5a623'},{label:'Pest',data:[8,6,12,20,25,18,15,22,18,14,9,7],backgroundColor:'#4ab3e8'}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'top',labels:{boxWidth:10,font:{size:10}}}},scales:{x:{stacked:true,grid:{display:false},ticks:{font:{size:9}}},y:{stacked:true,grid:{color:'rgba(0,0,0,0.05)'},ticks:{font:{size:9}}}}}});
}

// VOICE
let recog=null, vLang='hi-IN', vActive=false;
const vRes={
  'पीले धब्बे':'गेहूं में पीले धब्बे येलो रस्ट (Yellow Rust) हो सकती है। Propiconazole 25EC @ 1ml/L पानी में मिलाकर स्प्रे करें। नीम का तेल भी प्रभावी है। 7 दिन बाद दोबारा करें।',
  'मौसम':'आज सोलन में तापमान 28°C है। बुधवार को हल्की बारिश की संभावना है। फसल छिड़काव आज कर सकते हैं।',
  'टमाटर':'टमाटर का मंडी भाव ₹2,400 प्रति क्विंटल है। अगले 2 हफ्तों में कीमत गिरेगी। जल्दी बेचें।',
  'कीटनाशक':'घरेलू कीटनाशक: 100g लहसुन + 5 लाल मिर्च पीसकर 1L पानी में मिलाएं। छानकर स्प्रे करें। नीम की पत्तियां उबालकर भी उपयोग करें।',
  'sow wheat':'Best time to sow wheat in Himachal Pradesh is Oct 20 – Nov 15. Use HD-2967 or PBW-550. Seed rate: 40-45 kg per acre.',
  '_hi':'आपका प्रश्न मिल गया। Disease Detection और Analytics section भी देखें। हम आपकी मदद के लिए यहाँ हैं।',
  '_en':'Thank you for your question. Please also check the Disease Detection section for crop-specific advice.'
};
function setLang(btn,lang){
  document.querySelectorAll('.lbtn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active'); vLang=lang;
  document.getElementById('vStat').textContent=(lang.startsWith('en')?'English selected':'भाषा चुनी गई')+' | Tap to speak';
}
function startVoice(){
  if(!('webkitSpeechRecognition' in window)&&!('SpeechRecognition' in window)){
    document.getElementById('vTrans').textContent='Speech recognition not supported. Please use Chrome browser.\nक्रोम ब्राउज़र उपयोग करें।';
    return;
  }
  if(vActive){stopVoice();return;}
  recog=new(window.SpeechRecognition||window.webkitSpeechRecognition)();
  recog.lang=vLang; recog.continuous=false; recog.interimResults=true;
  recog.onstart=()=>{
    vActive=true;
    document.getElementById('vBtn').classList.add('on');
    document.getElementById('vBtn').textContent='⏹';
    document.getElementById('vStat').textContent='🔴 Listening… सुन रहा हूँ…';
    document.getElementById('vTrans').textContent='…';
    document.getElementById('vResp').classList.remove('show');
    document.querySelectorAll('.wb').forEach(b=>b.classList.add('on'));
  };
  recog.onresult=(e)=>{
    let interim='',final='';
    for(let i=e.resultIndex;i<e.results.length;i++){if(e.results[i].isFinal)final+=e.results[i][0].transcript;else interim+=e.results[i][0].transcript;}
    document.getElementById('vTrans').textContent=final||interim||'…';
    if(final)procVoice(final);
  };
  recog.onerror=()=>{ document.getElementById('vTrans').textContent='माइक्रोफोन की अनुमति दें | Allow microphone access'; stopVoice(); };
  recog.onend=stopVoice;
  recog.start();
}
function stopVoice(){
  vActive=false;
  if(recog){try{recog.stop();}catch(e){}}
  document.getElementById('vBtn').classList.remove('on');
  document.getElementById('vBtn').textContent='🎙';
  document.getElementById('vStat').textContent='Tap again to speak | दोबारा बोलें';
  document.querySelectorAll('.wb').forEach(b=>b.classList.remove('on'));
}
function procVoice(text){
  let resp=null;
  for(const k in vRes){if(k!=='_hi'&&k!=='_en'&&text.includes(k)){resp=vRes[k];break;}}
  if(!resp)resp=vLang.startsWith('en')?vRes['_en']:vRes['_hi'];
  const el=document.getElementById('vResp');
  el.textContent='💬 '+resp; el.classList.add('show');
  if('speechSynthesis' in window){
    const u=new SpeechSynthesisUtterance(resp);
    u.lang=vLang; u.rate=0.88; speechSynthesis.speak(u);
  }
}
function simV(text){
  document.getElementById('vTrans').textContent=text;
  procVoice(text);
  document.getElementById('voice').scrollIntoView({behavior:'smooth'});
}

window.addEventListener('DOMContentLoaded',()=>{
  initPriceChart(); initYieldChart(); initMktChart(); initWxChart(); initDiseaseChart();
});
