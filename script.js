// Application State Management
let currentMode = "quiz"; // 'quiz' or 'study'
let currentLang = "ar"; // 'ar' or 'en'
let activeCategory = "All";
let searchQuery = "";
let currentQuizIndex = 0;

// Filtered list of questions based on activeCategory and searchQuery
let filteredQuestions = [];

// User progress states (loaded from localStorage if exists)
let userAnswers = {}; // questionId -> selectedOptionIndex
let correctCount = 0;
let incorrectCount = 0;

// UI Translations
const uiTranslations = {
  ar: {
    progress: "مستوى التقدم",
    solved: "الأسئلة المحلولة",
    correct: "إجابات صحيحة",
    incorrect: "إجابات خاطئة",
    searchPlaceholder: "البحث بكلمة مفتاحية...",
    allCategories: "جميع المواضيع",
    btnPrev: "السابق",
    btnNext: "التالي",
    btnShowAnswer: "عرض الإجابة والتفسير",
    btnHideAnswer: "إخفاء التفسير",
    solutionHeader: "الإجابة والتفسير:",
    congratsTitle: "تهانينا! لقد أكملت الاختبار",
    congratsDetails: "لقد أجبت على كافة الأسئلة بنجاح.",
    restartBtn: "بدء الاختبار مجدداً",
    resetConfirm: "هل أنت متأكد من رغبتك في إعادة تعيين تقدمك بالكامل وصفر النقاط؟",
    emptySearch: "لم يتم العثور على أي أسئلة تطابق بحثك.",
    questionText: "السؤال",
    allTitle: "جميع المواضيع"
  },
  en: {
    progress: "Overall Progress",
    solved: "Questions Solved",
    correct: "Correct Answers",
    incorrect: "Wrong Answers",
    searchPlaceholder: "Search by keyword...",
    allCategories: "All Topics",
    btnPrev: "Previous",
    btnNext: "Next",
    btnShowAnswer: "Show Answer & Explanation",
    btnHideAnswer: "Hide Explanation",
    solutionHeader: "Solution & Explanation:",
    congratsTitle: "Congratulations! Quiz Completed",
    congratsDetails: "You have successfully answered all selected questions.",
    restartBtn: "Restart Quiz",
    resetConfirm: "Are you sure you want to reset your progress and score history?",
    emptySearch: "No questions found matching your search.",
    questionText: "Question",
    allTitle: "All Topics"
  }
};

// Initialize the Application
window.addEventListener("DOMContentLoaded", () => {
  loadProgress();
  initCategories();
  applyLanguageUI();
  filterQuestions();
  updateDashboard();
  renderCurrentMode();
});

// Load progress from LocalStorage
function loadProgress() {
  const savedAnswers = localStorage.getItem("java_quiz_user_answers");
  if (savedAnswers) {
    try {
      userAnswers = JSON.parse(savedAnswers);
    } catch (e) {
      userAnswers = {};
    }
  }

  // Load language settings
  const savedLang = localStorage.getItem("java_quiz_lang");
  if (savedLang) {
    currentLang = savedLang;
  }
}

// Save progress to LocalStorage
function saveProgress() {
  localStorage.setItem("java_quiz_user_answers", JSON.stringify(userAnswers));
  updateDashboard();
}

// Reset entire progress
function confirmResetProgress() {
  const confirmationText = uiTranslations[currentLang].resetConfirm;
  if (confirm(confirmationText)) {
    userAnswers = {};
    correctCount = 0;
    incorrectCount = 0;
    currentQuizIndex = 0;
    saveProgress();
    filterQuestions();
    renderCurrentMode();
  }
}

// Generate categories list dynamically based on database
function initCategories() {
  const categoryListEl = document.getElementById("categoryList");
  categoryListEl.innerHTML = "";

  // Get unique categories and count their questions
  const counts = {};
  javaQuestions.forEach(q => {
    counts[q.category] = (counts[q.category] || 0) + 1;
  });

  const uniqueCategories = Object.keys(counts).sort();

  // Add "All" Category
  const allLi = document.createElement("li");
  allLi.innerHTML = `
    <button class="category-btn active" id="cat-All" onclick="selectCategory('All')">
      <span class="ar-only">جميع المواضيع</span>
      <span class="en-only">All Topics</span>
      <span class="category-badge">${javaQuestions.length}</span>
    </button>
  `;
  categoryListEl.appendChild(allLi);

  // Add dynamically gathered categories
  uniqueCategories.forEach(cat => {
    const li = document.createElement("li");
    li.innerHTML = `
      <button class="category-btn" id="cat-${cat.replace(/\s+/g, '')}" onclick="selectCategory('${cat}')">
        <span>${cat}</span>
        <span class="category-badge">${counts[cat]}</span>
      </button>
    `;
    categoryListEl.appendChild(li);
  });
}

// Category Selection
function selectCategory(category) {
  activeCategory = category;
  
  // Update UI active states
  const catButtons = document.querySelectorAll(".category-btn");
  catButtons.forEach(btn => btn.classList.remove("active"));
  
  const idSafe = category.replace(/\s+/g, '');
  const activeBtn = document.getElementById(`cat-${idSafe}`);
  if (activeBtn) activeBtn.classList.add("active");

  currentQuizIndex = 0;
  filterQuestions();
  renderCurrentMode();
  
  // Hide explanation card if shown
  document.getElementById("explanationCard").classList.remove("visible");
  const btnShow = document.getElementById("btnShowAnswer");
  btnShow.innerHTML = `💡 ${uiTranslations[currentLang].btnShowAnswer}`;
}

// Handle Search Inputs
function handleSearch(val) {
  searchQuery = val.trim().toLowerCase();
  currentQuizIndex = 0;
  filterQuestions();
  renderCurrentMode();
}

// Filtering core logic
function filterQuestions() {
  filteredQuestions = javaQuestions.filter(q => {
    const matchesCategory = (activeCategory === "All" || q.category === activeCategory);
    
    const textToSearch = (q.question + " " + q.options.join(" ")).toLowerCase();
    const matchesSearch = textToSearch.includes(searchQuery);
    
    return matchesCategory && matchesSearch;
  });

  // Calculate correct and incorrect answers within the active subset
  recalculateStats();
}

// Recalculate stats based on filtered set
function recalculateStats() {
  correctCount = 0;
  incorrectCount = 0;

  // We check correctness on the active filtered set, or overall?
  // Let's calculate overall stats first for the dashboard
  let overallCorrect = 0;
  let overallIncorrect = 0;
  let overallAnswered = 0;

  javaQuestions.forEach(q => {
    const selected = userAnswers[q.id];
    if (selected !== undefined) {
      overallAnswered++;
      if (selected === q.correctIndex) {
        overallCorrect++;
      } else {
        overallIncorrect++;
      }
    }
  });

  // Update overall stats values
  document.getElementById("statCompleted").innerText = overallAnswered;
  document.getElementById("statCorrect").innerText = overallCorrect;
  document.getElementById("statIncorrect").innerText = overallIncorrect;

  // Percentage Progress bar
  const progressText = document.getElementById("progressText");
  const progressFill = document.getElementById("progressBarFill");
  
  if (javaQuestions.length > 0) {
    const percent = Math.round((overallAnswered / javaQuestions.length) * 100);
    progressFill.style.width = `${percent}%`;
    progressText.innerText = `${overallAnswered} / ${javaQuestions.length} (${percent}%)`;
  } else {
    progressFill.style.width = "0%";
    progressText.innerText = "0 / 0 (0%)";
  }
}

// Update dashboard metrics
function updateDashboard() {
  recalculateStats();
}

// Toggle Language Mode (Arabic vs English)
function toggleLanguage() {
  currentLang = currentLang === "ar" ? "en" : "ar";
  localStorage.setItem("java_quiz_lang", currentLang);
  
  applyLanguageUI();
  renderCurrentMode();
}

// Apply Language Settings to DOM elements
function applyLanguageUI() {
  const body = document.body;
  const searchInput = document.getElementById("searchBar");
  
  if (currentLang === "ar") {
    body.classList.add("rtl");
    searchInput.placeholder = uiTranslations.ar.searchPlaceholder;
  } else {
    body.classList.remove("rtl");
    searchInput.placeholder = uiTranslations.en.searchPlaceholder;
  }

  // Update navigation items and layout text translation
  document.getElementById("btnPrev").querySelector(".ar-only").innerText = uiTranslations.ar.btnPrev;
  document.getElementById("btnPrev").querySelector(".en-only").innerText = uiTranslations.en.btnPrev;
  
  document.getElementById("btnNext").querySelector(".ar-only").innerText = uiTranslations.ar.btnNext;
  document.getElementById("btnNext").querySelector(".en-only").innerText = uiTranslations.en.btnNext;

  // Reset category lists titles
  initCategories();
  
  // Re-activate active category button styling
  const idSafe = activeCategory.replace(/\s+/g, '');
  const activeBtn = document.getElementById(`cat-${idSafe}`);
  if (activeBtn) activeBtn.classList.add("active");
}

// Set Webapp Mode (Quiz vs Study)
function setAppMode(mode) {
  currentMode = mode;
  
  // Toggle buttons
  const btnQuiz = document.getElementById("btnQuizMode");
  const btnStudy = document.getElementById("btnStudyMode");
  
  if (mode === "quiz") {
    btnQuiz.classList.add("active");
    btnStudy.classList.remove("active");
  } else {
    btnQuiz.classList.remove("active");
    btnStudy.classList.add("active");
  }

  renderCurrentMode();
}

// Render dynamic contents based on selected mode
function renderCurrentMode() {
  const quizContainer = document.getElementById("quizContainer");
  const studyContainer = document.getElementById("studyContainer");
  const completionCard = document.getElementById("completionCard");

  // Always hide completion modal initially when rendering modes
  completionCard.style.display = "none";

  if (currentMode === "quiz") {
    quizContainer.style.display = "block";
    studyContainer.style.display = "none";
    renderQuizMode();
  } else {
    quizContainer.style.display = "none";
    studyContainer.style.display = "block";
    renderStudyMode();
  }
}

// Parse Question Text to separate standard question description from code Snippets
function parseQuestionText(questionObj) {
  const fullText = questionObj.question;
  const lines = fullText.split("\n");
  
  let qText = "";
  let cText = "";
  let inCode = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    // Simple heuristic to check for Java keywords or formatting typical of code
    const isCodeLine = line.includes("int ") || 
                       line.includes("System.out") || 
                       line.includes("final ") || 
                       line.includes("String ") || 
                       line.includes("for(") || 
                       line.includes("while(") || 
                       line.includes("if(") || 
                       line.includes("ages[") ||
                       line.includes("yearlySales") ||
                       line.includes("double ") ||
                       line.includes("== 0") ||
                       line.includes("++") ||
                       line.includes("==") ||
                       line.includes("cars.set") ||
                       line.includes("names.clear") ||
                       line.includes("Student ") ||
                       line.includes("Rectangle ");

    if (isCodeLine || inCode) {
      inCode = true;
      cText += line + "\n";
    } else {
      qText += line + "\n";
    }
  }

  return {
    questionText: qText.trim(),
    codeSnippet: cText.trim()
  };
}

// RENDER QUIZ MODE
function renderQuizMode() {
  const card = document.getElementById("questionCard");
  const compCard = document.getElementById("completionCard");

  if (filteredQuestions.length === 0) {
    card.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🔍</div>
        <h3>${uiTranslations[currentLang].emptySearch}</h3>
      </div>
    `;
    return;
  }

  // Restore main structure of the quiz card if previously cleared
  if (!document.getElementById("questionText")) {
    card.innerHTML = `
      <div class="question-header">
        <span class="question-category" id="questionCategory">Category</span>
        <span class="question-number" id="questionNumber">Question</span>
      </div>
      <div class="question-text" id="questionText">Question goes here...</div>
      <pre class="code-snippet-block" id="codeBlock" style="display: none;"></pre>
      <div class="options-grid" id="optionsGrid"></div>
      <div class="card-actions">
        <div class="nav-buttons">
          <button class="btn btn-secondary" id="btnPrev" onclick="navigateQuestion(-1)">
            <span class="ar-only">${uiTranslations.ar.btnPrev}</span>
            <span class="en-only">${uiTranslations.en.btnPrev}</span>
          </button>
          <button class="btn btn-secondary" id="btnNext" onclick="navigateQuestion(1)">
            <span class="ar-only">${uiTranslations.ar.btnNext}</span>
            <span class="en-only">${uiTranslations.en.btnNext}</span>
          </button>
        </div>
        <button class="btn btn-accent" id="btnShowAnswer" onclick="triggerShowExplanation()">
          💡 
          <span class="ar-only">${uiTranslations.ar.btnShowAnswer}</span>
          <span class="en-only">${uiTranslations.en.btnShowAnswer}</span>
        </button>
      </div>
      <div class="explanation-card" id="explanationCard">
        <div class="explanation-header">
          💡 <span class="ar-only">${uiTranslations.ar.solutionHeader}</span><span class="en-only">${uiTranslations.en.solutionHeader}</span>
        </div>
        <div class="explanation-text" id="explanationText"></div>
      </div>
    `;
  }

  const q = filteredQuestions[currentQuizIndex];
  
  // Set category and count indices
  document.getElementById("questionCategory").innerText = q.category;
  
  const questionNumStr = currentLang === "ar" 
    ? `السؤال ${currentQuizIndex + 1} من ${filteredQuestions.length}`
    : `Question ${currentQuizIndex + 1} of ${filteredQuestions.length}`;
  document.getElementById("questionNumber").innerText = questionNumStr;

  // Parse code blocks vs question text
  const parsed = parseQuestionText(q);
  document.getElementById("questionText").innerText = parsed.questionText;
  
  const codeBlock = document.getElementById("codeBlock");
  if (parsed.codeSnippet) {
    codeBlock.style.display = "block";
    codeBlock.innerText = parsed.codeSnippet;
  } else {
    codeBlock.style.display = "none";
  }

  // Populate options
  const optionsGrid = document.getElementById("optionsGrid");
  optionsGrid.innerHTML = "";

  const savedAnswerIndex = userAnswers[q.id];

  q.options.forEach((opt, idx) => {
    const optLetter = String.fromCharCode(65 + idx); // A, B, C, D
    const btn = document.createElement("button");
    btn.className = "option";
    btn.onclick = () => selectOption(q.id, idx);

    btn.innerHTML = `
      <span class="option-letter">${optLetter}</span>
      <span class="option-text">${opt}</span>
    `;

    // Apply color styling if already answered
    if (savedAnswerIndex !== undefined) {
      btn.classList.add("disabled");
      if (idx === q.correctIndex) {
        btn.classList.add("correct");
      } else if (idx === savedAnswerIndex) {
        btn.classList.add("incorrect");
      }
    }

    optionsGrid.appendChild(btn);
  });

  // Enable/Disable Prev and Next buttons
  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");
  
  btnPrev.disabled = (currentQuizIndex === 0);
  
  // If we are at the last question, we let Next act as a finish check
  if (currentQuizIndex === filteredQuestions.length - 1) {
    btnNext.innerHTML = currentLang === "ar" ? "إنهاء الاختبار" : "Finish Quiz";
  } else {
    btnNext.innerHTML = currentLang === "ar" ? uiTranslations.ar.btnNext : uiTranslations.en.btnNext;
  }

  // Handle explanation visibility based on answer status
  const explCard = document.getElementById("explanationCard");
  const btnShow = document.getElementById("btnShowAnswer");

  if (savedAnswerIndex !== undefined) {
    // Already answered: enable solution triggers
    btnShow.disabled = false;
    
    // Fill explanation text
    const explanationStr = currentLang === "ar" ? q.explanationAr : q.explanationEn;
    const correctLetter = String.fromCharCode(65 + q.correctIndex);
    
    document.getElementById("explanationText").innerHTML = `
      <strong>${currentLang === "ar" ? "الإجابة الصحيحة:" : "Correct Option:"} (${correctLetter}) ${q.options[q.correctIndex]}</strong>
      <br><br>
      ${explanationStr}
    `;
  } else {
    // Not answered: hide explanation and disable triggers
    explCard.classList.remove("visible");
    btnShow.disabled = true;
    btnShow.innerHTML = `💡 ${uiTranslations[currentLang].btnShowAnswer}`;
  }
}

// Handle Option Clicks in Quiz Mode
function selectOption(questionId, selectedIdx) {
  const q = javaQuestions.find(item => item.id === questionId);
  if (!q) return;

  // Don't let users click twice on an answered question
  if (userAnswers[questionId] !== undefined) return;

  userAnswers[questionId] = selectedIdx;
  saveProgress();

  // Re-render immediately to show option colors and show answers
  renderQuizMode();
  
  // Automatically expand explanation card for convenience
  triggerShowExplanation(true);
}

// Trigger solution and explanation collapse panels
function triggerShowExplanation(forceShow = false) {
  const card = document.getElementById("explanationCard");
  const btnShow = document.getElementById("btnShowAnswer");
  
  if (card.classList.contains("visible") && !forceShow) {
    card.classList.remove("visible");
    btnShow.innerHTML = `💡 ${uiTranslations[currentLang].btnShowAnswer}`;
  } else {
    card.classList.add("visible");
    btnShow.innerHTML = `🙈 ${uiTranslations[currentLang].btnHideAnswer}`;
  }
}

// Navigation between questions in Quiz Mode
function navigateQuestion(direction) {
  if (currentQuizIndex === filteredQuestions.length - 1 && direction === 1) {
    // Clicked Finish Quiz at the end
    showCompletionScreen();
    return;
  }

  const newIndex = currentQuizIndex + direction;
  if (newIndex >= 0 && newIndex < filteredQuestions.length) {
    currentQuizIndex = newIndex;
    
    // Hide explanation card when navigating
    document.getElementById("explanationCard").classList.remove("visible");
    
    renderQuizMode();
  }
}

// Show Completion screen with summary dashboard
function showCompletionScreen() {
  document.getElementById("quizContainer").style.display = "none";
  
  const compCard = document.getElementById("completionCard");
  compCard.style.display = "flex";

  // Calculate score within the active subset
  let subsetCorrect = 0;
  let subsetAnswered = 0;
  
  filteredQuestions.forEach(q => {
    const sel = userAnswers[q.id];
    if (sel !== undefined) {
      subsetAnswered++;
      if (sel === q.correctIndex) {
        subsetCorrect++;
      }
    }
  });

  const percentage = filteredQuestions.length > 0 
    ? Math.round((subsetCorrect / filteredQuestions.length) * 100) 
    : 0;

  document.getElementById("completionScore").innerText = `${percentage}%`;
  document.getElementById("completionCorrectCount").innerText = `${subsetCorrect} / ${filteredQuestions.length}`;
  
  // Save completion results or congrats messages
  const titleEl = compCard.querySelector(".completion-title");
  const descEl = compCard.querySelector(".completion-details");
  
  if (currentLang === "ar") {
    titleEl.innerText = percentage >= 80 ? "ممتاز! إنجاز رائع 🏆" : percentage >= 50 ? "عمل جيد! يمكنك التحسن أكثر 👍" : "واصل الدراسة لتتحسن! 📚";
    descEl.innerHTML = `
      لقد أجبت على <strong>${subsetCorrect}</strong> أسئلة بشكل صحيح من أصل <strong>${filteredQuestions.length}</strong>.
      <br><br>
      النسبة المئوية: <strong>${percentage}%</strong>
    `;
  } else {
    titleEl.innerText = percentage >= 80 ? "Outstanding! Great Job 🏆" : percentage >= 50 ? "Good Effort! Keep practicing 👍" : "Need to Study More! 📚";
    descEl.innerHTML = `
      You answered <strong>${subsetCorrect}</strong> questions correctly out of <strong>${filteredQuestions.length}</strong>.
      <br><br>
      Final Grade: <strong>${percentage}%</strong>
    `;
  }
}

// Restart Quiz progress within category
function restartQuiz() {
  // Clear answers only for the filtered subset of questions
  filteredQuestions.forEach(q => {
    delete userAnswers[q.id];
  });
  
  currentQuizIndex = 0;
  saveProgress();
  
  // Switch back to quiz mode and render
  setAppMode("quiz");
}

// RENDER STUDY MODE
function renderStudyMode() {
  const studyListEl = document.getElementById("studyList");
  studyListEl.innerHTML = "";

  if (filteredQuestions.length === 0) {
    studyListEl.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🔍</div>
        <h3>${uiTranslations[currentLang].emptySearch}</h3>
      </div>
    `;
    return;
  }

  filteredQuestions.forEach((q, qIdx) => {
    const parsed = parseQuestionText(q);
    const itemCard = document.createElement("div");
    itemCard.className = "study-item";

    // Setup code block html
    let codeHtml = "";
    if (parsed.codeSnippet) {
      codeHtml = `<pre class="code-snippet-block">${parsed.codeSnippet}</pre>`;
    }

    // Options HTML list
    let optionsHtml = "";
    q.options.forEach((opt, idx) => {
      const isCorrect = (idx === q.correctIndex);
      const letter = String.fromCharCode(65 + idx);
      
      optionsHtml += `
        <div class="study-option ${isCorrect ? 'correct' : ''}">
          <span class="letter">${letter}</span>
          <span class="text">${opt}</span>
        </div>
      `;
    });

    const explanationText = currentLang === "ar" ? q.explanationAr : q.explanationEn;

    itemCard.innerHTML = `
      <div class="question-header">
        <span class="question-category">${q.category}</span>
        <span class="question-number">${uiTranslations[currentLang].questionText} ${qIdx + 1}</span>
      </div>
      <div class="question-text">${parsed.questionText}</div>
      ${codeHtml}
      <div class="options-list">
        ${optionsHtml}
      </div>
      <div class="study-explanation">
        <strong>💡 ${uiTranslations[currentLang].solutionHeader}</strong>
        <p style="margin-top: 0.5rem; white-space: pre-line;">${explanationText}</p>
      </div>
    `;

    studyListEl.appendChild(itemCard);
  });
}
