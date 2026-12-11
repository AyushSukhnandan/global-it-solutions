(function(){
  var I = function(n){return '<svg class="ic" aria-hidden="true"><use href="#i-'+n+'"/></svg>'};

  /* Services, as listed on alrafayglobal.com */
  var SERVICES = [
    ['layers','SharePoint Consulting','Custom SharePoint solutions for document management, intranets, and enterprise collaboration.'],
    ['win','Microsoft 365','M365 deployment, migration, and optimization for modern workplace productivity.'],
    ['spark','Microsoft 365 Copilot','Readiness, licensing, data governance, rollout, and adoption for Microsoft 365 Copilot.'],
    ['azure','Azure Cloud','Azure infrastructure, migration, and managed cloud services for enterprise workloads.'],
    ['chip','Microsoft Foundry','Model selection, deployment, evaluation, and governance for enterprise generative AI solutions.'],
    ['flow','Power Platform','Power Apps, Power Automate, and Power BI solutions for business process automation.'],
    ['bot','AI Agents & Copilot Studio','Design and implement workflow agents with connected knowledge, approved actions, governance, and human oversight.'],
    ['brief','Dynamics 365','CRM and ERP implementation across Sales, Customer Service, Business Central, and Finance with Copilot.'],
    ['bars','Microsoft Fabric & BI','Unified analytics for data engineering and real-time insight, plus BI strategy, dashboards, and Power BI visualization.'],
    ['shield','Data Security & Governance','Information protection, compliance, and data governance across Microsoft 365.'],
    ['net','B2B Integration','EDI, API, and B2B integration solutions for supply chain and partner connectivity.'],
    ['cube','SaaS Product Consulting','End-to-end SaaS product development from architecture to launch and scale.']
  ];
  document.getElementById('svc').innerHTML = SERVICES.map(function(s){
    return '<article class="card">'+I(s[0])+'<h3>'+s[1].replace(/&/g,'&amp;')+'</h3><p>'+s[2]+'</p></article>';
  }).join('');

  var QUICK = [['win','Microsoft 365'],['cloud','Azure Cloud'],['chip','AI &amp; Copilot'],['bars','Data &amp; BI'],['shield','Security']];
  document.getElementById('quick').innerHTML = QUICK.map(function(q){
    return '<li><a href="#services">'+I(q[0])+'<span>'+q[1]+'</span></a></li>';
  }).join('');

  var INDS = [['bldg','Real Estate'],['home','Student Housing'],['stage','Performing Arts'],['brief','Consulting'],['heart','Nonprofit']];
  document.getElementById('inds').innerHTML = INDS.map(function(q){
    return '<li>'+I(q[0])+'<span>'+q[1]+'</span></li>';
  }).join('');

  /* Illustrations */
  var BLD = '<rect width="440" height="560" fill="url(#gSky)"/>'
    +'<circle cx="330" cy="120" r="150" fill="url(#gHalo)"/>'
    +'<polygon points="150,560 150,70 300,0 300,560" fill="url(#gGlassL)"/>'
    +'<polygon points="150,560 150,70 300,0 300,560" fill="url(#pGridL)"/>'
    +'<polygon points="300,560 300,0 440,36 440,560" fill="url(#gGlassR)"/>'
    +'<polygon points="300,560 300,0 440,36 440,560" fill="url(#pGridR)"/>'
    +'<polygon points="150,70 300,0 300,60 150,128" fill="#fff" opacity=".12"/>'
    +'<polygon points="0,560 0,250 90,215 90,560" fill="#0a1f55" opacity=".9"/>'
    +'<polygon points="0,560 0,250 90,215 90,560" fill="url(#pGridL)" opacity=".7"/>'
    +'<line x1="300" y1="0" x2="300" y2="560" stroke="#cfe4ff" stroke-opacity=".55"/>';
  document.querySelectorAll('[data-bld]').forEach(function(e){e.innerHTML = BLD});

  var meridians = '';
  [0,30,60,90,120,150].forEach(function(a){meridians += '<ellipse cx="200" cy="140" rx="'+(Math.abs(Math.cos(a*Math.PI/180))*104+4)+'" ry="104" fill="none" stroke="#9fd0ff" stroke-opacity=".45" stroke-width=".8"/>'});
  [-70,-35,0,35,70].forEach(function(y){meridians += '<ellipse cx="200" cy="'+(140+y*1.25)+'" rx="'+(Math.sqrt(10816-Math.pow(y*1.25,2)))+'" ry="'+(8+Math.abs(y)*0.05)+'" fill="none" stroke="#9fd0ff" stroke-opacity=".4" stroke-width=".8"/>'});
  var dots = '';
  [[150,100],[185,82],[232,108],[170,150],[215,160],[255,135],[140,180],[200,200],[245,185],[175,120]].forEach(function(p){dots += '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="2.2" fill="#d8ecff"/>'});
  document.querySelector('[data-globe]').innerHTML = '<svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a connected globe"><rect width="400" height="280" fill="#061534"/><circle cx="200" cy="140" r="170" fill="url(#gHalo)"/><circle cx="200" cy="140" r="104" fill="url(#gGlobe)"/>'+meridians+dots+'<path d="M150 100L185 82L232 108L255 135L215 160L170 150Z" fill="none" stroke="#bfe0ff" stroke-opacity=".7" stroke-width=".9"/><path d="M96 190c70 60 190 60 250-20" fill="none" stroke="#5aa5ff" stroke-width="1.2" opacity=".7"/></svg>';

  var office = '<svg viewBox="0 0 560 300" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><rect width="560" height="300" fill="#0a1b45"/>'
    +'<rect x="0" y="0" width="560" height="190" fill="url(#gSky)" opacity=".55"/>'
    +'<g stroke="#9cc4ff" stroke-opacity=".5" fill="none"><path d="M60 0V220M170 0V215M280 0V210M390 0V215M500 0V220M0 60H560M0 130H560"/></g>'
    +'<polygon points="0,300 560,300 560,230 0,236" fill="#0d1c3f"/>'
    +'<polygon points="90,240 480,240 440,268 140,268" fill="#e8f1ff"/>'
    +'<polygon points="140,268 440,268 436,276 144,276" fill="#9fb6dc"/>';
  [120,170,225,285,345,400,450].forEach(function(x,i){office += '<rect x="'+x+'" y="'+(212+(i%2)*4)+'" width="26" height="30" rx="7" fill="#0b1633"/>'});
  office += '<text x="285" y="150" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="64" fill="url(#gBlue)" opacity=".95">G</text></svg>';
  document.querySelector('[data-office]').innerHTML = office;

  var board = '<svg viewBox="0 0 400 276" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a glass boardroom"><rect width="400" height="276" fill="#0b2150"/>'
    +'<rect width="400" height="150" fill="url(#gSky)" opacity=".8"/>'
    +'<g stroke="#a7ccff" stroke-opacity=".45" fill="none"><path d="M50 0V170M130 0V165M210 0V162M290 0V165M370 0V170M0 50H400M0 105H400"/></g>'
    +'<polygon points="0,276 400,276 400,176 0,184" fill="#101f45"/>'
    +'<polygon points="50,190 360,190 330,222 80,222" fill="#eef4ff"/><polygon points="80,222 330,222 327,230 83,230" fill="#9db4da"/>';
  [78,120,166,214,262,310].forEach(function(x,i){board += '<rect x="'+x+'" y="'+(166+(i%2)*5)+'" width="22" height="26" rx="6" fill="#0a1432"/>'});
  board += '<rect x="154" y="62" width="92" height="52" rx="8" fill="#0a1a44" stroke="#4f95ff" stroke-opacity=".8"/><text x="200" y="102" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="38" fill="url(#gBlue)">G</text></svg>';
  document.querySelector('[data-boardroom]').innerHTML = board;

  var racks = '<svg viewBox="0 0 520 240" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><rect width="520" height="240" fill="#071a45"/>';
  for(var r=0;r<7;r++){
    var x = 70 + r*62;
    racks += '<rect x="'+x+'" y="8" width="52" height="226" rx="3" fill="#0a2a6b" stroke="#3d8bff" stroke-opacity=".7"/>';
    for(var k=0;k<14;k++){racks += '<rect x="'+(x+5)+'" y="'+(16+k*15.5)+'" width="42" height="9" rx="1.5" fill="#0d3a8f"/><circle cx="'+(x+10)+'" cy="'+(20.5+k*15.5)+'" r="1.5" fill="'+((k+r)%3===0?'#7cf0ff':'#3d8bff')+'"/><rect x="'+(x+16)+'" y="'+(19.5+k*15.5)+'" width="'+(14+((k*7+r*5)%18))+'" height="2" fill="#6fb2ff" opacity=".7"/>'}
  }
  document.querySelector('[data-racks]').innerHTML = racks + '</svg>';

  /* Contact form: there is no backend, so say so honestly */
  var form = document.getElementById('contactForm'), note = document.getElementById('formNote');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var n = document.getElementById('f-name').value.trim(), m = document.getElementById('f-email').value.trim(), g = document.getElementById('f-msg').value.trim();
    if(!n || !/^\S+@\S+\.\S+$/.test(m) || !g){ note.style.color='#c2410c'; note.textContent='Enter your name, a valid email address and a message.'; return; }
    note.style.color=''; note.textContent='Form check passed. This preview has no mail service connected, so nothing was sent.';
  });

  /* Hash router: home / services / about, with contact scrolling to the form on the About view */
  var VIEWS = {home:'v-home',services:'v-services',about:'v-about',contact:'v-about'};
  function route(){
    var h = (location.hash||'#home').slice(1);
    if(!VIEWS[h]) h = 'home';
    document.querySelectorAll('.view').forEach(function(v){v.classList.toggle('on', v.id===VIEWS[h])});
    document.querySelectorAll('.nav a').forEach(function(a){a.classList.toggle('on', a.dataset.r===h)});
    if(h==='contact'){ var t=document.getElementById('contact-section'); setTimeout(function(){t.scrollIntoView({behavior:'smooth',block:'start'})},30); }
    else window.scrollTo(0,0);
  }
  window.addEventListener('hashchange', route);
  route();
})();
