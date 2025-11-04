// No-op script: UI was emptied per request.

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.mini-ui.clickable').forEach(el => {
    el.addEventListener('click', () => {
      const target = el.dataset.target || 'panel1.html';
      // simple navigation to the panel page
      window.location.href = target;
    });
  });

  // initialize quiz only if we're on panel1 page
  if (location.pathname.endsWith('panel1.html') || location.pathname.endsWith('/panel1.html')) {
    initPanel1Quiz();
  }

  // initialize quiz 2 if we're on panel2 page
  if (location.pathname.endsWith('panel2.html') || location.pathname.endsWith('/panel2.html')) {
    initPanel2Quiz();
  }

  // initialize panel3 input if we're on panel3 page
  if (location.pathname.endsWith('panel3.html') || location.pathname.endsWith('/panel3.html')) {
    initPanel3();
  }
});

// Panel 3 simple input handler: show submitted text briefly and log it
function initPanel3(){
  const input = document.getElementById('panel3-input');
  const btn = document.getElementById('panel3-submit');
  const result = document.getElementById('panel3-result');
  const output = document.getElementById('panel3-output');
  if(!input || !btn || !result) return;

  async function submit(){
    const val = input.value.trim();
    console.log('Panel3 input submitted:', val);
    if(!val) return;
    result.textContent = 'Loading...';
    result.style.display = 'block';
    if(output) { output.textContent = 'Loading...'; }
    try {
      // call the shared fetchDogs function (ignores the input value but per request runs dog query)
      const data = await fetchDogs();
      // show full response in the panel (pretty-printed), keep console log for debugging
      const pretty = JSON.stringify(data, null, 2) || 'No data returned.';
      if(output){
        output.textContent = pretty.slice(0, 20000);
      } else {
        result.style.whiteSpace = 'pre-wrap';
        result.textContent = pretty.slice(0, 20000);
      }
      console.log('Dog API response:', data);
    } catch (err) {
      console.error(err);
      result.textContent = 'Error: ' + (err.message || 'Failed to fetch data');
      if(output) output.textContent = 'Error: ' + (err.message || 'Failed to fetch data');
    } finally {
      // keep the persistent output visible; only clear the transient status after a brief moment
      setTimeout(()=>{ result.style.display = 'none'; }, 3000);
    }
  }

  btn.addEventListener('click', submit);
  input.addEventListener('keydown', (e) => {
    if(e.key === 'Enter'){ e.preventDefault(); submit(); }
  });
}

// Shared questions so Panel1 and Panel2 use the same set
const SHARED_QUESTIONS = [
  { q: "This breed was developed in Germany, known for its intelligence and discipline. It has served in the army, police, and rescue teams — a true symbol of loyalty and strength.", a: ["German Shepherd", "Labrador Retriever", "Belgian Malinois", "Rottweiler"], correct: 0 },
  { q: "Born in Great Britain, gentle by nature, with a coat the color of sunlight. Often a guide for the blind — patience is my greatest virtue.", a: ["Golden Retriever", "Beagle", "Cocker Spaniel", "Irish Setter"], correct: 0 },
  { q: "I come from Canada, love the water, and was once a fisherman's helper on the coasts of Newfoundland.", a: ["Labrador Retriever", "Nova Scotia Duck Tolling Retriever", "Newfoundland", "Flat-Coated Retriever"], correct: 0 },
  { q: "I can run hundreds of miles through the snow, I come from the Chukchi people, and my blue eyes are almost mythical.", a: ["Alaskan Malamute", "Siberian Husky", "Samoyed", "Norwegian Elkhound"], correct: 1 },
  { q: "A British hunting breed designed to track rabbits and foxes. Small, determined, and famous for its tricolored coat.", a: ["Beagle", "Basset Hound", "Dachshund", "Foxhound"], correct: 0 },
  { q: "A herding dog from Scotland, considered one of the most intelligent in the world. I can control entire flocks with only my gaze.", a: ["Border Collie", "Shetland Sheepdog", "Australian Shepherd", "Cardigan Welsh Corgi"], correct: 0 },
  { q: "Once beloved by Victorian ladies, now a symbol of elegance and wit — I'm curly, clever, and often groomed like art itself.", a: ["Poodle", "Bichon Frise", "Toy Spaniel", "Shih Tzu"], correct: 0 },
  { q: "A royal dog from the Far East, my name means \"little lion.\" Dignified, ancient, and once the companion of emperors.", a: ["Shih Tzu", "Pekingese", "Chow Chow", "Lhasa Apso"], correct: 0 },
  { q: "An English hunting dog with long silky ears and soulful eyes. Once used to flush birds from the bushes.", a: ["Spaniel (English Springer)", "Cocker Spaniel", "Field Spaniel", "American Water Spaniel"], correct: 1 },
  { q: "My coat looks like a black-and-white painting — some say I resemble a living comic book. I was once the mascot of firefighters.", a: ["Dalmatian", "Great Dane", "Boston Terrier", "Pointer"], correct: 0 },
  { q: "A small city dog with a short muzzle, large bat-like ears, and a big personality. A true Parisian in spirit.", a: ["French Bulldog", "Boston Terrier", "Pug", "Bulldog"], correct: 0 },
  { q: "A strong, black-and-tan German breed with calm confidence. Once a butcher's dog, now a loyal guardian.", a: ["Rottweiler", "Doberman Pinscher", "Bullmastiff", "Boxer"], correct: 0 },
  { q: "Sleek, muscular, and alert — created to protect and defend. My loyalty is unshakable, my reflexes lightning-fast.", a: ["Doberman", "Rottweiler", "German Shepherd", "Doberman Pinscher"], correct: 0 },
  { q: "Forever smiling, covered in snow-white fur, and known for my warmth even in the coldest climates.", a: ["Samoyed", "Siberian Husky", "Akita", "Great Pyrenees"], correct: 0 },
  { q: "A Japanese breed symbolizing loyalty — one of my kind waited years for his master at a train station.", a: ["Shiba Inu", "Kishu", "Akita Inu", "Japanese Spitz"], correct: 2 },
  { q: "Small but fearless, bred in England to hunt foxes. I'm a spark of energy with no concept of rest.", a: ["Jack Russell Terrier", "Chihuahua", "Cairn Terrier", "Norwich Terrier"], correct: 0 },
  { q: "A Chinese breed with a mane like a lion and a tongue as blue as midnight. Proud, independent, and reserved.", a: ["Chow Chow", "Shar-Pei", "Tibetan Mastiff", "Pekingese"], correct: 0 },
  { q: "Short-legged, flat-faced, and prone to snoring — but full of love and devotion.", a: ["Pug", "Bulldog", "Boston Terrier", "French Bulldog"], correct: 0 },
  { q: "A Belgian working dog — fast, tireless, and sharp-minded. Used by police and special forces around the world.", a: ["German Shepherd", "Belgian Malinois", "Doberman", "Dutch Shepherd"], correct: 1 },
  { q: "A British toy breed whose coat changes from black to steel-blue and gold as it matures. Small in size, but royal in spirit.", a: ["Yorkshire Terrier", "Pomeranian", "Toy Manchester Terrier", "Silky Terrier"], correct: 0 }
];

/* add: quiz functionality for panel1 */
function initPanel1Quiz(){
  const questions = [
    // reuse shared questions
    ...SHARED_QUESTIONS
  ];
  let idx = 0, score = 0;
  const startBtn = document.getElementById('start-quiz');
  const quizCard = document.getElementById('quiz-card');
  const questionImg = document.getElementById('question-img');
  const questionEl = document.getElementById('question');
  const answersEl = document.getElementById('answers');
  const nextBtn = document.getElementById('next-btn');
  const restartBtn = document.getElementById('restart-btn');
  const scoreEl = document.getElementById('score');
  // timer elements
  const timerBar = document.getElementById('timer-bar');
  const timerSeconds = document.getElementById('timer-seconds');
  const timerText = document.getElementById('timer-text');

  // hearts container
  const heartsEl = document.getElementById('hearts');

  // auxiliary buttons that should disappear when any is clicked
  const auxButtons = [document.getElementById('aux-1'), document.getElementById('aux-3')];
  auxButtons.forEach(b => {
    if (!b) return;
    b.addEventListener('click', () => {
      // set timer based on difficulty button id
      if (b.id === 'aux-1') QUESTION_TIME = 20; // Easy
      if (b.id === 'aux-3') QUESTION_TIME = 10; // Hard
      // hide all aux buttons
      auxButtons.forEach(x => { if (x) x.style.display = 'none'; });
      // also hide any aux images (images are siblings with class 'aux-img' inside '.aux-item')
      document.querySelectorAll('.aux-img').forEach(img => img.style.display = 'none');
      // update timer display immediately if quiz not started
      timerBar.style.width = '100%';
      timerSeconds.textContent = QUESTION_TIME + 's';
    });
  });
  /* intro element removed — no longer used */

  // TIMER: defaults (configurable by difficulty)
  let QUESTION_TIME = 15; // seconds (default)
  let timerInterval = null;
  let timerRemaining = QUESTION_TIME;

  // new: lives (hearts) tracking
  let LIVES = 3;
  function updateHeartsUI(){
    if (!heartsEl) return;
    heartsEl.innerHTML = '';
    const row = document.createElement('div');
    row.className = 'heart-row';
    for(let i=0;i<3;i++){
      const span = document.createElement('span');
      span.className = 'heart' + (i < LIVES ? ' pulse' : '');
      span.setAttribute('role','img');
      span.setAttribute('aria-label', i < LIVES ? 'heart' : 'lost heart');
      span.textContent = '❤';
      span.style.opacity = i < LIVES ? '1' : '0.25';
      row.appendChild(span);
    }
    heartsEl.appendChild(row);
  }

  function loseGame(){
    stopTimer();
    // disable options
    Array.from(answersEl.children).forEach(b=>{ b.disabled = true; b.style.opacity = '0.6'; });
    quizCard.style.display = 'none';
    scoreEl.style.display = 'block';
    scoreEl.textContent = `You lost all hearts — Game over. Score: ${score} / ${questions.length}.`;
    restartBtn.style.display = 'inline-block';
  }

  function startTimer(){
    stopTimer();
    timerRemaining = QUESTION_TIME;
    updateTimerUI();
    timerInterval = setInterval(() => {
      timerRemaining -= 0.2; // smoother updates
      if (timerRemaining <= 0){
        timerRemaining = 0;
        updateTimerUI();
        stopTimer();
        onTimeUp();
      } else {
        updateTimerUI();
      }
    }, 200);
  }

  function stopTimer(){
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function updateTimerUI(){
    const pct = Math.max(0, Math.min(1, timerRemaining / QUESTION_TIME));
    timerBar.style.width = (pct * 100) + '%';
    timerSeconds.textContent = Math.ceil(timerRemaining) + 's';
    // change color subtly when low
    if (pct < 0.25){
      // low time: darker grey to near-white
      timerBar.style.background = 'linear-gradient(90deg,#8f8f8f,#eaeaea)';
    } else if (pct < 0.5){
      timerBar.style.background = 'linear-gradient(90deg,#a8a8a8,#f0f0f0)';
    } else {
      timerBar.style.background = 'linear-gradient(90deg,#bdbdbd,#ffffff)';
    }
  }

  function onTimeUp(){
    // disable options and reveal correct
    Array.from(answersEl.children).forEach(b=>b.disabled=true);
    const correct = questions[idx].correct;
    if (answersEl.children[correct]) {
      answersEl.children[correct].style.outline = '3px solid #1e90ff';
    }

    // NEW: lose one heart when the timer expires
    LIVES = Math.max(0, LIVES - 1);
    updateHeartsUI();
    if (LIVES === 0) {
      // if no lives left -> game over
      loseGame();
      return;
    }

    nextBtn.style.display = 'inline-block';
    nextBtn.textContent = (idx === questions.length -1) ? 'Finish' : 'Next';
  }

  function renderQuestion(){
    const item = questions[idx];
    // set question text
    const prefix = (idx === 0) ? 'Input' : `Q${idx+1}.`;
    questionEl.textContent = `${prefix} ${item.q}`;
    // show image for question 1 (German Shepherd) and question 2 (Golden Retriever)
    if(idx === 0){
      questionImg.src = '/pies1.jpg';
      questionImg.alt = 'German Shepherd';
      questionImg.style.display = 'block';
    } else if (idx === 1){
      questionImg.src = '/pies2.jpg';
      questionImg.alt = 'Golden Retriever';
      questionImg.style.display = 'block';
    } else if (idx === 2){
      questionImg.src = '/pie3.jpg';
      questionImg.alt = 'Labrador Retriever';
      questionImg.style.display = 'block';
    } else if (idx === 3){
      // use local Husky image provided in project assets
      questionImg.src = '/pies4.jpg';
      questionImg.alt = 'Siberian Husky';
      questionImg.style.display = 'block';
    } else if (idx === 4){
      questionImg.src = '/pies5.jpg';
      questionImg.alt = 'Beagle';
      questionImg.style.display = 'block';
    } else if (idx === 5){
      questionImg.src = '/pies6.jpg';
      questionImg.alt = 'Border Collie';
      questionImg.style.display = 'block';
    } else if (idx === 6){
      questionImg.src = '/pies7.jpg';
      questionImg.alt = 'Poodle';
      questionImg.style.display = 'block';
    } else if (idx === 7){
      questionImg.src = '/pies8.jpg';
      questionImg.alt = 'Shih Tzu';
      questionImg.style.display = 'block';
    } else if (idx === 8){
      questionImg.src = '/pies9.avif';
      questionImg.alt = 'Cocker Spaniel';
      questionImg.style.display = 'block';
    } else if (idx === 9){
      questionImg.src = '/pies10.jpg';
      questionImg.alt = 'Dalmatian';
      questionImg.style.display = 'block';
    } else if (idx === 10){
      // question 11: French Bulldog (uses available project asset)
      questionImg.src = '/pies11.webp';
      questionImg.alt = 'French Bulldog';
      questionImg.style.display = 'block';
    } else if (idx === 11){
      // question 12: Rottweiler (new image provided)
      questionImg.src = '/pies12.jpg';
      questionImg.alt = 'Rottweiler';
      questionImg.style.display = 'block';
    } else if (idx === 12){
      // question 13: Doberman (new image provided)
      questionImg.src = '/pies13.webp';
      questionImg.alt = 'Doberman Pinscher';
      questionImg.style.display = 'block';
    } else if (idx === 13){
      // question 14: Samoyed — use the newly provided image
      questionImg.src = '/pies14.avif';
      questionImg.alt = 'Samoyed';
      questionImg.style.display = 'block';
    } else if (idx === 14){
      // question 15: Akita Inu — use the provided image
      questionImg.src = '/pies15.webp';
      questionImg.alt = 'Akita Inu';
      questionImg.style.display = 'block';
    } else if (idx === 15){
      // question 16: Jack Russell Terrier — use the provided image
      questionImg.src = '/pies16.webp';
      questionImg.alt = 'Jack Russell Terrier';
      questionImg.style.display = 'block';
    } else if (idx === 16){
      // question 17: Chow Chow — use the provided image
      questionImg.src = '/pies17.jpg';
      questionImg.alt = 'Chow Chow';
      questionImg.style.display = 'block';
    } else if (idx === 17){
      // question 18: Pug — use newly added image pies18.jpeg
      questionImg.src = '/pies18.jpeg';
      questionImg.alt = 'Pug';
      questionImg.style.display = 'block';
    } else if (idx === 18){
      // question 19: Belgian Malinois — use provided image pies19.jpg
      questionImg.src = '/pies19.jpg';
      questionImg.alt = 'Belgian Malinois';
      questionImg.style.display = 'block';
    } else if (idx === 19){
      // question 20: Yorkshire Terrier — use provided image pies20.jpg
      questionImg.src = '/pies20.jpg';
      questionImg.alt = 'Yorkshire Terrier';
      questionImg.style.display = 'block';
    } else {
      questionImg.style.display = 'none';
      questionImg.src = '';
    }

    // hearts: show during quiz (updated to reflect current lives)
    if (heartsEl) {
      heartsEl.style.display = 'flex';
      heartsEl.setAttribute('aria-hidden', 'false');
      updateHeartsUI();
    }

    answersEl.innerHTML = '';
    item.a.forEach((opt,i)=>{
      const btn = document.createElement('button');
      btn.textContent = opt;
      btn.className = 'quiz-option';
      btn.style.textAlign = 'left';
      btn.addEventListener('click', () => onAnswer(i, btn));
      answersEl.appendChild(btn);
    });
    nextBtn.style.display = 'none';

    // reset any previous outlines/opacity
    Array.from(answersEl.children).forEach(b => { b.disabled = false; b.style.outline = ''; b.style.opacity = '1'; });

    // start timer for this question
    startTimer();
  }

  function onAnswer(choice, btn){
    // stop timer when answer chosen
    stopTimer();
    // disable options
    Array.from(answersEl.children).forEach(b=>b.disabled=true);
    const correct = questions[idx].correct;
    if(choice === correct){
      score++;
      btn.style.outline = '3px solid #32cd32';
    } else {
      btn.style.opacity = '0.6';
      // lose one life
      LIVES = Math.max(0, LIVES - 1);
      updateHeartsUI();
      // highlight correct
      if (answersEl.children[correct]) answersEl.children[correct].style.outline = '3px solid #1e90ff';
      // if no lives left -> game over
      if (LIVES === 0) {
        loseGame();
        return;
      }
    }
    nextBtn.style.display = 'inline-block';
    if(idx === questions.length -1){
      nextBtn.textContent = 'Finish';
    } else {
      nextBtn.textContent = 'Next';
    }
  }

  function next(){
    idx++;
    if(idx < questions.length){
      renderQuestion();
    } else {
      finish();
    }
  }

  function finish(){
    stopTimer();
    quizCard.style.display = 'none';
    scoreEl.style.display = 'block';
    scoreEl.textContent = `You scored ${score} / ${questions.length}.`;
    restartBtn.style.display = 'inline-block';
  }

  function restart(){
    idx = 0; score = 0;
    scoreEl.style.display = 'none';
    restartBtn.style.display = 'none';
    startBtn.style.display = 'inline-block';
    // reset timer UI
    stopTimer();
    timerBar.style.width = '100%';
    timerSeconds.textContent = QUESTION_TIME + 's';
    // ensure hearts reset
    LIVES = 3;
    if (heartsEl) { heartsEl.style.display = 'none'; heartsEl.innerHTML = ''; heartsEl.setAttribute('aria-hidden','true'); updateHeartsUI(); }
  }

  startBtn.addEventListener('click', () => {
    startBtn.style.display = 'none';
    quizCard.style.display = 'block';
    renderQuestion();
  });
  nextBtn.addEventListener('click', next);
  restartBtn.addEventListener('click', restart);

  // expose restart button visible when finished
  restartBtn.style.display = 'none';
}

/* add: Quiz 2 functionality for panel2 */
function initPanel2Quiz(){
  // Panel 2 now reuses the same questions as Panel 1 but answers are submitted via text input
  const questions = SHARED_QUESTIONS;

  let idx = 0, score = 0;
  const startBtn = document.getElementById('start-quiz-2');
  const quizCard = document.getElementById('quiz-card-2');
  const questionEl = document.getElementById('question-2');
  const answerInput = document.getElementById('answer-input-2');
  const answersEl = document.getElementById('answers-2');
  const nextBtn = document.getElementById('next-btn-2');
  const restartBtn = document.getElementById('restart-btn-2');
  const scoreEl = document.getElementById('score-2');
  const timerBar = document.getElementById('timer-bar-2');
  const timerSeconds = document.getElementById('timer-seconds-2');
  const heartsEl = document.getElementById('hearts-2');
  // image elements for quiz 2 (single photo per question)
  const imagesContainer = document.getElementById('images-2');
  const imageEls = [
    document.getElementById('img-2-0')
  ];

  // text answers mapping for input-mode questions (lowercased)
  // build expected text answers from the questions (correct option text)
  const textAnswers = {};
  questions.forEach((qq,i) => {
    const correctText = (qq.a && qq.a[qq.correct]) ? String(qq.a[qq.correct]).toLowerCase() : '';
    textAnswers[i] = correctText;
  });

  let QUESTION_TIME = 15;
  let timerInterval = null;
  let timerRemaining = QUESTION_TIME;
  let LIVES = 3;

  function updateHeartsUI(){
    if (!heartsEl) return;
    heartsEl.innerHTML = '';
    const row = document.createElement('div');
    row.className = 'heart-row';
    for(let i=0;i<3;i++){
      const span = document.createElement('span');
      span.className = 'heart' + (i < LIVES ? ' pulse' : '');
      span.setAttribute('role','img');
      span.setAttribute('aria-label', i < LIVES ? 'heart' : 'lost heart');
      span.textContent = '❤';
      span.style.opacity = i < LIVES ? '1' : '0.25';
      row.appendChild(span);
    }
    heartsEl.appendChild(row);
  }

  function loseGame(){
    stopTimer();
    Array.from(answersEl.children).forEach(b=>{ b.disabled = true; b.style.opacity = '0.6'; });
    quizCard.style.display = 'none';
    scoreEl.style.display = 'block';
    scoreEl.textContent = `You lost all hearts — Game over. Score: ${score} / ${questions.length}.`;
    restartBtn.style.display = 'inline-block';
  }

  function startTimer(){
    stopTimer();
    timerRemaining = QUESTION_TIME;
    updateTimerUI();
    timerInterval = setInterval(() => {
      timerRemaining -= 0.2;
      if (timerRemaining <= 0){
        timerRemaining = 0;
        updateTimerUI();
        stopTimer();
        onTimeUp();
      } else {
        updateTimerUI();
      }
    }, 200);
  }

  function stopTimer(){
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function updateTimerUI(){
    const pct = Math.max(0, Math.min(1, timerRemaining / QUESTION_TIME));
    timerBar.style.width = (pct * 100) + '%';
    timerSeconds.textContent = Math.ceil(timerRemaining) + 's';
  }

  function onTimeUp(){
    Array.from(answersEl.children).forEach(b=>b.disabled=true);
    const correct = questions[idx].correct;
    if (answersEl.children[correct]) answersEl.children[correct].style.outline = '3px solid #1e90ff';
    if (answerInput) answerInput.disabled = true;

    LIVES = Math.max(0, LIVES - 1);
    updateHeartsUI();
    if (LIVES === 0) { loseGame(); return; }

    nextBtn.style.display = 'inline-block';
    nextBtn.textContent = (idx === questions.length -1) ? 'Finish' : 'Next';
  }

  function renderQuestion(){
    const item = questions[idx];
    // set question text (use Input label to indicate text-entry mode)
    questionEl.textContent = `${(idx===0) ? 'Input' : 'Q'+(idx+1)+'.'} ${item.q}`;
    // map three sample images per question (use project assets)
    // use analogous image mapping to Panel1 where possible (single image per question)
    const imageMap = {
      0: ['/pies1.jpg'],
      1: ['/pies2.jpg'],
      2: ['/pie3.jpg'],
      3: ['/pies4.jpg'],
      4: ['/pies5.jpg'],
      5: ['/pies6.jpg'],
      6: ['/pies7.jpg'],
      7: ['/pies8.jpg'],
      8: ['/pies9.avif'],
      9: ['/pies10.jpg'],
      10: ['/pies11.webp'],
      11: ['/pies12.jpg'],
      12: ['/pies13.webp'],
      13: ['/pies14.avif'],
      14: ['/pies15.webp'],
      15: ['/pies16.webp'],
      16: ['/pies17.jpg'],
      17: ['/pies18.jpeg'],
      18: ['/pies19.jpg'],
      19: ['/pies20.jpg']
    };
    const imgs = imageMap[idx] || [];
    if (imagesContainer) imagesContainer.style.display = imgs.length ? 'flex' : 'none';
    imageEls.forEach((el,i)=>{
      if(!el) return;
      if(imgs[i]){
        el.src = imgs[i];
        el.alt = `Option ${i+1}`;
        el.style.display = 'block';
      } else {
        el.src = '';
        el.alt = '';
        el.style.display = 'none';
      }
    });
 
    if (heartsEl) { heartsEl.style.display = 'flex'; updateHeartsUI(); }
 
    // Answers removed for Quiz 2: hide the answers container and do not create any option buttons.
    answersEl.style.display = 'none';
    nextBtn.style.display = 'none';
   // show input for first question
   if(answerInput){
     if(idx === 0){
       answerInput.style.display = 'block';
       answerInput.value = '';
       answerInput.disabled = false;
       answerInput.focus();
     } else {
       // For Panel2 per request: switch all questions to input answers (show the input for every question)
       answerInput.style.display = 'block';
       answerInput.value = '';
       answerInput.disabled = false;
       answerInput.focus();
     }
   }
 
    startTimer();
  }

  // handle input-mode answer (Enter to submit)
  if(answerInput){
    answerInput.addEventListener('keydown', (e) => {
      if(e.key === 'Enter'){
        e.preventDefault();
        if(!answerInput.value.trim()) return;
        stopTimer();
        answerInput.disabled = true;
        // compare against the correct option text for this question
        const expected = String(textAnswers[idx] || '').toLowerCase();
        const given = answerInput.value.trim().toLowerCase();
        if(expected && given === expected){
          score++;
          answerInput.style.outline = '3px solid #32cd32';
        } else {
          answerInput.style.opacity = '0.6';
          LIVES = Math.max(0, LIVES - 1);
          updateHeartsUI();
          if (LIVES === 0){ loseGame(); return; }
        }
        nextBtn.style.display = 'inline-block';
        nextBtn.textContent = (idx === questions.length -1) ? 'Finish' : 'Next';
      }
    });
  }

  function onAnswer(choice, btn){
    stopTimer();
    Array.from(answersEl.children).forEach(b=>b.disabled=true);
    const correct = questions[idx].correct;
    if(choice === correct){
      score++;
      btn.style.outline = '3px solid #32cd32';
    } else {
      btn.style.opacity = '0.6';
      LIVES = Math.max(0, LIVES - 1);
      updateHeartsUI();
      if (answersEl.children[correct]) answersEl.children[correct].style.outline = '3px solid #1e90ff';
      if (LIVES === 0) { loseGame(); return; }
    }
    nextBtn.style.display = 'inline-block';
    nextBtn.textContent = (idx === questions.length -1) ? 'Finish' : 'Next';
  }

  function next(){
    idx++;
    if(idx < questions.length) renderQuestion(); else finish();
  }

  function finish(){
    stopTimer();
    quizCard.style.display = 'none';
    scoreEl.style.display = 'block';
    scoreEl.textContent = `You scored ${score} / ${questions.length}.`;
    restartBtn.style.display = 'inline-block';
  }

  function restart(){
    idx = 0; score = 0;
    scoreEl.style.display = 'none';
    restartBtn.style.display = 'none';
    startBtn.style.display = 'inline-block';
    stopTimer();
    timerBar.style.width = '100%';
    timerSeconds.textContent = QUESTION_TIME + 's';
    LIVES = 3;
    if (heartsEl) { heartsEl.style.display = 'none'; heartsEl.innerHTML = ''; }
    if (imagesContainer) imagesContainer.style.display = 'none';
    imageEls.forEach(el => { if(el){ el.src=''; el.style.display='none'; } });
  }

  // difficulty buttons: set question time and hide aux images if any
  const auxEasy = document.getElementById('aux-1-2');
  const auxHard = document.getElementById('aux-3-2');
  [auxEasy, auxHard].forEach(b => {
    if (!b) return;
    b.addEventListener('click', () => {
      if (b.id === 'aux-1-2') QUESTION_TIME = 20;
      if (b.id === 'aux-3-2') QUESTION_TIME = 10;
      document.getElementById('timer-bar-2').style.width = '100%';
      document.getElementById('timer-seconds-2').textContent = QUESTION_TIME + 's';
      // hide aux images if any (keeps parity with panel1 behavior)
      document.querySelectorAll('.aux-img').forEach(img => img.style.display = 'none');
    });
  });

  startBtn.addEventListener('click', () => {
    startBtn.style.display = 'none';
    quizCard.style.display = 'block';
    renderQuestion();
  });
  nextBtn.addEventListener('click', next);
  restartBtn.addEventListener('click', restart);

  restartBtn.style.display = 'none';
}

import { fetchDogs } from './fetchDogs.js';