import type { CTopic, LocalizedText } from '../types/cMastery.ts';

const L = (en: string, bn: string, hinglish: string): LocalizedText => ({
  en,
  bn,
  hinglish,
});

export const C_MASTERY_MOD_1: CTopic[] = [
  // =========================================================================
  // TOPIC 01: Program Structure, Variables, Data Types & I/O
  // =========================================================================
  {
    id: 'c-01-structure-vars-io',
    sequence: 1,
    moduleNumber: 1,
    title: L(
      'Program Structure, Variables, Data Types & I/O',
      'C প্রোগ্রামের কাঠামো, ভেরিয়েবল, ডেটা টাইপ ও I/O',
      'Program Structure, Variables, Data Types & I/O'
    ),
    summary: L(
      'Understand how C compiles from #include to main(), how int/float/char reserve bytes in RAM, and how printf/scanf match format specifiers.',
      '#include থেকে main() পর্যন্ত C কীভাবে চলে, int/float/char র‍্যামে কীভাবে জায়গা নেয় এবং printf/scanf-এর ফরম্যাট স্পেসিফায়ার বুঝুন।',
      'Samjho #include se main() tak C kaise chalta hai, int/float/char RAM mein bytes kaise reserve karte hain aur printf/scanf kaise kaam karte hain.'
    ),
    estimatedMinutes: 12,
    keyConcepts: [
      L('#include <stdio.h> & main()', '#include <stdio.h> ও main()', '#include <stdio.h> & main()'),
      L('int, float, char & sizeof', 'int, float, char ও sizeof', 'int, float, char & sizeof'),
      L('printf %d/%f/%c & scanf &', 'printf %d/%f/%c ও scanf &', 'printf %d/%f/%c & scanf &'),
    ],
    conceptBlocks: [
      {
        heading: L(
          'Every C program enters at main() and reserves typed RAM cells',
          'প্রতিটি C প্রোগ্রাম main() থেকে শুরু হয় এবং নির্দিষ্ট টাইপের RAM সেল বরাদ্দ করে',
          'Har C program main() se start hota hai aur typed RAM cells reserve karta hai'
        ),
        body: L(
          'Before running your code, the preprocessor pastes header declarations like <stdio.h> so the compiler knows printf and scanf exist. Inside main(), declaring int marks = 42; reserves 4 bytes on the stack, names that cell "marks", and writes 42 into it. C never guesses types—you must declare the exact type and match it with the right format specifier (%d for int, %.1f for float, %c for char).',
          'কোড চালানোর আগে প্রিপ্রসেসর <stdio.h> হেডার যুক্ত করে যাতে কম্পাইলার printf ও scanf চিনতে পারে। main()-এর ভেতরে int marks = 42; লিখলে স্ট্যাকে ৪ বাইট জায়গা বরাদ্দ হয় এবং তাতে 42 জমা হয়। C নিজে থেকে টাইপ অনুমান করে না—সঠিক টাইপ ও ফরম্যাট স্পেসিফায়ার (%d, %.1f, %c) মেলানো জরুরি।',
          'Code run hone se pehle preprocessor <stdio.h> add karta hai taaki compiler printf aur scanf ko pehchaane. main() ke andar int marks = 42; stack mein 4 bytes reserve karke 42 store karta hai. C type guess nahi karta—exact type aur specifier (%d, %.1f, %c) match hona zaroori hai.'
        ),
        keyRule: L(
          'Rule: Always initialize local variables before reading them (uninitialized locals hold garbage) and pass &var (address) to scanf.',
          'নিয়ম: ব্যবহারের আগে লোকাল ভেরিয়েবল ইনিশিয়ালাইজ করুন (না করলে গারবেজ থাকে) এবং scanf-এ সবসময় &var দিন।',
          'Rule: Local variables ko hamesha initialize karo (warna garbage value hoti hai) aur scanf mein hamesha &var pass karo.'
        ),
      },
    ],
    programTitle: L(
      'Student Marks & Percentage Calculator',
      'ছাত্রের নম্বর ও শতকরা হিসাবকারী প্রোগ্রাম',
      'Student Marks & Percentage Calculator'
    ),
    programCode: [
      '#include <stdio.h>',
      'int main(void) {',
      '    int marks = 42;',
      '    int total = 50;',
      '    char grade = \'A\';',
      '    float pct = (marks * 100.0f) / total;',
      '    printf("Marks: %d/%d\\n", marks, total);',
      '    printf("Pct: %.1f%% Grade: %c\\n", pct, grade);',
      '    return 0;',
      '}',
    ].join('\n'),
    lineExplanations: [
      {
        line: 1,
        role: L('Preprocessor Directive', 'প্রিপ্রসেসর নির্দেশনা', 'Preprocessor Directive'),
        whatItDoes: L(
          'Includes Standard Input/Output declarations (printf, scanf) before compilation starts.',
          'কম্পাইলেশনের আগে স্ট্যান্ডার্ড ইনপুট/আউটপুট (printf, scanf) ডিক্লেয়ারেশন যুক্ত করে।',
          'Compilation se pehle Standard Input/Output (printf, scanf) ke declarations include karta hai.'
        ),
        whyItMatters: L(
          'Omitting <stdio.h> triggers implicit declaration errors when calling printf.',
          '<stdio.h> বাদ দিলে printf কল করার সময় কম্পাইল ত্রুটি আসে।',
          '<stdio.h> na lagane par printf call karte hi compiler error deta hai.'
        ),
        isKeyLine: true,
      },
      {
        line: 2,
        role: L('Program Entry Point', 'প্রোগ্রাম শুরুর ফাংশন', 'Program Entry Point'),
        whatItDoes: L(
          'Defines main(), the first function the OS calls, returning an int exit status.',
          'main() ফাংশন তৈরি করে যেখান থেকে OS প্রোগ্রাম শুরু করে এবং int স্ট্যাটাস পায়।',
          'main() function define karta hai jahan se OS program start karta hai aur int exit status leta hai.'
        ),
        whyItMatters: L(
          'Every standard C program must have exactly one int main(); void main() is non-standard.',
          'প্রতিটি স্ট্যান্ডার্ড C প্রোগ্রামে ঠিক একটি int main() থাকতেই হবে।',
          'Har standard C program mein ek int main() hona zaroori hai; void main() standard nahi hai.'
        ),
        isKeyLine: true,
      },
      {
        line: 3,
        role: L('Integer Declaration', 'পূর্ণসংখ্যা ডিক্লেয়ারেশন', 'Integer Declaration'),
        whatItDoes: L(
          'Allocates 4 bytes on the stack named marks and initializes it to 42.',
          'স্ট্যাকে marks নামে ৪ বাইট মেমোরি নিয়ে তাতে 42 সংরক্ষণ করে।',
          'Stack par marks naam se 4 bytes allocate karke 42 store karta hai.'
        ),
        whyItMatters: L(
          'Initializing right away avoids reading leftover garbage bits from stack RAM.',
          'সঙ্গে সঙ্গে মান দিলে স্ট্যাক মেমোরির গারবেজ ভ্যালু এড়ানো যায়।',
          'Turant initialize karne se stack RAM ki random garbage value se bacha jaata hai.'
        ),
        isKeyLine: true,
      },
      {
        line: 4,
        role: L('Integer Declaration', 'পূর্ণসংখ্যা ডিক্লেয়ারেশন', 'Integer Declaration'),
        whatItDoes: L(
          'Allocates another 4-byte integer cell named total holding 50.',
          'total নামে আরও একটি ৪-বাইট পূর্ণসংখ্যার সেল তৈরি করে যাতে 50 থাকে।',
          'total naam ka doosra 4-byte integer cell banata hai jismein 50 store hota hai.'
        ),
        whyItMatters: L(
          'Named variables make formulas readable and maintainable.',
          'নামযুক্ত ভেরিয়েবল সূত্রকে স্পষ্ট ও পরিবর্তনযোগ্য করে।',
          'Named variables formula ko clear aur readable rakhte hain.'
        ),
      },
      {
        line: 5,
        role: L('Character Literal', 'ক্যারেক্টার ভেরিয়েবল', 'Character Literal'),
        whatItDoes: L(
          'Allocates 1 byte named grade and stores ASCII code 65 for character \'A\'.',
          'grade নামে ১ বাইট জায়গা নিয়ে তাতে \'A\' অক্ষরের ASCII কোড 65 জমা করে।',
          'grade naam se 1 byte reserve karta hai aur \'A\' ka ASCII code 65 store karta hai.'
        ),
        whyItMatters: L(
          'Single quotes (\'A\') denote a 1-byte char; double quotes ("A") create a string—never mix them!',
          'সিঙ্গেল কোট (\'A\') হলো ১ বাইট char; ডাবল কোট ("A") হলো স্ট্রিং—কখনো গোলাবেন না!',
          'Single quotes (\'A\') 1-byte char hain; double quotes ("A") string hoti hai!'
        ),
        isKeyLine: true,
      },
      {
        line: 6,
        role: L('Floating-Point Promotion', 'ফ্লোটিং-পয়েন্ট গণনা', 'Floating-Point Promotion'),
        whatItDoes: L(
          'Multiplies marks by float 100.0f (giving 4200.0f), divides by 50, and stores 84.0 in pct.',
          'marks-কে 100.0f দিয়ে গুণ করে (4200.0f), 50 দিয়ে ভাগ করে pct-এ 84.0 রাখে।',
          'marks ko 100.0f se multiply karke float 4200.0f banata hai, 50 se divide karke pct mein 84.0 rakhta hai.'
        ),
        whyItMatters: L(
          'Writing (marks / total) * 100 would truncate integer division 42 / 50 to 0 first!',
          '(marks / total) * 100 লিখলে পূর্ণসংখ্যার ভাগ 42 / 50 প্রথমেই 0 হয়ে যেত!',
          '(marks / total) * 100 likhne par integer division 42 / 50 pehle hi 0 ho jaata!'
        ),
        isKeyLine: true,
      },
      {
        line: 7,
        role: L('Formatted Output', 'ফরম্যাটেড আউটপুট', 'Formatted Output'),
        whatItDoes: L(
          'Replaces the two %d placeholders left-to-right with marks (42) and total (50).',
          'বাম থেকে ডানে দুটি %d-এ marks (42) ও total (50) বসিয়ে প্রিন্ট করে।',
          'Left-to-right dono %d ki jagah marks (42) aur total (50) daalkar print karta hai.'
        ),
        whyItMatters: L(
          'Mismatched format specifiers (like %f for an int) cause undefined garbage output.',
          'ভুল স্পেসিফায়ার দিলে C-তে ভুল আউটপুট আসে।',
          'Galat specifier dene se undefined garbage output aata hai.'
        ),
      },
      {
        line: 8,
        role: L('Precision & Escape', 'দশমিক ও এস্কেপ আউটপুট', 'Precision & Escape'),
        whatItDoes: L(
          'Prints pct with 1 decimal (%.1f -> 84.0), a literal percent sign (%%), and char grade (%c -> A).',
          'pct ১ দশমিক স্থান পর্যন্ত (84.0), আসল % চিহ্ন (%%) এবং grade অক্ষর (A) প্রিন্ট করে।',
          'pct ko 1 decimal tak (84.0), literal % (%%) aur char grade (A) print karta hai.'
        ),
        whyItMatters: L(
          'Because % starts a format specifier, printing a literal % requires %%.',
          'একটি % ফরম্যাট কোড শুরু করে, তাই স্ক্রিনে % দেখাতে %% লিখতে হয়।',
          'Literal % print karne ke liye %% likhna padta hai.'
        ),
        isKeyLine: true,
      },
      {
        line: 9,
        role: L('Exit Status', 'সমাপ্তি কোড', 'Exit Status'),
        whatItDoes: L(
          'Returns 0 to the OS, signaling successful execution.',
          'অপারেটিং সিস্টেমে 0 ফেরত দিয়ে সফল সমাপ্তি জানায়।',
          'OS ko 0 return karta hai, jiska matlab program bina error finish hua.'
        ),
        whyItMatters: L(
          'Non-zero return values indicate runtime failure to shell scripts.',
          'অশূন্য মান দিলে সিস্টেম ত্রুটি হয়েছে ধরে নেয়।',
          'Non-zero return value failure indicate karti hai.'
        ),
      },
      {
        line: 10,
        role: L('Closing Brace', 'ফাংশন ব্লক সমাপ্তি', 'Closing Brace'),
        whatItDoes: L(
          'Closes main() and reclaims all local stack variables.',
          'main() শেষ করে সব লোকাল স্ট্যাক ভেরিয়েবল মুক্ত করে।',
          'main() block band karke saare local stack variables free karta hai.'
        ),
        whyItMatters: L(
          'Every opening { must have a matching }.',
          'প্রতিটি {-এর বিপরীতে একটি } থাকতেই হবে।',
          'Har { ka matching } hona zaroori hai.'
        ),
      },
    ],
    traceColumns: ['Line', 'marks', 'total', 'grade', 'pct'],
    dryRunFrames: [
      {
        stepNumber: 1,
        activeLine: 2,
        phase: L('Enter main()', 'main()-এ প্রবেশ', 'Enter main()'),
        narration: L(
          'OS creates a fresh stack frame for main(). No local variables exist yet.',
          'OS main()-এর জন্য নতুন স্ট্যাক ফ্রেম তৈরি করেছে।',
          'OS ne main() ke liye naya stack frame create kiya.'
        ),
        variables: [],
        callStack: [{ fnName: 'main()', locals: 'starting', status: 'active' }],
        stdout: [],
        traceRow: { Line: 'L2', marks: '—', total: '—', grade: '—', pct: '—' },
      },
      {
        stepNumber: 2,
        activeLine: 3,
        phase: L('Allocate marks', 'marks বরাদ্দ', 'Allocate marks'),
        narration: L(
          '4 bytes at 0x1000 store int marks = 42.',
          '0x1000 অ্যাড্রেসে ৪ বাইট জায়গায় int marks = 42 জমা হলো।',
          '0x1000 par 4 bytes mein int marks = 42 store hua.'
        ),
        variables: [
          { name: 'marks', type: 'int (4B)', address: '0x1000', value: '42', changed: true },
        ],
        stdout: [],
        traceRow: { Line: 'L3', marks: '42', total: '—', grade: '—', pct: '—' },
      },
      {
        stepNumber: 3,
        activeLine: 4,
        phase: L('Allocate total', 'total বরাদ্দ', 'Allocate total'),
        narration: L(
          'Next 4 bytes at 0x1004 store int total = 50.',
          'পরের ৪ বাইটে (0x1004) int total = 50 জমা হলো।',
          'Agle 4 bytes (0x1004) mein int total = 50 store hua.'
        ),
        variables: [
          { name: 'marks', type: 'int (4B)', address: '0x1000', value: '42' },
          { name: 'total', type: 'int (4B)', address: '0x1004', value: '50', changed: true },
        ],
        stdout: [],
        traceRow: { Line: 'L4', marks: '42', total: '50', grade: '—', pct: '—' },
      },
      {
        stepNumber: 4,
        activeLine: 5,
        phase: L('Allocate grade', 'grade বরাদ্দ', 'Allocate grade'),
        narration: L(
          '1 byte at 0x1008 stores char grade = \'A\' (ASCII 65).',
          '0x1008-এ ১ বাইটে grade = \'A\' (ASCII 65) জমা হলো।',
          '0x1008 par 1 byte mein grade = \'A\' (ASCII 65) store hua.'
        ),
        variables: [
          { name: 'marks', type: 'int (4B)', address: '0x1000', value: '42' },
          { name: 'total', type: 'int (4B)', address: '0x1004', value: '50' },
          { name: 'grade', type: 'char (1B)', address: '0x1008', value: "'A' (65)", changed: true },
        ],
        stdout: [],
        traceRow: { Line: 'L5', marks: '42', total: '50', grade: "'A'", pct: '—' },
        predictionCheck: {
          prompt: L(
            'Before Line 6 runs: if we had written (marks / total) * 100.0f instead of (marks * 100.0f) / total, what would pct become?',
            'লাইন ৬ চলার আগে বলুন: (marks / total) * 100.0f লিখলে pct-এর মান কত হতো?',
            'Line 6 se pehle batao: agar (marks / total) * 100.0f likha hota toh pct kya banta?'
          ),
          options: [
            {
              id: 'a',
              label: '0.0',
              isCorrect: true,
              feedback: L(
                'Exact! Both marks (42) and total (50) are ints, so 42 / 50 truncates to 0 before multiplying.',
                'একদম ঠিক! 42 / 50 পূর্ণসংখ্যার ভাগে আগেই 0 হয়ে যেত।',
                'Bilkul sahi! 42 / 50 integer division mein pehle hi 0 ban jaata.'
              ),
            },
            {
              id: 'b',
              label: '84.0',
              isCorrect: false,
              feedback: L(
                'Parentheses evaluate marks / total first as integer division (42 / 50 == 0).',
                'বন্ধনীর ভেতর 42 / 50 আগে পূর্ণসংখ্যার ভাগে 0 হয়ে যায়।',
                'Parentheses ke andar 42 / 50 pehle integer division hokar 0 ban jaata hai.'
              ),
            },
            {
              id: 'c',
              label: '0.84',
              isCorrect: false,
              feedback: L(
                'C integer division drops the fractional part completely, giving 0.',
                'C-তে int ভাগ ভগ্নাংশ বাদ দিয়ে সরাসরি 0 দেয়।',
                'C integer division fractional part drop karke 0 deta hai.'
              ),
            },
          ],
        },
      },
      {
        stepNumber: 5,
        activeLine: 6,
        phase: L('Float Promotion', 'ফ্লোট প্রোমোশন', 'Float Promotion'),
        narration: L(
          '42 * 100.0f promotes to float 4200.0f; dividing by 50 stores 84.0 in pct at 0x100C.',
          '42 * 100.0f = 4200.0f; 50 দিয়ে ভাগ করে pct-এ (0x100C) 84.0 জমা হলো।',
          '42 * 100.0f = 4200.0f; 50 se divide hokar pct (0x100C) mein 84.0 store hua.'
        ),
        variables: [
          { name: 'marks', type: 'int (4B)', address: '0x1000', value: '42' },
          { name: 'total', type: 'int (4B)', address: '0x1004', value: '50' },
          { name: 'grade', type: 'char (1B)', address: '0x1008', value: "'A' (65)" },
          { name: 'pct', type: 'float (4B)', address: '0x100C', value: '84.0', changed: true },
        ],
        stdout: [],
        traceRow: { Line: 'L6', marks: '42', total: '50', grade: "'A'", pct: '84.0' },
      },
      {
        stepNumber: 6,
        activeLine: 7,
        phase: L('Print Line 1', 'প্রথম লাইন প্রিন্ট', 'Print Line 1'),
        narration: L(
          'printf formats marks and total into "Marks: 42/50".',
          'printf কনসোলে "Marks: 42/50" প্রিন্ট করে।',
          'printf console par "Marks: 42/50" print karta hai.'
        ),
        variables: [
          { name: 'marks', type: 'int (4B)', address: '0x1000', value: '42' },
          { name: 'total', type: 'int (4B)', address: '0x1004', value: '50' },
          { name: 'grade', type: 'char (1B)', address: '0x1008', value: "'A' (65)" },
          { name: 'pct', type: 'float (4B)', address: '0x100C', value: '84.0' },
        ],
        stdout: ['Marks: 42/50'],
        traceRow: { Line: 'L7', marks: '42', total: '50', grade: "'A'", pct: '84.0' },
      },
      {
        stepNumber: 7,
        activeLine: 8,
        phase: L('Print Line 2', 'দ্বিতীয় লাইন প্রিন্ট', 'Print Line 2'),
        narration: L(
          'printf outputs "Pct: 84.0% Grade: A" using %.1f and %%.',
          '%.1f ও %% দিয়ে "Pct: 84.0% Grade: A" প্রিন্ট হয়।',
          '%.1f aur %% ke saath "Pct: 84.0% Grade: A" print hota hai.'
        ),
        variables: [
          { name: 'marks', type: 'int (4B)', address: '0x1000', value: '42' },
          { name: 'total', type: 'int (4B)', address: '0x1004', value: '50' },
          { name: 'grade', type: 'char (1B)', address: '0x1008', value: "'A' (65)" },
          { name: 'pct', type: 'float (4B)', address: '0x100C', value: '84.0' },
        ],
        stdout: ['Marks: 42/50', 'Pct: 84.0% Grade: A'],
        traceRow: { Line: 'L8', marks: '42', total: '50', grade: "'A'", pct: '84.0' },
      },
      {
        stepNumber: 8,
        activeLine: 9,
        phase: L('Exit 0', 'সফল সমাপ্তি', 'Exit 0'),
        narration: L(
          'main() returns 0 and the stack frame is cleanly reclaimed.',
          'main() 0 ফেরত দিয়ে শেষ হয় এবং স্ট্যাক ফ্রেম মুক্ত হয়।',
          'main() 0 return karke stack frame clean kar deta hai.'
        ),
        variables: [
          { name: 'marks', type: 'int (4B)', address: '0x1000', value: '42' },
          { name: 'total', type: 'int (4B)', address: '0x1004', value: '50' },
          { name: 'grade', type: 'char (1B)', address: '0x1008', value: "'A' (65)" },
          { name: 'pct', type: 'float (4B)', address: '0x100C', value: '84.0' },
        ],
        callStack: [{ fnName: 'main()', locals: 'returning 0', status: 'returning' }],
        stdout: ['Marks: 42/50', 'Pct: 84.0% Grade: A'],
        traceRow: { Line: 'L9', marks: '42', total: '50', grade: "'A'", pct: '84.0' },
      },
    ],
    traceQuiz: [
      {
        id: 'c01-q1',
        kind: 'output',
        prompt: L('What does this snippet print?', 'এই কোডটি কী প্রিন্ট করবে?', 'Yeh snippet kya print karega?'),
        codeSnippet: 'int a = 7, b = 2;\nfloat r = a / b;\nprintf("%.1f", r);',
        options: [
          { id: 'a', label: '3.5', isCorrect: false, feedback: L('a / b runs as integer division (7 / 2 = 3) BEFORE storing in float r.', 'float r-এ রাখার আগেই 7 / 2 পূর্ণসংখ্যার ভাগে 3 হয়ে যায়।', 'float r mein assign hone se pehle hi int division 7 / 2 = 3 ho jaata hai.') },
          { id: 'b', label: '3.0', isCorrect: true, feedback: L('Correct! Integer division gives 3, which converts to 3.0 in float r.', 'সঠিক! পূর্ণসংখ্যার ভাগে 3 হয়, তারপর float r-এ 3.0 হিসেবে জমা হয়।', 'Sahi! Integer division 3 deta hai, phir float r mein 3.0 store hota hai.') },
          { id: 'c', label: '3', isCorrect: false, feedback: L('%.1f always displays one decimal digit (3.0).', '%.1f সবসময় দশমিকের পর একটি অঙ্ক দেখায় (3.0)।', '%.1f hamesha 1 decimal digit print karta hai (3.0).') },
        ],
        hint: L('Check the types on the right side of = first.', '= চিহ্নের ডান পাশের টাইপ আগে দেখুন।', '= ke right side ke types pehle dekho.'),
      },
      {
        id: 'c01-q2',
        kind: 'bug',
        prompt: L('Why does scanf("%d", age); crash when reading into int age?', 'int age-এ ইনপুট নিতে scanf("%d", age); লিখলে কেন ক্র্যাশ হয়?', 'int age ke liye scanf("%d", age); crash kyun hota hai?'),
        options: [
          { id: 'a', label: 'scanf needs the memory address &age so it knows where to write', isCorrect: true, feedback: L('Right! Without &, C passes the garbage value of age as a bad address.', 'সঠিক! & না দিলে অ্যাড্রেসের বদলে গারবেজ মান যায়।', 'Bilkul sahi! Bina & ke age ka address nahi balki garbage value chali jaati hai.') },
          { id: 'b', label: '%d only works in printf, not scanf', isCorrect: false, feedback: L('%d works in both; the missing & is the bug.', 'দুটোতেই %d চলে; আসল ভুল & না দেওয়া।', '%d dono mein chalta hai; bug & miss hona hai.') },
          { id: 'c', label: 'age must be declared as float', isCorrect: false, feedback: L('int works fine once you pass &age.', '&age দিলে int ঠিকই কাজ করে।', '&age dene par int bilkul kaam karta hai.') },
        ],
        hint: L('A function needs WHERE a variable lives in RAM to modify it.', 'ভেরিয়েবল বদলাতে তার RAM অ্যাড্রেস জানা দরকার।', 'Variable modify karne ke liye RAM address chahiye.'),
      },
      {
        id: 'c01-q3',
        kind: 'state',
        prompt: L('What does printf("%c %d", \'A\' + 2, \'A\' + 2); output?', 'printf("%c %d", \'A\' + 2, \'A\' + 2); কী প্রিন্ট করবে?', 'printf("%c %d", \'A\' + 2, \'A\' + 2); kya output dega?'),
        options: [
          { id: 'a', label: 'C 67', isCorrect: true, feedback: L('Spot on! \'A\' is ASCII 65; 65 + 2 = 67 (\'C\').', 'চমৎকার! \'A\' = 65; 65 + 2 = 67 যা \'C\'।', 'Perfect! \'A\' = 65; 65 + 2 = 67 (\'C\').') },
          { id: 'b', label: 'A2 67', isCorrect: false, feedback: L('C adds integers to char ASCII codes numerically, not as strings.', 'C-তে char + int ASCII যোগ করে, স্ট্রিং জোড়ে না।', 'C mein char + int ASCII addition karta hai.') },
          { id: 'c', label: 'Compile error', isCorrect: false, feedback: L('char is a 1-byte integer type in C, so \'A\' + 2 is valid.', 'char একটি ১-বাইট পূর্ণসংখ্যার টাইপ, তাই \'A\' + 2 বৈধ।', 'char 1-byte integer type hai, toh \'A\' + 2 valid hai.') },
        ],
        hint: L('\'A\' = 65, \'B\' = 66, \'C\' = 67 in ASCII.', 'ASCII-তে \'A\' = 65, \'B\' = 66, \'C\' = 67।', 'ASCII mein \'A\' = 65, \'B\' = 66, \'C\' = 67.'),
      },
    ],
    conceptGate: {
      prompt: L(
        'In your own words, explain (1) why (42 / 50) * 100.0f evaluates to 0.0 in C, and (2) why scanf("%d", &x) needs & while printf("%d", x) does not.',
        'নিজের ভাষায় ব্যাখ্যা করুন: (১) C-তে (42 / 50) * 100.0f কেন 0.0 হয়, এবং (২) scanf("%d", &x)-এ & লাগে কিন্তু printf("%d", x)-এ কেন লাগে না?',
        'Apne shabdon mein samjhao: (1) C mein (42 / 50) * 100.0f 0.0 kyun deta hai, aur (2) scanf("%d", &x) mein & kyun lagta hai jabki printf("%d", x) mein nahi?'
      ),
      rubricPoints: [
        'Explains integer division truncation: 42 / 50 divides two ints and drops the decimal part to 0 before multiplying by 100.0f.',
        'Explains that printf only reads the value of x, while scanf must write into x\'s RAM location and therefore needs its memory address via &x.',
      ],
      modelIdea: L(
        'Because 42 and 50 are both integers, C performs integer division first and truncates 0.84 down to 0 before multiplying by 100.0f. For I/O, printf only reads x\'s value to display it, whereas scanf must store user input directly into x\'s RAM cell, so it requires &x (its memory address).',
        '42 ও 50 দুটোই int হওয়ায় C পূর্ণসংখ্যার ভাগ করে দশমিক বাদ দিয়ে 0 বানায়। আর printf শুধু মান পড়ে দেখায়, কিন্তু scanf-কে x-এর RAM অ্যাড্রেসে মান লিখতে হয় বলে &x দিতে হয়।',
        '42 aur 50 dono int hone se C integer division karke 0 bana deta hai. printf sirf value read karta hai, jabki scanf ko RAM mein x ki jagah value write karni hoti hai isliye &x address dena padta hai.'
      ),
      fallbackChecks: [
        {
          id: 'c01-fb1',
          kind: 'output',
          prompt: L('Deep Check 1: What does printf("%.2f", (float)5 / 2); print?', 'গভীর যাচাই ১: printf("%.2f", (float)5 / 2); কী প্রিন্ট করবে?', 'Deep Check 1: printf("%.2f", (float)5 / 2); kya print karega?'),
          options: [
            { id: 'a', label: '2.50', isCorrect: true, feedback: L('Correct! Casting 5 to float forces floating-point division.', 'সঠিক! (float)5 ফ্লোটিং-পয়েন্ট ভাগ নিশ্চিত করে।', 'Sahi! (float)5 floating-point division force karta hai.') },
            { id: 'b', label: '2.00', isCorrect: false, feedback: L('(float)5 applies before /, so 5.0f / 2 = 2.50.', '(float)5 ভাগের আগেই কাজ করে, তাই 2.50।', '(float)5 pehle apply hota hai, toh 2.50 aata hai.') },
          ],
          hint: L('Cast (float) has higher precedence than /.', '(float) কাস্ট ভাগের আগে কাজ করে।', 'Cast (float) ki precedence / se zyada hai.'),
        },
        {
          id: 'c01-fb2',
          kind: 'bug',
          prompt: L('Deep Check 2: Which local variable inside main() is guaranteed NOT to hold garbage?', 'গভীর যাচাই ২: main()-এর কোন লোকাল ভেরিয়েবলে গারবেজ থাকবে না?', 'Deep Check 2: main() ke kis local variable mein garbage nahi hoga?'),
          options: [
            { id: 'a', label: 'int count = 0;', isCorrect: true, feedback: L('Correct! Explicit initialization sets a known value.', 'সঠিক! শুরুতেই 0 বসালে গারবেজ থাকে না।', 'Sahi! Explicit initialization se garbage nahi rehta.') },
            { id: 'b', label: 'int count;', isCorrect: false, feedback: L('Uninitialized stack locals contain indeterminate garbage bits.', 'মান না দেওয়া লোকাল ভেরিয়েবলে গারবেজ থাকে।', 'Uninitialized local variable mein garbage hota hai.') },
          ],
          hint: L('C never auto-zeroes normal local variables.', 'C সাধারণ লোকাল ভেরিয়েবল নিজে থেকে 0 করে না।', 'C normal local variables auto-zero nahi karta.'),
        },
      ],
    },
  },

  // =========================================================================
  // TOPIC 02: Operators, Precedence & Conditional Branching
  // =========================================================================
  {
    id: 'c-02-operators-branching',
    sequence: 2,
    moduleNumber: 1,
    title: L(
      'Operators, Precedence & Conditional Branching',
      'অপারেটর, অগ্রাধিকার (Precedence) ও শর্তসাপেক্ষ শাখা',
      'Operators, Precedence & Conditional Branching'
    ),
    summary: L(
      'Master ++i vs i++, short-circuit &&/||, = vs == bugs, if-else ladders, and switch-case break fall-through.',
      '++i বনাম i++, শর্ট-সার্কিট &&/||, = বনাম == ভুল, if-else এবং switch-case-এ break-এর ভূমিকা আয়ত্ত করুন।',
      '++i vs i++, short-circuit &&/||, = vs == bugs, if-else ladders aur switch-case break fall-through master karo.'
    ),
    estimatedMinutes: 12,
    keyConcepts: [
      L('Pre (++x) vs Post (x++)', 'প্রি (++x) বনাম পোস্ট (x++)', 'Pre (++x) vs Post (x++)'),
      L('Short-circuit && and ||', 'শর্ট-সার্কিট && ও ||', 'Short-circuit && and ||'),
      L('if-else & switch break', 'if-else ও switch break', 'if-else & switch break'),
    ],
    conceptBlocks: [
      {
        heading: L(
          'In C, 0 is false and ANY non-zero integer is true',
          'C-তে 0 মানে মিথ্যা এবং শূন্য ছাড়া যেকোনো সংখ্যা সত্য',
          'C mein 0 false hota hai aur koi bhi non-zero integer true hota hai'
        ),
        body: L(
          'Comparisons return 1 (true) or 0 (false). Logical AND (&&) stops immediately when the left operand is 0 (short-circuiting)—preventing crashes like divide-by-zero in (y != 0 && x / y > 1). Inside switch(expr), execution falls through every subsequent case until it hits a break.',
          'তুলনা 1 (সত্য) বা 0 (মিথ্যা) দেয়। &&-এর বাম পাশ 0 হলে ডান পাশ আর চলে না (শর্ট-সার্কিট)—যা শূন্য দিয়ে ভাগের ক্র্যাশ আটকে দেয়। আর switch-এ break না থাকলে পরের case-ও চলে যায়।',
          'Comparisons 1 ya 0 return karte hain. && mein left 0 ho toh right evaluate nahi hota (short-circuit)—jisse divide-by-zero crash rukta hai. switch mein break na lagane par agle cases mein fall-through hota hai.'
        ),
        keyRule: L(
          'Rule: Never confuse assignment (=) with equality (==) inside if(...), and always put break in switch cases.',
          'নিয়ম: if(...)-এ কখনো ==-এর বদলে = লিখবেন না, এবং switch case-এ break দিতে ভুলবেন না।',
          'Rule: if(...) ke andar == ki jagah = mat likho, aur switch cases mein break mat bhoolo.'
        ),
      },
    ],
    programTitle: L(
      'Short-Circuit Guard & Post-Increment Dry Run',
      'শর্ট-সার্কিট গার্ড ও পোস্ট-ইনক্রিমেন্ট ড্রাই-রান',
      'Short-Circuit Guard & Post-Increment Dry Run'
    ),
    programCode: [
      '#include <stdio.h>',
      'int main(void) {',
      '    int x = 5, y = 0;',
      '    int a = x++;',
      '    if (y != 0 && (x / y) > 1) {',
      '        printf("Branch 1\\n");',
      '    } else if (a == 5 && x == 6) {',
      '        printf("a=%d x=%d\\n", a, x);',
      '    }',
      '    return 0;',
      '}',
    ].join('\n'),
    lineExplanations: [
      { line: 1, role: L('Header', 'হেডার', 'Header'), whatItDoes: L('Includes printf declarations.', 'printf-এর হেডার যুক্ত করে।', 'printf declarations include karta hai.'), whyItMatters: L('Required for standard I/O.', 'আউটপুটের জন্য প্রয়োজন।', 'Standard I/O ke liye zaroori.') },
      { line: 2, role: L('Entry Point', 'শুরুর ফাংশন', 'Entry Point'), whatItDoes: L('Starts main().', 'main() শুরু করে।', 'main() start karta hai.'), whyItMatters: L('Program entry point.', 'প্রোগ্রামের শুরুর স্থান।', 'Program start point.') },
      { line: 3, role: L('Init x & y', 'x ও y তৈরি', 'Init x & y'), whatItDoes: L('Allocates int x = 5 and int y = 0 on stack.', 'স্ট্যাকে x = 5 এবং y = 0 তৈরি করে।', 'Stack mein x = 5 aur y = 0 create karta hai.'), whyItMatters: L('y = 0 makes unguarded division a crash hazard.', 'y = 0 হওয়ায় সুরক্ষা ছাড়া ভাগ করলে ক্র্যাশ হবে।', 'y = 0 hone se bina guard ke division crash karega.'), isKeyLine: true },
      { line: 4, role: L('Post-Increment', 'পোস্ট-ইনক্রিমেন্ট', 'Post-Increment'), whatItDoes: L('Assigns old x (5) to a FIRST, then increments x to 6.', 'আগে পুরনো x (5) a-তে বসায়, তারপর x-কে 6 করে।', 'Pehle old x (5) a mein store hota hai, PHIR x 6 banta hai.'), whyItMatters: L('Pre-increment (++x) would set both a and x to 6.', '++x হলে a ও x দুটোই 6 হতো।', '++x mein dono a aur x 6 ho jaate.'), isKeyLine: true },
      { line: 5, role: L('Short-Circuit Guard', 'শর্ট-সার্কিট গার্ড', 'Short-Circuit Guard'), whatItDoes: L('Evaluates y != 0 (FALSE). Short-circuit && skips (x / y) > 1 completely!', 'y != 0 মিথ্যা হওয়ায় && ডান পাশের (x / y) > 1 চালায়ই না!', 'y != 0 FALSE hai, isliye && right side (x / y) > 1 ko skip kar deta hai!'), whyItMatters: L('Reversing the operands would crash with divide-by-zero!', 'ক্রম উল্টে দিলে শূন্য দিয়ে ভাগে ক্র্যাশ ঘটত!', 'Order ulta karne par divide-by-zero crash hoga!'), isKeyLine: true },
      { line: 6, role: L('Skipped Body', 'বাদ পড়া শাখা', 'Skipped Body'), whatItDoes: L('Skipped because line 5 was false.', 'লাইন ৫ মিথ্যা হওয়ায় বাদ যায়।', 'Line 5 false hone se skip hota hai.'), whyItMatters: L('Only true branch executes.', 'শুধু সত্য শাখা চলে।', 'Sirf true branch chalta hai.') },
      { line: 7, role: L('Else-If Condition', 'পরবর্তী শর্ত', 'Else-If Condition'), whatItDoes: L('Checks a == 5 (true) AND x == 6 (true) -> TRUE.', 'a == 5 (সত্য) এবং x == 6 (সত্য) যাচাই করে -> সত্য।', 'a == 5 (true) AND x == 6 (true) check karta hai -> TRUE.'), whyItMatters: L('Double equals == compares; single = would overwrite a!', '== তুলনা করে; একটি = মান বদলে দিত!', '== compare karta hai; single = value overwrite kar deta!'), isKeyLine: true },
      { line: 8, role: L('Matched Print', 'সত্য শাখার আউটপুট', 'Matched Print'), whatItDoes: L('Prints "a=5 x=6".', '"a=5 x=6" প্রিন্ট করে।', '"a=5 x=6" print karta hai.'), whyItMatters: L('Proves post-increment updated x after reading old value.', 'পোস্ট-ইনক্রিমেন্টের আচরণ প্রমাণ করে।', 'Post-increment ka exact behavior confirm karta hai.'), isKeyLine: true },
      { line: 9, role: L('Close Else-If', 'শাখা সমাপ্তি', 'Close Else-If'), whatItDoes: L('Ends the else-if block.', 'else-if ব্লক শেষ করে।', 'else-if block band karta hai.'), whyItMatters: L('Braces prevent dangling-else bugs.', 'বন্ধনী dangling-else ভুল আটকায়।', 'Braces dangling-else bugs rokte hain.') },
      { line: 10, role: L('Return 0', 'সমাপ্তি 0', 'Return 0'), whatItDoes: L('Returns 0 to OS.', '0 ফেরত দেয়।', 'OS ko 0 return karta hai.'), whyItMatters: L('Clean exit.', 'সফল সমাপ্তি।', 'Clean exit.') },
      { line: 11, role: L('Close main()', 'main() সমাপ্তি', 'Close main()'), whatItDoes: L('Closes main() and releases stack locals.', 'main() শেষ করে ভেরিয়েবল মুক্ত করে।', 'main() close karta hai.'), whyItMatters: L('Ends function scope.', 'ফাংশন স্কোপ শেষ করে।', 'Function scope khatam karta hai.') },
    ],
    traceColumns: ['Line', 'x', 'y', 'a', 'Branch'],
    dryRunFrames: [
      {
        stepNumber: 1,
        activeLine: 3,
        phase: L('Init x & y', 'x ও y তৈরি', 'Init x & y'),
        narration: L('Stack allocates x = 5 (0x1000) and y = 0 (0x1004).', 'স্ট্যাকে x = 5 ও y = 0 তৈরি হলো।', 'Stack par x = 5 aur y = 0 create hue.'),
        variables: [
          { name: 'x', type: 'int', address: '0x1000', value: '5', changed: true },
          { name: 'y', type: 'int', address: '0x1004', value: '0', changed: true },
        ],
        stdout: [],
        traceRow: { Line: 'L3', x: '5', y: '0', a: '—', Branch: '—' },
        predictionCheck: {
          prompt: L('Before Line 4 (int a = x++;) runs: what will a and x equal immediately afterward?', 'লাইন ৪ (int a = x++;) চলার পর a ও x কত হবে?', 'Line 4 (int a = x++;) ke baad a aur x kya honge?'),
          options: [
            { id: 'a', label: 'a = 5, x = 6', isCorrect: true, feedback: L('Correct! Post-increment uses 5 first, then increments x to 6.', 'সঠিক! পোস্ট-ইনক্রিমেন্ট আগে 5 দেয়, তারপর x-কে 6 করে।', 'Sahi! Post-increment pehle 5 deta hai, phir x ko 6 banata hai.') },
            { id: 'b', label: 'a = 6, x = 6', isCorrect: false, feedback: L('That would be pre-increment (++x), not x++.', 'সেটা ++x-এ হতো, x++-এ নয়।', 'Woh ++x mein hota, x++ mein nahi.') },
            { id: 'c', label: 'a = 5, x = 5', isCorrect: false, feedback: L('x++ still increments x right after supplying its old value.', 'x++ পুরনো মান দেওয়ার পর x বাড়িয়ে 6 করে।', 'x++ old value dene ke baad x ko 6 zaroor karta hai.') },
          ],
        },
      },
      {
        stepNumber: 2,
        activeLine: 4,
        phase: L('Post-Increment', 'পোস্ট-ইনক্রিমেন্ট', 'Post-Increment'),
        narration: L('a receives 5, then x increments from 5 to 6.', 'a পায় 5, তারপর x বেড়ে 6 হয়।', 'a ko 5 milta hai, phir x 6 banta hai.'),
        variables: [
          { name: 'x', type: 'int', address: '0x1000', value: '6', changed: true },
          { name: 'y', type: 'int', address: '0x1004', value: '0' },
          { name: 'a', type: 'int', address: '0x1008', value: '5', changed: true },
        ],
        stdout: [],
        traceRow: { Line: 'L4', x: '6', y: '0', a: '5', Branch: '—' },
      },
      {
        stepNumber: 3,
        activeLine: 5,
        phase: L('Short-Circuit &&', 'শর্ট-সার্কিট &&', 'Short-Circuit &&'),
        narration: L('y != 0 is FALSE, so && skips (x / y) > 1—avoiding divide-by-zero!', 'y != 0 মিথ্যা হওয়ায় (x / y) > 1 চলে না—ক্র্যাশ এড়ানো গেল!', 'y != 0 FALSE hai, isliye (x / y) > 1 skip hokar crash bachta hai!'),
        variables: [
          { name: 'x', type: 'int', address: '0x1000', value: '6' },
          { name: 'y', type: 'int', address: '0x1004', value: '0' },
          { name: 'a', type: 'int', address: '0x1008', value: '5' },
        ],
        stdout: [],
        traceRow: { Line: 'L5', x: '6', y: '0', a: '5', Branch: 'FALSE (skip)' },
      },
      {
        stepNumber: 4,
        activeLine: 7,
        phase: L('Else-If True', 'Else-If সত্য', 'Else-If True'),
        narration: L('a == 5 (true) && x == 6 (true) -> enters line 8.', 'a == 5 এবং x == 6 দুটোই সত্য -> লাইন ৮-এ ঢোকে।', 'a == 5 aur x == 6 dono true -> line 8 enter hota hai.'),
        variables: [
          { name: 'x', type: 'int', address: '0x1000', value: '6' },
          { name: 'y', type: 'int', address: '0x1004', value: '0' },
          { name: 'a', type: 'int', address: '0x1008', value: '5' },
        ],
        stdout: [],
        traceRow: { Line: 'L7', x: '6', y: '0', a: '5', Branch: 'TRUE (enter)' },
      },
      {
        stepNumber: 5,
        activeLine: 8,
        phase: L('Print Output', 'আউটপুট প্রিন্ট', 'Print Output'),
        narration: L('Prints "a=5 x=6" to console and returns 0.', 'কনসোলে "a=5 x=6" প্রিন্ট করে 0 রিটার্ন করে।', 'Console par "a=5 x=6" print karke 0 return karta hai.'),
        variables: [
          { name: 'x', type: 'int', address: '0x1000', value: '6' },
          { name: 'y', type: 'int', address: '0x1004', value: '0' },
          { name: 'a', type: 'int', address: '0x1008', value: '5' },
        ],
        stdout: ['a=5 x=6'],
        traceRow: { Line: 'L8', x: '6', y: '0', a: '5', Branch: 'printed' },
      },
    ],
    traceQuiz: [
      {
        id: 'c02-q1',
        kind: 'output',
        prompt: L('What does this switch block print when k = 2?', 'k = 2 হলে এই switch ব্লক কী প্রিন্ট করবে?', 'k = 2 par yeh switch block kya print karega?'),
        codeSnippet: 'switch (k) {\n  case 1: printf("A"); break;\n  case 2: printf("B");\n  case 3: printf("C"); break;\n  default: printf("D");\n}',
        options: [
          { id: 'a', label: 'B', isCorrect: false, feedback: L('case 2 has NO break, so execution falls through into case 3.', 'case 2-এ break নেই, তাই case 3-ও চলবে।', 'case 2 mein break nahi hai, toh case 3 mein fall-through hoga.') },
          { id: 'b', label: 'BC', isCorrect: true, feedback: L('Exact! Prints B, falls into case 3, prints C, then breaks.', 'একদম ঠিক! B প্রিন্ট করে case 3-এ C প্রিন্ট করে থামে।', 'Bilkul sahi! B print karke case 3 mein C print hota hai, phir break.') },
          { id: 'c', label: 'BCD', isCorrect: false, feedback: L('case 3 has a break, so default is not reached.', 'case 3-এ break আছে, তাই default চলবে না।', 'case 3 mein break hai, toh default nahi chalega.') },
        ],
        hint: L('Follow execution from case 2 until the first break.', 'case 2 থেকে প্রথম break পাওয়া পর্যন্ত ট্রেস করুন।', 'case 2 se pehla break milne tak trace karo.'),
      },
      {
        id: 'c02-q2',
        kind: 'bug',
        prompt: L('What happens in: int n = 0; if (n = 5) printf("Yes"); ?', 'int n = 0; if (n = 5) printf("Yes"); চালালে কী হবে?', 'int n = 0; if (n = 5) printf("Yes"); chalane par kya hoga?'),
        options: [
          { id: 'a', label: 'Assigns 5 to n and prints "Yes" because 5 is non-zero (true)', isCorrect: true, feedback: L('Spot on! Single = is assignment and evaluates to 5 (truthy).', 'সঠিক! একটি = মান বসায় এবং 5 সত্য হিসেবে বিবেচিত হয়।', 'Sahi! Single = assignment hai aur 5 truthy hota hai.') },
          { id: 'b', label: 'Prints nothing because n was 0', isCorrect: false, feedback: L('It is = (assignment), not == (equality), so n becomes 5!', 'এটি == নয়, = (অ্যাসাইনমেন্ট), তাই n 5 হয়ে যায়।', 'Yahan = hai == nahi, isliye n 5 ban jaata hai.') },
          { id: 'c', label: 'Always a syntax error', isCorrect: false, feedback: L('Assignment is a valid C expression, creating a silent bug.', 'এটি C-তে কম্পাইল হয়ে নীরব বাগ তৈরি করে।', 'C mein yeh valid expression hai, silent bug banata hai.') },
        ],
        hint: L('Assignment returns the assigned value in C.', 'C-তে অ্যাসাইনমেন্ট বসানো মানটিই ফেরত দেয়।', 'Assignment assigned value return karta hai.'),
      },
      {
        id: 'c02-q3',
        kind: 'state',
        prompt: L('After `int a = 1, b = 1; int r = (a == 1) || (++b > 1);`, what is b?', 'এটি চলার পর b কত হবে?', 'Iske baad b ki value kya hogi?'),
        options: [
          { id: 'a', label: '1', isCorrect: true, feedback: L('Right! Because a == 1 is true, || short-circuits and never runs ++b!', 'সঠিক! বাম পাশ সত্য হওয়ায় || ডান পাশের ++b চালায়ই না!', 'Bilkul sahi! Left true hone par || short-circuit karke ++b skip karta hai!') },
          { id: 'b', label: '2', isCorrect: false, feedback: L('|| skips its right side whenever the left side is already true.', 'বাম পাশ সত্য হলে || ডান পাশ বাদ দেয়।', 'Left true hone par || right side ko skip karta hai.') },
        ],
        hint: L('Think about || short-circuiting.', '|| শর্ট-সার্কিটের নিয়ম মনে করুন।', '|| short-circuiting yaad karo.'),
      },
    ],
    conceptGate: {
      prompt: L(
        'Explain in your own words: (1) how short-circuit evaluation works in && and ||, and (2) why omitting break in a switch case changes behavior.',
        'নিজের ভাষায় ব্যাখ্যা করুন: (১) && ও ||-এ শর্ট-সার্কিট কীভাবে কাজ করে, এবং (২) switch case-এ break না দিলে কী হয়?',
        'Apne shabdon mein samjhao: (1) && aur || mein short-circuit kaise kaam karta hai, aur (2) switch case mein break na dene se kya hota hai?'
      ),
      rubricPoints: [
        'Explains && stops on false left operand and || stops on true left operand without evaluating the right operand.',
        'Explains switch fall-through: missing break lets control continue directly into the following cases.',
      ],
      modelIdea: L(
        '&& skips its right operand if the left is 0 (false), and || skips its right operand if the left is non-zero (true), preventing crashes or unwanted side effects. In a switch statement, case labels are entry jumps—without break, execution falls straight into subsequent cases.',
        '&&-এ বাম পাশ মিথ্যা হলে এবং ||-এ বাম পাশ সত্য হলে ডান পাশ আর চলে না। switch-এ break না দিলে কন্ট্রোল নিচের case-গুলোতেও ঢুকে পড়ে।',
        '&& mein left false par aur || mein left true par right side skip hota hai. switch mein break na lagane par control niche ke cases mein fall-through kar jaata hai.'
      ),
      fallbackChecks: [
        {
          id: 'c02-fb1',
          kind: 'state',
          prompt: L('Deep Check 1: int p = 4; int q = ++p + 2; What are p and q?', 'গভীর যাচাই ১: int p = 4; int q = ++p + 2; এর পর p ও q কত?', 'Deep Check 1: int p = 4; int q = ++p + 2; ke baad p aur q kya honge?'),
          options: [
            { id: 'a', label: 'p = 5, q = 7', isCorrect: true, feedback: L('Correct! ++p increments p to 5 first, then 5 + 2 = 7.', 'সঠিক! আগে ++p = 5, তারপর 5 + 2 = 7।', 'Sahi! Pehle ++p = 5, phir 5 + 2 = 7.') },
            { id: 'b', label: 'p = 5, q = 6', isCorrect: false, feedback: L('Pre-increment updates BEFORE addition.', 'প্রি-ইনক্রিমেন্ট যোগের আগেই মান বাড়ায়।', 'Pre-increment add hone se pehle badhta hai.') },
          ],
          hint: L('++ before p means increment first.', 'p-এর আগে ++ মানে আগে বাড়বে।', 'p se pehle ++ matlab pehle increment.'),
        },
        {
          id: 'c02-fb2',
          kind: 'output',
          prompt: L('Deep Check 2: What does printf("%d", 10 > 5 > 0); print?', 'গভীর যাচাই ২: printf("%d", 10 > 5 > 0); কী প্রিন্ট করবে?', 'Deep Check 2: printf("%d", 10 > 5 > 0); kya print karega?'),
          options: [
            { id: 'a', label: '1', isCorrect: true, feedback: L('Correct! (10 > 5) is 1, then (1 > 0) is 1.', 'সঠিক! (10 > 5) = 1, তারপর (1 > 0) = 1।', 'Sahi! (10 > 5) = 1, phir (1 > 0) = 1.') },
            { id: 'b', label: '0', isCorrect: false, feedback: L('Trace left-to-right: 10 > 5 gives 1, and 1 > 0 is 1.', 'বাম থেকে ডানে (10 > 5) = 1 এবং (1 > 0) = 1।', 'Left-to-right: 10 > 5 = 1, aur 1 > 0 = 1.') },
          ],
          hint: L('> evaluates left-to-right returning 0 or 1.', '> বাম থেকে ডানে 0 বা 1 দেয়।', '> left-to-right 0 ya 1 return karta hai.'),
        },
      ],
    },
  },

  // =========================================================================
  // TOPIC 03: Loops & Iteration Tracing
  // =========================================================================
  {
    id: 'c-03-loops-tracing',
    sequence: 3,
    moduleNumber: 1,
    title: L(
      'Loops & Iteration Tracing (for, while, do-while)',
      'লুপ ও ইটারেশন ট্রেসিং (for, while, do-while)',
      'Loops & Iteration Tracing (for, while, do-while)'
    ),
    summary: L(
      'Trace initialization, condition, body, and update order; master break vs continue and eliminate off-by-one loop bugs.',
      'ইনিশিয়ালাইজেশন, শর্ত, বডি ও আপডেটের ক্রম ট্রেস করুন; break বনাম continue এবং off-by-one ভুল দূর করুন।',
      'Init, condition, body aur update ka order trace karo; break vs continue aur off-by-one loop bugs khatam karo.'
    ),
    estimatedMinutes: 14,
    keyConcepts: [
      L('for loop 4-part cycle', 'for লুপের ৪-ধাপ চক্র', 'for loop 4-part cycle'),
      L('break vs continue jump', 'break বনাম continue', 'break vs continue'),
      L('do-while runs at least once', 'do-while অন্তত একবার চলে', 'do-while runs at least once'),
    ],
    conceptBlocks: [
      {
        heading: L(
          'A for loop follows strict order: Init -> Check -> Body -> Update -> Check',
          'for লুপের কঠোর ক্রম: Init -> শর্ত যাচাই -> বডি -> আপডেট -> শর্ত যাচাই',
          'for loop ka strict order: Init -> Check -> Body -> Update -> Check'
        ),
        body: L(
          'In for (int i = 1; i <= 4; i++), i++ runs AFTER the body finishes, and the loop exits when i reaches 5. continue skips the rest of the current iteration and jumps to the update, whereas break exits the entire loop immediately.',
          'for (int i = 1; i <= 4; i++)-এ বডির শেষে i++ চলে এবং i = 5 হলে লুপ থামে। continue শুধু চলতি ধাপের বাকি অংশ বাদ দিয়ে আপডেটে যায়, কিন্তু break পুরো লুপ বন্ধ করে দেয়।',
          'for (int i = 1; i <= 4; i++) mein body ke baad i++ chalta hai aur i = 5 par loop rukta hai. continue sirf current iteration skip karke update par jaata hai, jabki break poora loop exit kar deta hai.'
        ),
        keyRule: L(
          'Rule: Always trace boundary values (first iteration, skip/break iteration, exit value of i) in a trace table.',
          'নিয়ম: সবসময় প্রথম ধাপ, স্কিপ ধাপ এবং লুপ থামার সময় i-এর মান ট্রেস টেবিলে যাচাই করুন।',
          'Rule: Hamesha first iteration, skip/break step aur final exit value of i trace table mein check karo.'
        ),
      },
    ],
    programTitle: L(
      'Selective Sum with continue & Loop Exit Trace',
      'continue সহ নির্বাচিত যোগফল ও লুপ এক্সিট ট্রেস',
      'Selective Sum with continue & Loop Exit Trace'
    ),
    programCode: [
      '#include <stdio.h>',
      'int main(void) {',
      '    int sum = 0;',
      '    for (int i = 1; i <= 4; i++) {',
      '        if (i == 3) continue;',
      '        sum += i;',
      '    }',
      '    printf("sum=%d\\n", sum);',
      '    return 0;',
      '}',
    ].join('\n'),
    lineExplanations: [
      { line: 1, role: L('Header', 'হেডার', 'Header'), whatItDoes: L('Includes stdio.h.', 'stdio.h যুক্ত করে।', 'stdio.h include karta hai.'), whyItMatters: L('Needed for printf.', 'printf-এর জন্য।', 'printf ke liye zaroori.') },
      { line: 2, role: L('Entry Point', 'মূল ফাংশন', 'Entry Point'), whatItDoes: L('Starts main().', 'main() শুরু করে।', 'main() start karta hai.'), whyItMatters: L('Program entry.', 'প্রোগ্রাম শুরু।', 'Program entry.') },
      { line: 3, role: L('Accumulator Init', 'যোগফল ইনিশিয়ালাইজ', 'Accumulator Init'), whatItDoes: L('Sets sum = 0 before looping.', 'লুপের আগে sum = 0 সেট করে।', 'Loop se pehle sum = 0 set karta hai.'), whyItMatters: L('Without = 0, numbers add onto random garbage!', '= 0 না দিলে গারবেজ সংখ্যার সাথে যোগ হবে!', '= 0 bhoolne par garbage value mein addition hoga!'), isKeyLine: true },
      { line: 4, role: L('for Header', 'for লুপ হেডার', 'for Header'), whatItDoes: L('Sets i = 1 once, repeats while i <= 4, increments i++ after every iteration.', 'একবার i = 1 করে, i <= 4 সত্য থাকলে চলে, প্রতি ধাপের শেষে i++ করে।', 'Ek baar i = 1, jab tak i <= 4 true hai chalta hai, har step ke baad i++.'), whyItMatters: L('i is scoped strictly inside the for loop.', 'i শুধু লুপের ভেতরেই থাকে।', 'i ka scope sirf loop tak rehta hai.'), isKeyLine: true },
      { line: 5, role: L('continue Guard', 'continue শর্ত', 'continue Guard'), whatItDoes: L('When i == 3, skips line 6 and jumps directly to i++ in the for header.', 'i == 3 হলে লাইন ৬ বাদ দিয়ে সরাসরি i++-এ যায়।', 'i == 3 par line 6 skip karke seedha i++ update par jaata hai.'), whyItMatters: L('Unlike break, i = 4 still runs!', 'break-এর মতো লুপ থামে না—i = 4 ঠিকই চলে!', 'break ki tarah loop nahi toot-ta—i = 4 chalega!'), isKeyLine: true },
      { line: 6, role: L('Accumulate', 'যোগফল আপডেট', 'Accumulate'), whatItDoes: L('Adds i into sum (1 + 2 + 4 = 7).', 'i-কে sum-এ যোগ করে (1 + 2 + 4 = 7)।', 'i ko sum mein add karta hai (1 + 2 + 4 = 7).'), whyItMatters: L('Skipped only when i == 3.', 'শুধু i == 3 বাদ পড়ে।', 'Sirf i == 3 par skip hota hai.'), isKeyLine: true },
      { line: 7, role: L('Loop End Brace', 'লুপ সমাপ্তি', 'Loop End Brace'), whatItDoes: L('Triggers i++ and re-checks i <= 4.', 'i++ চালিয়ে শর্ত আবার যাচাই করে।', 'i++ chala kar condition phir check karta hai.'), whyItMatters: L('Marks end of iteration.', 'একটি ধাপের সমাপ্তি।', 'Iteration end.') },
      { line: 8, role: L('Final Output', 'চূড়ান্ত আউটপুট', 'Final Output'), whatItDoes: L('Prints "sum=7" after loop exits at i = 5.', 'লুপ শেষে "sum=7" প্রিন্ট করে।', 'Loop ke baad "sum=7" print karta hai.'), whyItMatters: L('Runs once outside the loop.', 'লুপের বাইরে একবারই চলে।', 'Loop ke bahar sirf ek baar chalta hai.'), isKeyLine: true },
      { line: 9, role: L('Return 0', 'সমাপ্তি 0', 'Return 0'), whatItDoes: L('Exits with 0.', '0 ফেরত দেয়।', '0 return karta hai.'), whyItMatters: L('Clean exit.', 'সফল সমাপ্তি।', 'Clean exit.') },
      { line: 10, role: L('Close main()', 'main() সমাপ্তি', 'Close main()'), whatItDoes: L('Closes main().', 'main() বন্ধ করে।', 'main() close karta hai.'), whyItMatters: L('End of block.', 'ব্লক সমাপ্তি।', 'Block end.') },
    ],
    traceColumns: ['Step', 'i', 'i<=4?', 'Action', 'sum'],
    dryRunFrames: [
      {
        stepNumber: 1,
        activeLine: 3,
        phase: L('Init sum', 'sum = 0', 'Init sum'),
        narration: L('Initialize accumulator sum = 0.', 'যোগফল রাখতে sum = 0 সেট হলো।', 'Accumulator sum = 0 initialize hua.'),
        variables: [{ name: 'sum', type: 'int', address: '0x1000', value: '0', changed: true }],
        stdout: [],
        traceRow: { Step: '1', i: '—', 'i<=4?': '—', Action: 'sum=0', sum: '0' },
      },
      {
        stepNumber: 2,
        activeLine: 6,
        phase: L('i=1', 'ধাপ i=1', 'i=1'),
        narration: L('i=1 passes (1<=4), 1==3 is false -> sum becomes 1.', 'i=1 শর্ত পূরণ করে -> sum হয় 1।', 'i=1 par condition true -> sum = 1.'),
        variables: [
          { name: 'sum', type: 'int', address: '0x1000', value: '1', changed: true },
          { name: 'i', type: 'int', address: '0x1004', value: '1', changed: true },
        ],
        stdout: [],
        traceRow: { Step: '2', i: '1', 'i<=4?': 'TRUE', Action: 'sum += 1', sum: '1' },
      },
      {
        stepNumber: 3,
        activeLine: 6,
        phase: L('i=2', 'ধাপ i=2', 'i=2'),
        narration: L('i=2 passes (2<=4) -> sum becomes 1 + 2 = 3.', 'i=2 শর্ত পূরণ করে -> sum = 3।', 'i=2 par condition true -> sum = 3.'),
        variables: [
          { name: 'sum', type: 'int', address: '0x1000', value: '3', changed: true },
          { name: 'i', type: 'int', address: '0x1004', value: '2', changed: true },
        ],
        stdout: [],
        traceRow: { Step: '3', i: '2', 'i<=4?': 'TRUE', Action: 'sum += 2', sum: '3' },
        predictionCheck: {
          prompt: L('At i = 3, `if (i == 3) continue;` executes. What happens to sum and does i = 4 run?', 'i = 3-এ continue চললে sum-এর কী হবে এবং i = 4 কি চলবে?', 'i = 3 par continue chalne se sum kya hoga aur kya i = 4 chalega?'),
          options: [
            { id: 'a', label: 'sum stays 3, and loop continues to i = 4', isCorrect: true, feedback: L('Exact! continue skips only this iteration and jumps to i++.', 'একদম ঠিক! continue শুধু এই ধাপ বাদ দিয়ে i++-এ যায়।', 'Bilkul sahi! continue sirf i=3 skip karke i++ par jaata hai.') },
            { id: 'b', label: 'sum stays 3, and loop exits immediately', isCorrect: false, feedback: L('That would be break, not continue!', 'সেটা break-এ হতো, continue-তে নয়!', 'Woh break mein hota hai, continue mein nahi!') },
          ],
        },
      },
      {
        stepNumber: 4,
        activeLine: 5,
        phase: L('Skip i=3', 'i=3 বাদ', 'Skip i=3'),
        narration: L('i=3 triggers continue! Line 6 is skipped; control jumps to i++.', 'i=3-এ continue চলায় sum += i বাদ পড়ে।', 'i=3 par continue chalta hai aur line 6 skip hoti hai.'),
        variables: [
          { name: 'sum', type: 'int', address: '0x1000', value: '3' },
          { name: 'i', type: 'int', address: '0x1004', value: '3', changed: true },
        ],
        stdout: [],
        traceRow: { Step: '4', i: '3', 'i<=4?': 'TRUE', Action: 'continue', sum: '3' },
      },
      {
        stepNumber: 5,
        activeLine: 6,
        phase: L('i=4', 'ধাপ i=4', 'i=4'),
        narration: L('i=4 passes -> sum becomes 3 + 4 = 7. Next i=5 exits loop.', 'i=4-এ sum = 3 + 4 = 7। পরের ধাপে i=5 হয়ে লুপ থামে।', 'i=4 par sum = 7. Agle step mein i=5 par loop exit hota hai.'),
        variables: [
          { name: 'sum', type: 'int', address: '0x1000', value: '7', changed: true },
          { name: 'i', type: 'int', address: '0x1004', value: '4', changed: true },
        ],
        stdout: [],
        traceRow: { Step: '5', i: '4', 'i<=4?': 'TRUE', Action: 'sum += 4', sum: '7' },
      },
      {
        stepNumber: 6,
        activeLine: 8,
        phase: L('Print sum=7', 'sum=7 প্রিন্ট', 'Print sum=7'),
        narration: L('Loop ended at i=5. Prints "sum=7".', 'i=5-এ লুপ শেষ হয়ে "sum=7" প্রিন্ট করে।', 'i=5 par loop khatam hokar "sum=7" print hota hai.'),
        variables: [{ name: 'sum', type: 'int', address: '0x1000', value: '7' }],
        stdout: ['sum=7'],
        traceRow: { Step: '6', i: '5 (exit)', 'i<=4?': 'FALSE', Action: 'printf', sum: '7' },
      },
    ],
    traceQuiz: [
      {
        id: 'c03-q1',
        kind: 'output',
        prompt: L('How many times does this do-while body run?', 'এই do-while লুপের বডি কতবার চলবে?', 'Is do-while loop ki body kitni baar chalegi?'),
        codeSnippet: 'int n = 10;\ndo {\n  printf("%d ", n);\n  n++;\n} while (n < 5);',
        options: [
          { id: 'a', label: '0 times', isCorrect: false, feedback: L('do-while checks AFTER running the body, so it always runs at least once.', 'do-while বডি চালানোর পরে শর্ত দেখে, তাই অন্তত একবার চলবে।', 'do-while condition baad mein check karta hai, kam se kam 1 baar zaroor chalta hai.') },
          { id: 'b', label: '1 time (prints 10)', isCorrect: true, feedback: L('Correct! Prints 10, sets n=11, sees 11 < 5 is false, and stops.', 'সঠিক! 10 প্রিন্ট করে n=11 হয়, তারপর থামে।', 'Sahi! 10 print karke n=11 hota hai, phir ruk jaata hai.') },
          { id: 'c', label: 'Infinite loop', isCorrect: false, feedback: L('11 < 5 is false immediately.', '11 < 5 মিথ্যা হওয়ায় সঙ্গে সঙ্গে থামে।', '11 < 5 turant false ho jaata hai.') },
        ],
        hint: L('do-while is exit-controlled.', 'do-while এক্সিট-কন্ট্রোলড লুপ।', 'do-while exit-controlled hai.'),
      },
      {
        id: 'c03-q2',
        kind: 'bug',
        prompt: L('Why does this while loop hang forever at i == 2?', 'i == 2-এ এই while লুপ কেন অসীম লুপ হয়ে যায়?', 'i == 2 par yeh while loop infinite loop kyun ban jaata hai?'),
        codeSnippet: 'int i = 0;\nwhile (i < 5) {\n  if (i == 2) continue;\n  i++;\n}',
        options: [
          { id: 'a', label: 'continue jumps back to while(i < 5) BEFORE i++ runs, keeping i == 2 forever', isCorrect: true, feedback: L('Exactly! Unlike a for loop, a while loop has no header update.', 'একদম ঠিক! while লুপে continue নিচের i++ বাদ দিয়ে দেয়।', 'Bilkul sahi! while loop mein continue neeche wala i++ skip kar deta hai.') },
          { id: 'b', label: 'continue is illegal in while loops', isCorrect: false, feedback: L('continue is legal; you just must increment i before continue.', 'continue বৈধ, শুধু তার আগে i বাড়াতে হয়।', 'continue valid hai, bas usse pehle i++ karna padta hai.') },
        ],
        hint: L('Check whether i++ executes when continue triggers.', 'continue চললে i++ চলে কি না দেখুন।', 'Dekho continue par i++ chalta hai ya nahi.'),
      },
      {
        id: 'c03-q3',
        kind: 'state',
        prompt: L('What is i right AFTER `int i; for (i = 0; i < 4; i++) {}` finishes?', 'লুপ শেষ হওয়ার পর i-এর মান কত হবে?', 'Loop khatam hone ke baad i ki value kya hogi?'),
        options: [
          { id: 'a', label: '3', isCorrect: false, feedback: L('At i = 3, 3 < 4 is true, so i++ runs one more time to 4.', 'i = 3-এ শর্ত সত্য থাকে, তাই বেড়ে 4 হয়।', 'i = 3 par condition true hai, toh i++ hokar 4 banta hai.') },
          { id: 'b', label: '4', isCorrect: true, feedback: L('Right! The loop exits on the first value failing i < 4, which is 4.', 'সঠিক! i = 4-এ শর্ত মিথ্যা হয়ে লুপ থামে।', 'Sahi! i = 4 par i < 4 fail hota hai aur loop exit hota hai.') },
        ],
        hint: L('The loop stops on the first value making i < 4 false.', 'প্রথম যে মানে i < 4 মিথ্যা হয়।', 'Pehli value jis par i < 4 false ho.'),
      },
    ],
    conceptGate: {
      prompt: L(
        'Explain in your own words: (1) the difference between break and continue, and (2) why continue inside a while loop can cause an infinite loop when a for loop would not.',
        'নিজের ভাষায় ব্যাখ্যা করুন: (১) break ও continue-এর পার্থক্য কী, এবং (২) while লুপে continue কেন অসীম লুপ তৈরি করতে পারে?',
        'Apne shabdon mein samjhao: (1) break aur continue ka difference, aur (2) while loop mein continue infinite loop kyun bana sakta hai jabki for loop mein nahi?'
      ),
      rubricPoints: [
        'Distinguishes break (exits the loop completely) from continue (skips remaining body of current iteration only).',
        'Explains that for-loop continue still runs the header update (i++), while while-loop continue jumps directly to the condition check, bypassing an i++ at the bottom.',
      ],
      modelIdea: L(
        'break exits the entire loop immediately, while continue skips only the rest of the current iteration. In a for loop, continue still executes the header update (i++), whereas in a while loop it jumps back to the condition check and skips any i++ placed at the bottom—trapping the loop forever.',
        'break পুরো লুপ থামায়, আর continue শুধু চলতি ধাপের বাকি অংশ বাদ দেয়। for লুপে continue হেডারের i++ চালায়, কিন্তু while লুপে নিচের i++ বাদ পড়ে অসীম লুপ হতে পারে।',
        'break poora loop band karta hai, continue sirf current iteration skip karta hai. for loop mein continue header ka i++ chalata hai, par while loop mein neeche wala i++ skip hokar infinite loop ban jaata hai.'
      ),
      fallbackChecks: [
        {
          id: 'c03-fb1',
          kind: 'output',
          prompt: L('Deep Check 1: What does for(int i=1;i<=5;i++){ if(i==3) break; printf("%d",i); } print?', 'গভীর যাচাই ১: এই লুপ কী প্রিন্ট করবে?', 'Deep Check 1: Yeh loop kya print karega?'),
          options: [
            { id: 'a', label: '12', isCorrect: true, feedback: L('Correct! Prints 1 and 2, then breaks at 3.', 'সঠিক! 1 ও 2 প্রিন্ট হয়ে 3-এ break হয়।', 'Sahi! 1 aur 2 print hokar 3 par break hota hai.') },
            { id: 'b', label: '1245', isCorrect: false, feedback: L('1245 would be continue, not break.', '1245 হতো continue হলে।', '1245 continue se hota, break se nahi.') },
          ],
          hint: L('break exits immediately.', 'break সঙ্গে সঙ্গে থামিয়ে দেয়।', 'break turant exit karta hai.'),
        },
        {
          id: 'c03-fb2',
          kind: 'state',
          prompt: L('Deep Check 2: How many stars does `for(int i=0;i<3;i++) for(int j=0;j<2;j++) printf("*");` print?', 'গভীর যাচাই ২: মোট কয়টি * প্রিন্ট হবে?', 'Deep Check 2: Total kitne * print honge?'),
          options: [
            { id: 'a', label: '6', isCorrect: true, feedback: L('Correct! 3 outer × 2 inner = 6.', 'সঠিক! ৩ × ২ = ৬।', 'Sahi! 3 × 2 = 6.') },
            { id: 'b', label: '5', isCorrect: false, feedback: L('Nested loops multiply (3 × 2 = 6).', 'নেস্টেড লুপ গুণ হয় (3 × 2 = 6)।', 'Nested loops multiply hote hain.') },
          ],
          hint: L('Multiply outer count by inner count.', 'বাইরের ও ভেতরের সংখ্যা গুণ করুন।', 'Outer × inner multiply karo.'),
        },
      ],
    },
  },
];
