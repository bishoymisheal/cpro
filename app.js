// Advanced C Course Application State & Logic

const APP_DATA = {
  lectures: [
    {
      id: "sec1",
      title: "Section 1: Advanced C Revision",
      type: "Section",
      duration: "45 min",
      description: "مراجعة شامـلة لأساسيات البرمجة بلغة C، المدخلات والمخرجات printf/scanf، العمليات الحسابية والمنطقية، وتطبيقات لحساب المربع ومساحة المستطيل والتحويل الحراري.",
      topics: ["Variables & Data Types", "Standard I/O printf & scanf", "Basic Arithmetic & Logic", "If-Else Conditionals"],
      codeSample: `#include <stdio.h>\n\nint main() {\n    int num;\n    printf("Enter a number: ");\n    scanf("%d", &num);\n    printf("Square = %d\\n", num * num);\n    return 0;\n}`
    },
    {
      id: "sec2",
      title: "Section 2: Arrays and Strings",
      type: "Section",
      duration: "60 min",
      description: "دراسة المصفوفات أحادية وثنائية الأبعاد (1D & 2D Arrays)، تمثيل المصفوفات في الذاكرة، مصفوفات الأحرف (Strings) ودوال المكتبة string.h.",
      topics: ["1D & 2D Arrays", "Matrix Operations", "Strings & Null Terminator \\0", "String Manipulation"],
      codeSample: `#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char str[] = "Advanced C";\n    printf("Length = %lu\\n", strlen(str));\n    return 0;\n}`
    },
    {
      id: "sec3",
      title: "Section 3: Pointers & Nested Functions",
      type: "Section",
      duration: "75 min",
      description: "المؤشرات Pointers بالعناوين الفيزيائية، إشارة dereference (*)، إشارة العنوان (&)، العمليات الحسابية على المؤشرات Pointer Arithmetic، وعناوين الدوال.",
      topics: ["Pointers & Addresses", "Dereferencing Operator *", "Pointer Arithmetic", "Pass by Reference"],
      codeSample: `#include <stdio.h>\n\nvoid swap(int *a, int *b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\n\nint main() {\n    int x = 5, y = 10;\n    swap(&x, &y);\n    printf("x = %d, y = %d\\n", x, y);\n    return 0;\n}`
    },
    {
      id: "lec1",
      title: "Lecture 1: C Fundamentals & Memory Model",
      type: "Lecture",
      duration: "50 min",
      description: "مقدمة معمارية الحاسوب، كيفية تنظيم الذاكرة (Stack, Heap, Code Segment)، وتحليل الكود المصدر حتى التحويل لمفاهيم الآلة Machine Code.",
      topics: ["C Architecture", "Memory Segments", "Stack vs Heap", "Compiler Pipeline"],
      codeSample: `#include <stdio.h>\n\nint global_var = 100; // Data Segment\n\nint main() {\n    int stack_var = 20; // Stack Segment\n    printf("Address: %p\\n", (void*)&stack_var);\n    return 0;\n}`
    },
    {
      id: "lec2",
      title: "Lecture 2: Advanced Decision & Control Flow",
      type: "Lecture",
      duration: "55 min",
      description: "التحكم المتقدم بتدفق البرنامج، جمل الشرط المتعددة، switch-case مع أداء الذاكرة، وحلقات التكرار المتقدمة (for, while, do-while).",
      topics: ["Switch-case Jump Tables", "Ternary Operator", "Loop Optimization", "Break & Continue"],
      codeSample: `#include <stdio.h>\n\nint main() {\n    int score = 85;\n    printf("%s\\n", (score >= 50) ? "Pass" : "Fail");\n    return 0;\n}`
    },
    {
      id: "lec3",
      title: "Lecture 3: Arrays & Multidimensional Data",
      type: "Lecture",
      duration: "65 min",
      description: "التعامل المتقدم مع المصفوفات، البحث والفرز (Linear Search, Binary Search, Bubble Sort)، والمصفوفات متعددة الأبعاد.",
      topics: ["Sorting Algorithms", "Search Methods", "2D Array Memory Mapping", "Matrix Multiplication"],
      codeSample: `#include <stdio.h>\n\nint main() {\n    int arr[5] = {5, 2, 8, 1, 3};\n    // Simple bubble sort\n    for(int i=0; i<4; i++) {\n        for(int j=0; j<4-i; j++) {\n            if(arr[j] > arr[j+1]) {\n                int t = arr[j]; arr[j] = arr[j+1]; arr[j+1] = t;\n            }\n        }\n    }\n    printf("Sorted: %d %d %d %d %d\\n", arr[0], arr[1], arr[2], arr[3], arr[4]);\n    return 0;\n}`
    },
    {
      id: "lec4",
      title: "Lecture 4: Master Pointers & Dynamic Allocation",
      type: "Lecture",
      duration: "80 min",
      description: "احتراف المؤشرات، مؤشرات لمؤشرات (Double Pointers **p)، تخصيص الذاكرة الديناميكي malloc, calloc, realloc, free والوقاية من Memory Leaks.",
      topics: ["Double Pointers **", "malloc / free", "Dangling Pointers", "Memory Leaks"],
      codeSample: `#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int *ptr = (int*) malloc(3 * sizeof(int));\n    ptr[0] = 10; ptr[1] = 20; ptr[2] = 30;\n    printf("ptr[1] = %d\\n", ptr[1]);\n    free(ptr);\n    return 0;\n}`
    }
  ],

  problems: [
    {
      id: "p1",
      title: "Square of a Number (مربع العدد)",
      difficulty: "easy",
      description: "اكتب برنامجاً بلغة C يقرأ عدداً صحبة من المستخدم ويقوم بحساب وطباعة مربعه (num * num).",
      inputPrompt: "أدخل العدد: 7",
      expectedOutput: "Square = 49",
      code: `#include <stdio.h>\n\nint main() {\n    int num = 7;\n    printf("Input: %d\\n", num);\n    printf("Square = %d\\n", num * num);\n    return 0;\n}`
    },
    {
      id: "p2",
      title: "Area of a Rectangle (مساحة المستطيل)",
      difficulty: "easy",
      description: "اكتب برنامجاً بلغة C يحسب ويطبع مساحة المستطيل من خلال ضرب العرض في الارتفاع المدخلين من قبل المستخدم.",
      inputPrompt: "العرض = 5، الارتفاع = 10",
      expectedOutput: "Area = 50",
      code: `#include <stdio.h>\n\nint main() {\n    int width = 5, height = 10;\n    int area = width * height;\n    printf("Area = %d\\n", area);\n    return 0;\n}`
    },
    {
      id: "p3",
      title: "Celsius to Fahrenheit (تحويل درجات الحرارة)",
      difficulty: "easy",
      description: "اكتب برنامجاً بلغة C لتحويل درجة الحرارة من مئوية (Celsius) إلى فهرنهايت (Fahrenheit) باستخدام القانون: (F = C * 9/5 + 32).",
      inputPrompt: "Celsius = 25",
      expectedOutput: "Fahrenheit = 77.00",
      code: `#include <stdio.h>\n\nint main() {\n    float celsius = 25.0;\n    float fahrenheit = (celsius * 9.0 / 5.0) + 32.0;\n    printf("Fahrenheit = %.2f\\n", fahrenheit);\n    return 0;\n}`
    },
    {
      id: "p4",
      title: "Find the Larger Number (إيجاد العدد الأكبر)",
      difficulty: "medium",
      description: "اكتب برنامجاً بلغة C يقرأ عددين من المستخدم ويحدد ويطبع الرقم الأكبر بينهما باستخدام جملة If.",
      inputPrompt: "العدد الأول = 18، العدد الثاني = 42",
      expectedOutput: "Larger Number = 42",
      code: `#include <stdio.h>\n\nint main() {\n    int num1 = 18, num2 = 42;\n    if (num1 > num2) {\n        printf("Larger Number = %d\\n", num1);\n    } else {\n        printf("Larger Number = %d\\n", num2);\n    }\n    return 0;\n}`
    },
    {
      id: "p5",
      title: "Pass or Fail Status (حالة الناجح والراسب)",
      difficulty: "medium",
      description: "اكتب برنامجاً بلغة C يقرأ درجات 3 مواد دراسية، يحسب المجموع والمعدل، ويطبع 'Pass' إذا كان المعدل 50 أو أكثر، وإلا يطبع 'Fail'.",
      inputPrompt: "الدرجات: 60, 75, 80",
      expectedOutput: "Average = 71.67 -> Status: Pass",
      code: `#include <stdio.h>\n\nint main() {\n    int m1 = 60, m2 = 75, m3 = 80;\n    int total = m1 + m2 + m3;\n    float avg = total / 3.0;\n    printf("Total = %d\\n", total);\n    printf("Average = %.2f\\n", avg);\n    if (avg >= 50.0) {\n        printf("Status: Pass\\n");\n    } else {\n        printf("Status: Fail\\n");\n    }\n    return 0;\n}`
    },
    {
      id: "p6",
      title: "Pointer Value Swapping (تبديل القيم بـ Pointers)",
      difficulty: "hard",
      description: "اكتب دالة swap(int *a, int *b) في لغة C لتبديل قيمتين بالذاكرة عن طريق Pass-by-Reference باستخدام المؤشرات.",
      inputPrompt: "a = 15, b = 99",
      expectedOutput: "After swap: a = 99, b = 15",
      code: `#include <stdio.h>\n\nvoid swap(int *a, int *b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\n\nint main() {\n    int x = 15, y = 99;\n    printf("Before swap: x = %d, y = %d\\n", x, y);\n    swap(&x, &y);\n    printf("After swap: x = %d, y = %d\\n", x, y);\n    return 0;\n}`
    }
  ],

  quizzes: [
    {
      id: 1,
      question: "ما هي النتيجة الناتجة عن تنفيذ *ptr في C بعد الإعلان int x = 5; int *ptr = &x;؟",
      options: [
        "العنوان الفيزيائي للعدد x بالذاكرة",
        "القيمة المباشرة للمتغير x وهي (5)",
        "حجم الذاكرة بالبايت sizeof(int)",
        "خطأ في بناء الجملة Syntax Error"
      ],
      correct: 1,
      explanation: "عند وضع النجمة * قبل اسم المؤشر (Dereferencing)، فإنها ترجع القيمة القابعة في العنوان المترابط معه، وفي هذه الحالة هي القيمة 5."
    },
    {
      id: 2,
      question: "ماذا يمثل اسم مصفوفة مثل int arr[10]; بدون أقواس مربعة في لغة C؟",
      options: [
        "طول المصفوفة الإجمالي",
        "مؤشر يشير إلى العنصر الأول arr[0]",
        "آخر عنصر بالمصفوفة",
        "قيمة عشوائية بالذاكرة"
      ],
      correct: 1,
      explanation: "في لغة C، يعتبر اسم المصفوفة حافياً بدون أقواس عبارة عن Constant Pointer يشير إلى الـ Base Address للذاكرة المخصصة للعنصر الأول arr[0]."
    },
    {
      id: 3,
      question: "أي دالة تستخدم لإلغاء وإعادة الذاكرة المحجوزة ديناميكياً للأنظمة لتجنب التسريب Memory Leak؟",
      options: [
        "malloc()",
        "calloc()",
        "free()",
        "delete()"
      ],
      correct: 2,
      explanation: "الدالة free(pointer) تستخدم لتحرير الذاكرة المحجوزة سلفاً عن طريق malloc أو calloc."
    },
    {
      id: 4,
      question: "ما رمز إنهاء النصوص (Null Terminator) التلقائي بالمصفوفات النصية Strings؟",
      options: [
        "'\\n'",
        "'\\0'",
        "'EOF'",
        "';'"
      ],
      correct: 1,
      explanation: "ينتهي أي نص String في C بالرمز ASCII الخاص بالنل '\\0' للتعرف على نهاية المصفوفة."
    }
  ],

  presets: {
    square: `#include <stdio.h>\n\nint main() {\n    int number = 8;\n    printf("Number: %d\\n", number);\n    printf("Square of %d is %d\\n", number, number * number);\n    return 0;\n}`,
    rectangle: `#include <stdio.h>\n\nint main() {\n    int width = 6;\n    int height = 14;\n    int area = width * height;\n    printf("Width = %d, Height = %d\\n", width, height);\n    printf("Rectangle Area = %d\\n", area);\n    return 0;\n}`,
    celsius: `#include <stdio.h>\n\nint main() {\n    float c = 30.0;\n    float f = (c * 9.0 / 5.0) + 32.0;\n    printf("%.1f C = %.1f F\\n", c, f);\n    return 0;\n}`,
    larger: `#include <stdio.h>\n\nint main() {\n    int num1 = 45;\n    int num2 = 23;\n    printf("Comparing %d and %d\\n", num1, num2);\n    if(num1 > num2) {\n        printf("Larger number is: %d\\n", num1);\n    } else {\n        printf("Larger number is: %d\\n", num2);\n    }\n    return 0;\n}`,
    passfail: `#include <stdio.h>\n\nint main() {\n    int mark1 = 70, mark2 = 85, mark3 = 60;\n    int sum = mark1 + mark2 + mark3;\n    float avg = sum / 3.0;\n    printf("Total Marks = %d\\n", sum);\n    printf("Average = %.2f\\n", avg);\n    if(avg >= 50) {\n        printf("Result: PASS\\n");\n    } else {\n        printf("Result: FAIL\\n");\n    }\n    return 0;\n}`,
    pointer_swap: `#include <stdio.h>\n\nvoid swap(int *p1, int *p2) {\n    int temp = *p1;\n    *p1 = *p2;\n    *p2 = temp;\n}\n\nint main() {\n    int x = 100, y = 500;\n    printf("Before swap: x=%d, y=%d\\n", x, y);\n    swap(&x, &y);\n    printf("After swap: x=%d, y=%d\\n", x, y);\n    return 0;\n}`,
    array_rev: `#include <stdio.h>\n\nint main() {\n    int arr[5] = {10, 20, 30, 40, 50};\n    printf("Original Array: 10 20 30 40 50\\n");\n    printf("Reversed Array: ");\n    for(int i = 4; i >= 0; i--) {\n        printf("%d ", arr[i]);\n    }\n    printf("\\n");\n    return 0;\n}`
  }
};

let currentQuizIdx = 0;
let quizScore = 0;

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  renderLectures();
  renderProblems('all');
  initEditor();
  renderQuizQuestion();
  initGlobalSearch();
});

// Mobile Sidebar Drawer Controls
function toggleMobileSidebar() {
  const sidebar = document.getElementById('main-sidebar');
  const overlay = document.getElementById('mobile-overlay');
  if (sidebar && overlay) {
    sidebar.classList.toggle('mobile-open');
    overlay.classList.toggle('active');
  }
}

function closeMobileSidebar() {
  const sidebar = document.getElementById('main-sidebar');
  const overlay = document.getElementById('mobile-overlay');
  if (sidebar && overlay) {
    sidebar.classList.remove('mobile-open');
    overlay.classList.remove('active');
  }
}

// Navigation Setup
function initNavigation() {
  const navButtons = document.querySelectorAll('.nav-item button');
  navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      switchTab(targetTab);
      closeMobileSidebar(); // Auto-close drawer on mobile when tab clicked
    });
  });
}

function switchTab(tabId) {
  document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

  const activeBtn = document.querySelector(`.nav-item button[data-tab="${tabId}"]`);
  if (activeBtn) {
    activeBtn.parentElement.classList.add('active');
  }

  const targetSection = document.getElementById(tabId);
  if (targetSection) {
    targetSection.classList.add('active');
  }

  // Update Header Title
  const pageTitle = document.getElementById('page-title');
  const titleMap = {
    'dashboard-tab': 'لوحة التحكم والنظرة العامة',
    'lectures-tab': 'قائمة المحاضرات والسكاشن',
    'playground-tab': 'محرر الكود ومحاكي تشغيل C',
    'problems-tab': 'تمارين ومسائل لغة C البرمجية',
    'quizzes-tab': 'الاختبارات والتقييم الذاتي',
    'cheatsheet-tab': 'مرجع وسند لغة C الشامل'
  };
  if (pageTitle && titleMap[tabId]) {
    pageTitle.textContent = titleMap[tabId];
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Render Lectures List
function renderLectures() {
  const container = document.getElementById('lectures-list-container');
  if (!container) return;

  container.innerHTML = APP_DATA.lectures.map(lec => `
    <div class="module-card">
      <span class="module-tag ${lec.type === 'Lecture' ? 'tag-lec' : 'tag-sec'}">${lec.type}: ${lec.id.toUpperCase()}</span>
      <h3>${lec.title}</h3>
      <p>${lec.description}</p>
      
      <div style="margin: 10px 0;">
        <strong style="font-size: 0.82rem; color: var(--primary-cyan);">المواضيع الرئيسة:</strong>
        <ul style="padding-right: 18px; font-size: 0.82rem; color: var(--text-muted); margin-top: 4px;">
          ${lec.topics.map(t => `<li>${t}</li>`).join('')}
        </ul>
      </div>

      <div class="module-footer">
        <span class="module-meta"><i class="fa-regular fa-clock"></i> ${lec.duration}</span>
        <button class="btn-open" onclick="loadLectureToPlayground('${lec.id}')">
          <i class="fa-solid fa-code"></i> جرب الكود
        </button>
      </div>
    </div>
  `).join('');
}

function loadLectureToPlayground(lecId) {
  const lec = APP_DATA.lectures.find(l => l.id === lecId);
  if (!lec) return;

  switchTab('playground-tab');
  const editor = document.getElementById('c-code-editor');
  if (editor) {
    editor.value = lec.codeSample;
  }
  const consoleOut = document.getElementById('console-output');
  if (consoleOut) {
    consoleOut.innerHTML = `<div class="log-info">[System]: Dynamic sample code loaded from ${lec.title}</div>\n<div class="log-prompt">انقر على "تشغيل الكود" لمعاينة المخرجات.</div>`;
  }
}

function openLesson(lecId) {
  loadLectureToPlayground(lecId);
}

// Editor & Simulator Logic
function initEditor() {
  const editor = document.getElementById('c-code-editor');
  if (editor) {
    editor.value = APP_DATA.presets.square;
  }
  const consoleOut = document.getElementById('console-output');
  if (consoleOut) {
    consoleOut.innerHTML = `<div class="log-info">[C Simulator Ready]</div>\n<div class="log-prompt">أهلاً بك. اختر برنامجاً ثم انقر فوق "تشغيل الكود".</div>`;
  }
}

function loadCodePreset(presetKey) {
  const editor = document.getElementById('c-code-editor');
  if (editor && APP_DATA.presets[presetKey]) {
    editor.value = APP_DATA.presets[presetKey];
    clearConsole();
    logConsole(`[System]: Presets updated: ${presetKey}`, 'log-info');
  }
}

function resetEditor() {
  const selector = document.getElementById('preset-selector');
  if (selector) {
    loadCodePreset(selector.value);
  }
}

function clearConsole() {
  const consoleOut = document.getElementById('console-output');
  if (consoleOut) {
    consoleOut.innerHTML = '';
  }
}

function logConsole(text, className = '') {
  const consoleOut = document.getElementById('console-output');
  if (consoleOut) {
    const div = document.createElement('div');
    if (className) div.className = className;
    div.textContent = text;
    consoleOut.appendChild(div);
    consoleOut.scrollTop = consoleOut.scrollHeight;
  }
}

function runCCode() {
  const code = document.getElementById('c-code-editor').value;
  clearConsole();
  logConsole("========== [Compiling GCC main.c...] ==========", "log-info");

  setTimeout(() => {
    logConsole("Compilation successful. Output below:\n", "log-success");

    const lines = code.split('\n');
    let hasOutput = false;

    lines.forEach(line => {
      const trimmed = line.trim();
      if (trimmed.startsWith('printf(')) {
        hasOutput = true;
        let content = trimmed.substring(7, trimmed.lastIndexOf(')'));
        let match = content.match(/"([^"]*)"/);
        if (match) {
          let text = match[1];
          text = text.replace(/\\n/g, '');

          let parts = content.split(',');
          if (parts.length > 1) {
            let evaluatedText = evaluatePrintfFormat(text, parts.slice(1), code);
            logConsole(evaluatedText);
          } else {
            logConsole(text);
          }
        }
      }
    });

    if (!hasOutput) {
      logConsole("Program executed with return code 0 (No printf output detected).");
    }

    logConsole("\nProcess exited with status code 0.", "log-prompt");
  }, 250);
}

function evaluatePrintfFormat(formatStr, argExprs, fullCode) {
  let result = formatStr;
  argExprs.forEach(arg => {
    let expr = arg.trim();
    let val = mockEvaluateExpression(expr, fullCode);
    if (result.includes('%d')) {
      result = result.replace('%d', Math.floor(val));
    } else if (result.includes('%.2f')) {
      result = result.replace('%.2f', Number(val).toFixed(2));
    } else if (result.includes('%.1f')) {
      result = result.replace('%.1f', Number(val).toFixed(1));
    } else if (result.includes('%f')) {
      result = result.replace('%f', val);
    } else if (result.includes('%s')) {
      result = result.replace('%s', val);
    }
  });
  return result;
}

function mockEvaluateExpression(expr, code) {
  if (!isNaN(expr)) return Number(expr);

  let varRegex = new RegExp(`(?:int|float|double)\\s+${expr}\\s*=\\s*([^;,]+)`);
  let match = code.match(varRegex);
  if (match) {
    let valStr = match[1].trim();
    try {
      return eval(valStr);
    } catch(e) {
      return valStr;
    }
  }

  try {
    return eval(expr);
  } catch(e) {
    return expr;
  }
}

// Problems View Logic
function renderProblems(filter = 'all') {
  const container = document.getElementById('problems-list-container');
  if (!container) return;

  const filtered = filter === 'all' 
    ? APP_DATA.problems 
    : APP_DATA.problems.filter(p => p.difficulty === filter);

  container.innerHTML = filtered.map(p => `
    <div class="problem-item">
      <div class="problem-info">
        <h4>${p.title}</h4>
        <p>${p.description}</p>
        <p style="margin-top: 6px; font-family: 'Fira Code', monospace; font-size: 0.8rem; color: var(--accent-amber);">
          <i class="fa-solid fa-arrow-right-to-bracket"></i> المدخلات: ${p.inputPrompt}
        </p>
      </div>

      <div class="problem-meta">
        <span class="diff-badge diff-${p.difficulty}">${p.difficulty.toUpperCase()}</span>
        <button class="btn-primary" onclick="solveProblem('${p.id}')">
          <i class="fa-solid fa-terminal"></i> حل التمرين
        </button>
      </div>
    </div>
  `).join('');
}

function filterProblems(diff) {
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
  renderProblems(diff);
}

function solveProblem(probId) {
  const prob = APP_DATA.problems.find(p => p.id === probId);
  if (!prob) return;

  switchTab('playground-tab');
  const editor = document.getElementById('c-code-editor');
  if (editor) {
    editor.value = prob.code;
  }
  clearConsole();
  logConsole(`[Problem Selected]: ${prob.title}`, 'log-info');
  logConsole(`[Target Output]: ${prob.expectedOutput}`, 'log-prompt');
  logConsole('اضغط "تشغيل الكود" للاختبار.', 'log-info');
}

// Quiz Logic
function renderQuizQuestion() {
  const container = document.getElementById('quiz-container');
  if (!container) return;

  const q = APP_DATA.quizzes[currentQuizIdx];
  const total = APP_DATA.quizzes.length;
  const progressPercent = ((currentQuizIdx + 1) / total) * 100;

  if (currentQuizIdx >= total) {
    container.innerHTML = `
      <div style="text-align: center; padding: 20px 0;">
        <i class="fa-solid fa-trophy" style="font-size: 3.5rem; color: var(--accent-amber); margin-bottom: 16px;"></i>
        <h2 style="font-size: 1.6rem; margin-bottom: 12px;">أحسنت! أتممت الاختبار بنجاح</h2>
        <p style="font-size: 1.1rem; color: var(--text-muted); margin-bottom: 24px;">
          درجتك النهائية: <strong style="color: var(--primary-cyan); font-family: 'Fira Code', monospace;">${quizScore} من ${total}</strong> (${Math.round((quizScore/total)*100)}%)
        </p>
        <button class="btn-primary" onclick="restartQuiz()">
          <i class="fa-solid fa-rotate-right"></i> إعادة الاختبار
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="quiz-progress">
      <div class="quiz-progress-bar" style="width: ${progressPercent}%;"></div>
    </div>
    <div style="display: flex; justify-content: space-between; font-size: 0.85rem; color: var(--text-muted); margin-bottom: 12px;">
      <span>السؤال ${currentQuizIdx + 1} من ${total}</span>
      <span>النقاط: ${quizScore}</span>
    </div>
    <h3 class="quiz-question">${q.question}</h3>

    <div class="quiz-options">
      ${q.options.map((opt, idx) => `
        <button class="quiz-option" onclick="submitAnswer(${idx})">
          <span>${opt}</span>
          <i class="fa-regular fa-circle"></i>
        </button>
      `).join('')}
    </div>

    <div id="quiz-explanation" style="display: none; padding: 14px; background: rgba(0, 242, 254, 0.08); border: 1px solid var(--border-glow); border-radius: var(--radius-md); font-size: 0.88rem; margin-bottom: 20px;">
    </div>

    <button id="btn-next-q" class="btn-primary" style="display: none; width: 100%; justify-content: center;" onclick="nextQuestion()">
      السؤال التالي <i class="fa-solid fa-arrow-left"></i>
    </button>
  `;
}

function submitAnswer(selectedIdx) {
  const q = APP_DATA.quizzes[currentQuizIdx];
  const options = document.querySelectorAll('.quiz-option');

  options.forEach((opt, idx) => {
    opt.disabled = true;
    if (idx === q.correct) {
      opt.classList.add('correct');
      opt.querySelector('i').className = 'fa-solid fa-circle-check';
    }
    if (idx === selectedIdx && idx !== q.correct) {
      opt.classList.add('wrong');
      opt.querySelector('i').className = 'fa-solid fa-circle-xmark';
    }
  });

  if (selectedIdx === q.correct) {
    quizScore++;
  }

  const expBox = document.getElementById('quiz-explanation');
  if (expBox) {
    expBox.style.display = 'block';
    expBox.innerHTML = `<strong><i class="fa-solid fa-lightbulb"></i> التوضيح:</strong> ${q.explanation}`;
  }

  const nextBtn = document.getElementById('btn-next-q');
  if (nextBtn) {
    nextBtn.style.display = 'flex';
  }
}

function nextQuestion() {
  currentQuizIdx++;
  renderQuizQuestion();
}

function restartQuiz() {
  currentQuizIdx = 0;
  quizScore = 0;
  renderQuizQuestion();
}

// Global Search Logic
function initGlobalSearch() {
  const input = document.getElementById('global-search');
  if (!input) return;

  input.addEventListener('input', (e) => {
    const val = e.target.value.toLowerCase().trim();
    if (val.length === 0) return;

    switchTab('problems-tab');
    const container = document.getElementById('problems-list-container');
    if (!container) return;

    const filtered = APP_DATA.problems.filter(p => 
      p.title.toLowerCase().includes(val) || 
      p.description.toLowerCase().includes(val)
    );

    if (filtered.length === 0) {
      container.innerHTML = `<div style="padding: 40px; text-align: center; color: var(--text-muted);">لم يتم العثور على تمارين تطابق "${val}"</div>`;
    } else {
      container.innerHTML = filtered.map(p => `
        <div class="problem-item">
          <div class="problem-info">
            <h4>${p.title}</h4>
            <p>${p.description}</p>
          </div>
          <div class="problem-meta">
            <span class="diff-badge diff-${p.difficulty}">${p.difficulty.toUpperCase()}</span>
            <button class="btn-primary" onclick="solveProblem('${p.id}')">حل التمرين</button>
          </div>
        </div>
      `).join('');
    }
  });
}
