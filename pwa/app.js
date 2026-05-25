const riskyTerms = [
  'locked','verify','immediately','suspended','urgent','password','pin','otp','code','bank','click','http','transfer','gift card','police','cra','irs','account','confirm','security alert'
];
const manipulationTerms = ['immediately','urgent','avoid suspension','final warning','limited time','right now','do not tell anyone'];

function scoreText(text){
  const t = text.toLowerCase();
  let score = 5;
  riskyTerms.forEach(term => { if(t.includes(term)) score += 7; });
  manipulationTerms.forEach(term => { if(t.includes(term)) score += 12; });
  if(/https?:\/\//i.test(text)) score += 18;
  if(/\b\d{4,8}\b/.test(text)) score += 10;
  return Math.min(99, score);
}
function flags(text){
  const t = text.toLowerCase();
  const out=[];
  if(/https?:\/\//i.test(text)) out.push('Suspicious link detected');
  if(t.includes('bank') || t.includes('account')) out.push('Banking impersonation pattern');
  if(manipulationTerms.some(term=>t.includes(term))) out.push('Urgency or emotional pressure tactic');
  if(t.includes('code') || t.includes('pin') || t.includes('password') || t.includes('otp')) out.push('Sensitive information request');
  if(out.length===0) out.push('No major scam pattern detected');
  return out;
}
function updateMeter(score){
  const meter = document.getElementById('meter');
  const deg = score * 3.6;
  const color = score > 70 ? '#ff4f5e' : score > 40 ? '#ffd166' : '#54e6a5';
  meter.textContent = `${score}%`;
  meter.style.background = `conic-gradient(${color} ${deg}deg, rgba(255,255,255,.1) ${deg}deg)`;
}
function analyzeMessage(){
  const input = document.getElementById('messageInput').value.trim();
  const result = document.getElementById('result');
  if(!input){ return; }
  const score = scoreText(input);
  const risk = score > 70 ? 'High Risk' : score > 40 ? 'Medium Risk' : 'Low Risk';
  updateMeter(score);
  document.getElementById('riskTitle').textContent = risk;
  document.getElementById('riskText').textContent = score > 70 ? 'Potential scam detected. Do not click links or share information.' : 'Review carefully before taking action.';
  result.className = score > 40 ? 'result' : 'result safe';
  result.innerHTML = `<strong>${risk} Scam Score: ${score}%</strong><ul>${flags(input).map(f=>`<li>${f}</li>`).join('')}</ul><p><strong>Recommendation:</strong> ${score > 70 ? 'Stop, verify through the official bank app or phone number, and do not respond.' : 'Verify the sender before clicking or replying.'}</p>`;
}
function runDemoCall(){
  const transcript = document.getElementById('transcript');
  const lines = [
    'Caller: This is your bank security department.',
    'Caller: Your account has suspicious activity.',
    'Caller: You must confirm your verification code immediately.',
    'ShieldAI: High Risk Detected. Banking impersonation and sensitive code request found.'
  ];
  transcript.innerHTML = '';
  let i=0;
  const timer = setInterval(()=>{
    transcript.innerHTML += `<p>${lines[i]}</p>`;
    i++;
    if(i>=lines.length){
      clearInterval(timer);
      updateMeter(96);
      document.getElementById('riskTitle').textContent = 'High Risk';
      document.getElementById('riskText').textContent = 'Potential scam call detected. Hang up and call the official bank number.';
    }
  },650);
}
function scrollToAnalyzer(){ document.getElementById('analyzer').scrollIntoView({behavior:'smooth'}); }
if('serviceWorker' in navigator){ navigator.serviceWorker.register('sw.js'); }
