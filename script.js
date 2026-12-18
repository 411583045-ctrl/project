const questions = [
  {text:'只要住在核電廠附近，就一定會受到大量輻射。',answer:false,explain:'不正確。環境中的輻射量需要透過監測與測量判斷，不能只憑是否靠近核電廠就下結論。應參考官方測站數據及主管機關資訊。'},
  {text:'我們即使不接觸核電廠，也可能受到天然背景輻射。',answer:true,explain:'正確。天然背景輻射存在於日常環境中，來源包括宇宙射線、土壤及部分天然物質。'},
  {text:'輻射和放射性污染是完全相同的意思。',answer:false,explain:'不正確。輻射是能量傳遞的現象；放射性污染則涉及放射性物質不適當地存在於環境或物體上，兩者不能混為一談。'},
  {text:'核電廠主要利用核分裂釋放的熱能來發電。',answer:true,explain:'正確。核分裂釋放熱能，熱能用來產生蒸汽，蒸汽推動汽輪機，再由發電機產生電力。'},
  {text:'μSv/h 是常見的環境輻射劑量率單位。',answer:true,explain:'正確。μSv/h 代表微西弗／小時，常用來表示每小時的劑量率。閱讀數值時也要注意測站與測量時間。'},
  {text:'只要是天然來源的輻射，就完全不需要注意。',answer:false,explain:'不正確。天然或人為來源都不代表絕對沒有風險。影響需要綜合考量劑量、時間、距離與暴露方式等因素。'},
  {text:'核能發電的過程中，主要是透過燃燒煤炭來加熱水。',answer:false,explain:'不正確。核電廠以核反應釋放的熱能作為主要熱源，不是靠燃燒煤炭來加熱水。'},
  {text:'查看即時輻射資料時，除了數值，也應注意測量時間與單位。',answer:true,explain:'正確。數據必須搭配測站位置、更新時間、單位與官方說明，才有正確解讀的基礎。'}
];
let current = 0, score = 0, answered = false;
const $ = id => document.getElementById(id);
function showPage(name){
  document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id===name));
  document.querySelectorAll('.nav-link').forEach(b=>b.classList.toggle('active',b.dataset.page===name));
  $('mainNav').classList.remove('open');
  window.scrollTo({top:0,behavior:'smooth'});
  if(name==='quiz') renderQuestion();
}
document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.go)));
$('menuToggle').addEventListener('click',()=>$('mainNav').classList.toggle('open'));
function renderQuestion(){
  const q=questions[current]; answered=false;
  $('questionText').textContent=q.text;
  $('questionCount').textContent=`QUESTION ${String(current+1).padStart(2,'0')} / ${String(questions.length).padStart(2,'0')}`;
  $('progressText').textContent=`第 ${current+1} 題，共 ${questions.length} 題`;
  $('progressBar').style.width=`${current/questions.length*100}%`;
  $('scoreNumber').innerHTML=`${score}<span> 分</span>`;
  $('feedback').hidden=true;$('feedback').textContent='';
  $('nextQuestion').disabled=true;$('nextQuestion').textContent=current===questions.length-1?'查看結果 →':'下一題 →';
  document.querySelectorAll('.answer-btn').forEach(b=>{b.disabled=false;b.classList.remove('correct','wrong')});
  $('questionPanel').querySelector('.question-bottom span').textContent='選擇一個答案來作答';
}
$('answerButtons').addEventListener('click',e=>{
  const btn=e.target.closest('[data-answer]');if(!btn||answered)return;
  answered=true;const chosen=btn.dataset.answer==='true';const q=questions[current];const correct=chosen===q.answer;
  if(correct)score+=10;
  document.querySelectorAll('.answer-btn').forEach(b=>{b.disabled=true;if((b.dataset.answer==='true')===q.answer)b.classList.add('correct');else if(b===btn)b.classList.add('wrong')});
  $('scoreNumber').innerHTML=`${score}<span> 分</span>`;
  $('progressBar').style.width=`${(current+1)/questions.length*100}%`;
  $('feedback').hidden=false;$('feedback').innerHTML=`<b>${correct?'回答正確！ +10 分':'再接再厲！'}</b><br>${q.explain}`;
  $('questionPanel').querySelector('.question-bottom span').textContent=correct?'答對了，繼續保持！':'記住這個觀念，下次會更好。';
  $('nextQuestion').disabled=false;
});
$('nextQuestion').addEventListener('click',()=>{
  if(!answered)return;
  if(current<questions.length-1){current++;renderQuestion();return;}
  $('questionPanel').innerHTML=`<div class="question-top"><span class="question-type">CHALLENGE COMPLETE</span><span>RESULT</span></div><div style="text-align:center;margin:auto;padding:30px 0"><div style="font-size:42px;color:var(--green)">✦</div><h2 style="margin:12px 0">挑戰完成！</h2><div style="font-size:48px;font-weight:900;color:var(--green)">${score}<span style="font-size:16px;color:var(--muted)"> / 80 分</span></div><p style="color:var(--muted);font-size:13px">${score>=70?'太棒了！你對核能與輻射有不錯的認識。':score>=40?'做得不錯！可以再到核能小教室複習觀念。':'完成就是進步！建議先閱讀核能小教室，再挑戰一次。'}</p><button class="btn primary" id="retryQuiz">重新挑戰 ↻</button></div>`;
  $('progressText').textContent='已完成所有題目';$('progressBar').style.width='100%';
  $('retryQuiz').addEventListener('click',()=>window.location.reload());
});
renderQuestion();
