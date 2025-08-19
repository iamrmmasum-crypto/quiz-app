(function(){
  const tg = window.Telegram?.WebApp;
  if (tg) {
    tg.expand();
    const user = tg.initDataUnsafe?.user;
    if (user) document.getElementById('tg-name').textContent = `Player: ${user.first_name || 'Guest'}`;
  }

  const QUESTIONS = [
    {q:"Which planet is known as the Red Planet?", a:["Venus","Mars","Jupiter","Mercury"], c:1},
    {q:"2 + 2 × 2 = ?", a:["6","8","4","10"], c:0},
    {q:"HTML stands for?", a:["Hyperlinks and Text Markup Language","Home Tool Markup Language","HyperText Markup Language","Hyper Tool Multi Language"], c:2},
    {q:"Which is a JavaScript framework?", a:["Laravel","Django","React","Rails"], c:2},
    {q:"The capital of France is?", a:["Madrid","Paris","Rome","Berlin"], c:1}
  ];

  let idx=0, score=0, lock=false, timer=null, tLeft=20;
  const lobby=document.getElementById('lobby');
  const quiz=document.getElementById('quiz');
  const result=document.getElementById('result');
  const qIdx=document.getElementById('q-idx');
  const qText=document.getElementById('q-text');
  const qTimer=document.getElementById('q-timer');
  const choices=document.getElementById('choices');
  const startBtn=document.getElementById('startBtn');
  const nextBtn=document.getElementById('nextBtn');
  const resultText=document.getElementById('resultText');
  const playAgainBtn=document.getElementById('playAgainBtn');
  const rewardBtn=document.getElementById('rewardBtn');

  function showInterstitial(){ console.log('Interstitial would show here'); }
  function setRewardLink(url){ rewardBtn.href=url; }
  // Example: setRewardLink('https://go.monetag.com/smartlink/YOUR_ID');

  function startQuiz(){ idx=0; score=0; lock=false; lobby.classList.add('hidden'); result.classList.add('hidden'); quiz.classList.remove('hidden'); loadQ(); }
  function loadQ(){
    lock=false; nextBtn.disabled=true; tLeft=20; updateTimer();
    const q=QUESTIONS[idx]; qIdx.textContent=`${idx+1}/${QUESTIONS.length}`; qText.textContent=q.q;
    choices.innerHTML=''; q.a.forEach((txt,i)=>{
      const btn=document.createElement('button'); btn.className='choice'; btn.textContent=txt;
      btn.onclick=()=>pick(i); choices.appendChild(btn);
    });
    if(timer) clearInterval(timer);
    timer=setInterval(()=>{ tLeft--; updateTimer(); if(tLeft<=0){ clearInterval(timer); lock=true; reveal(-1); nextBtn.disabled=false; } },1000);
  }
  function updateTimer(){ qTimer.textContent=`${tLeft}s`; }
  function pick(i){ if(lock) return; lock=true; clearInterval(timer); reveal(i); nextBtn.disabled=false; }
  function reveal(i){ const q=QUESTIONS[idx]; Array.from(choices.children).forEach((el,k)=>{ if(k===q.c) el.classList.add('correct'); if(i===k && i!==q.c) el.classList.add('wrong'); }); if(i===q.c) score++; }
  function next(){ idx++; if(idx<QUESTIONS.length) loadQ(); else end(); }
  function end(){ quiz.classList.add('hidden'); showInterstitial(); const pct=Math.round((score/QUESTIONS.length)*100); resultText.textContent=`You scored ${score}/${QUESTIONS.length} (${pct}%)`; result.classList.remove('hidden'); }

  startBtn.addEventListener('click', startQuiz);
  nextBtn.addEventListener('click', next);
  playAgainBtn.addEventListener('click', startQuiz);
})();
