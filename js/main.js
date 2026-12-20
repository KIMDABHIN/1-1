
/* =========================
   1. HTML 요소 선택
========================= */

const header = document.querySelector('.header');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const themeToggle = document.querySelector('.theme-toggle');
const scrollTopButton = document.querySelector('#scroll-top');


/* =========================
   2. 모바일 메뉴
========================= */

hamburger.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('active');

  hamburger.textContent = isOpen ? '✕' : '☰';
  hamburger.setAttribute('aria-expanded', isOpen);
  hamburger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
});

const navLinks = document.querySelectorAll('.nav-menu a');

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    hamburger.textContent = '☰';
    hamburger.setAttribute('aria-expanded', 'false');
  });
});


/* =========================
   3. 다크모드
========================= */

let currentTheme = localStorage.getItem('theme') || 'light';

const applyTheme = () => {
  document.documentElement.setAttribute('data-theme', currentTheme);

  themeToggle.textContent = currentTheme === 'dark' ? '☀️' : '🌙';

  themeToggle.setAttribute(
    'aria-label',
    currentTheme === 'dark' ? '라이트 모드 전환' : '다크 모드 전환'
  );
};

applyTheme();

themeToggle.addEventListener('click', () => {
  currentTheme = currentTheme === 'light' ? 'dark' : 'light';

  localStorage.setItem('theme', currentTheme);
  applyTheme();
});


/* =========================
   4. 스크롤 기능
========================= */

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 50);

  scrollTopButton.classList.toggle('visible', window.scrollY > 300);
});

scrollTopButton.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});



/* =========================
   5. 영양소 분석기
========================= */

const calorieForm = document.querySelector('#calorie-form');
const calorieResult = document.querySelector('#calorie-result');

calorieForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const carbs = Number(document.querySelector('#carbs').value);
  const protein = Number(document.querySelector('#protein').value);
  const fat = Number(document.querySelector('#fat').value);
  const sugar = Number(document.querySelector('#sugar').value);
  const sodium = Number(document.querySelector('#sodium').value);

  // 입력값 확인
  const nutrientValues = [carbs, protein, fat, sugar, sodium];

  if (nutrientValues.some(value => !Number.isFinite(value) || value < 0)) {
    calorieResult.innerHTML = `
      <p>올바른 영양소 값을 입력해 주세요.</p>
      <p>영양소는 0 이상의 숫자로 입력해야 합니다.</p>
    `;
    return;
  }



  // 1. 칼로리 계산
  const carbCalories = carbs * 4;
  const proteinCalories = protein * 4;
  const fatCalories = fat * 9;

  const totalCalories = carbCalories + proteinCalories + fatCalories;

  // 2. 익숙한 음식과 물건으로 환산
  const riceBowl = carbs / 67;
  const eggs = protein / 6.3;
  const oilSpoons = fat / 13.5;
  const sugarCubes = sugar / 4;
  const saltGrams = sodium * 2.5 / 1000;
  const saltTeaspoons = saltGrams / 5;

  // 3. 영양소별 쉬운 설명
  let feedback = '';

  feedback += `
    <div class="nutrition-feedback">
      <h4>탄수화물</h4>
      <p>${carbs}g은 밥 약 ${riceBowl.toFixed(1)}공기 분량이에요.</p>
      <p>${carbs > 325
        ? '탄수화물 섭취량이 많은 편이에요. 식사 구성을 살펴보세요.'
        : '탄수화물은 우리 몸의 주요 에너지원이에요.'}</p>
    </div>

    <div class="nutrition-feedback">
      <h4>단백질</h4>
      <p>${protein}g은 달걀 약 ${eggs.toFixed(1)}개에 들어 있는 단백질 양과 비슷해요.</p>
      <p>단백질은 근육과 신체 조직을 구성하는 데 필요해요.</p>
    </div>

    <div class="nutrition-feedback">
      <h4>지방</h4>
      <p>${fat}g은 식용유 약 ${oilSpoons.toFixed(1)}큰술 분량의 지방과 비슷해요.</p>
      <p>${fat > 100
        ? '지방 섭취량이 상당히 많아요. 섭취한 음식의 종류를 확인해 보세요.'
        : '지방은 에너지 공급과 지용성 비타민 흡수에 필요해요.'}</p>
    </div>

    <div class="nutrition-feedback">
      <h4>당류</h4>
      <p>${sugar}g은 각설탕 약 ${sugarCubes.toFixed(1)}개 분량이에요.</p>
      <p>${sugar > 50
        ? '당류 섭취량이 높은 편이에요. 음료와 간식 섭취를 확인해 보세요.'
        : '당류는 가공식품과 음료에도 들어 있으니 섭취량을 확인해 보세요.'}</p>
    </div>

    <div class="nutrition-feedback">
      <h4>나트륨</h4>
      <p>${sodium}mg은 소금 약 ${saltGrams.toFixed(2)}g에 해당해요.</p>
      <p>티스푼으로 약 ${saltTeaspoons.toFixed(2)}스푼 정도예요.</p>
      <p>${sodium > 2000
        ? '하루 나트륨 섭취 기준인 2,000mg을 초과했어요. 짠 음식 섭취를 줄여보세요.'
        : '하루 나트륨 섭취 기준인 2,000mg 이내예요.'}</p>
    </div>
  `;

  // 모든 영양소가 0이면 분석 결과 대신 안내 메시지 표시
  if (carbs === 0 && protein === 0 && fat === 0 &&
      sugar === 0 && sodium === 0) {
    calorieResult.innerHTML = `
      <div class="nutrition-feedback">
        <h3>아직 입력된 영양소가 없어요.</h3>
        <p>실제로 섭취한 음식의 영양정보를 입력해 주세요.</p>
        <p>영양소를 입력하면 칼로리와 쉬운 비유를 확인할 수 있어요.</p>
      </div>
    `;
    return;
  }

  
// 4. 최종 결과 표시

  
  let overallFeedback = '';

  if (carbs === 0 && protein === 0 && fat === 0 &&
      sugar === 0 && sodium === 0) {
    overallFeedback = '아직 섭취한 영양소가 입력되지 않았어요. 실제 섭취한 음식의 영양정보를 입력해 주세요.';
  } else if (sugar > 50 && sodium > 2000) {
    overallFeedback = '당류와 나트륨 섭취량이 모두 높은 편이에요. 달콤한 간식과 짠 음식의 섭취를 줄이고 신선한 식품을 선택해 보세요.';
  } else if (sugar > 50) {
    overallFeedback = '당류 섭취량이 높은 편이에요. 음료나 과자 등 가공식품의 당류 함량을 확인해 보세요.';
  } else if (sodium > 2000) {
    overallFeedback = '나트륨 섭취량이 높은 편이에요. 국물이나 짠 반찬을 조금 줄여보는 건 어떨까요?';
  } else {
    overallFeedback = '입력한 당류와 나트륨은 각각 설정한 참고 기준 이내예요. 다양한 식품을 골고루 섭취하는 균형 잡힌 식사를 실천해 보세요.';
  }


  calorieResult.innerHTML = `
    <h3>나의 영양소 분석 결과</h3>

    <div class="calorie-summary">
      <h2>총 ${totalCalories.toFixed(1)} kcal</h2>
      <p>탄수화물, 단백질, 지방을 기준으로 계산한 예상 열량이에요.</p>
    </div>

    <div class="calorie-details">
      <p>탄수화물: ${carbCalories.toFixed(1)} kcal</p>
      <p>단백질: ${proteinCalories.toFixed(1)} kcal</p>
      <p>지방: ${fatCalories.toFixed(1)} kcal</p>
    </div>

    <h3>쉽게 이해하는 영양소 이야기</h3>
    ${feedback}

    <div class="nutrition-feedback overall-feedback">
      <h3>오늘의 종합 영양 리포트</h3>
      <p>${overallFeedback}</p>
      <p>영양소 분석 결과를 참고하여 나의 식습관을 점검해 보세요!</p>
    </div>
  `;
});



/* =========================
   6. 영양 퀴즈 데이터
========================= */

const quizData = [
  {
    question: '우리 몸의 주요 에너지원인 영양소는?',
    options: ['탄수화물', '비타민', '무기질', '물'],
    answer: 0,
    explanation: '탄수화물은 우리 몸의 주요 에너지원입니다.'
  },
  {
    question: '1g당 약 9kcal를 제공하는 영양소는?',
    options: ['탄수화물', '단백질', '지방', '비타민'],
    answer: 2,
    explanation: '지방은 1g당 약 9kcal를 제공합니다.'
  },
  {
    question: '비타민 C가 풍부한 대표적인 과일은?',
    options: ['바나나', '오렌지', '포도', '수박'],
    answer: 1,
    explanation: '오렌지는 비타민 C가 풍부한 과일입니다.'
  },
  {
    question: '뼈와 치아의 구성에 중요한 무기질은?',
    options: ['철분', '나트륨', '칼슘', '아연'],
    answer: 2,
    explanation: '칼슘은 뼈와 치아를 구성하는 중요한 무기질입니다.'
  },
  {
    question: '단백질의 기본 구성 단위는?',
    options: ['포도당', '아미노산', '지방산', '비타민'],
    answer: 1,
    explanation: '단백질은 아미노산으로 구성되어 있습니다.'
  }
];


/* =========================
   7. 퀴즈 실행 기능
========================= */

const quizProgress = document.querySelector('#quiz-progress');
const quizQuestion = document.querySelector('#quiz-question');
const quizOptions = document.querySelector('#quiz-options');
const quizFeedback = document.querySelector('#quiz-feedback');
const nextQuestionButton = document.querySelector('#next-question');

let currentQuestion = 0;
let quizScore = 0;

const showQuestion = () => {
  const { question, options } = quizData[currentQuestion];

  quizProgress.textContent =
    `문제 ${currentQuestion + 1} / ${quizData.length}`;

  quizQuestion.textContent = question;
  quizFeedback.textContent = '';
  nextQuestionButton.hidden = true;

  quizOptions.innerHTML = options.map((option, index) => `
    <button class="quiz-option" data-answer="${index}">
      ${option}
    </button>
  `).join('');

  const optionButtons = document.querySelectorAll('.quiz-option');

  optionButtons.forEach((button) => {
    button.addEventListener('click', () => {
      checkAnswer(Number(button.dataset.answer));
    });
  });
};

const checkAnswer = (selectedAnswer) => {
  const { answer, explanation } = quizData[currentQuestion];

  const optionButtons = document.querySelectorAll('.quiz-option');

  optionButtons.forEach((button) => {
    button.disabled = true;
  });

  if (selectedAnswer === answer) {
    quizScore++;
    quizFeedback.textContent = `정답입니다! 🎉 ${explanation}`;
  } else {
    quizFeedback.textContent = `아쉬워요! 정답은 ${quizData[currentQuestion].options[answer]}입니다. ${explanation}`;
  }

  nextQuestionButton.hidden = false;

  nextQuestionButton.textContent =
    currentQuestion === quizData.length - 1 ? '결과 확인하기' : '다음 문제';
};

const showQuizResult = () => {
  quizProgress.textContent = '퀴즈 완료!';

  quizQuestion.textContent =
    `총 ${quizData.length}문제 중 ${quizScore}문제를 맞혔어요!`;

  quizOptions.innerHTML = '';

  quizFeedback.textContent =
    quizScore === quizData.length
      ? '완벽해요! 영양 지식 박사네요! 🏆'
      : '잘했어요! 다시 도전해 보세요. 💚';

  nextQuestionButton.textContent = '다시 풀기';
  nextQuestionButton.hidden = false;
};

nextQuestionButton.addEventListener('click', () => {
  if (currentQuestion === quizData.length - 1) {
    if (nextQuestionButton.textContent === '결과 확인하기') {
      showQuizResult();
    } else {
      currentQuestion = 0;
      quizScore = 0;
      showQuestion();
    }
  } else {
    currentQuestion++;
    showQuestion();
  }
});

showQuestion();


/* =========================
   8. 문의 양식 검사
========================= */

const contactForm = document.querySelector('#contact-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');
const formResult = document.querySelector('#form-result');

const validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  const errors = {
    name: name ? '' : '이름을 입력해 주세요.',
    email: !email
      ? '이메일을 입력해 주세요.'
      : !validateEmail(email)
        ? '올바른 이메일 형식이 아닙니다.'
        : '',
    message: message ? '' : '문의 내용을 입력해 주세요.'
  };

  document.querySelector('#name-error').textContent = errors.name;
  document.querySelector('#email-error').textContent = errors.email;
  document.querySelector('#message-error').textContent = errors.message;

  const hasError = Object.values(errors).some((error) => error !== '');

  if (hasError) {
    formResult.textContent = '입력 내용을 확인해 주세요.';
    return;
  }

  formResult.textContent = `${name}님, 문의 내용이 확인되었습니다!`;

  contactForm.reset();
});


/* =========================
   9. 스크롤 애니메이션
========================= */

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

document.querySelectorAll('.info-card, .nutrition-card').forEach((card) => {
  observer.observe(card);
});
