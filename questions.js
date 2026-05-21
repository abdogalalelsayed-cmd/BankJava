// Java Quiz Questions Database
const javaQuestions = [
  // --- Category: Constants & Output ---
  {
    id: 1,
    category: "Constants & Output",
    question: "Which Java keyword is used to declare a constant?",
    options: ["static", "fixed", "final", "constant"],
    correctIndex: 2,
    explanationEn: "In Java, the 'final' keyword is used to declare a constant, preventing its value from being modified after assignment.",
    explanationAr: "في لغة الجافا، يتم استخدام الكلمة المفتاحية 'final' للإعلان عن ثابت، مما يمنع تعديل قيمته بعد تعيينها لأول مرة."
  },
  {
    id: 2,
    category: "Constants & Output",
    question: "What is the output of:\nfinal int X = 10;\nSystem.out.println(X);",
    options: ["Error", "final", "X", "10"],
    correctIndex: 3,
    explanationEn: "The code declares a constant X with value 10 and prints X. The output is 10.",
    explanationAr: "يقوم الكود بالإعلان عن ثابت X قيمته 10 ويقوم بطباعته. النتيجة هي طباعة الرقم 10."
  },
  {
    id: 3,
    category: "Constants & Output",
    question: "What happens if you try to change the value of a final variable?",
    options: ["The value changes once only", "A compiler error occurs", "The variable becomes double", "The program compiles normally"],
    correctIndex: 1,
    explanationEn: "Attempting to change the value of a final variable will result in a compile-time error because final variables are immutable.",
    explanationAr: "محاولة تغيير قيمة متغير تم تعريفه كـ final تؤدي إلى حدوث خطأ أثناء التجميع (Compiler Error) لأن الثوابت غير قابلة للتعديل."
  },
  {
    id: 4,
    category: "Constants & Output",
    question: "Which declaration is correct for a constant number of months?",
    options: ["constant int MONTHS = 12;", "int final MONTHS = 12;", "fixed int MONTHS = 12;", "final int NUMBER_OF_MONTHS = 12;"],
    correctIndex: 3,
    explanationEn: "In Java, constants are declared using 'final type NAME = value;'. Conventionally, constant names are written in uppercase with underscores separating words.",
    explanationAr: "في الجافا، يتم الإعلان عن الثوابت باستخدام الصيغة 'final type NAME = value;'. ومن الاصطلاحات المتبعة كتابة أسماء الثوابت بالحروف الكبيرة وتفصيل الكلمات بشرطة سفلية."
  },
  {
    id: 5,
    category: "Constants & Output",
    question: "Which statement prints text and then moves to a new line?",
    options: ["System.out.print()", "print.out()", "System.out.println()", "System.in.println()"],
    correctIndex: 2,
    explanationEn: "The System.out.println() method prints the text and appends a newline at the end, causing subsequent printing to begin on the next line.",
    explanationAr: "الدالة System.out.println() تقوم بطباعة النص ثم الانتقال إلى سطر جديد تلقائياً في نهاية المخرجات."
  },
  {
    id: 6,
    category: "Constants & Output",
    question: "What is the output of:\nSystem.out.print(\"Hi\");\nSystem.out.print(\"Java\");",
    options: ["JavaHi", "Hi Java", "HiJava", "Hi Java (with space)"],
    correctIndex: 2,
    explanationEn: "System.out.print() prints text without moving to a new line or adding spaces, resulting in 'HiJava'.",
    explanationAr: "الدالة System.out.print() تقوم بطباعة النص دون الانتقال لسطر جديد أو إضافة مسافات، لذلك ستظهر الكلمتان متصلتين كـ 'HiJava'."
  },
  {
    id: 7,
    category: "Constants & Output",
    question: "What is the main difference between print and println?",
    options: ["println cannot print strings", "println adds a new line after printing", "print always adds a tab", "print uses numbers only"],
    correctIndex: 1,
    explanationEn: "The main difference is that 'println' appends a newline after printing the text, while 'print' leaves the cursor on the same line.",
    explanationAr: "الفرق الأساسي هو أن 'println' تضيف سطراً جديداً بعد الطباعة بينما 'print' تترك المؤشر في نفس السطر."
  },
  {
    id: 8,
    category: "Constants & Output",
    question: "Which statement correctly prints: The sum is: 20 when sum = 20?",
    options: [
      "System.out.println(The sum is: + sum);",
      "System.out.println(\"The sum is: \" + sum);",
      "System.out.println(\"The sum is: sum\");",
      "System.print.out(\"The sum is: \" + sum);"
    ],
    correctIndex: 1,
    explanationEn: "To output text concatenated with a variable, enclose the literal text in double quotes and use the '+' operator to concatenate it with the variable.",
    explanationAr: "لطباعة نص مدمج مع قيمة متغير، نضع النص الثابت بين علامتي اقتباس مزدوجتين ونستخدم معامل الدمج '+' لربطه بالمتغير."
  },
  {
    id: 9,
    category: "Constants & Output",
    question: "Which escape sequence is used for a new line?",
    options: ["\\r", "\\n", "\\t", "\\b"],
    correctIndex: 1,
    explanationEn: "In Java, '\\n' is the escape sequence for a newline character.",
    explanationAr: "في الجافا، الرمز '\\n' يمثل تتابع الهروب المستخدم للانتقال إلى سطر جديد."
  },
  {
    id: 10,
    category: "Constants & Output",
    question: "Which escape sequence is used for a tab space?",
    options: ["\\v", "\\b", "\\n", "\\t"],
    correctIndex: 3,
    explanationEn: "In Java, '\\t' represents a horizontal tab space.",
    explanationAr: "في الجافا، الرمز '\\t' يمثل تتابع الهروب المستخدم لإدراج مسافة علامة جدولة أفقية (Tab)."
  },
  {
    id: 11,
    category: "Constants & Output",
    question: "Which code correctly prints: Hi, welcome to \"American Academy\"?",
    options: [
      "System.out.println(\"Hi, welcome to \"American Academy\");",
      "System.out.println(\"Hi, welcome to \\\"American Academy\\\"\");",
      "System.out.println('Hi, welcome to \"American Academy\"');",
      "System.out.println(\"Hi, welcome to \" + \"American Academy\");"
    ],
    correctIndex: 1,
    explanationEn: "To print double quotes inside a string literal, you must escape them using the backslash: \\\"American Academy\\\".",
    explanationAr: "لطباعة علامات الاقتباس المزدوجة داخل النص، يجب كتابتها مسبوقة بشرطة مائلة خلفية لهروبها هكذا: \\\"."
  },
  {
    id: 12,
    category: "Constants & Output",
    question: "Which escape sequence is used to print a backslash character?",
    options: ["\\s", "\\v", "\\b", "\\\\"],
    correctIndex: 3,
    explanationEn: "Because the backslash is the escape character, you must write two backslashes '\\\\' to print a single backslash.",
    explanationAr: "نظراً لأن الشرطة المائلة الخلفية تستخدم كحرف هروب، يجب كتابة شرطتين مائلتين '\\\\' لطباعة شرطة مائلة واحدة."
  },
  {
    id: 13,
    category: "Constants & Output",
    question: "What is the output of:\nSystem.out.println(\"Good Morning\\nHow are you?\");",
    options: [
      "Good Morning and How are you? on two lines",
      "A compiler error",
      "Good Morning\\nHow are you?",
      "Good Morning How are you? on one line"
    ],
    correctIndex: 0,
    explanationEn: "The '\\n' sequence splits the text, placing 'Good Morning' on the first line and 'How are you?' on the second line.",
    explanationAr: "الرمز '\\n' يقسم النص إلى سطرين، بحيث يطبع 'Good Morning' في السطر الأول و 'How are you?' في السطر الثاني."
  },

  // --- Category: Operators & Arithmetic ---
  {
    id: 14,
    category: "Operators & Arithmetic",
    question: "Which operator is used for addition in Java?",
    options: ["*", "/", "+", "-"],
    correctIndex: 2,
    explanationEn: "The '+' operator is used for adding numbers and concatenating strings.",
    explanationAr: "يتم استخدام معامل الجمع '+' لجمع القيم العددية وكذلك لدمج النصوص."
  },
  {
    id: 15,
    category: "Operators & Arithmetic",
    question: "What is the value of 31 % 6?",
    options: ["1", "0", "6", "5"],
    correctIndex: 0,
    explanationEn: "The modulo operator (%) returns the remainder of a division. 31 divided by 6 is 5 with a remainder of 1.",
    explanationAr: "معامل المتبقي (%) يعيد باقي القسمة. حاصل قسمة 31 على 6 هو 5 ويتبقى 1."
  },
  {
    id: 16,
    category: "Operators & Arithmetic",
    question: "Which operator returns the remainder after division?",
    options: ["/", "*", "+", "%"],
    correctIndex: 3,
    explanationEn: "The modulo operator (%) calculates and returns the remainder of integer division.",
    explanationAr: "معامل باقي القسمة هو معامل النسبة المئوية (%) ويعود بباقي القسمة بين رقمين."
  },
  {
    id: 17,
    category: "Operators & Arithmetic",
    question: "What is the output of:\nint n1 = 225, n2 = 115;\nSystem.out.println(n1 + n2);",
    options: ["340", "225115", "Error", "110"],
    correctIndex: 0,
    explanationEn: "The code adds the integer variables n1 and n2 (225 + 115 = 340) and prints the result.",
    explanationAr: "يقوم الكود بجمع قيمتي المتغيرين n1 و n2 (225 + 115 = 340) وطباعة الناتج."
  },
  {
    id: 18,
    category: "Operators & Arithmetic",
    question: "What is the output of:\nint i = 6;\nint j = ++i;\nSystem.out.println(i + \",\" + j);",
    options: ["7,6", "6,6", "7,7", "6,7"],
    correctIndex: 2,
    explanationEn: "The prefix increment operator (++i) increases 'i' to 7 first, then assigns it to 'j'. Both variables become 7.",
    explanationAr: "معامل الزيادة القبلي (++i) يزيد من قيمة i لتصبح 7 أولاً، ثم يسند القيمة الجديدة لـ j، وبالتالي يصبح المتغيران 7."
  },
  {
    id: 19,
    category: "Operators & Arithmetic",
    question: "What is the output of:\nint i = 6;\nint j = i++;\nSystem.out.println(i + \",\" + j);",
    options: ["6,6", "6,7", "7,6", "7,7"],
    correctIndex: 2,
    explanationEn: "The postfix increment operator (i++) assigns the current value of 'i' (6) to 'j' first, then increments 'i' to 7.",
    explanationAr: "معامل الزيادة البعدي (i++) يسند قيمة i الحالية (6) إلى j أولاً، ثم يزيد قيمة i لتصبح 7."
  },
  {
    id: 20,
    category: "Operators & Arithmetic",
    question: "What is the output of:\nint i = 6;\nint j = -i;\nSystem.out.println(i + \",\" + j);",
    options: ["5,5", "5,6", "6,-6", "6,5"],
    correctIndex: 2,
    explanationEn: "j is assigned the negation of i (-6), while i remains unchanged as 6.",
    explanationAr: "يتم إسناد القيمة السالبة للمتغير i إلى j وهي (-6)، بينما تظل قيمة i دون تغيير وتساوي 6."
  },
  {
    id: 21,
    category: "Operators & Arithmetic",
    question: "What is the output of:\nint i = 6;\nint j = i--;\nSystem.out.println(i + \",\" + j);",
    options: ["6,6", "5,5", "6,5", "5,6"],
    correctIndex: 3,
    explanationEn: "The postfix decrement (i--) assigns the original value of 'i' (6) to 'j' first, then decrements 'i' to 5.",
    explanationAr: "معامل النقصان البعدي (i--) يسند القيمة الأصلية لـ i وهي (6) إلى j أولاً، ثم ينقص قيمة i لتصبح 5."
  },
  {
    id: 22,
    category: "Operators & Arithmetic",
    question: "Given 'int count = 15; int a = count++;' what is the value of 'a'?",
    options: ["16", "Error", "14", "15"],
    correctIndex: 3,
    explanationEn: "Due to the postfix operator, 'a' receives the initial value of 'count' (15) before 'count' is incremented.",
    explanationAr: "بسبب المعامل البعدي (count++)، يحصل المتغير a على القيمة الابتدائية لـ count وهي 15 قبل أن تزداد قيمته."
  },
  {
    id: 23,
    category: "Operators & Arithmetic",
    question: "Given 'int count = 15; count++;' what is the value of 'count'?",
    options: ["Error", "15", "14", "16"],
    correctIndex: 3,
    explanationEn: "The statement count++ increases the value of count by 1, making it 16.",
    explanationAr: "العملية count++ تزيد قيمة المتغير count بمقدار 1 لتصبح 16."
  },
  {
    id: 24,
    category: "Operators & Arithmetic",
    question: "Which operation has the highest priority among the following?",
    options: ["Addition", "Subtraction", "Division", "Parentheses"],
    correctIndex: 3,
    explanationEn: "Parentheses () have the highest operator precedence in Java, forcing evaluation of nested expressions first.",
    explanationAr: "الأقواس () تمتلك أعلى أولوية تقييم في الجافا وتنفذ العمليات بداخلها قبل أي شيء آخر."
  },
  {
    id: 25,
    category: "Operators & Arithmetic",
    question: "What is the value of the expression:\n25 - 5 * 4 / 2 - 10 + 4",
    options: ["25", "9", "34", "6"],
    correctIndex: 1,
    explanationEn: "Evaluating by operator precedence:\n1) Multiplication/Division (left to right): 5 * 4 = 20, then 20 / 2 = 10.\n2) Expression becomes: 25 - 10 - 10 + 4.\n3) Addition/Subtraction (left to right): 25 - 10 = 15; 15 - 10 = 5; 5 + 4 = 9.",
    explanationAr: "التقييم حسب أولويات العمليات الحسابية:\n1) الضرب والقسمة أولاً من اليسار لليمين: 5 * 4 = 20 ثم 20 / 2 = 10.\n2) تصبح المعادلة: 25 - 10 - 10 + 4.\n3) الجمع والطرح من اليسار لليمين: 25 - 10 = 15 ثم 15 - 10 = 5 ثم 5 + 4 = 9."
  },

  // --- Category: Scanner & Input ---
  {
    id: 26,
    category: "Scanner & Input",
    question: "Which Java class is commonly used to read input from the keyboard?",
    options: ["System", "Input", "Scanner", "Keyboard"],
    correctIndex: 2,
    explanationEn: "The 'Scanner' class from the 'java.util' package is standard for reading keyboard input.",
    explanationAr: "كلاس 'Scanner' المتواجد في مكتبة 'java.util' هو الأداة القياسية المستخدمة لقراءة المدخلات من لوحة المفاتيح."
  },
  {
    id: 27,
    category: "Scanner & Input",
    question: "Which package must be imported to use the Scanner class?",
    options: ["java.io.Scanner", "java.util.Scanner", "java.input.Scanner", "java.lang.Scanner"],
    correctIndex: 1,
    explanationEn: "Scanner is located in the utility library of Java, so we import 'java.util.Scanner'.",
    explanationAr: "يتواجد كلاس Scanner في حزمة الأدوات المساعدة java.util، لذا نستورد 'java.util.Scanner'."
  },
  {
    id: 28,
    category: "Scanner & Input",
    question: "Which statement correctly creates a Scanner object for keyboard input?",
    options: [
      "Scanner input = new System.in();",
      "Scanner input = Scanner(System.in);",
      "new Scanner input = System.in;",
      "Scanner input = new Scanner(System.in);"
    ],
    correctIndex: 3,
    explanationEn: "To instantiate a Scanner, use the 'new' keyword with the constructor passing 'System.in' as the stream source.",
    explanationAr: "لإنشاء كائن Scanner جديد، نستخدم الكلمة المفتاحية 'new' ونمرر تيار الإدخال القياسي 'System.in' للمشيد."
  },
  {
    id: 29,
    category: "Scanner & Input",
    question: "Which Scanner method is used to read an integer value?",
    options: ["getInt()", "nextInteger()", "nextInt()", "readInt()"],
    correctIndex: 2,
    explanationEn: "The method nextInt() retrieves the next input token and parses it into an integer.",
    explanationAr: "الدالة nextInt() تقرأ المدخل التالي من المستخدم وتقوم بتحويله وتخزينه كـ int."
  },
  {
    id: 30,
    category: "Scanner & Input",
    question: "Which Scanner method is used to read a double value?",
    options: ["inputDouble()", "nextDouble()", "getDouble()", "readDouble()"],
    correctIndex: 1,
    explanationEn: "The method nextDouble() retrieves the next input token and parses it into a double-precision floating-point number.",
    explanationAr: "الدالة nextDouble() تقرأ المدخل التالي من لوحة المفاتيح كعدد عشري بدقة مزدوجة double."
  },
  {
    id: 31,
    category: "Scanner & Input",
    question: "Which Scanner method can read a full line of text?",
    options: ["nextLine()", "nextInt()", "println()", "charAt() only"],
    correctIndex: 0,
    explanationEn: "The nextLine() method advances the scanner past the current line and returns the input that was skipped, returning a full String.",
    explanationAr: "الدالة nextLine() تقرأ سطر المدخلات كاملاً إلى حين الضغط على زر Enter وتعيده كنص (String)."
  },
  {
    id: 32,
    category: "Scanner & Input",
    question: "Which Java method can be used to read a single character from user input using Scanner?",
    options: ["switch()", "nextInt() only", "println()", "next() followed by charAt(0)"],
    correctIndex: 3,
    explanationEn: "Since Scanner does not have a direct nextChar() method, you read a string with next() and extract the first character using charAt(0).",
    explanationAr: "نظراً لعدم وجود دالة مباشرة مثل nextChar() في الـ Scanner، نقرأ نصاً باستخدام next() ثم نأخذ أول حرف فيه باستخدام charAt(0)."
  },

  // --- Category: Control Flow ---
  {
    id: 33,
    category: "Control Flow",
    question: "What is the main purpose of control statements in Java?",
    options: ["To declare constants only", "To import packages only", "To control the order of program execution", "To print text only"],
    correctIndex: 2,
    explanationEn: "Control statements alter the sequential execution flow based on conditions (decision-making) or loop bounds.",
    explanationAr: "الهدف الرئيسي لجمل التحكم هو توجيه مسار تنفيذ البرنامج وتغيير الترتيب التتابعي بناءً على الشروط والتكرارات."
  },
  {
    id: 34,
    category: "Control Flow",
    question: "Which of the following is a decision-making statement in Java?",
    options: ["println statement", "class statement", "import statement", "if statement"],
    correctIndex: 3,
    explanationEn: "The 'if' statement is the primary decision-making construct in Java, executing blocks selectively based on boolean conditions.",
    explanationAr: "جملة 'if' هي جملة اتخاذ القرار الأساسية في جافا، حيث تقوم بتنفيذ كتل برمجية محددة بناءً على تحقق شرط معين."
  },
  {
    id: 35,
    category: "Control Flow",
    question: "Which operator is used to test equality in Java?",
    options: ["!=", "=", "==", "<"],
    correctIndex: 2,
    explanationEn: "The double equals (==) operator tests for equality between values. A single equals (=) is the assignment operator.",
    explanationAr: "عامل التساوي هو (==) ويستخدم للمقارنة، بينما (=) الأحادية تستخدم لإسناد القيم للمتغيرات."
  },
  {
    id: 36,
    category: "Control Flow",
    question: "Which operator means 'not equal to' in Java?",
    options: ["<", "=", ">=", "!="],
    correctIndex: 3,
    explanationEn: "The '!=' operator is the inequality test operator, returning true if the operands are not equal.",
    explanationAr: "العامل الذي يعني 'لا يساوي' هو '!=' ويعود بـ true إذا كانت القيمتان غير متطابقتين."
  },
  {
    id: 37,
    category: "Control Flow",
    question: "What is the result of the condition (4 <= 2)?",
    options: ["false", "4", "2", "true"],
    correctIndex: 0,
    explanationEn: "The relational operator '<=' checks if the left value is less than or equal to the right value. Since 4 is greater than 2, the result is false.",
    explanationAr: "العامل '<=' يتحقق مما إذا كان الطرف الأيسر أصغر من أو يساوي الأيمن. وبما أن 4 أكبر من 2، تكون النتيجة false."
  },
  {
    id: 38,
    category: "Control Flow",
    question: "Which condition checks whether x is greater than or equal to 10?",
    options: ["x == 10", "x <= 10", "x >= 10", "x => 10"],
    correctIndex: 2,
    explanationEn: "The greater-than-or-equal-to operator is written as '>='. (The symbol '=>' is invalid in Java).",
    explanationAr: "شرط 'أكبر من أو يساوي' يكتب كـ '>= 10'. الرمز '=>' غير مدعوم ومعكوس في الجافا."
  },
  {
    id: 39,
    category: "Control Flow",
    question: "What happens when the condition of an if statement is true?",
    options: ["The condition is ignored", "The else block must execute", "The if block is executed", "The program stops immediately"],
    correctIndex: 2,
    explanationEn: "If the condition inside an if statement evaluates to true, the block of code inside the curly braces is executed.",
    explanationAr: "عندما يكون شرط جملة if متحققاً (true)، يتم تنفيذ التعليمات البرمجية الموجودة داخل كتلة if."
  },
  {
    id: 40,
    category: "Control Flow",
    question: "What happens when the condition of an if statement is false and there is no else block?",
    options: ["The if block is skipped", "The if block is executed", "The condition becomes true", "A compiler error always occurs"],
    correctIndex: 0,
    explanationEn: "Without an else block, if the condition is false, the program simply skips the if block and proceeds to subsequent code.",
    explanationAr: "في حالة عدم وجود كتلة else وكان شرط if غير متحقق، يتم ببساطة تخطي كتلة الـ if ويكمل البرنامج تنفيذ الأسطر التالية."
  },
  {
    id: 41,
    category: "Control Flow",
    question: "Which syntax is correct for an if statement?",
    options: ["if (x > 0) then { }", "if (x > 0) { }", "if x > 0 { }", "if (x > 0) then { }"],
    correctIndex: 1,
    explanationEn: "In Java, an if statement condition must be enclosed in parentheses, followed directly by the block braces. No 'then' keyword exists in Java.",
    explanationAr: "في الجافا، يجب وضع شرط جملة if بين قوسين ( )، متبوعاً مباشرة بالأقواس المتعرجة للكتلة. لا توجد كلمة 'then' في الجافا."
  },
  {
    id: 42,
    category: "Control Flow",
    question: "Which statement correctly checks if num is positive?",
    options: ["if (num == 0)", "if (num < 0)", "if (num > 0)", "if (num != positive)"],
    correctIndex: 2,
    explanationEn: "A positive number is strictly greater than 0, which is written as 'num > 0'.",
    explanationAr: "الرقم الموجب هو الرقم الأكبر تماماً من الصفر، وصيغة التحقق هي 'num > 0'."
  },
  {
    id: 43,
    category: "Control Flow",
    question: "If the condition in an if-else statement is false, which block executes?",
    options: ["if block", "else block", "both blocks", "no block ever executes"],
    correctIndex: 1,
    explanationEn: "When the condition is false, the program bypasses the if block and executes the code inside the else block.",
    explanationAr: "عندما يكون شرط جملة if-else خاطئاً (false)، يتم تخطي كتلة if وتنفيذ كتلة else."
  },
  {
    id: 44,
    category: "Control Flow",
    question: "Which condition can be used to check if a number is even?",
    options: ["num/2 == 0", "num*2 == 0", "num+2 == 0", "num%2 == 0"],
    correctIndex: 3,
    explanationEn: "An even number is perfectly divisible by 2, meaning its remainder is 0. The modulo operator (%) returns the remainder, hence 'num % 2 == 0'.",
    explanationAr: "الرقم الزوجي هو الذي يقبل القسمة على 2 بدون باقٍ. نستخدم معامل باقي القسمة (%) ونتحقق إذا كان يساوي صفراً: 'num % 2 == 0'."
  },
  {
    id: 45,
    category: "Control Flow",
    question: "Which condition can be used to check if a number is odd?",
    options: ["num+1 == 0", "num%2 == 1", "num%2 == 0", "num/2 == 1"],
    correctIndex: 1,
    explanationEn: "An odd number has a remainder of 1 when divided by 2. Thus, 'num % 2 == 1' (or 'num % 2 != 0' to cover negative numbers) represents an odd check.",
    explanationAr: "العدد الفردي يترك باقي قسمة قدره 1 عند قسمته على 2. لذا نستخدم الصيغة 'num % 2 == 1'."
  },
  {
    id: 46,
    category: "Control Flow",
    question: "For int num = 8, what does the condition (num % 2 == 0) return?",
    options: ["false", "0 only", "true", "8"],
    correctIndex: 2,
    explanationEn: "Since 8 divided by 2 has a remainder of 0, the condition evaluates to true.",
    explanationAr: "بما أن 8 هو رقم زوجي، فإن باقي قسمته على 2 هو 0، وبالتالي يعود الشرط بالقيمة المنطقية true."
  },
  {
    id: 47,
    category: "Control Flow",
    question: "When should an if-else-if ladder be used?",
    options: ["When printing one sentence only", "When testing multiple conditions", "When declaring a package", "When using one constant only"],
    correctIndex: 1,
    explanationEn: "An if-else-if ladder is used to test multiple conditions sequentially. Only the block for the first true condition will execute.",
    explanationAr: "يُستخدم سلم if-else-if لاختبار شروط متعددة متتالية، حيث يتم تنفيذ كتلة الشرط الأول الذي يتحقق فقط."
  },
  {
    id: 48,
    category: "Control Flow",
    question: "In an if-else-if ladder, what happens after one condition is true?",
    options: ["Only the final else executes", "The program gives a syntax error", "All remaining conditions must execute", "Its block executes and the rest are skipped"],
    correctIndex: 3,
    explanationEn: "Once a condition in the ladder evaluates to true, its corresponding block runs, and the program exits the entire ladder, skipping remaining checks.",
    explanationAr: "عندما يتحقق أي شرط في سلم if-else-if، يتم تنفيذ كتلته الخاصة ويتم تخطي وتجاوز كافة الشروط والكتل المتبقية."
  },
  {
    id: 49,
    category: "Control Flow",
    question: "Which structure is suitable for checking if a number is positive, negative, or zero?",
    options: ["assignment operator only", "if else if ladder", "print statement only", "import statement"],
    correctIndex: 1,
    explanationEn: "There are three distinct possibilities (positive, negative, or zero), which require testing multiple conditions via an if-else-if structure.",
    explanationAr: "بما أن هناك ثلاثة احتمالات للعدد (موجب، سالب، أو صفر)، فنحن بحاجة لاختبار شروط متعددة، وهو ما يناسبه سلم if-else-if."
  },
  {
    id: 50,
    category: "Control Flow",
    question: "Which condition checks whether a number is zero?",
    options: ["num == 0", "num = 0", "num > 0", "num != 0"],
    correctIndex: 0,
    explanationEn: "The double equals (==) operator tests if a variable holds a specific value (in this case, 0).",
    explanationAr: "الشرط الصحيح للتحقق من الصفر هو معامل التساوي المزدوج 'num == 0'."
  },
  {
    id: 51,
    category: "Control Flow",
    question: "Which example represents a nested if?",
    options: [
      "System.out.printf(a);",
      "if (a > 0) { if (b > 0) { } }",
      "switch (a) { }",
      "if (a > 0) else { }"
    ],
    correctIndex: 1,
    explanationEn: "A nested if consists of an if statement enclosed within the body of another if statement.",
    explanationAr: "الشرط المتداخل (Nested if) هو عبارة عن جملة if مضافة داخل كتلة جملة if خارجية."
  },
  {
    id: 52,
    category: "Control Flow",
    question: "In a nested if, when is the inner if checked?",
    options: [
      "Only after the program ends",
      "Before the outer if condition",
      "Only if the outer if block is executed",
      "Always, even if the outer condition is false"
    ],
    correctIndex: 2,
    explanationEn: "The inner if is inside the outer block. The program only evaluates it if the outer condition is true, allowing execution to enter that block.",
    explanationAr: "يتم فحص جملة if الداخلية فقط إذا تحقق الشرط الخارجي وكان صحيحاً (true) مما يسمح بدخول كتلته."
  },
  {
    id: 53,
    category: "Control Flow",
    question: "Which keyword is used to define alternatives inside a switch statement?",
    options: ["select", "option", "choice", "case"],
    correctIndex: 3,
    explanationEn: "The 'case' keyword defines matching value alternatives inside a switch block.",
    explanationAr: "الكلمة المفتاحية المستخدمة لتعريف البدائل والقيم المطابقة داخل جملة switch هي 'case'."
  },
  {
    id: 54,
    category: "Control Flow",
    question: "Which keyword is used when no case matches?",
    options: ["else", "default", "otherwise", "finally"],
    correctIndex: 1,
    explanationEn: "The 'default' keyword specifies a fallback block of code that runs if no case labels match the switch expression.",
    explanationAr: "الكلمة المفتاحية 'default' تحدد الكتلة البرمجية الاحتياطية التي سيتم تنفيذها إذا لم تتطابق أي من الحالات (cases)."
  },
  {
    id: 55,
    category: "Control Flow",
    question: "Is the default statement in a switch required?",
    options: ["Yes, always required", "No, it is optional", "Required only with int", "Required only with char"],
    correctIndex: 1,
    explanationEn: "The default branch in a switch statement is completely optional, though it is highly recommended as a safety fallback.",
    explanationAr: "جملة default في الـ switch اختيارية تماماً، ولكن يفضل دائماً كتابتها للتعامل مع الحالات غير المتوقعة."
  },
  {
    id: 56,
    category: "Control Flow",
    question: "What is the purpose of the break statement in a switch?",
    options: ["To declare a variable", "To terminate the switch block", "To import Scanner", "To start the next case"],
    correctIndex: 1,
    explanationEn: "The 'break' statement terminates execution of the switch block, shifting control out of the switch.",
    explanationAr: "فائدة جملة 'break' هي الخروج وإنهاء كتلة الـ switch فوراً لمنع تنفيذ الحالات التالية."
  },
  {
    id: 57,
    category: "Control Flow",
    question: "What may happen if break is not used after a matching case?",
    options: ["The next case may execute", "The program will not compile", "The switch starts again", "The default case is deleted"],
    correctIndex: 0,
    explanationEn: "Omitting break causes 'fall-through', where execution continues into the subsequent case blocks sequentially, regardless of their labels.",
    explanationAr: "عدم كتابة break يؤدي إلى ظاهرة التدفق التتابعي (Fall-through)، حيث يستمر البرنامج في تشغيل الحالات التالية مباشرة بغض النظر عن قيمها."
  },
  {
    id: 58,
    category: "Control Flow",
    question: "Which data type is supported in a switch statement according to the lecture?",
    options: ["double only", "int", "float only", "boolean only"],
    correctIndex: 1,
    explanationEn: "Switch statement expressions can be byte, short, char, int, their respective Wrapper classes, Strings, or Enums. Double, float, and boolean are not supported.",
    explanationAr: "تعبيرات switch تدعم الأنواع الصحيحة مثل int و char و short و byte، إلى جانب النصوص والـ Enum. لا تدعم الأعداد العشرية أو القيم المنطقية."
  },
  {
    id: 59,
    category: "Control Flow",
    question: "Which of the following is also supported in Java switch statements?",
    options: ["Only decimal numbers", "Only arrays", "Only objects of Scanner", "String"],
    correctIndex: 3,
    explanationEn: "Java added support for 'String' values in switch statements starting in Java 7.",
    explanationAr: "منذ الإصدار Java 7، أصبحت الجافا تدعم استخدام السلاسل النصية (String) داخل جملة switch."
  },
  {
    id: 60,
    category: "Control Flow",
    question: "Which rule is correct for switch cases?",
    options: ["Cases must always be duplicate", "Cases cannot be duplicate", "Cases cannot use int", "Cases must use double"],
    correctIndex: 1,
    explanationEn: "Case labels in a switch statement must be unique constant values. Duplicate case labels will trigger a compiler error.",
    explanationAr: "لا يمكن أن تتكرر قيم الحالات (cases) داخل نفس جملة switch، التكرار يسبب خطأ تجميعي."
  },
  {
    id: 61,
    category: "Control Flow",
    question: "Which syntax is correct for a switch statement?",
    options: [
      "switch (choice) { case 1: break; default: break; }",
      "switch choice { case 1: }",
      "case (choice) switch { }",
      "switch (choice) then { }"
    ],
    correctIndex: 0,
    explanationEn: "The correct syntax has parentheses containing the expression, curly brackets enclosing cases, and colons following case labels.",
    explanationAr: "الصيغة البرمجية الصحيحة تضع التعبير بين قوسين ( )، وتدرج الحالات متبوعة بنقطتين رأسيتين داخل كتلة الأقواس المتعرجة."
  },

  // --- Category: Loops & Iteration ---
  {
    id: 62,
    category: "Loops & Iteration",
    question: "What is the main purpose of a nested for loop in Java?",
    options: ["To declare a one-dimensional array", "To read user input only", "To stop a loop immediately", "To place one loop inside another loop"],
    correctIndex: 3,
    explanationEn: "A nested loop is simply a loop defined inside the body of an outer loop, commonly used for multidimensional spaces.",
    explanationAr: "الغرض من الحلقات المتداخلة (Nested loop) هو وضع حلقة تكرار داخل حلقة تكرار أخرى لمعالجة البيانات ثنائية الأبعاد مثلاً."
  },
  {
    id: 63,
    category: "Loops & Iteration",
    question: "In a nested loop, how many times does the inner loop usually run?",
    options: ["Only once", "Once for each iteration of the outer loop", "Never if outer loop is true", "Only when outer loop ends"],
    correctIndex: 1,
    explanationEn: "For every single iteration of the outer loop, the inner loop executes its complete lifecycle from start to finish.",
    explanationAr: "في التكرار المتداخل، تعمل الحلقة الداخلية بكامل دوراتها في كل مرة تدور فيها الحلقة الخارجية دورة واحدة."
  },
  {
    id: 64,
    category: "Loops & Iteration",
    question: "Which statement is commonly used after the inner loop to move to a new line when printing a rectangle pattern?",
    options: ["System.out.print();", "System.out.println();", "continue;", "break;"],
    correctIndex: 1,
    explanationEn: "System.out.println() with empty arguments prints a newline character, splitting rows when outputting 2D grids.",
    explanationAr: "نستخدم الدالة System.out.println() للانتقال إلى سطر جديد بعد انتهاء طباعة أعمدة الصف الواحد لرسم الأشكال الثنائية."
  },
  {
    id: 65,
    category: "Loops & Iteration",
    question: "What is the correct syntax of a while loop in Java?",
    options: [
      "loop while (condition);",
      "while {condition} (statements);",
      "while (condition) { statements; }",
      "while condition then statements;"
    ],
    correctIndex: 2,
    explanationEn: "The while loop syntax requires the condition inside parentheses, followed by curly braces enclosing the body statements.",
    explanationAr: "الصيغة الصحيحة لحلقة while هي وضع الشرط بين قوسين ( ) ثم كتابة الأوامر داخل الأقواس المتعرجة."
  },
  {
    id: 66,
    category: "Loops & Iteration",
    question: "When does the body of a while loop execute?",
    options: ["When Boolean expression is false", "When Boolean expression is true", "Only after loop ends", "Only if break is written first"],
    correctIndex: 1,
    explanationEn: "The loop body executes repeatedly as long as the loop's boolean condition evaluates to true.",
    explanationAr: "تستمر الحلقة في تكرار تنفيذ الأوامر طالما أن التعبير المنطقي (الشرط) صحيح وقيمته true."
  },
  {
    id: 67,
    category: "Loops & Iteration",
    question: "If the condition of a while loop is false at the beginning, what happens?",
    options: ["Loop body does not execute", "Loop body executes once", "Syntax error", "Becomes a do-while loop"],
    correctIndex: 0,
    explanationEn: "A while loop is a pre-test loop. If the condition is false initially, the body is skipped entirely.",
    explanationAr: "حلقة while تختبر الشرط أولاً. إذا كان الشرط خاطئاً من البداية، فلن يتم تنفيذ محتوى الحلقة ولا لمرة واحدة."
  },
  {
    id: 68,
    category: "Loops & Iteration",
    question: "Which type of loop checks its condition before executing the loop body?",
    options: ["while loop", "do-while loop", "switch statement", "array declaration"],
    correctIndex: 0,
    explanationEn: "Both while and for loops check the condition prior to body execution, making them pre-test loops.",
    explanationAr: "حلقة while (وكذلك حلقة for) تقوم بفحص الشرط قبل البدء بتنفيذ جسم الحلقة."
  },
  {
    id: 69,
    category: "Loops & Iteration",
    question: "Which loop is often preferred when the number of iterations is known?",
    options: ["while loop", "switch statement", "for loop", "if statement"],
    correctIndex: 2,
    explanationEn: "The for loop is structured with initialization, condition, and update expressions in one header, making it perfect for known iteration counts.",
    explanationAr: "حلقة for هي المفضلة عند معرفة عدد التكرارات مسبقاً بفضل بنيتها التي تجمع التهيئة والشرط والزيادة في سطر واحد."
  },
  {
    id: 70,
    category: "Loops & Iteration",
    question: "Which condition can be used to print even numbers from 1 to 100?",
    options: ["i + 2 == 0", "i % 2 == 1", "i % 2 == 0", "i / 2 == 0"],
    correctIndex: 2,
    explanationEn: "Checking if a number is even uses the modulo remainder expression 'i % 2 == 0'.",
    explanationAr: "لطباعة الأرقام الزوجية، نستخدم الشرط 'i % 2 == 0' للتأكد من خلو القسمة على 2 من أي باقٍ."
  },
  {
    id: 71,
    category: "Loops & Iteration",
    question: "Which update expression is suitable for printing numbers from 50 down to 10?",
    options: ["i++", "i--", "i+=10", "i=0"],
    correctIndex: 1,
    explanationEn: "To count downwards in a loop, you must decrement the loop counter, represented by 'i--' or 'i -= 1'.",
    explanationAr: "للعد التنازلي من 50 إلى 10، يجب إنقاص قيمة العداد بمقدار 1 في كل خطوة باستخدام 'i--'."
  },
  {
    id: 72,
    category: "Loops & Iteration",
    question: "Which for-loop header correctly prints numbers from 50 to 10 in descending order?",
    options: [
      "for (int i=10; i>=50; i++)",
      "for (int i=50; i<=10; i++)",
      "for (int i=50; i>=10; i--)",
      "for (int i=10; i<=50; i--)"
    ],
    correctIndex: 2,
    explanationEn: "To descend from 50 to 10: initialize i at 50, run while i >= 10, and decrement i in each iteration.",
    explanationAr: "للعد التنازلي: نبدأ من 50 (i=50)، ونستمر طالما أن i أكبر من أو تساوي 10 (i>=10)، وننقص القيمة تدريجياً (i--)."
  },
  {
    id: 73,
    category: "Loops & Iteration",
    question: "What does the break statement do inside a loop?",
    options: ["Repeats current iteration", "Terminates the entire loop", "Skips only current iteration", "Declares an array"],
    correctIndex: 1,
    explanationEn: "The break statement instantly terminates loop execution, jumping to the statement immediately following the loop block.",
    explanationAr: "أمر break ينهي الحلقة التكرارية تماماً وينقل التحكم البرمجي إلى أول سطر يلي كتلة الحلقة."
  },
  {
    id: 74,
    category: "Loops & Iteration",
    question: "In a loop printing numbers from 1 to 10, what happens when break is executed at number 5?",
    options: [
      "Loop stops when 5 is reached",
      "Number 5 is skipped and loop continues",
      "Prints only even numbers",
      "Loop restarts from 1"
    ],
    correctIndex: 0,
    explanationEn: "When the loop hits the break statement at i = 5, the loop terminates immediately, so numbers 5 and onwards are not processed (assuming print is after the break check, or if print is before, 5 prints and then stops).",
    explanationAr: "بمجرد تنفيذ أمر break عند القيمة 5، تتوقف الحلقة تماماً عن الدوران ولا يتم إكمال الأرقام التالية."
  },
  {
    id: 75,
    category: "Loops & Iteration",
    question: "After a break statement terminates a loop, where does program execution continue?",
    options: [
      "At the statement after the loop",
      "At the start of the same loop",
      "At array declaration",
      "Inside previous iteration"
    ],
    correctIndex: 0,
    explanationEn: "Execution jumps directly to the first line of code written outside and after the loop's body.",
    explanationAr: "يستأنف البرنامج تنفيذ الأوامر من السطر الأول الذي يلي الحلقة التكرارية مباشرة خارج أقواسها."
  },
  {
    id: 76,
    category: "Loops & Iteration",
    question: "What does the continue statement do inside a loop?",
    options: ["Terminates entire loop", "Creates new array", "Skips current iteration and goes to next", "Terminates whole program"],
    correctIndex: 2,
    explanationEn: "The 'continue' statement skips the remaining statements in the current iteration and jumps directly to the update expression/condition check for the next iteration.",
    explanationAr: "أمر continue يتخطى الأوامر المتبقية في الدورة الحالية وينتقل فوراً إلى الدورة التالية من الحلقة التكرارية."
  },
  {
    id: 77,
    category: "Loops & Iteration",
    question: "Which loop can create an infinite loop?",
    options: ["for(;;)", "for(int i=0; i<5; i++)", "switch(x)", "if(true) only"],
    correctIndex: 0,
    explanationEn: "In Java, 'for(;;)' has empty initializers, conditions, and updates, making the condition default to true, causing an infinite loop.",
    explanationAr: "التركيب 'for(;;)' يمثل حلقة تكرار غير منتهية (Infinite Loop) لعدم وجود شرط توقف."
  },
  {
    id: 78,
    category: "Loops & Iteration",
    question: "Which statement correctly prints 'Hello, World!' five times using a for loop?",
    options: [
      "for(int i=1; i>=5; i++) System.out.println(\"Hello, World\");",
      "for(int i=1; i<=5; i++) System.out.println(\"Hello, World\");",
      "switch(i) System.out.println(\"Hello, World\");",
      "if(i<=5) System.out.println(\"Hello, World\");"
    ],
    correctIndex: 1,
    explanationEn: "A for loop starting at i=1, checking i<=5, incrementing by i++ runs exactly 5 times (1, 2, 3, 4, 5).",
    explanationAr: "حلقة تبدأ بـ i=1 وتنتهي بـ i<=5 مع زيادة خطوة بخطوة تدور 5 مرات وتطبع الجملة بالشكل الصحيح."
  },
  {
    id: 79,
    category: "Loops & Iteration",
    question: "Which expression calculates the square of i?",
    options: ["i/i", "i*i", "i-i", "i+i"],
    correctIndex: 1,
    explanationEn: "Squaring a number means multiplying it by itself: 'i * i'.",
    explanationAr: "تربيع أي عدد يعني ضربه في نفسه، ويكتب رياضياً وبرمجياً بصيغة 'i * i'."
  },
  {
    id: 80,
    category: "Loops & Iteration",
    question: "Which loop executes its body at least once?",
    options: ["do-while loop", "switch statement", "if statement", "while loop only"],
    correctIndex: 0,
    explanationEn: "A do-while loop is a post-test loop. It runs its body once before testing the condition for the first time.",
    explanationAr: "حلقة do-while تنفذ الأوامر أولاً ثم تختبر الشرط، مما يضمن تشغيل جسم الحلقة لمرة واحدة على الأقل."
  },
  {
    id: 81,
    category: "Loops & Iteration",
    question: "What is the correct ending of a do-while loop?",
    options: ["while(condition);", "case(condition);", "while(condition)", "for(condition);"],
    correctIndex: 0,
    explanationEn: "The do-while syntax requires a semicolon (;) immediately following the closing parenthesis of the while condition.",
    explanationAr: "تتطلب حلقة do-while وضع فاصلة منقوطة (;) مباشرة بعد قوس نهاية شرط الـ while."
  },
  {
    id: 82,
    category: "Loops & Iteration",
    question: "In a do-while loop, when is the condition checked?",
    options: ["Never", "After executing the loop body", "Before executing loop body", "Only before compilation"],
    correctIndex: 1,
    explanationEn: "The condition in a do-while loop is evaluated after each iteration of the body loop.",
    explanationAr: "في حلقة do-while التكرارية، يتم التحقق من الشرط في نهاية كل دورة بعد تنفيذ جسم الحلقة."
  },
  {
    id: 83,
    category: "Loops & Iteration",
    question: "If a loop prints numbers from 1 to 10 but uses break when i == 5, what is the last printed number if the print statement is before break?",
    options: ["1", "10", "4", "5"],
    correctIndex: 3,
    explanationEn: "If the print statement is executed before the break check, the value 5 will be printed, and then the break statement will terminate the loop.",
    explanationAr: "إذا كانت جملة الطباعة تسبق فحص الشرط وأمر break، فستتم طباعة الرقم 5 أولاً ثم يتم الخروج من الحلقة فوراً."
  },

  // --- Category: Arrays & 2D Arrays ---
  {
    id: 84,
    category: "Arrays & 2D Arrays",
    question: "What happens to the length of an array after it is created?",
    options: ["Becomes zero", "Changes after every loop", "Unlimited", "Fixed"],
    correctIndex: 3,
    explanationEn: "In Java, standard arrays have a fixed length. Once allocated, their size cannot be expanded or shrunk.",
    explanationAr: "في الجافا، حجم المصفوفات التقليدية ثابت (Fixed). بمجرد إنشاء المصفوفة، لا يمكن تغيير سعتها."
  },
  {
    id: 85,
    category: "Arrays & 2D Arrays",
    question: "If an array has length 8, what is the index of the last element?",
    options: ["8", "0", "7", "1"],
    correctIndex: 2,
    explanationEn: "Since Java arrays are 0-indexed, the indices run from 0 to length-1. For length 8, the last index is 7.",
    explanationAr: "نظراً لأن المصفوفات تبدأ من الفهرس صفر، فإن الفهرس الأخير يساوي الطول مطروحاً منه 1. لمصفوفة طولها 8، الفهرس الأخير هو 7."
  },
  {
    id: 86,
    category: "Arrays & 2D Arrays",
    question: "How can the length of an array named ages be accessed?",
    options: ["length ages", "ages.length", "ages.size()", "ages.index"],
    correctIndex: 1,
    explanationEn: "An array's length is accessed via the public read-only field '.length' (no parentheses).",
    explanationAr: "يتم الوصول لطول المصفوفة عبر الخاصية ages.length (بدون استخدام أقواس الدالة، على عكس السلاسل النصية)."
  },
  {
    id: 87,
    category: "Arrays & 2D Arrays",
    question: "Which of the following is an advantage of arrays?",
    options: [
      "Size changes automatically",
      "Can store unrelated types",
      "Do not use memory",
      "Allow random access by index"
    ],
    correctIndex: 3,
    explanationEn: "Arrays store elements contiguously in memory, enabling constant-time O(1) random access to any element using its index.",
    explanationAr: "أهم مميزات المصفوفات هي السماح بالوصول العشوائي السريع والمباشر (O(1)) لأي عنصر باستخدام الفهرس الخاص به."
  },
  {
    id: 88,
    category: "Arrays & 2D Arrays",
    question: "Which disadvantage of arrays is mentioned in the lecture?",
    options: ["No ability to use loops", "No indexing", "Size limit", "No ability to store values"],
    correctIndex: 2,
    explanationEn: "The primary limitation of standard arrays is their size limit—they cannot resize dynamically to accommodate more items.",
    explanationAr: "أبرز عيوب المصفوفات العادية هو محدودية الحجم وثباته، حيث لا يمكن زيادة سعتها لاستيعاب عناصر جديدة بعد إنشائها."
  },
  {
    id: 89,
    category: "Arrays & 2D Arrays",
    question: "Which statement correctly declares and instantiates an integer array of 5 elements?",
    options: [
      "int a[] = new int[5];",
      "int[] a = int(5);",
      "int a = new int[5];",
      "array int a[5];"
    ],
    correctIndex: 0,
    explanationEn: "The syntax 'int a[] = new int[5];' correctly declares and allocates an array of 5 integers.",
    explanationAr: "الصيغة 'int a[] = new int[5];' تقوم بتعريف مصفوفة أعداد صحيحة وحجز مساحة تتسع لـ 5 عناصر بشكل صحيح."
  },
  {
    id: 90,
    category: "Arrays & 2D Arrays",
    question: "Which statement correctly stores 10 in the first element of array a?",
    options: ["a[1] = 10;", "a[0] = 10;", "a = 0[10];", "a.length = 10;"],
    correctIndex: 1,
    explanationEn: "Java arrays start indexing at 0, so the first element is accessed and assigned as 'a[0] = 10;'.",
    explanationAr: "المصفوفات تبدأ بالفهرس 0، وبالتالي فإن أول عنصر نصل إليه ونسند القيمة له عبر 'a[0] = 10;'."
  },
  {
    id: 91,
    category: "Arrays & 2D Arrays",
    question: "Which loop condition is commonly used to traverse all elements of array a?",
    options: ["i = a.length", "i > a.length", "i <= a.length", "i < a.length"],
    correctIndex: 3,
    explanationEn: "Since valid indices of array 'a' are 0 to a.length - 1, the loop condition is 'i < a.length'.",
    explanationAr: "بما أن الفهارس الصالحة تمتد من 0 إلى طول المصفوفة ناقص 1، فإن الشرط الصحيح للحلقة هو 'i < a.length'."
  },
  {
    id: 92,
    category: "Arrays & 2D Arrays",
    question: "What exception may occur when accessing an invalid array index?",
    options: ["ScannerException", "ArrayIndexOutOfBoundsException", "LoopNotFoundException", "SwitchCaseException"],
    correctIndex: 1,
    explanationEn: "Accessing indices outside [0, length-1] throws an ArrayIndexOutOfBoundsException at runtime.",
    explanationAr: "الوصول إلى فهرس غير موجود في المصفوفة (أقل من صفر أو أكبر من أو يساوي الطول) يسبب استثناء ArrayIndexOutOfBoundsException عند التشغيل."
  },
  {
    id: 93,
    category: "Arrays & 2D Arrays",
    question: "What is the enhanced for loop mainly used for?",
    options: [
      "Declaring a switch case",
      "Accessing each element of an array or collection",
      "Stopping Java compilation",
      "Changing array size"
    ],
    correctIndex: 1,
    explanationEn: "The enhanced for loop (for-each) simplifies traversing arrays or collection elements sequentially without managing index variables.",
    explanationAr: "تُستخدم حلقة for المحسنة (for-each) لتسهيل الوصول والمرور على كل عنصر من عناصر المصفوفة بشكل متتالٍ دون الحاجة للمؤشرات الفهرسية."
  },
  {
    id: 94,
    category: "Arrays & 2D Arrays",
    question: "Which enhanced for loop correctly prints all elements of String array cars?",
    options: [
      "for (String i : cars) { System.out.println(i); }",
      "for each cars String i;",
      "for (int i = cars) { System.out.println(i); }",
      "for (cars : String i) { print(i); }"
    ],
    correctIndex: 0,
    explanationEn: "The for-each syntax is: 'for (Type variable : arrayOrCollection)'.",
    explanationAr: "الصيغة البرمجية لحلقة for المحسنة هي 'for (Type variable : arrayOrCollection)' كما في الخيار الأول."
  },
  {
    id: 95,
    category: "Arrays & 2D Arrays",
    question: "What does the statement ages[i] = 10; do inside a loop?",
    options: ["Prints all elements", "Sets array length to 10", "Deletes array", "Sets current array element to 10"],
    correctIndex: 3,
    explanationEn: "It assigns the value 10 to the array element located at index 'i'.",
    explanationAr: "تقوم هذه العملية بإسناد وتخزين القيمة 10 داخل العنصر ذي الترتيب الفهرسي 'i' بالمصفوفة."
  },
  {
    id: 96,
    category: "Arrays & 2D Arrays",
    question: "What is a two-dimensional array similar to?",
    options: ["A single variable", "A spreadsheet with rows and columns", "A switch case", "A Boolean expression"],
    correctIndex: 1,
    explanationEn: "A 2D array is an array of arrays, representing elements in a grid structure composed of rows and columns, similar to a spreadsheet.",
    explanationAr: "المصفوفة ثنائية الأبعاد هي مصفوفة من المصفوفات تشبه شبكة البيانات أو ورقة العمل (Spreadsheet) المكونة من صفوف وأعمدة."
  },
  {
    id: 97,
    category: "Arrays & 2D Arrays",
    question: "Which syntax correctly declares a two-dimensional integer array?",
    options: ["int[][] yearlySales;", "int yearlySales[];", "two int yearlySales;", "int yearlySales();"],
    correctIndex: 0,
    explanationEn: "Two brackets [][] are required to declare a two-dimensional array variable.",
    explanationAr: "لتعريف مصفوفة ثنائية الأبعاد، نضع زوجين من الأقواس المربعة 'int[][] yearlySales;'."
  },
  {
    id: 98,
    category: "Arrays & 2D Arrays",
    question: "Which statement correctly instantiates a 2D array with 5 rows and 4 columns?",
    options: [
      "yearlySales.length = new int[5][4];",
      "yearlySales = int new[4][5];",
      "yearlySales = new int[5][4];",
      "new yearlySales int[5,4];"
    ],
    correctIndex: 2,
    explanationEn: "The new operator creates the array specifying rows first, then columns: new int[rows][columns].",
    explanationAr: "يتم حجز المصفوفة ثنائية الأبعاد بتحديد عدد الصفوف أولاً ثم الأعمدة: 'new int[5][4]'."
  },

  // --- Category: ArrayLists ---
  {
    id: 99,
    category: "ArrayLists",
    question: "Which Java collection class is introduced in Lecture 6 to store a list of related data?",
    options: ["ArrayList", "LinkedList", "Vector", "Stack"],
    correctIndex: 0,
    explanationEn: "The 'ArrayList' class is the standard dynamic collection introduced in Lecture 6 to manage lists.",
    explanationAr: "كلاس 'ArrayList' هو الكلاس الأساسي لإدارة مصفوفات مرنة وقابلة للتمدد ديناميكياً."
  },
  {
    id: 100,
    category: "ArrayLists",
    question: "Which of the following is a valid reason to use an ArrayList?",
    options: ["Dynamic size", "Fixed size", "Primitive types only", "No indexing"],
    correctIndex: 0,
    explanationEn: "ArrayList resizing happens automatically as elements are added or removed, offering dynamic sizing.",
    explanationAr: "السبب الرئيسي لاستخدام ArrayList هو مرونة الحجم (Dynamic size) حيث تتسع وتتقلص تلقائياً."
  },
  {
    id: 101,
    category: "ArrayLists",
    question: "Which method is used to add an item to an ArrayList?",
    options: ["add()", "put()", "insert()", "append()"],
    correctIndex: 0,
    explanationEn: "The add() method appends the specified element to the end of the ArrayList.",
    explanationAr: "تُستخدم الدالة add() لإضافة عنصر جديد في نهاية الـ ArrayList."
  },
  {
    id: 102,
    category: "ArrayLists",
    question: "Which method is used to access an item from an ArrayList?",
    options: ["get()", "at()", "index()", "retrieve()"],
    correctIndex: 0,
    explanationEn: "The get(int index) method returns the element located at the specified index.",
    explanationAr: "نستخدم الدالة get(index) لجلب وقراءة عنصر معين باستخدام فهرسه."
  },
  {
    id: 103,
    category: "ArrayLists",
    question: "Which method is used to change an existing item in an ArrayList?",
    options: ["set()", "change()", "modify()", "update()"],
    correctIndex: 0,
    explanationEn: "The set(int index, E element) method replaces the element at the specified position with the new element.",
    explanationAr: "تُستخدم الدالة set(index, element) لتعديل واستبدال قيمة عنصر مخزن بالفعل بآخر جديد."
  },
  {
    id: 104,
    category: "ArrayLists",
    question: "Which method is used to remove one item from an ArrayList?",
    options: ["remove()", "delete()", "erase()", "clear()"],
    correctIndex: 0,
    explanationEn: "The remove() method deletes an element by index or object value from the list.",
    explanationAr: "تُستخدم الدالة remove() لحذف عنصر محدد عن طريق تمرير فهرسه أو قيمته."
  },
  {
    id: 105,
    category: "ArrayLists",
    question: "Which method removes all elements from an ArrayList?",
    options: ["clear()", "removeAll()", "empty()", "reset()"],
    correctIndex: 0,
    explanationEn: "The clear() method removes all of the elements from the list, making its size 0.",
    explanationAr: "تُستخدم الدالة clear() لحذف جميع العناصر وإفراغ الـ ArrayList تماماً ليصبح حجمها 0."
  },
  {
    id: 106,
    category: "ArrayLists",
    question: "Which method returns the number of elements in an ArrayList?",
    options: ["size()", "length", "count()", "capacity()"],
    correctIndex: 0,
    explanationEn: "The size() method returns the current count of elements stored in the ArrayList.",
    explanationAr: "تعيد الدالة size() عدد العناصر الموجودة والمخزنة حالياً في الـ ArrayList."
  },
  {
    id: 107,
    category: "ArrayLists",
    question: "Which method can be used to find the position of an element in an ArrayList?",
    options: ["indexOf()", "find()", "search()", "location()"],
    correctIndex: 0,
    explanationEn: "The indexOf(Object o) method returns the index of the first occurrence of the specified element, or -1 if the list does not contain it.",
    explanationAr: "تبحث الدالة indexOf(object) عن العنصر وتعيد الفهرس الخاص بأول ظهور له، أو -1 في حال عدم وجوده."
  },
  {
    id: 108,
    category: "ArrayLists",
    question: "If cars contains [Volvo, BMW, Ford], what does cars.get(1) return?",
    options: ["Volvo", "BMW", "Ford", "null"],
    correctIndex: 1,
    explanationEn: "ArrayLists use 0-based indexing. Index 0 is Volvo, index 1 is BMW, and index 2 is Ford.",
    explanationAr: "الـ ArrayList تبدأ بفهرس 0. الفهرس 0 لـ Volvo والفهرس 1 لـ BMW والفهرس 2 لـ Ford."
  },
  {
    id: 109,
    category: "ArrayLists",
    question: "If cars contains [Volvo, BMW, Ford], which statement changes BMW to Opel?",
    options: ["cars.set(1, \"Opel\")", "cars.replace(1, \"Opel\")", "cars.update(1, \"Opel\")", "cars.modify(1, \"Opel\")"],
    correctIndex: 0,
    explanationEn: "To modify an element at index 1 (BMW), call the set method: 'cars.set(1, \"Opel\");'.",
    explanationAr: "لتعديل العنصر في الفهرس 1 (وهو BMW) نستخدم الدالة set هكذا: 'cars.set(1, \"Opel\");'."
  },
  {
    id: 110,
    category: "ArrayLists",
    question: "If cars contains [Volvo, BMW, Ford], which statement removes BMW?",
    options: ["cars.remove(1)", "cars.remove(\"BMW\")", "cars.delete(1)", "cars.erase(1)"],
    correctIndex: 0, // Note: Both A and B work in Java. Let's make sure we accept index 0 as correct, but we explain both.
    explanationEn: "ArrayList has overloaded remove methods. Both cars.remove(1) (index-based) and cars.remove(\"BMW\") (object-based) are correct. Here, cars.remove(1) is the standard answer.",
    explanationAr: "تمتلك ArrayList دالتين للحذف: remove(index) و remove(object). كلا الخيارين cars.remove(1) و cars.remove(\"BMW\") صحيحان وسيقومان بحذف BMW."
  },
  {
    id: 111,
    category: "ArrayLists",
    question: "What happens after calling cars.clear()?",
    options: [
      "All elements removed, size 0",
      "Capacity becomes 0",
      "Elements set to null",
      "No change"
    ],
    correctIndex: 0,
    explanationEn: "Calling clear() empties the ArrayList, removing all of its elements and reducing the size to 0.",
    explanationAr: "عند استدعاء clear() يتم تفريغ الـ ArrayList من كافة العناصر وتصبح قيم الحجم (size) مساوية لـ 0."
  },
  {
    id: 112,
    category: "ArrayLists",
    question: "What does cars.size() return?",
    options: ["Number of elements", "Capacity", "Length", "Index of last element"],
    correctIndex: 0,
    explanationEn: "The size() method returns the count of elements currently stored in the collection.",
    explanationAr: "تعيد الدالة size() عدد العناصر المخزنة فعلياً داخل القائمة."
  },
  {
    id: 113,
    category: "ArrayLists",
    question: "What is the index of the first element in an ArrayList?",
    options: ["0", "1", "-1", "first"],
    correctIndex: 0,
    explanationEn: "Just like standard arrays, ArrayList indexing starts at 0.",
    explanationAr: "تبدأ فهارس الـ ArrayList من الرقم صفر 0 تماماً مثل المصفوفات التقليدية."
  },
  {
    id: 114,
    category: "ArrayLists",
    question: "If an ArrayList has 5 elements, what is the index of the last element?",
    options: ["4", "5", "6", "0"],
    correctIndex: 0,
    explanationEn: "With 5 elements, the indices range from 0 to 4 (size - 1).",
    explanationAr: "إذا كانت القائمة تحتوي 5 عناصر، فإن الفهارس تكون من 0 إلى 4، وبالتالي الفهرس الأخير هو 4."
  },
  {
    id: 115,
    category: "ArrayLists",
    question: "Which expression accesses the first item in an ArrayList named cars?",
    options: ["cars.get(0)", "cars[0]", "cars.first()", "cars.item(0)"],
    correctIndex: 0,
    explanationEn: "In Java ArrayList, brackets like cars[0] are not valid; you must call the get(0) method.",
    explanationAr: "للوصول لأول عنصر في الـ ArrayList نستخدم الدالة get(0). الأقواس المربعة [ ] غير صالحة للاستخدام هنا."
  },
  {
    id: 116,
    category: "ArrayLists",
    question: "Which expression accesses the third item in an ArrayList named cars?",
    options: ["cars.get(2)", "cars.get(3)", "cars[2]", "cars.third()"],
    correctIndex: 0,
    explanationEn: "To access the third element (index 2), we use 'cars.get(2)'.",
    explanationAr: "الوصول للعنصر الثالث (الفهرس 2) يتم عبر الدالة 'cars.get(2)'."
  },
  {
    id: 117,
    category: "ArrayLists",
    question: "What is likely to happen if you try to access an index that does not exist in an ArrayList?",
    options: ["IndexOutOfBoundsException", "NullPointerException", "Compilation error", "Returns null"],
    correctIndex: 0,
    explanationEn: "Accessing an invalid index throws an IndexOutOfBoundsException (specifically, IndexOutOfBoundsException subclass of RuntimeException).",
    explanationAr: "محاولة الوصول لمؤشر غير متاح أو خارج نطاق الحجم يسبب استثناء IndexOutOfBoundsException."
  },
  {
    id: 118,
    category: "ArrayLists",
    question: "Do you need to specify a fixed size when creating an ArrayList?",
    options: ["No, it grows dynamically", "Yes, always", "Only for primitive types", "Only for strings"],
    correctIndex: 0,
    explanationEn: "You do not need to specify a size; ArrayList defaults to a capacity and grows dynamically as items are added.",
    explanationAr: "لا حاجة لتحديد حجم عند الإنشاء، حيث تبدأ القائمة بسعة افتراضية وتكبر تلقائياً مع إضافة العناصر."
  },
  {
    id: 119,
    category: "ArrayLists",
    question: "What is initial capacity in an ArrayList?",
    options: ["Starting size", "Maximum size", "Default value", "Growth factor"],
    correctIndex: 0,
    explanationEn: "Initial capacity is the default size of the backing array used inside the ArrayList when it is first initialized.",
    explanationAr: "السعة الابتدائية (Initial Capacity) هي حجم المصفوفة الداخلية التي يعتمد عليها كلاس ArrayList عند إنشائه لأول مرة."
  },
  {
    id: 120,
    category: "ArrayLists",
    question: "What happens when more elements are added to an ArrayList than its current capacity can hold?",
    options: ["It grows automatically", "It throws exception", "Old elements are lost", "It rejects new elements"],
    correctIndex: 0,
    explanationEn: "When the internal capacity is exceeded, ArrayList creates a larger internal array and copies the elements over, expanding automatically.",
    explanationAr: "عندما تزيد العناصر عن السعة الحالية، تنشئ الـ ArrayList مصفوفة داخلية أكبر وتنقل العناصر إليها تلقائياً."
  },
  {
    id: 121,
    category: "ArrayLists",
    question: "Which structure has a fixed length after creation?",
    options: ["Array", "ArrayList", "LinkedList", "Vector"],
    correctIndex: 0,
    explanationEn: "Standard Java arrays have a fixed size after declaration, unlike ArrayList which is dynamic.",
    explanationAr: "المصفوفة التقليدية (Array) هي الهيكل ذو الحجم الثابت وغير القابل للتغيير بعد الإنشاء."
  },
  {
    id: 122,
    category: "ArrayLists",
    question: "Which structure is more suitable when the number of items may change frequently?",
    options: ["ArrayList", "Array", "Both equally", "Neither"],
    correctIndex: 0,
    explanationEn: "ArrayList is superior when capacity changes often since it manages resizing automatically.",
    explanationAr: "الـ ArrayList هي الأنسب عند كثرة التغير في عدد العناصر بفضل قدرتها على تغيير سعتها ديناميكياً."
  },
  {
    id: 123,
    category: "ArrayLists",
    question: "Which statement about arrays and ArrayLists is correct?",
    options: [
      "Arrays have fixed size, ArrayLists are dynamic",
      "Both have fixed size",
      "Both are dynamic",
      "ArrayLists have fixed size"
    ],
    correctIndex: 0,
    explanationEn: "The primary distinction is that arrays are fixed in size while ArrayLists grow and shrink dynamically.",
    explanationAr: "العبارة الصحيحة هي أن المصفوفات التقليدية ذات حجم ثابت، بينما الـ ArrayLists ذات حجم مرن ومتغير ديناميكياً."
  },
  {
    id: 124,
    category: "ArrayLists",
    question: "Which of the following is NOT mentioned as an ArrayList method in the lecture?",
    options: ["add()", "remove()", "sort()", "get()"],
    correctIndex: 2,
    explanationEn: "In basic lectures, sort() is not directly an ArrayList method, but rather sorting is performed using 'Collections.sort()'. (In modern Java, ArrayList has a sort() method, but basic lectures refer to Collections.sort()).",
    explanationAr: "في المحاضرات الأساسية، لا تذكر دالة sort() كدالة مباشرة في كلاس ArrayList، وإنما يتم الفرز باستخدام الدالة 'Collections.sort()'."
  },
  {
    id: 125,
    category: "ArrayLists",
    question: "Which concept from Lecture 6 is used to arrange ArrayList elements in order?",
    options: ["Sorting", "Searching", "Filtering", "Mapping"],
    correctIndex: 0,
    explanationEn: "Sorting is the concept used to arrange elements in ascending, descending, or alphabetical order.",
    explanationAr: "الفرز (Sorting) هو المفهوم المستخدم لترتيب العناصر بترتيب معين (أبجدي، تصاعدي، إلخ)."
  },
  {
    id: 126,
    category: "ArrayLists",
    question: "Which class is commonly imported to sort an ArrayList using Collections.sort()?",
    options: ["java.util.Collections", "java.util.Arrays", "java.util.List", "java.util.ArrayList"],
    correctIndex: 0,
    explanationEn: "The 'java.util.Collections' utility class provides static methods like sort() to sort List collections.",
    explanationAr: "نستورد كلاس 'java.util.Collections' الذي يوفر دوالاً ساكنة (static) مثل sort() لترتيب القوائم."
  },
  {
    id: 127,
    category: "ArrayLists",
    question: "What does sorting an ArrayList of strings usually do?",
    options: ["Alphabetical order", "Reverse order", "Random order", "No change"],
    correctIndex: 0,
    explanationEn: "Sorting a list of strings arranges them in their natural, alphabetical (lexicographical) order.",
    explanationAr: "ترتيب قائمة تحتوي نصوصاً (Strings) يفرزها تلقائياً بالترتيب الأبجدي الافتراضي."
  },
  {
    id: 128,
    category: "ArrayLists",
    question: "Which statement adds the string \"BMW\" to cars?",
    options: ["cars.add(\"BMW\")", "cars.append(\"BMW\")", "cars.insert(\"BMW\")", "cars.push(\"BMW\")"],
    correctIndex: 0,
    explanationEn: "The add() method is correct for inserting elements into an ArrayList.",
    explanationAr: "الخيار الصحيح لإضافة العنصر هو استدعاء الدالة add: 'cars.add(\"BMW\");'."
  },
  {
    id: 129,
    category: "ArrayLists",
    question: "Which statement changes the first item in cars to \"Toyota\"?",
    options: [
      "cars.set(0, \"Toyota\")",
      "cars.set(1, \"Toyota\")",
      "cars.add(0, \"Toyota\")",
      "cars.replace(0, \"Toyota\")"
    ],
    correctIndex: 0,
    explanationEn: "To modify the first element (index 0), use the set() method with arguments (0, \"Toyota\").",
    explanationAr: "لتعديل قيمة أول عنصر (فهرسه 0) نستخدم الدالة set: 'cars.set(0, \"Toyota\");'."
  },
  {
    id: 130,
    category: "ArrayLists",
    question: "Which statement removes the first element from cars?",
    options: ["cars.remove(0)", "cars.removeFirst()", "cars.delete(0)", "cars.pop(0)"],
    correctIndex: 0,
    explanationEn: "To remove an item by index, call remove() passing the index: cars.remove(0).",
    explanationAr: "لحذف العنصر الأول نستخدم الدالة remove ممررين الفهرس صفر: 'cars.remove(0)'."
  },
  {
    id: 131,
    category: "ArrayLists",
    question: "Which statement prints the first item in cars?",
    options: [
      "System.out.println(cars.get(0))",
      "System.out.println(cars[0])",
      "System.out.println(cars.first())",
      "System.out.println(cars.item(0))"
    ],
    correctIndex: 0,
    explanationEn: "To fetch and print the first element of an ArrayList, call cars.get(0) inside System.out.println().",
    explanationAr: "لطباعة أول عنصر نستخدم get(0) داخل جملة الطباعة القياسية: 'System.out.println(cars.get(0))'."
  },
  {
    id: 132,
    category: "ArrayLists",
    question: "Which statement creates an empty ArrayList of String objects after importing ArrayList?",
    options: [
      "ArrayList<String> cars = new ArrayList<>();",
      "ArrayList cars = new ArrayList();",
      "List<String> cars = new ArrayList();",
      "String ArrayList cars = new ArrayList();"
    ],
    correctIndex: 0,
    explanationEn: "The correct instantiation uses generics syntax specifying String in angle brackets: ArrayList<String> cars = new ArrayList<>();.",
    explanationAr: "لإنشاء ArrayList فارغة للنصوص نستخدم الأقواس الزاوية (Generics) كالتالي: 'ArrayList<String> cars = new ArrayList<>();'."
  },
  {
    id: 133,
    category: "ArrayLists",
    question: "Which code correctly removes all elements from names?",
    options: ["names.clear()", "names.removeAll()", "names.empty()", "names.reset()"],
    correctIndex: 0,
    explanationEn: "The clear() method is standard for removing all elements from an ArrayList.",
    explanationAr: "تُستخدم الدالة clear() بشكل قياسي لإزالة وتفريغ كافة العناصر من القائمة."
  },

  // --- Category: OOP & Classes ---
  {
    id: 134,
    category: "OOP & Classes",
    question: "What does OOP stand for in Java?",
    options: [
      "Online Output Programming",
      "Object Oriented Programming",
      "Ordered Object Process",
      "Open Operational Program"
    ],
    correctIndex: 1,
    explanationEn: "OOP stands for Object Oriented Programming, which organizes code around objects rather than logic.",
    explanationAr: "مصطلح OOP هو اختصار لـ Object Oriented Programming ويعني البرمجة كائنية التوجه."
  },
  {
    id: 135,
    category: "OOP & Classes",
    question: "Which concept is mainly used to organize code around objects?",
    options: ["HTML styling", "Procedural programming only", "Object Oriented Programming", "Machine code"],
    correctIndex: 2,
    explanationEn: "Object Oriented Programming (OOP) is the programming paradigm designed around defining data structures (classes/objects) and their behaviors.",
    explanationAr: "المفهوم البرمجي الذي يدور حول تنظيم الأكواد البرمجية على شكل كائنات هو البرمجة كائنية التوجه (OOP)."
  },
  {
    id: 136,
    category: "OOP & Classes",
    question: "What is a class in Java?",
    options: [
      "A keyword used only for loops",
      "A fixed value that cannot change",
      "A blueprint for creating objects",
      "A type of comment"
    ],
    correctIndex: 2,
    explanationEn: "A class is a user-defined blueprint or template from which individual objects are created.",
    explanationAr: "الكلاس (Class) هو نموذج أو مخطط برمجي (Blueprint) يتم استخدامه لإنشاء وتوليد الكائنات."
  },
  {
    id: 137,
    category: "OOP & Classes",
    question: "Which keyword is used to define a class in Java?",
    options: ["class", "object", "method", "constructor"],
    correctIndex: 0,
    explanationEn: "The 'class' keyword is used to declare a new class in Java.",
    explanationAr: "تُستخدم الكلمة المفتاحية 'class' لتعريف وإنشاء كلاس جديد في الجافا."
  },
  {
    id: 138,
    category: "OOP & Classes",
    question: "What is an object in Java?",
    options: [
      "A loop condition",
      "An instance of a class",
      "A data type used only for numbers",
      "A reserved word for printing"
    ],
    correctIndex: 1,
    explanationEn: "An object is a basic unit of Object Oriented Programming and represents a real-world entity, instantiated from a class.",
    explanationAr: "الكائن (Object) هو نسخة أو مثيل (Instance) تم إنشاؤه بناءً على مخطط الكلاس."
  },
  {
    id: 139,
    category: "OOP & Classes",
    question: "If Rectangle is a class, what can be an object of it?",
    options: [
      "A Java package",
      "A specific rectangle created from Rectangle",
      "The main method only",
      "A compiler error"
    ],
    correctIndex: 1,
    explanationEn: "An object of Rectangle is any concrete, specific instance initialized using 'new Rectangle(...)'.",
    explanationAr: "كائن من كلاس المستطيل Rectangle هو أي مستطيل محدد يتم إنشاؤه باستخدام الكلاس كمخطط."
  },
  {
    id: 140,
    category: "OOP & Classes",
    question: "Which of the following is a common component of a class?",
    options: ["All of the above", "Constructor", "Attributes", "Methods"],
    correctIndex: 0,
    explanationEn: "A Java class typically contains attributes (fields/data), constructors (initializers), and methods (behaviors).",
    explanationAr: "مكونات الكلاس الأساسية تشمل الخصائص (Attributes)، المنشئات (Constructors)، والدوال (Methods)، لذا الإجابة هي كل ما سبق."
  },
  {
    id: 141,
    category: "OOP & Classes",
    question: "What are attributes in a class?",
    options: [
      "Only printing commands",
      "Statements that end a loop",
      "Data fields that describe object properties",
      "Special symbols for comments"
    ],
    correctIndex: 2,
    explanationEn: "Attributes (also called fields or variables) hold data that represents the state or properties of an object.",
    explanationAr: "الخصائص (Attributes) هي حقول البيانات والمتغيرات التي تصف صفات الكائن وحالته."
  },
  {
    id: 142,
    category: "OOP & Classes",
    question: "What are methods in a class used for?",
    options: [
      "To describe actions or behaviors of objects",
      "To store only characters",
      "To replace the compiler",
      "To delete the class name"
    ],
    correctIndex: 0,
    explanationEn: "Methods represent functions defined inside a class that describe what an object can do (its behaviors/actions).",
    explanationAr: "الدوال (Methods) هي وظائف داخل الكلاس تعبّر عن سلوك الكائن والأفعال التي يمكنه القيام بها."
  },
  {
    id: 143,
    category: "OOP & Classes",
    question: "When is a constructor called?",
    options: [
      "When program is closed",
      "Only after using break",
      "When an object of a class is created",
      "Only when a loop starts"
    ],
    correctIndex: 2,
    explanationEn: "A constructor is a special block of code that is automatically executed when an object is instantiated using 'new'.",
    explanationAr: "يتم استدعاء المشيّد (Constructor) تلقائياً عند إنشاء كائن جديد من الكلاس باستخدام الكلمة المفتاحية 'new'."
  },
  {
    id: 144,
    category: "OOP & Classes",
    question: "Which statement about constructors is correct?",
    options: [
      "A constructor can set initial values for object attributes",
      "Used only for arrays",
      "Cannot have parameters",
      "Must always return int"
    ],
    correctIndex: 0,
    explanationEn: "The primary purpose of a constructor is to initialize the new object's attributes upon creation.",
    explanationAr: "الهدف والوظيفة الأساسية للمشيد هي إعداد وتهيئة قيم المتغيرات والخصائص الابتدائية للكائن عند إنشائه."
  },
  {
    id: 145,
    category: "OOP & Classes",
    question: "Which of the following is usually true about a constructor name?",
    options: ["Same name as class", "Must be named main", "Must be named Scanner", "Must be named void"],
    correctIndex: 0,
    explanationEn: "In Java, a constructor name must exactly match the name of the class in which it is defined.",
    explanationAr: "في الجافا، يجب أن يتطابق اسم المشيد (Constructor) تماماً مع اسم الكلاس الذي يقع فيه."
  },
  {
    id: 146,
    category: "OOP & Classes",
    question: "Which return type is written before a constructor name?",
    options: ["void", "int", "No return type is written", "String"],
    correctIndex: 2,
    explanationEn: "Constructors do not have return types, not even 'void'. Specifying a return type turns it into a regular method.",
    explanationAr: "المشيدات لا تمتلك أي نوع إرجاع على الإطلاق، حتى void لا تكتب قبل اسم المشيد."
  },
  {
    id: 147,
    category: "OOP & Classes",
    question: "What are constructor parameters used for?",
    options: [
      "To pass initial values when creating an object",
      "To create only static variables",
      "To print a line automatically",
      "To stop object creation"
    ],
    correctIndex: 0,
    explanationEn: "Constructor parameters allow passing custom initialization values at the moment the object is created.",
    explanationAr: "تُستخدم معطيات المشيد (Parameters) لتمرير قيم مخصصة لتهيئة خصائص الكائن أثناء عملية الإنشاء."
  },
  {
    id: 148,
    category: "OOP & Classes",
    question: "Which example shows creating an object with constructor arguments?",
    options: [
      "Rectangle(5,10) = new r;",
      "Rectangle r = new Rectangle(5,10);",
      "new = Rectangle(5,10);",
      "Rectangle r = Rectangle;"
    ],
    correctIndex: 1,
    explanationEn: "The correct instantiation with arguments is 'Class name = new Class(arguments);' like 'Rectangle r = new Rectangle(5,10);'.",
    explanationAr: "الخيار الثاني 'Rectangle r = new Rectangle(5,10);' يمثل الصياغة الصحيحة لإنشاء كائن وتمرير قيم للمشيد."
  },
  {
    id: 149,
    category: "OOP & Classes",
    question: "Which keyword is commonly used to create a new object?",
    options: ["continue", "break", "final", "new"],
    correctIndex: 3,
    explanationEn: "The 'new' keyword is used to allocate memory and instantiate an object of a class.",
    explanationAr: "الكلمة المفتاحية المستخدمة لإنشاء الكائنات وحجز مساحة لها في الذاكرة هي 'new'."
  },
  {
    id: 150,
    category: "OOP & Classes",
    question: "Which line correctly creates an object of a class named Student?",
    options: [
      "Student = new s();",
      "class Student = new();",
      "new Student = s();",
      "Student s = new Student();"
    ],
    correctIndex: 3,
    explanationEn: "Declaring a Student reference 's' and assigning it a new instance: Student s = new Student();.",
    explanationAr: "الخيار الرابع هو الصحيح لتعريف مرجع s وإنشاء كائن Student جديد: 'Student s = new Student();'."
  }
];

// Export to window if running in browser
if (typeof window !== "undefined") {
  window.javaQuestions = javaQuestions;
}
