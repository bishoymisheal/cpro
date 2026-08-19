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
      codeSample: `#include <stdio.h>\n\nint main() {\n    int num;\n    printf("Enter a number: ");\n    scanf("%d", &num);\n    printf("Square = %d\\n", num * num);\n    return 0;\n}`,
      theory: {
        intro: "في هذا القسم، نراجع الأساسيات المهمة في لغة C التي تعتبر حجر الأساس لأي برنامج. نبدأ من المتغيرات وأنواع البيانات، مروراً بعمليات الإدخال والإخراج، وصولاً للعمليات الحسابية والشرطية.",
        sections: [
          {
            title: "المتغيرات وأنواع البيانات (Variables & Data Types)",
            icon: "fa-solid fa-database",
            content: "المتغير هو مساحة محجوزة في الذاكرة لتخزين قيمة معينة. كل متغير في C يجب أن يكون له نوع بيانات محدد يحدد حجم الذاكرة المخصصة ونوع القيم المسموح بتخزينها.",
            keyPoints: [
              "int: أعداد صحيحة (4 بايت) — مثال: int age = 25;",
              "float: أعداد عشرية بدقة واحدة (4 بايت) — مثال: float pi = 3.14f;",
              "double: أعداد عشرية بدقة مزدوجة (8 بايت) — مثال: double gravity = 9.81;",
              "char: حرف واحد (1 بايت) — مثال: char grade = 'A';",
              "يجب الإعلان عن المتغير قبل استخدامه في C (على عكس بعض اللغات الأخرى)"
            ],
            code: `#include <stdio.h>\n\nint main() {\n    // تعريف أنواع مختلفة من المتغيرات\n    int age = 21;           // عدد صحيح\n    float gpa = 3.75f;      // عشري بدقة واحدة\n    double salary = 5000.50; // عشري بدقة مزدوجة\n    char grade = 'A';       // حرف واحد\n\n    printf("Age: %d\\n", age);\n    printf("GPA: %.2f\\n", gpa);\n    printf("Salary: %.2f\\n", salary);\n    printf("Grade: %c\\n", grade);\n    return 0;\n}`
          },
          {
            title: "الإدخال والإخراج (printf & scanf)",
            icon: "fa-solid fa-right-left",
            content: "printf تُستخدم لطباعة النصوص والقيم على الشاشة، بينما scanf تُستخدم لقراءة المدخلات من المستخدم. كلتا الدالتين تعتمدان على format specifiers لتحديد نوع البيانات.",
            keyPoints: [
              "%d — لطباعة/قراءة الأعداد الصحيحة int",
              "%f — لطباعة/قراءة الأعداد العشرية float",
              "%lf — لقراءة الأعداد العشرية double (في scanf فقط)",
              "%c — لطباعة/قراءة حرف واحد char",
              "%s — لطباعة/قراءة سلسلة نصية string",
              "\\n — للانتقال لسطر جديد (New Line Character)"
            ],
            code: `#include <stdio.h>\n\nint main() {\n    int num1, num2;\n\n    // طباعة رسالة للمستخدم\n    printf("أدخل عددين: ");\n\n    // قراءة عددين من المستخدم\n    scanf("%d %d", &num1, &num2);\n\n    // طباعة المجموع\n    printf("المجموع = %d\\n", num1 + num2);\n    printf("الفرق = %d\\n", num1 - num2);\n    printf("الضرب = %d\\n", num1 * num2);\n\n    return 0;\n}`
          },
          {
            title: "العمليات الحسابية والمنطقية",
            icon: "fa-solid fa-calculator",
            content: "تدعم لغة C جميع العمليات الحسابية الأساسية (+, -, *, /, %) بالإضافة للعمليات المنطقية (&&, ||, !) والمقارنة (==, !=, <, >, <=, >=).",
            keyPoints: [
              "% (Modulus): باقي القسمة — مثال: 10 % 3 = 1",
              "++ و -- : زيادة ونقصان بمقدار 1",
              "&& (AND): تعود true فقط إذا كان الشرطان صحيحين",
              "|| (OR): تعود true إذا كان أحد الشرطين صحيحاً",
              "! (NOT): تعكس القيمة المنطقية",
              "أولوية العمليات: الأقواس → الضرب/القسمة → الجمع/الطرح"
            ],
            code: `#include <stdio.h>\n\nint main() {\n    int a = 15, b = 4;\n\n    printf("الجمع: %d + %d = %d\\n", a, b, a + b);\n    printf("الطرح: %d - %d = %d\\n", a, b, a - b);\n    printf("الضرب: %d * %d = %d\\n", a, b, a * b);\n    printf("القسمة: %d / %d = %d\\n", a, b, a / b);\n    printf("باقي القسمة: %d %% %d = %d\\n", a, b, a % b);\n\n    // عمليات منطقية\n    printf("(a > 10 && b < 5) = %d\\n", (a > 10 && b < 5));\n    return 0;\n}`
          },
          {
            title: "جمل الشرط (If-Else Conditionals)",
            icon: "fa-solid fa-code-branch",
            content: "جمل الشرط تسمح للبرنامج باتخاذ قرارات بناءً على شروط معينة. if تنفذ كود إذا تحقق الشرط، else تنفذ كود بديل، و else if تضيف شروط إضافية.",
            keyPoints: [
              "if: تنفذ الكود فقط عندما يكون الشرط true",
              "else: تنفذ الكود البديل عندما يكون الشرط false",
              "else if: إضافة شرط جديد للتحقق منه",
              "يمكن تداخل جمل if داخل بعضها (Nested If)",
              "الشرط يجب أن يكون بين أقواس ()"
            ],
            code: `#include <stdio.h>\n\nint main() {\n    int score = 85;\n\n    if (score >= 90) {\n        printf("تقدير: ممتاز (A)\\n");\n    } else if (score >= 80) {\n        printf("تقدير: جيد جداً (B)\\n");\n    } else if (score >= 70) {\n        printf("تقدير: جيد (C)\\n");\n    } else if (score >= 60) {\n        printf("تقدير: مقبول (D)\\n");\n    } else {\n        printf("تقدير: راسب (F)\\n");\n    }\n    return 0;\n}`
          }
        ],
        importantNote: "💡 نصيحة: تأكد دائماً من استخدام & (عنوان المتغير) مع scanf، وإلا سيحدث خطأ في الذاكرة! مثال: scanf(\"%d\", &num); وليس scanf(\"%d\", num);"
      }
    },
    {
      id: "sec2",
      title: "Section 2: Arrays and Strings",
      type: "Section",
      duration: "60 min",
      description: "دراسة المصفوفات أحادية وثنائية الأبعاد (1D & 2D Arrays)، تمثيل المصفوفات في الذاكرة، مصفوفات الأحرف (Strings) ودوال المكتبة string.h.",
      topics: ["1D & 2D Arrays", "Matrix Operations", "Strings & Null Terminator \\0", "String Manipulation"],
      codeSample: `#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char str[] = "Advanced C";\n    printf("Length = %lu\\n", strlen(str));\n    return 0;\n}`,
      theory: {
        intro: "المصفوفات هي هيكل بيانات أساسي في C تسمح بتخزين مجموعة من العناصر من نفس النوع في مواقع متتالية بالذاكرة. النصوص (Strings) في C ما هي إلا مصفوفات من الأحرف.",
        sections: [
          {
            title: "المصفوفات أحادية البعد (1D Arrays)",
            icon: "fa-solid fa-bars",
            content: "المصفوفة أحادية البعد هي مجموعة عناصر من نفس النوع مخزنة في مواقع متتالية بالذاكرة. يبدأ الترقيم (Index) من 0 وينتهي عند n-1 حيث n هو حجم المصفوفة.",
            keyPoints: [
              "التعريف: int arr[5]; — مصفوفة من 5 أعداد صحيحة",
              "التهيئة: int arr[5] = {10, 20, 30, 40, 50};",
              "الوصول: arr[0] هو العنصر الأول، arr[4] هو الأخير",
              "⚠️ تحذير: الوصول لعنصر خارج النطاق (مثل arr[5]) يسبب خطأ undefined behavior",
              "حجم المصفوفة = عدد العناصر × حجم النوع (sizeof)"
            ],
            code: `#include <stdio.h>\n\nint main() {\n    int arr[5] = {10, 20, 30, 40, 50};\n    int sum = 0;\n\n    // حساب مجموع العناصر\n    for (int i = 0; i < 5; i++) {\n        sum += arr[i];\n        printf("arr[%d] = %d\\n", i, arr[i]);\n    }\n\n    printf("المجموع = %d\\n", sum);\n    printf("المتوسط = %.2f\\n", sum / 5.0);\n    return 0;\n}`
          },
          {
            title: "المصفوفات ثنائية البعد (2D Arrays / Matrices)",
            icon: "fa-solid fa-table-cells",
            content: "المصفوفة ثنائية البعد هي جدول من الصفوف والأعمدة. تُستخدم لتمثيل المصفوفات الرياضية (Matrices)، الجداول، وبيانات الشبكة. في الذاكرة تُخزن row by row (Row-Major Order).",
            keyPoints: [
              "التعريف: int matrix[3][4]; — مصفوفة 3 صفوف × 4 أعمدة",
              "التهيئة: int m[2][3] = {{1,2,3}, {4,5,6}};",
              "الوصول: matrix[row][col] — الصف أولاً ثم العمود",
              "التخزين في الذاكرة: Row-Major Order (صف بعد صف)",
              "الحجم الكلي = صفوف × أعمدة × sizeof(type)"
            ],
            code: `#include <stdio.h>\n\nint main() {\n    int matrix[3][3] = {\n        {1, 2, 3},\n        {4, 5, 6},\n        {7, 8, 9}\n    };\n\n    // طباعة المصفوفة\n    printf("المصفوفة:\\n");\n    for (int i = 0; i < 3; i++) {\n        for (int j = 0; j < 3; j++) {\n            printf("%d\\t", matrix[i][j]);\n        }\n        printf("\\n");\n    }\n    return 0;\n}`
          },
          {
            title: "النصوص (Strings) ودوال string.h",
            icon: "fa-solid fa-font",
            content: "في C، النص (String) هو مصفوفة من الأحرف (char array) تنتهي بحرف النهاية '\\0' (Null Terminator). مكتبة string.h توفر دوال جاهزة للتعامل مع النصوص.",
            keyPoints: [
              "char name[] = \"Hello\"; — يُضاف '\\0' تلقائياً في النهاية",
              "strlen(s): تعيد طول النص (بدون '\\0')",
              "strcpy(dest, src): تنسخ النص src إلى dest",
              "strcmp(s1, s2): تقارن نصين — تعيد 0 إذا متساويين",
              "strcat(dest, src): تضيف src إلى نهاية dest",
              "⚠️ يجب التأكد من حجم المصفوفة الكافي لتجنب Buffer Overflow"
            ],
            code: `#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char name[50] = "Advanced";\n    char course[] = " C Programming";\n\n    printf("الطول: %lu\\n", strlen(name));\n\n    // دمج النصين\n    strcat(name, course);\n    printf("بعد الدمج: %s\\n", name);\n\n    // مقارنة نصين\n    if (strcmp(name, "Advanced C Programming") == 0) {\n        printf("النصان متساويان!\\n");\n    }\n    return 0;\n}`
          }
        ],
        importantNote: "💡 تذكر: النصوص في C ليست نوع بيانات مستقل مثل Java أو Python، بل هي مصفوفات من الأحرف (char arrays) تنتهي بـ '\\0'. تجاهل Null Terminator قد يؤدي لأخطاء خطيرة!"
      }
    },
    {
      id: "sec3",
      title: "Section 3: Pointers & Nested Functions",
      type: "Section",
      duration: "75 min",
      description: "المؤشرات Pointers بالعناوين الفيزيائية، إشارة dereference (*)، إشارة العنوان (&)، العمليات الحسابية على المؤشرات Pointer Arithmetic، وعناوين الدوال.",
      topics: ["Pointers & Addresses", "Dereferencing Operator *", "Pointer Arithmetic", "Pass by Reference"],
      codeSample: `#include <stdio.h>\n\nvoid swap(int *a, int *b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\n\nint main() {\n    int x = 5, y = 10;\n    swap(&x, &y);\n    printf("x = %d, y = %d\\n", x, y);\n    return 0;\n}`,
      theory: {
        intro: "المؤشرات (Pointers) هي واحدة من أقوى وأهم ميزات لغة C. المؤشر هو متغير يخزن عنوان ذاكرة (Memory Address) لمتغير آخر. فهم المؤشرات ضروري لإدارة الذاكرة والتعامل مع البيانات بكفاءة.",
        sections: [
          {
            title: "مفهوم المؤشرات والعناوين",
            icon: "fa-solid fa-location-dot",
            content: "كل متغير في البرنامج يُخزن في عنوان معين بالذاكرة (RAM). المؤشر (Pointer) هو متغير خاص يخزن هذا العنوان بدلاً من تخزين قيمة مباشرة. نستخدم & للحصول على العنوان و * للوصول للقيمة المخزنة في العنوان.",
            keyPoints: [
              "& (Address-of Operator): يعيد عنوان المتغير في الذاكرة",
              "* (Dereference Operator): يعيد القيمة المخزنة في العنوان",
              "int *ptr; — تعريف مؤشر يشير لعدد صحيح",
              "ptr = &x; — المؤشر يشير لعنوان المتغير x",
              "*ptr = 20; — تغيير القيمة المخزنة في العنوان",
              "كل مؤشر يأخذ حجم 4 بايت (32-bit) أو 8 بايت (64-bit)"
            ],
            code: `#include <stdio.h>\n\nint main() {\n    int x = 42;\n    int *ptr = &x;  // المؤشر يخزن عنوان x\n\n    printf("قيمة x = %d\\n", x);\n    printf("عنوان x = %p\\n", (void*)&x);\n    printf("قيمة ptr = %p\\n", (void*)ptr);\n    printf("القيمة عبر المؤشر *ptr = %d\\n", *ptr);\n\n    // تغيير القيمة عبر المؤشر\n    *ptr = 100;\n    printf("قيمة x بعد التغيير = %d\\n", x);\n    return 0;\n}`
          },
          {
            title: "Pointer Arithmetic (العمليات الحسابية على المؤشرات)",
            icon: "fa-solid fa-arrow-right-arrow-left",
            content: "يمكن إجراء عمليات حسابية على المؤشرات مثل الزيادة (++) والنقصان (--) والجمع والطرح. المؤشر يتحرك بمقدار حجم نوع البيانات (sizeof) وليس بايت واحد.",
            keyPoints: [
              "ptr++ — ينتقل للعنصر التالي (يزيد بمقدار sizeof(type))",
              "ptr-- — يرجع للعنصر السابق",
              "ptr + n — ينتقل n عنصر للأمام",
              "ptr2 - ptr1 — عدد العناصر بين المؤشرين",
              "المؤشر مع المصفوفات: arr[i] تساوي *(arr + i)"
            ],
            code: `#include <stdio.h>\n\nint main() {\n    int arr[5] = {10, 20, 30, 40, 50};\n    int *ptr = arr;  // المؤشر يشير لأول عنصر\n\n    for (int i = 0; i < 5; i++) {\n        printf("arr[%d] = %d (عنوان: %p)\\n",\n               i, *(ptr + i), (void*)(ptr + i));\n    }\n\n    // باستخدام ptr++\n    printf("\\n--- باستخدام ptr++ ---\\n");\n    ptr = arr;  // إعادة المؤشر للبداية\n    for (int i = 0; i < 5; i++) {\n        printf("*ptr = %d\\n", *ptr);\n        ptr++;\n    }\n    return 0;\n}`
          },
          {
            title: "التمرير بالمرجع (Pass by Reference)",
            icon: "fa-solid fa-share-nodes",
            content: "في C، الدوال بشكل افتراضي تستخدم Pass by Value (نسخة من القيمة). باستخدام المؤشرات، يمكننا تمرير عنوان المتغير (Pass by Reference) مما يسمح للدالة بتغيير القيمة الأصلية.",
            keyPoints: [
              "Pass by Value: الدالة تحصل على نسخة — التغيير لا يؤثر على الأصل",
              "Pass by Reference: الدالة تحصل على العنوان — التغيير يؤثر على الأصل",
              "لتمرير بالمرجع: نستخدم * في تعريف الدالة و & عند الاستدعاء",
              "مثال شائع: دالة swap لتبديل قيمتين",
              "scanf تستخدم Pass by Reference — لذلك نستخدم & معها"
            ],
            code: `#include <stdio.h>\n\n// دالة تبديل القيم باستخدام المؤشرات\nvoid swap(int *a, int *b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\n\n// دالة لزيادة القيمة\nvoid increment(int *num) {\n    (*num)++;  // زيادة القيمة الأصلية\n}\n\nint main() {\n    int x = 15, y = 99;\n    printf("قبل التبديل: x=%d, y=%d\\n", x, y);\n    swap(&x, &y);\n    printf("بعد التبديل: x=%d, y=%d\\n", x, y);\n\n    increment(&x);\n    printf("بعد الزيادة: x=%d\\n", x);\n    return 0;\n}`
          }
        ],
        importantNote: "⚠️ تحذير مهم: لا تستخدم مؤشراً بدون تهيئته (Uninitialized Pointer) أو بعد تحرير الذاكرة (Dangling Pointer). هذا يسبب أخطاء خطيرة قد تؤدي لانهيار البرنامج (Segmentation Fault)!"
      }
    },
    {
      id: "lec1",
      title: "Lecture 1: C Fundamentals & Memory Model",
      type: "Lecture",
      duration: "50 min",
      description: "مقدمة معمارية الحاسوب، كيفية تنظيم الذاكرة (Stack, Heap, Code Segment)، وتحليل الكود المصدر حتى التحويل لمفاهيم الآلة Machine Code.",
      topics: ["C Architecture", "Memory Segments", "Stack vs Heap", "Compiler Pipeline"],
      codeSample: `#include <stdio.h>\n\nint global_var = 100; // Data Segment\n\nint main() {\n    int stack_var = 20; // Stack Segment\n    printf("Address: %p\\n", (void*)&stack_var);\n    return 0;\n}`,
      theory: {
        intro: "لفهم لغة C بعمق، يجب أن نفهم كيف يتعامل الحاسوب مع البرنامج من لحظة كتابة الكود حتى تنفيذه. هذه المحاضرة تشرح معمارية الذاكرة ومراحل الترجمة (Compilation Pipeline).",
        sections: [
          {
            title: "تنظيم الذاكرة في C (Memory Layout)",
            icon: "fa-solid fa-microchip",
            content: "عند تشغيل برنامج C، يتم تقسيم الذاكرة إلى عدة مناطق (Segments) لكل منها وظيفة محددة. فهم هذا التقسيم ضروري لكتابة كود فعّال وتجنب أخطاء الذاكرة.",
            keyPoints: [
              "Code Segment (Text): يحتوي على الكود المترجم (Machine Code) — للقراءة فقط",
              "Data Segment: المتغيرات العامة (Global) والثابتة (Static) المُهيّأة",
              "BSS Segment: المتغيرات العامة والثابتة غير المُهيّأة (تُملأ بأصفار)",
              "Stack: المتغيرات المحلية ومعلومات استدعاء الدوال — LIFO (آخر من يدخل أول من يخرج)",
              "Heap: الذاكرة الديناميكية — تُحجز بـ malloc وتُحرر بـ free",
              "Stack ينمو للأسفل ↓ بينما Heap ينمو للأعلى ↑"
            ],
            code: `#include <stdio.h>\n#include <stdlib.h>\n\nint global = 100;        // Data Segment\nint uninitialized;       // BSS Segment\n\nint main() {\n    int local = 50;       // Stack\n    static int s = 10;    // Data Segment\n    int *heap_var = (int*)malloc(sizeof(int)); // Heap\n    *heap_var = 200;\n\n    printf("Code: main() عنوان الدالة = %p\\n", (void*)main);\n    printf("Data: global عنوان = %p\\n", (void*)&global);\n    printf("BSS: uninitialized عنوان = %p\\n", (void*)&uninitialized);\n    printf("Stack: local عنوان = %p\\n", (void*)&local);\n    printf("Heap: heap_var عنوان = %p\\n", (void*)heap_var);\n\n    free(heap_var);\n    return 0;\n}`
          },
          {
            title: "مراحل الترجمة (Compiler Pipeline)",
            icon: "fa-solid fa-gears",
            content: "الكود المكتوب بلغة C يمر بعدة مراحل قبل أن يصبح برنامجاً قابلاً للتنفيذ. كل مرحلة تحوّل الكود من شكل لآخر حتى يصل لمفاهيم الآلة.",
            keyPoints: [
              "1️⃣ Preprocessing (المعالجة المسبقة): معالجة #include, #define وإزالة التعليقات",
              "2️⃣ Compilation (الترجمة): تحويل الكود لـ Assembly Language",
              "3️⃣ Assembly (التجميع): تحويل Assembly لـ Object Code (.o / .obj)",
              "4️⃣ Linking (الربط): ربط Object Files مع المكتبات لإنتاج الملف التنفيذي",
              "gcc -E: المعالجة المسبقة فقط",
              "gcc -S: إنتاج كود Assembly",
              "gcc -c: إنتاج Object File",
              "gcc -o: إنتاج الملف التنفيذي النهائي"
            ],
            code: `// مراحل الترجمة عملياً باستخدام GCC:\n\n// 1. المعالجة المسبقة (Preprocessing)\n// gcc -E main.c -o main.i\n// → ينتج ملف بعد معالجة #include و #define\n\n// 2. الترجمة (Compilation)\n// gcc -S main.c -o main.s\n// → ينتج كود Assembly\n\n// 3. التجميع (Assembly)\n// gcc -c main.c -o main.o\n// → ينتج Object File (كود آلة)\n\n// 4. الربط (Linking)\n// gcc main.o -o program\n// → ينتج الملف التنفيذي\n\n#include <stdio.h>\n\nint main() {\n    printf("Hello from compiled C!\\n");\n    return 0;\n}`
          },
          {
            title: "Stack vs Heap — الفرق العملي",
            icon: "fa-solid fa-layer-group",
            content: "الـ Stack والـ Heap هما منطقتان أساسيتان لتخزين البيانات أثناء تشغيل البرنامج. لكل منهما خصائص وقيود مختلفة تؤثر على أداء وسلامة البرنامج.",
            keyPoints: [
              "Stack: تخصيص تلقائي وسريع، حجم محدود (~1-8 MB)، تُحرر تلقائياً عند انتهاء الدالة",
              "Heap: تخصيص يدوي بـ malloc، حجم أكبر بكثير، يجب تحريرها يدوياً بـ free",
              "Stack: مناسب للمتغيرات المحلية الصغيرة",
              "Heap: مناسب للبيانات الكبيرة أو التي نحتاجها بعد انتهاء الدالة",
              "Stack Overflow: يحدث عند تجاوز حجم الـ Stack (مثلاً بسبب Recursion لا نهائي)",
              "Memory Leak: يحدث عند عدم تحرير ذاكرة الـ Heap بـ free"
            ],
            code: `#include <stdio.h>\n#include <stdlib.h>\n\nvoid stackExample() {\n    int localVar = 42;  // Stack — تُحرر تلقائياً\n    printf("Stack var: %d\\n", localVar);\n}  // localVar تُحذف هنا تلقائياً\n\nvoid heapExample() {\n    int *ptr = (int*)malloc(sizeof(int));  // Heap\n    *ptr = 100;\n    printf("Heap var: %d\\n", *ptr);\n    free(ptr);  // يجب تحريرها يدوياً!\n    ptr = NULL; // منع Dangling Pointer\n}\n\nint main() {\n    stackExample();\n    heapExample();\n    return 0;\n}`
          }
        ],
        importantNote: "💡 قاعدة ذهبية: كل malloc يجب أن يقابله free! عدم تحرير الذاكرة يسبب Memory Leak وقد يستهلك كل ذاكرة النظام في البرامج طويلة التشغيل."
      }
    },
    {
      id: "lec2",
      title: "Lecture 2: Advanced Decision & Control Flow",
      type: "Lecture",
      duration: "55 min",
      description: "التحكم المتقدم بتدفق البرنامج، جمل الشرط المتعددة، switch-case مع أداء الذاكرة، وحلقات التكرار المتقدمة (for, while, do-while).",
      topics: ["Switch-case Jump Tables", "Ternary Operator", "Loop Optimization", "Break & Continue"],
      codeSample: `#include <stdio.h>\n\nint main() {\n    int score = 85;\n    printf("%s\\n", (score >= 50) ? "Pass" : "Fail");\n    return 0;\n}`,
      theory: {
        intro: "التحكم بتدفق البرنامج (Control Flow) يحدد ترتيب تنفيذ الأوامر. نتعلم هنا الأدوات المتقدمة مثل switch-case، المعامل الثلاثي (Ternary)، وحلقات التكرار مع تقنيات التحسين.",
        sections: [
          {
            title: "switch-case و Jump Tables",
            icon: "fa-solid fa-diagram-project",
            content: "switch-case بديل أنظف وأسرع لسلسلة if-else عند المقارنة بقيمة واحدة. المترجم (Compiler) يحولها لـ Jump Table مما يجعل الأداء ثابتاً O(1) بغض النظر عن عدد الحالات.",
            keyPoints: [
              "switch تقارن قيمة واحدة مع عدة حالات (cases)",
              "break ضروري لمنع Fall-through (تنفيذ الحالات التالية)",
              "default: تُنفذ إذا لم تتطابق أي حالة",
              "Jump Table: المترجم يحولها لجدول قفز للأداء الأسرع",
              "switch تعمل فقط مع int و char (لا تعمل مع float أو string)",
              "بدون break: يحدث Fall-through — يستمر التنفيذ للحالة التالية"
            ],
            code: `#include <stdio.h>\n\nint main() {\n    char grade = 'B';\n\n    switch (grade) {\n        case 'A':\n            printf("ممتاز! 90-100%%\\n");\n            break;\n        case 'B':\n            printf("جيد جداً! 80-89%%\\n");\n            break;\n        case 'C':\n            printf("جيد! 70-79%%\\n");\n            break;\n        case 'D':\n            printf("مقبول! 60-69%%\\n");\n            break;\n        case 'F':\n            printf("راسب! أقل من 60%%\\n");\n            break;\n        default:\n            printf("تقدير غير معروف!\\n");\n    }\n    return 0;\n}`
          },
          {
            title: "المعامل الثلاثي (Ternary Operator)",
            icon: "fa-solid fa-code-compare",
            content: "المعامل الثلاثي (? :) هو اختصار لجملة if-else بسيطة في سطر واحد. يُستخدم عندما نريد اختيار قيمة بناءً على شرط بشكل مختصر.",
            keyPoints: [
              "الصيغة: condition ? value_if_true : value_if_false",
              "يُرجع قيمة — يمكن استخدامه في التعيين والطباعة",
              "أقصر من if-else لكن لا تبالغ في استخدامه لتجنب تعقيد الكود",
              "يمكن تداخله: a ? b : (c ? d : e) — لكن يصعب قراءته",
              "مناسب للحالات البسيطة: max, min, abs, pass/fail"
            ],
            code: `#include <stdio.h>\n\nint main() {\n    int a = 15, b = 20;\n\n    // بدلاً من if-else\n    int max = (a > b) ? a : b;\n    printf("الأكبر = %d\\n", max);\n\n    // مع printf مباشرة\n    int score = 75;\n    printf("النتيجة: %s\\n", (score >= 50) ? "ناجح" : "راسب");\n\n    // القيمة المطلقة\n    int x = -10;\n    int abs_x = (x >= 0) ? x : -x;\n    printf("|%d| = %d\\n", x, abs_x);\n\n    return 0;\n}`
          },
          {
            title: "حلقات التكرار المتقدمة",
            icon: "fa-solid fa-rotate",
            content: "حلقات التكرار (Loops) تسمح بتنفيذ كود متكرر. نتعلم الفرق بين for, while, do-while ومتى نستخدم كل واحدة، مع تقنيات break و continue للتحكم بالتدفق.",
            keyPoints: [
              "for: عندما نعرف عدد التكرارات مسبقاً",
              "while: عندما لا نعرف عدد التكرارات (نعتمد على شرط)",
              "do-while: مثل while لكن تُنفذ مرة واحدة على الأقل",
              "break: إيقاف الحلقة فوراً والخروج منها",
              "continue: تخطي باقي الدورة الحالية والانتقال للدورة التالية",
              "Nested Loops: حلقات متداخلة — مهمة للمصفوفات ثنائية البعد"
            ],
            code: `#include <stdio.h>\n\nint main() {\n    // for: طباعة الأرقام الزوجية من 1 لـ 20\n    printf("الأرقام الزوجية: ");\n    for (int i = 1; i <= 20; i++) {\n        if (i % 2 != 0) continue; // تخطي الفردي\n        printf("%d ", i);\n    }\n    printf("\\n");\n\n    // while: البحث عن أول عدد يقبل القسمة على 7\n    int num = 50;\n    while (num > 0) {\n        if (num % 7 == 0) {\n            printf("أول عدد يقبل القسمة على 7: %d\\n", num);\n            break;\n        }\n        num--;\n    }\n\n    // do-while: قائمة بسيطة\n    int choice;\n    do {\n        printf("اختر: 1-متابعة  0-خروج: ");\n        choice = 1; // محاكاة\n        choice = 0; // خروج\n    } while (choice != 0);\n    printf("تم الخروج\\n");\n\n    return 0;\n}`
          }
        ],
        importantNote: "💡 نصيحة في الأداء: switch-case أسرع من سلسلة if-else الطويلة لأن المترجم يحولها لـ Jump Table. استخدمها عند المقارنة بقيم ثابتة متعددة."
      }
    },
    {
      id: "lec3",
      title: "Lecture 3: Arrays & Multidimensional Data",
      type: "Lecture",
      duration: "65 min",
      description: "التعامل المتقدم مع المصفوفات، البحث والفرز (Linear Search, Binary Search, Bubble Sort)، والمصفوفات متعددة الأبعاد.",
      topics: ["Sorting Algorithms", "Search Methods", "2D Array Memory Mapping", "Matrix Multiplication"],
      codeSample: `#include <stdio.h>\n\nint main() {\n    int arr[5] = {5, 2, 8, 1, 3};\n    // Simple bubble sort\n    for(int i=0; i<4; i++) {\n        for(int j=0; j<4-i; j++) {\n            if(arr[j] > arr[j+1]) {\n                int t = arr[j]; arr[j] = arr[j+1]; arr[j+1] = t;\n            }\n        }\n    }\n    printf("Sorted: %d %d %d %d %d\\n", arr[0], arr[1], arr[2], arr[3], arr[4]);\n    return 0;\n}`,
      theory: {
        intro: "في هذه المحاضرة نتعمق في خوارزميات البحث والفرز الأساسية التي تُطبق على المصفوفات، بالإضافة لفهم كيفية تخزين المصفوفات متعددة الأبعاد في الذاكرة وعمليات ضرب المصفوفات.",
        sections: [
          {
            title: "خوارزميات البحث (Search Algorithms)",
            icon: "fa-solid fa-magnifying-glass",
            content: "البحث هو عملية إيجاد عنصر معين في مجموعة بيانات. نتعلم خوارزميتين أساسيتين: البحث الخطي (البسيط) والبحث الثنائي (الأسرع على البيانات المرتبة).",
            keyPoints: [
              "Linear Search (البحث الخطي): يبحث عنصر عنصر — التعقيد O(n)",
              "Binary Search (البحث الثنائي): يقسم المصفوفة للنصف كل مرة — التعقيد O(log n)",
              "Binary Search يعمل فقط على مصفوفات مرتبة (Sorted)",
              "Linear Search مناسب للمصفوفات الصغيرة وغير المرتبة",
              "Binary Search أسرع بكثير للمصفوفات الكبيرة"
            ],
            code: `#include <stdio.h>\n\n// البحث الخطي — O(n)\nint linearSearch(int arr[], int n, int target) {\n    for (int i = 0; i < n; i++) {\n        if (arr[i] == target) return i;\n    }\n    return -1; // غير موجود\n}\n\n// البحث الثنائي — O(log n) — يتطلب مصفوفة مرتبة\nint binarySearch(int arr[], int n, int target) {\n    int low = 0, high = n - 1;\n    while (low <= high) {\n        int mid = (low + high) / 2;\n        if (arr[mid] == target) return mid;\n        else if (arr[mid] < target) low = mid + 1;\n        else high = mid - 1;\n    }\n    return -1;\n}\n\nint main() {\n    int arr[] = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};\n    int n = 10;\n\n    int idx = binarySearch(arr, n, 23);\n    printf("العنصر 23 موجود في الموقع: %d\\n", idx);\n    return 0;\n}`
          },
          {
            title: "خوارزميات الفرز (Sorting Algorithms)",
            icon: "fa-solid fa-arrow-down-a-z",
            content: "الفرز هو ترتيب العناصر بترتيب تصاعدي أو تنازلي. Bubble Sort هي أبسط خوارزمية فرز تعمل بمقارنة العناصر المتجاورة وتبديلها. Selection Sort تبحث عن أصغر عنصر وتضعه في مكانه.",
            keyPoints: [
              "Bubble Sort: مقارنة وتبديل العناصر المتجاورة — O(n²)",
              "Selection Sort: إيجاد أصغر عنصر ووضعه في مكانه — O(n²)",
              "Bubble Sort أبسط لكن أبطأ في الحالة العامة",
              "كلتا الخوارزميتين Stable لكن غير فعالتين للبيانات الكبيرة",
              "في التطبيقات العملية نستخدم qsort() من stdlib.h"
            ],
            code: `#include <stdio.h>\n\nvoid bubbleSort(int arr[], int n) {\n    for (int i = 0; i < n - 1; i++) {\n        int swapped = 0;  // تحسين الأداء\n        for (int j = 0; j < n - 1 - i; j++) {\n            if (arr[j] > arr[j + 1]) {\n                // تبديل\n                int temp = arr[j];\n                arr[j] = arr[j + 1];\n                arr[j + 1] = temp;\n                swapped = 1;\n            }\n        }\n        if (!swapped) break;  // المصفوفة مرتبة\n    }\n}\n\nvoid printArray(int arr[], int n) {\n    for (int i = 0; i < n; i++)\n        printf("%d ", arr[i]);\n    printf("\\n");\n}\n\nint main() {\n    int arr[] = {64, 34, 25, 12, 22, 11, 90};\n    int n = 7;\n\n    printf("قبل الفرز: ");\n    printArray(arr, n);\n\n    bubbleSort(arr, n);\n\n    printf("بعد الفرز: ");\n    printArray(arr, n);\n    return 0;\n}`
          },
          {
            title: "ضرب المصفوفات (Matrix Multiplication)",
            icon: "fa-solid fa-table",
            content: "ضرب المصفوفات هو عملية رياضية مهمة تُستخدم في الرسوميات والذكاء الاصطناعي. لضرب مصفوفة A[m×n] في B[n×p] يجب أن يساوي عدد أعمدة A عدد صفوف B، والناتج يكون C[m×p].",
            keyPoints: [
              "الشرط: عدد أعمدة A = عدد صفوف B",
              "النتيجة: C[i][j] = Σ A[i][k] * B[k][j]",
              "التعقيد: O(n³) — ثلاث حلقات متداخلة",
              "ضرب المصفوفات غير تبادلي: A×B ≠ B×A",
              "تطبيقات: الرسوميات 3D، Machine Learning، معالجة الصور"
            ],
            code: `#include <stdio.h>\n\nint main() {\n    int A[2][3] = {{1, 2, 3}, {4, 5, 6}};\n    int B[3][2] = {{7, 8}, {9, 10}, {11, 12}};\n    int C[2][2] = {0};  // مصفوفة النتيجة\n\n    // ضرب المصفوفات\n    for (int i = 0; i < 2; i++) {\n        for (int j = 0; j < 2; j++) {\n            for (int k = 0; k < 3; k++) {\n                C[i][j] += A[i][k] * B[k][j];\n            }\n        }\n    }\n\n    // طباعة النتيجة\n    printf("نتيجة ضرب المصفوفات:\\n");\n    for (int i = 0; i < 2; i++) {\n        for (int j = 0; j < 2; j++) {\n            printf("%d\\t", C[i][j]);\n        }\n        printf("\\n");\n    }\n    return 0;\n}`
          }
        ],
        importantNote: "💡 نصيحة: Bubble Sort سهل الفهم لكن بطيء O(n²). في المشاريع الحقيقية استخدم qsort() من stdlib.h أو خوارزميات أسرع مثل Merge Sort أو Quick Sort بتعقيد O(n log n)."
      }
    },
    {
      id: "lec4",
      title: "Lecture 4: Master Pointers & Dynamic Allocation",
      type: "Lecture",
      duration: "80 min",
      description: "احتراف المؤشرات، مؤشرات لمؤشرات (Double Pointers **p)، تخصيص الذاكرة الديناميكي malloc, calloc, realloc, free والوقاية من Memory Leaks.",
      topics: ["Double Pointers **", "malloc / free", "Dangling Pointers", "Memory Leaks"],
      codeSample: `#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int *ptr = (int*) malloc(3 * sizeof(int));\n    ptr[0] = 10; ptr[1] = 20; ptr[2] = 30;\n    printf("ptr[1] = %d\\n", ptr[1]);\n    free(ptr);\n    return 0;\n}`,
      theory: {
        intro: "في هذه المحاضرة المتقدمة، نتعمق في المؤشرات المزدوجة (Double Pointers) وتخصيص الذاكرة الديناميكي الذي يسمح بحجز ذاكرة أثناء تشغيل البرنامج. هذه المفاهيم أساسية لبناء هياكل بيانات متقدمة.",
        sections: [
          {
            title: "المؤشرات المزدوجة (Double Pointers **)",
            icon: "fa-solid fa-arrows-split-up-and-left",
            content: "المؤشر المزدوج (Pointer to Pointer) هو مؤشر يشير لمؤشر آخر. يُستخدم عندما نريد تعديل مؤشر داخل دالة، أو عند التعامل مع مصفوفات من المؤشرات (Array of Pointers).",
            keyPoints: [
              "int **pp; — مؤشر يشير لمؤشر من نوع int",
              "pp = &ptr; — يخزن عنوان المؤشر ptr",
              "**pp — للوصول للقيمة النهائية (Double Dereference)",
              "يُستخدم لتعديل مؤشر داخل دالة",
              "مصفوفة 2D ديناميكية تحتاج Double Pointer",
              "كل نجمة إضافية * = مستوى إضافي من التوجيه (Indirection)"
            ],
            code: `#include <stdio.h>\n\nvoid allocateArray(int **ptr, int size) {\n    *ptr = (int*)malloc(size * sizeof(int));\n    for (int i = 0; i < size; i++) {\n        (*ptr)[i] = (i + 1) * 10;\n    }\n}\n\nint main() {\n    int x = 42;\n    int *ptr = &x;\n    int **pp = &ptr;  // مؤشر مزدوج\n\n    printf("x = %d\\n", x);\n    printf("*ptr = %d\\n", *ptr);\n    printf("**pp = %d\\n", **pp);  // نفس القيمة!\n\n    // استخدام عملي: تخصيص ذاكرة داخل دالة\n    int *arr = NULL;\n    allocateArray(&arr, 5);\n    for (int i = 0; i < 5; i++)\n        printf("arr[%d] = %d\\n", i, arr[i]);\n    free(arr);\n    return 0;\n}`
          },
          {
            title: "دوال تخصيص الذاكرة (malloc, calloc, realloc)",
            icon: "fa-solid fa-memory",
            content: "تخصيص الذاكرة الديناميكي يسمح بحجز ذاكرة أثناء تشغيل البرنامج من الـ Heap. هذا مهم عندما لا نعرف حجم البيانات مسبقاً أو نحتاج ذاكرة تبقى بعد انتهاء الدالة.",
            keyPoints: [
              "malloc(size): تحجز size بايت — المحتوى غير مُهيّأ (قيم عشوائية)",
              "calloc(n, size): تحجز n × size بايت — المحتوى مُهيّأ بأصفار",
              "realloc(ptr, new_size): تغيير حجم ذاكرة محجوزة سابقاً",
              "free(ptr): تحرير الذاكرة المحجوزة — ضروري لمنع Memory Leak",
              "جميعها تعيد NULL في حالة الفشل — يجب التحقق دائماً!",
              "يجب عمل #include <stdlib.h> لاستخدام هذه الدوال"
            ],
            code: `#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    // malloc — قيم غير مُهيّأة\n    int *arr1 = (int*)malloc(5 * sizeof(int));\n    if (arr1 == NULL) {\n        printf("فشل في حجز الذاكرة!\\n");\n        return 1;\n    }\n\n    // calloc — قيم مُهيّأة بأصفار\n    int *arr2 = (int*)calloc(5, sizeof(int));\n\n    // ملء arr1\n    for (int i = 0; i < 5; i++)\n        arr1[i] = i * 10;\n\n    // realloc — تكبير المصفوفة\n    arr1 = (int*)realloc(arr1, 10 * sizeof(int));\n    for (int i = 5; i < 10; i++)\n        arr1[i] = i * 10;\n\n    printf("arr1: ");\n    for (int i = 0; i < 10; i++)\n        printf("%d ", arr1[i]);\n    printf("\\n");\n\n    // تحرير الذاكرة\n    free(arr1);\n    free(arr2);\n    arr1 = NULL; // منع Dangling Pointer\n    arr2 = NULL;\n    return 0;\n}`
          },
          {
            title: "أخطاء الذاكرة الشائعة وكيفية تجنبها",
            icon: "fa-solid fa-triangle-exclamation",
            content: "أخطاء الذاكرة من أخطر المشاكل في C لأنها قد لا تظهر فوراً ولكنها تسبب سلوك غير متوقع. تعلم التعرف عليها وتجنبها ضروري لكتابة كود آمن.",
            keyPoints: [
              "Memory Leak: نسيان free() — الذاكرة تُحجز ولا تُحرر",
              "Dangling Pointer: استخدام مؤشر بعد free() — سلوك غير محدد",
              "Double Free: تحرير نفس الذاكرة مرتين — يسبب crash",
              "Buffer Overflow: الكتابة خارج حدود المصفوفة",
              "Use After Free: استخدام الذاكرة بعد تحريرها",
              "الحل: دائماً ptr = NULL بعد free(ptr)"
            ],
            code: `#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    // ❌ Memory Leak — نسيان free\n    // int *leak = (int*)malloc(100);\n    // leak = NULL; // ضاع العنوان بدون free!\n\n    // ✅ الطريقة الصحيحة\n    int *ptr = (int*)malloc(5 * sizeof(int));\n    if (ptr == NULL) {\n        printf("فشل الحجز!\\n");\n        return 1;\n    }\n\n    // استخدام الذاكرة\n    for (int i = 0; i < 5; i++)\n        ptr[i] = i + 1;\n\n    // تحرير بشكل صحيح\n    free(ptr);\n    ptr = NULL;  // ✅ منع Dangling Pointer\n\n    // ❌ Double Free — خطأ!\n    // free(ptr); // ptr هو NULL الآن — آمن\n\n    printf("تم تنفيذ البرنامج بدون أخطاء ذاكرة!\\n");\n    return 0;\n}`
          }
        ],
        importantNote: "⚠️ قواعد ذهبية لإدارة الذاكرة:\n1. كل malloc/calloc يقابله free\n2. تحقق دائماً من NULL بعد malloc\n3. اجعل المؤشر = NULL بعد free\n4. لا تستخدم مؤشراً بعد تحريره\n5. لا تحرر نفس الذاكرة مرتين"
      }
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
      topic: "sec1",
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
      topic: "sec2",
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
      topic: "lec4",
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
      topic: "sec2",
      question: "ما رمز إنهاء النصوص (Null Terminator) التلقائي بالمصفوفات النصية Strings؟",
      options: [
        "'\\n'",
        "'\\0'",
        "'EOF'",
        "';'"
      ],
      correct: 1,
      explanation: "ينتهي أي نص String في C بالرمز ASCII الخاص بالنل '\\0' للتعرف على نهاية المصفوفة."
    },
    {
      id: 5,
      topic: "sec1",
      question: "ما هو الحجم الافتراضي لنوع البيانات int في معظم أنظمة 32/64 بت؟",
      options: [
        "1 بايت",
        "2 بايت",
        "4 بايت",
        "8 بايت"
      ],
      correct: 2,
      explanation: "في معظم الأنظمة الحديثة (32-bit و 64-bit)، يأخذ نوع int حجم 4 بايت (32 بت) ويمكنه تخزين قيم من -2,147,483,648 إلى 2,147,483,647."
    },
    {
      id: 6,
      topic: "sec1",
      question: "ما هو الـ Format Specifier الصحيح لقراءة عدد عشري double باستخدام scanf؟",
      options: [
        "%f",
        "%d",
        "%lf",
        "%ld"
      ],
      correct: 2,
      explanation: "عند استخدام scanf لقراءة متغير من نوع double، يجب استخدام %lf (long float). بينما %f تُستخدم مع float. في printf يمكن استخدام %f لكليهما."
    },
    {
      id: 7,
      topic: "sec2",
      question: "ما هو ترتيب تخزين المصفوفة ثنائية البعد int m[2][3] في ذاكرة C؟",
      options: [
        "Column-Major Order (عمود بعد عمود)",
        "Random Order (ترتيب عشوائي)",
        "Row-Major Order (صف بعد صف)",
        "Diagonal Order (قطرياً)"
      ],
      correct: 2,
      explanation: "لغة C تخزن المصفوفات ثنائية البعد بنظام Row-Major Order، أي يتم تخزين كل صف بالكامل قبل الانتقال للصف التالي. مثلاً m[0][0], m[0][1], m[0][2], m[1][0], m[1][1], m[1][2]."
    },
    {
      id: 8,
      topic: "sec2",
      question: "ما هي نتيجة strlen(\"Hello\") من مكتبة string.h؟",
      options: [
        "4",
        "5",
        "6",
        "خطأ في التنفيذ"
      ],
      correct: 1,
      explanation: "الدالة strlen تعيد عدد الأحرف في النص بدون حساب الـ Null Terminator '\\0'. النص \"Hello\" يحتوي على 5 أحرف (H, e, l, l, o)."
    },
    {
      id: 9,
      topic: "sec3",
      question: "ما هو الفرق بين ptr++ و (*ptr)++ عندما يشير ptr لمتغير int؟",
      options: [
        "لا فرق بينهما",
        "ptr++ ينقل المؤشر للعنوان التالي، (*ptr)++ يزيد القيمة المُشار إليها بـ 1",
        "ptr++ يزيد القيمة، (*ptr)++ ينقل المؤشر",
        "كلاهما يسبب Segmentation Fault"
      ],
      correct: 1,
      explanation: "ptr++ يزيد عنوان المؤشر بمقدار sizeof(int) لينتقل للعنصر التالي في الذاكرة. بينما (*ptr)++ يصل أولاً للقيمة عبر Dereference ثم يزيدها بمقدار 1."
    },
    {
      id: 10,
      topic: "sec3",
      question: "لماذا نستخدم & (Address-of) مع scanf وليس مع printf؟",
      options: [
        "لأن printf لا تدعم المؤشرات",
        "لأن scanf تحتاج العنوان لتخزين القيمة المُدخلة فيه (Pass by Reference)",
        "لأن & تطبع العنوان فقط",
        "لا يوجد فرق، يمكن استخدام & مع كليهما"
      ],
      correct: 1,
      explanation: "scanf تحتاج لمعرفة أين تُخزن القيمة المُدخلة، لذلك نمرر لها عنوان المتغير باستخدام &. بينما printf تحتاج فقط القيمة للطباعة وليس العنوان."
    },
    {
      id: 11,
      topic: "lec1",
      question: "أين يتم تخزين المتغيرات المحلية (Local Variables) في ذاكرة برنامج C؟",
      options: [
        "Heap Segment",
        "Data Segment",
        "Stack Segment",
        "Code Segment"
      ],
      correct: 2,
      explanation: "المتغيرات المحلية تُخزن في Stack Segment. يتم حجزها تلقائياً عند استدعاء الدالة وتحريرها تلقائياً عند انتهاء الدالة (LIFO)."
    },
    {
      id: 12,
      topic: "lec1",
      question: "ما هي المرحلة التي يتم فيها معالجة #include و #define قبل الترجمة؟",
      options: [
        "Compilation (الترجمة)",
        "Preprocessing (المعالجة المسبقة)",
        "Linking (الربط)",
        "Assembly (التجميع)"
      ],
      correct: 1,
      explanation: "المعالج المسبق (Preprocessor) هو أول مرحلة في ترجمة برنامج C. يقوم بمعالجة التوجيهات مثل #include (إدراج ملفات الهيدر) و #define (تعريف الثوابت) وإزالة التعليقات."
    },
    {
      id: 13,
      topic: "lec2",
      question: "ماذا يحدث إذا لم نكتب break في حالة case داخل switch؟",
      options: [
        "خطأ في الترجمة (Compilation Error)",
        "يتم تنفيذ الحالة التالية أيضاً (Fall-through)",
        "يتم الخروج من switch تلقائياً",
        "يتم تنفيذ default فقط"
      ],
      correct: 1,
      explanation: "بدون break يحدث Fall-through: يستمر التنفيذ للحالات (cases) التالية بالتتابع حتى يصل لـ break أو نهاية switch. أحياناً يُستخدم هذا عمداً لتنفيذ نفس الكود لعدة حالات."
    },
    {
      id: 14,
      topic: "lec2",
      question: "ما نتيجة التعبير: (10 > 5) ? 100 : 200 ؟",
      options: [
        "10",
        "5",
        "100",
        "200"
      ],
      correct: 2,
      explanation: "المعامل الثلاثي (Ternary Operator) يتحقق من الشرط (10 > 5) وهو true، فيُرجع القيمة الأولى بعد ? وهي 100. لو كان الشرط false لأرجع 200."
    },
    {
      id: 15,
      topic: "lec3",
      question: "ما هو التعقيد الزمني (Time Complexity) لخوارزمية Binary Search؟",
      options: [
        "O(n)",
        "O(n²)",
        "O(log n)",
        "O(1)"
      ],
      correct: 2,
      explanation: "Binary Search يقسم المصفوفة للنصف في كل خطوة، مما يجعل التعقيد الزمني O(log n). لكنه يتطلب أن تكون المصفوفة مرتبة مسبقاً. مثلاً: مصفوفة من مليون عنصر تحتاج ~20 خطوة فقط!"
    },
    {
      id: 16,
      topic: "lec4",
      question: "ما الفرق الأساسي بين malloc و calloc في تخصيص الذاكرة؟",
      options: [
        "malloc أسرع من calloc",
        "calloc تُهيّئ الذاكرة بأصفار بينما malloc لا تُهيّئها",
        "malloc تعمل على Stack بينما calloc على Heap",
        "لا يوجد فرق بينهما"
      ],
      correct: 1,
      explanation: "malloc(size) تحجز ذاكرة بالحجم المطلوب لكن محتواها يكون قيم عشوائية (garbage values). بينما calloc(n, size) تحجز الذاكرة وتُهيّئها بأصفار. calloc أيضاً تأخذ معاملين (عدد العناصر وحجم كل عنصر)."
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
let expandedLessons = {};
let currentLectureId = null;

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

// Routing and Hash Maps
const TAB_HASH_MAP = {
  'dashboard-tab': 'dashboard',
  'lectures-tab': 'lectures',
  'lecture-detail-tab': 'lecture',
  'playground-tab': 'playground',
  'problems-tab': 'problems',
  'quizzes-tab': 'quizzes',
  'cheatsheet-tab': 'cheatsheet'
};

const HASH_TAB_MAP = {
  'dashboard': 'dashboard-tab',
  'lectures': 'lectures-tab',
  'playground': 'playground-tab',
  'problems': 'problems-tab',
  'quizzes': 'quizzes-tab',
  'cheatsheet': 'cheatsheet-tab'
};

// Internal Navigation History Stack
let navigationHistory = ['dashboard-tab'];

// Navigation Back Handler
function navigateBack() {
  if (navigationHistory.length > 1) {
    navigationHistory.pop(); // remove current active page
    const previous = navigationHistory[navigationHistory.length - 1] || 'dashboard-tab';
    if (previous.startsWith('lecture-')) {
      const lecId = previous.replace('lecture-', '');
      openLectureDetail(lecId, true, false);
    } else {
      switchTab(previous, true, false);
    }
  } else {
    // If no previous in stack, go to dashboard
    navigationHistory = ['dashboard-tab'];
    switchTab('dashboard-tab', true, false);
  }
}

// Route Handler for Browser Back / Forward and URL links
function handleRoute() {
  const rawHash = window.location.hash.replace(/^#\/?/, '').trim();
  if (!rawHash || rawHash === 'dashboard') {
    switchTab('dashboard-tab', false, true);
    return;
  }

  if (rawHash.startsWith('lecture/')) {
    const lecId = rawHash.replace('lecture/', '').trim();
    if (APP_DATA.lectures.some(l => l.id === lecId)) {
      openLectureDetail(lecId, false, true);
      return;
    }
  }

  const tabId = HASH_TAB_MAP[rawHash];
  if (tabId) {
    switchTab(tabId, false, true);
  } else {
    switchTab('dashboard-tab', false, true);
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

  window.addEventListener('popstate', () => {
    handleRoute();
  });

  window.addEventListener('hashchange', () => {
    handleRoute();
  });

  // Handle initial route on page load
  if (window.location.hash) {
    handleRoute();
  } else {
    switchTab('dashboard-tab', false, true);
  }
}

function switchTab(tabId, pushHistory = true, trackStack = true) {
  if (trackStack) {
    if (navigationHistory[navigationHistory.length - 1] !== tabId) {
      navigationHistory.push(tabId);
    }
  }

  document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

  // Highlight parent nav item for sub-pages
  const navTabId = (tabId === 'lecture-detail-tab') ? 'lectures-tab' : tabId;
  const activeBtn = document.querySelector(`.nav-item button[data-tab="${navTabId}"]`);
  if (activeBtn) {
    activeBtn.parentElement.classList.add('active');
  }

  const targetSection = document.getElementById(tabId);
  if (targetSection) {
    targetSection.classList.add('active');
  }

  // Update Header Back Button visibility
  const backBtn = document.getElementById('header-back-btn');
  if (backBtn) {
    if (tabId === 'dashboard-tab' && navigationHistory.length <= 1) {
      backBtn.classList.remove('visible');
    } else {
      backBtn.classList.add('visible');
    }
  }

  // Update Header Title
  const pageTitle = document.getElementById('page-title');
  const titleMap = {
    'dashboard-tab': 'لوحة التحكم والنظرة العامة',
    'lectures-tab': 'قائمة المحاضرات والسكاشن',
    'lecture-detail-tab': currentLectureId ? (APP_DATA.lectures.find(l => l.id === currentLectureId)?.title || 'تفاصيل المحاضرة') : 'تفاصيل المحاضرة',
    'playground-tab': 'محرر الكود ومحاكي تشغيل C',
    'problems-tab': 'تمارين ومسائل لغة C البرمجية',
    'quizzes-tab': 'الاختبارات والتقييم الذاتي',
    'cheatsheet-tab': 'مرجع وسند لغة C الشامل'
  };
  if (pageTitle && titleMap[tabId]) {
    pageTitle.textContent = titleMap[tabId];
  }

  // Update URL Hash and Browser History
  if (pushHistory) {
    let hash = TAB_HASH_MAP[tabId] || 'dashboard';
    if (tabId === 'lecture-detail-tab' && currentLectureId) {
      hash = `lecture/${currentLectureId}`;
    }
    const currentHash = window.location.hash.replace(/^#\/?/, '').trim();
    if (currentHash !== hash) {
      window.history.pushState({ tabId, lectureId: currentLectureId }, '', `#${hash}`);
    }
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Render Theory Content for a Section
function renderTheorySection(section, sectionIdx) {
  const sectionId = `theory-sec-${sectionIdx || 0}`;
  return `
    <div class="theory-section" id="${sectionId}">
      <div class="theory-section-header">
        <i class="${section.icon}"></i>
        <h4>${section.title}</h4>
      </div>
      <p class="theory-section-content">${section.content}</p>
      
      <div class="theory-key-points">
        <div class="key-points-title">
          <i class="fa-solid fa-list-check"></i>
          <span>النقاط الأساسية:</span>
        </div>
        <ul class="key-points-list">
          ${section.keyPoints.map(point => `<li><i class="fa-solid fa-chevron-left"></i><span>${point}</span></li>`).join('')}
        </ul>
      </div>

      <div class="theory-code-block">
        <div class="theory-code-header">
          <i class="fa-solid fa-code"></i>
          <span>مثال تطبيقي:</span>
          <button class="btn-try-code" onclick="tryTheoryCode(this)" title="جرب في المحاكي">
            <i class="fa-solid fa-play"></i> جرب الكود
          </button>
          <button class="btn-copy-code" onclick="copyTheoryCode(this)" title="نسخ الكود">
            <i class="fa-regular fa-copy"></i>
          </button>
        </div>
        <pre class="theory-code-content">${escapeHtml(section.code)}</pre>
      </div>
    </div>
  `;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function copyTheoryCode(btn) {
  const codeBlock = btn.closest('.theory-code-block').querySelector('.theory-code-content');
  navigator.clipboard.writeText(codeBlock.textContent).then(() => {
    btn.innerHTML = '<i class="fa-solid fa-check"></i>';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.innerHTML = '<i class="fa-regular fa-copy"></i>';
      btn.classList.remove('copied');
    }, 2000);
  });
}

// Open Lecture Detail View
function openLectureDetail(lecId, pushHistory = true, trackStack = true) {
  currentLectureId = lecId;
  renderLectureDetail(lecId);
  if (trackStack) {
    const historyKey = `lecture-${lecId}`;
    if (navigationHistory[navigationHistory.length - 1] !== historyKey) {
      navigationHistory.push(historyKey);
    }
  }
  switchTab('lecture-detail-tab', pushHistory, false);
}

// Render Lectures List
function renderLectures() {
  const container = document.getElementById('lectures-list-container');
  if (!container) return;

  container.innerHTML = APP_DATA.lectures.map((lec, idx) => {
    return `
    <div class="module-card" id="lesson-${lec.id}">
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
        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
          <button class="btn-open" onclick="openLectureDetail('${lec.id}')">
            <i class="fa-solid fa-book-open"></i> الشرح التفصيلي
          </button>
          <button class="btn-open" onclick="loadLectureToPlayground('${lec.id}')">
            <i class="fa-solid fa-code"></i> جرب الكود
          </button>
        </div>
      </div>
    </div>
  `}).join('');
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
  // Open lecture detail view directly
  openLectureDetail(lecId);
}

// Render Full Lecture Detail View
function renderLectureDetail(lecId) {
  const container = document.getElementById('lecture-detail-container');
  if (!container) return;

  const lec = APP_DATA.lectures.find(l => l.id === lecId);
  if (!lec || !lec.theory) {
    container.innerHTML = '<div style="padding: 40px; text-align: center; color: var(--text-muted);">لا يوجد شرح تفصيلي لهذه المحاضرة</div>';
    return;
  }

  const lecIdx = APP_DATA.lectures.findIndex(l => l.id === lecId);
  const total = APP_DATA.lectures.length;
  const prevLec = lecIdx > 0 ? APP_DATA.lectures[lecIdx - 1] : null;
  const nextLec = lecIdx < total - 1 ? APP_DATA.lectures[lecIdx + 1] : null;

  // Get related quizzes for this lecture
  const relatedQuizzes = APP_DATA.quizzes.filter(q => q.topic === lecId);

  container.innerHTML = `
    <!-- Back Button -->
    <button class="btn-back-lectures" onclick="switchTab('lectures-tab')">
      <i class="fa-solid fa-arrow-right"></i> رجوع لقائمة المحاضرات
    </button>

    <!-- Breadcrumb -->
    <nav class="lecture-breadcrumb">
      <a onclick="switchTab('dashboard-tab')"><i class="fa-solid fa-home"></i> الرئيسية</a>
      <span class="breadcrumb-sep"><i class="fa-solid fa-chevron-left"></i></span>
      <a onclick="switchTab('lectures-tab')">المحاضرات</a>
      <span class="breadcrumb-sep"><i class="fa-solid fa-chevron-left"></i></span>
      <span class="breadcrumb-current">${lec.title}</span>
    </nav>

    <!-- Header -->
    <div class="lecture-detail-header">
      <span class="detail-tag ${lec.type === 'Lecture' ? 'tag-lec' : 'tag-sec'}">${lec.type}: ${lec.id.toUpperCase()}</span>
      <h2>${lec.title}</h2>
      <p class="detail-description">${lec.description}</p>
      <div class="detail-meta-row">
        <span class="detail-meta-item"><i class="fa-regular fa-clock"></i> ${lec.duration}</span>
        <span class="detail-meta-item"><i class="fa-solid fa-layer-group"></i> ${lec.theory.sections.length} أقسام</span>
        <span class="detail-meta-item detail-progress-text"><i class="fa-solid fa-list-ol"></i> ${lecIdx + 1} من ${total}</span>
      </div>
      <div class="lecture-topics-pills">
        ${lec.topics.map(t => `<span class="topic-pill">${t}</span>`).join('')}
      </div>
    </div>

    <!-- Table of Contents -->
    <div class="lecture-toc">
      <div class="toc-title">
        <i class="fa-solid fa-bars-staggered"></i>
        <span>فهرس المحاضرة</span>
      </div>
      <ul class="toc-list">
        ${lec.theory.sections.map((sec, idx) => `
          <li class="toc-item" onclick="scrollToSection('theory-sec-${idx}')">
            <span class="toc-number">${idx + 1}</span>
            <i class="${sec.icon}"></i>
            <span>${sec.title}</span>
          </li>
        `).join('')}
      </ul>
    </div>

    <!-- Intro -->
    <div class="theory-intro">
      <div class="theory-intro-icon">
        <i class="fa-solid fa-lightbulb"></i>
      </div>
      <div class="theory-intro-content">
        <h3>مقدمة الدرس</h3>
        <p>${lec.theory.intro}</p>
      </div>
    </div>

    <!-- Theory Sections -->
    <div class="theory-sections-list">
      ${lec.theory.sections.map((sec, idx) => renderTheorySection(sec, idx)).join('')}
    </div>

    <!-- Important Note -->
    ${lec.theory.importantNote ? `
      <div class="theory-important-note">
        <div class="note-icon"><i class="fa-solid fa-circle-exclamation"></i></div>
        <div class="note-content">${lec.theory.importantNote}</div>
      </div>
    ` : ''}

    <!-- Related Quiz Section -->
    ${relatedQuizzes.length > 0 ? `
      <div class="lecture-quiz-section">
        <div class="quiz-section-title">
          <i class="fa-solid fa-brain"></i>
          <span>اختبر فهمك — أسئلة هذه المحاضرة (${relatedQuizzes.length} أسئلة)</span>
        </div>
        <div class="quiz-options">
          ${relatedQuizzes.map((q, qIdx) => `
            <div class="quiz-inline-item" id="inline-quiz-${q.id}">
              <h4 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 12px; line-height: 1.5; color: var(--text-main);">
                <span style="color: var(--primary-cyan); font-family: 'Fira Code', monospace;">${qIdx + 1}.</span> ${q.question}
              </h4>
              <div style="display: flex; flex-direction: column; gap: 8px;">
                ${q.options.map((opt, optIdx) => `
                  <button class="quiz-option" onclick="answerInlineQuiz(${q.id}, ${optIdx}, ${q.correct})" data-quiz-id="${q.id}">
                    <span>${opt}</span>
                    <i class="fa-regular fa-circle"></i>
                  </button>
                `).join('')}
              </div>
              <div id="inline-exp-${q.id}" style="display: none; padding: 12px; margin-top: 10px; background: rgba(0, 242, 254, 0.06); border: 1px solid var(--border-glow); border-radius: 8px; font-size: 0.85rem; color: var(--text-muted);">
                <strong><i class="fa-solid fa-lightbulb" style="color: var(--accent-amber);"></i> التوضيح:</strong> ${q.explanation}
              </div>
            </div>
          `).join('<hr style="border: none; border-top: 1px solid var(--border-glass); margin: 16px 0;">')}
        </div>
      </div>
    ` : ''}

    <!-- Prev / Next Navigation -->
    <div class="lecture-nav-footer">
      ${prevLec ? `
        <button class="lecture-nav-btn nav-prev" onclick="openLectureDetail('${prevLec.id}')">
          <span class="nav-label"><i class="fa-solid fa-arrow-right"></i> المحاضرة السابقة</span>
          <span class="nav-title">${prevLec.title}</span>
        </button>
      ` : `<div class="lecture-nav-btn disabled"><span class="nav-label">بداية الكورس</span><span class="nav-title">لا توجد محاضرة سابقة</span></div>`}
      
      ${nextLec ? `
        <button class="lecture-nav-btn nav-next" onclick="openLectureDetail('${nextLec.id}')">
          <span class="nav-label">المحاضرة التالية <i class="fa-solid fa-arrow-left"></i></span>
          <span class="nav-title">${nextLec.title}</span>
        </button>
      ` : `<div class="lecture-nav-btn nav-next disabled"><span class="nav-label">نهاية الكورس</span><span class="nav-title">أتممت جميع المحاضرات! 🎉</span></div>`}
    </div>
  `;
}

// Scroll to a section in lecture detail
function scrollToSection(sectionId) {
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    // Add a brief glow effect
    el.style.borderColor = 'var(--primary-cyan)';
    el.style.boxShadow = '0 0 20px rgba(0, 242, 254, 0.3)';
    setTimeout(() => {
      el.style.borderColor = '';
      el.style.boxShadow = '';
    }, 1500);
  }
}

// Answer inline quiz question in lecture detail
function answerInlineQuiz(quizId, selectedIdx, correctIdx) {
  const buttons = document.querySelectorAll(`button[data-quiz-id="${quizId}"]`);
  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    btn.style.pointerEvents = 'none';
    if (idx === correctIdx) {
      btn.classList.add('correct');
      btn.querySelector('i').className = 'fa-solid fa-circle-check';
    }
    if (idx === selectedIdx && idx !== correctIdx) {
      btn.classList.add('wrong');
      btn.querySelector('i').className = 'fa-solid fa-circle-xmark';
    }
  });

  const expBox = document.getElementById(`inline-exp-${quizId}`);
  if (expBox) expBox.style.display = 'block';
}

// Try theory code in playground
function tryTheoryCode(btn) {
  const codeBlock = btn.closest('.theory-code-block').querySelector('.theory-code-content');
  const code = codeBlock.textContent;
  switchTab('playground-tab');
  const editor = document.getElementById('c-code-editor');
  if (editor) {
    editor.value = code;
  }
  clearConsole();
  logConsole('[System]: تم تحميل الكود من الشرح النظري', 'log-info');
  logConsole('اضغط "تشغيل الكود" لمعاينة المخرجات.', 'log-prompt');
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
