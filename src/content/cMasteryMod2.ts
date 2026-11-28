import type { CTopic, LocalizedText } from '../types/cMastery.ts';

const L = (en: string, bn: string, hinglish: string): LocalizedText => ({
  en,
  bn,
  hinglish,
});

export const C_MASTERY_MOD_2: CTopic[] = [
  // =========================================================================
  // TOPIC 04: Functions, Scope & Pass-by-Value
  // =========================================================================
  {
    id: 'c-04-functions-scope',
    sequence: 4,
    moduleNumber: 2,
    title: L(
      'Functions, Scope & Pass-by-Value',
      'ফাংশন, স্কোপ ও পাস-বাই-ভ্যালু (Pass-by-Value)',
      'Functions, Scope & Pass-by-Value'
    ),
    summary: L(
      'See how C pushes separate stack frames per call, why pass-by-value copies arguments, and how static locals preserve values across calls.',
      'প্রতিটি ফাংশন কলে আলাদা স্ট্যাক ফ্রেম, পাস-বাই-ভ্যালু কপি এবং static লোকাল ভেরিয়েবলের আচরণ বুঝুন।',
      'Dekho har function call par naya stack frame kaise banta hai, pass-by-value copy kyun hoti hai aur static locals kaise persist karte hain.'
    ),
    estimatedMinutes: 14,
    keyConcepts: [
      L('Function prototype & return', 'ফাংশন প্রোটোটাইপ ও return', 'Function prototype & return'),
      L('Pass-by-value copies on stack', 'পাস-বাই-ভ্যালু কপি', 'Pass-by-value copies'),
      L('Local vs static lifetime', 'লোকাল বনাম static লাইফটাইম', 'Local vs static lifetime'),
    ],
    conceptBlocks: [
      {
        heading: L(
          'C always passes arguments by value—a copy lives in the callee\'s stack frame',
          'C সবসময় পাস-বাই-ভ্যালু ব্যবহার করে—কল করা ফাংশনে ভেরিয়েবলের কপি যায়',
          'C hamesha pass-by-value use karta hai—callee frame mein sirf copy jaati hai'
        ),
        body: L(
          'Calling addTen(x) pushes a fresh stack frame with its own parameter n at a different RAM address. Mutating n changes only that copy; when addTen returns, its frame is destroyed and main()\'s x stays untouched unless you capture the return value.',
          'addTen(x) কল করলে ভিন্ন RAM অ্যাড্রেসে n নামে কপি নিয়ে নতুন স্ট্যাক ফ্রেম তৈরি হয়। n বদলালে শুধু কপি বদলায়; ফাংশন শেষে ফ্রেম মুছে যায় এবং main()-এর x অপরিবর্তিত থাকে।',
          'addTen(x) call karne par alag RAM address par n copy ke saath naya stack frame banta hai. n badalne par sirf copy badalti hai; return par frame destroy hota hai aur main() ka x unchanged rehta hai.'
        ),
        keyRule: L(
          'Rule: Without pointers, update a caller variable by returning the new value and assigning it (y = addTen(x);).',
          'নিয়ম: পয়েন্টার ছাড়া মান আপডেট করতে return ভ্যালু নিয়ে অ্যাসাইন করুন (y = addTen(x);)।',
          'Rule: Bina pointers ke update karne ke liye return value assign karo (y = addTen(x);).'
        ),
      },
    ],
    programTitle: L(
      'Stack Frame Copy vs Return Value Dry Run',
      'স্ট্যাক ফ্রেম কপি বনাম রিটার্ন ভ্যালু ড্রাই-রান',
      'Stack Frame Copy vs Return Value Dry Run'
    ),
    programCode: [
      '#include <stdio.h>',
      'int addTen(int n) {',
      '    n = n + 10;',
      '    return n;',
      '}',
      'int main(void) {',
      '    int x = 5;',
      '    int y = addTen(x);',
      '    printf("x=%d y=%d\\n", x, y);',
      '    return 0;',
      '}',
    ].join('\n'),
    lineExplanations: [
      { line: 1, role: L('Header', 'হেডার', 'Header'), whatItDoes: L('Includes stdio.h.', 'stdio.h যুক্ত করে।', 'stdio.h include karta hai.'), whyItMatters: L('Needed for printf.', 'printf-এর জন্য।', 'printf ke liye.') },
      { line: 2, role: L('Function Header', 'ফাংশন ডিক্লেয়ারেশন', 'Function Header'), whatItDoes: L('Defines addTen taking copy parameter int n and returning int.', 'int n কপি নিয়ে int ফেরত দেওয়ার addTen তৈরি করে।', 'addTen define karta hai jo int n copy leta hai aur int return karta hai.'), whyItMatters: L('Defining above main() serves as its prototype.', 'main()-এর ওপরে থাকায় আলাদা প্রোটোটাইপ লাগে না।', 'main() ke upar hone se prototype alag nahi likhna padta.'), isKeyLine: true },
      { line: 3, role: L('Mutate Local Copy', 'কপি পরিবর্তন', 'Mutate Local Copy'), whatItDoes: L('Updates addTen::n at 0x2000 from 5 to 15.', '0x2000-এ থাকা addTen::n-কে 5 থেকে 15 করে।', 'addTen::n (0x2000) ko 5 se 15 banata hai.'), whyItMatters: L('main::x at 0x1000 is completely untouched!', '0x1000-এ থাকা main::x একদমই বদলায় না!', 'main::x (0x1000) bilkul unchanged rehta hai!'), isKeyLine: true },
      { line: 4, role: L('Return Value', 'মান ফেরত', 'Return Value'), whatItDoes: L('Returns 15 to caller and destroys addTen\'s stack frame.', 'কলারের কাছে 15 ফেরত পাঠায় ও ফ্রেম মুছে দেয়।', 'Caller ko 15 return karke addTen ka frame destroy karta hai.'), whyItMatters: L('Every non-void function must return a value.', 'int ফাংশনকে মান ফেরত দিতেই হবে।', 'Non-void function mein return zaroori hai.'), isKeyLine: true },
      { line: 5, role: L('End Function', 'ফাংশন সমাপ্তি', 'End Function'), whatItDoes: L('Closes addTen().', 'addTen() শেষ করে।', 'addTen() band karta hai.'), whyItMatters: L('Local n dies here.', 'এখানে লোকাল n-এর আয়ু শেষ।', 'Local n yahan khatam hota hai.') },
      { line: 6, role: L('Entry Point', 'মূল ফাংশন', 'Entry Point'), whatItDoes: L('Execution starts here at main(), not line 2.', 'প্রোগ্রাম লাইন ২ নয়, এখানে main() থেকে শুরু হয়।', 'Program line 2 se nahi, yahan main() se start hota hai.'), whyItMatters: L('Helper functions run only when called.', 'ফাংশন কল না করলে চলে না।', 'Helper functions tabhi chalte hain jab call hon.'), isKeyLine: true },
      { line: 7, role: L('Caller Local', 'কলার ভেরিয়েবল', 'Caller Local'), whatItDoes: L('Allocates main::x = 5 at 0x1000.', 'main()-এর ফ্রেমে 0x1000-এ x = 5 তৈরি করে।', 'main() frame mein 0x1000 par x = 5 banata hai.'), whyItMatters: L('Original variable in main().', 'main()-এর আসল ভেরিয়েবল।', 'main() ka original variable.') },
      { line: 8, role: L('Function Call', 'ফাংশন কল', 'Function Call'), whatItDoes: L('Passes copy of 5 into addTen and stores returned 15 in y.', '5-এর কপি addTen-এ পাঠিয়ে ফেরত আসা 15 y-এ রাখে।', '5 ki copy addTen ko bhejkar return hua 15 y mein rakhta hai.'), whyItMatters: L('Captures the result without touching x.', 'x না বদলে ফলাফল y-এ ধরে রাখে।', 'x ko touch kiye bina result y mein store hota hai.'), isKeyLine: true },
      { line: 9, role: L('Print Result', 'আউটপুট প্রিন্ট', 'Print Result'), whatItDoes: L('Prints "x=5 y=15" proving pass-by-value.', '"x=5 y=15" প্রিন্ট করে পাস-বাই-ভ্যালু প্রমাণ করে।', '"x=5 y=15" print karke pass-by-value prove karta hai.'), whyItMatters: L('Shows x stayed 5.', 'দেখায় x আগের মতোই 5 আছে।', 'Dikhata hai x 5 hi raha.'), isKeyLine: true },
      { line: 10, role: L('Return 0', 'সমাপ্তি 0', 'Return 0'), whatItDoes: L('Exits cleanly.', 'সফলভাবে শেষ হয়।', 'Clean exit.'), whyItMatters: L('Signals success.', 'সফল সমাপ্তি।', 'Success signal.') },
      { line: 11, role: L('Close main()', 'main() সমাপ্তি', 'Close main()'), whatItDoes: L('Closes main() and reclaims x, y.', 'main() শেষ করে x, y মুক্ত করে।', 'main() close karta hai.'), whyItMatters: L('End of program.', 'প্রোগ্রাম শেষ।', 'Program end.') },
    ],
    traceColumns: ['Line', 'Frame', 'main:x', 'addTen:n', 'main:y'],
    dryRunFrames: [
      {
        stepNumber: 1,
        activeLine: 7,
        phase: L('main() starts', 'main() শুরু', 'main() starts'),
        narration: L('Execution begins in main(). x = 5 is created at 0x1000.', 'main() শুরু হয় এবং 0x1000-এ x = 5 তৈরি হয়।', 'Execution main() mein start hota hai. 0x1000 par x = 5 bana.'),
        variables: [{ name: 'main::x', type: 'int', address: '0x1000', value: '5', changed: true }],
        callStack: [{ fnName: 'main()', locals: 'x=5', status: 'active' }],
        stdout: [],
        traceRow: { Line: 'L7', Frame: 'main', 'main:x': '5', 'addTen:n': '—', 'main:y': '—' },
      },
      {
        stepNumber: 2,
        activeLine: 2,
        phase: L('Push addTen', 'addTen ফ্রেম পুশ', 'Push addTen'),
        narration: L('main() pauses at line 8; addTen gets a new frame with copy n = 5 at 0x2000.', 'main() অপেক্ষা করে; addTen-এ 0x2000-এ কপি n = 5 তৈরি হয়।', 'main() wait karta hai; addTen ke naye frame mein 0x2000 par copy n = 5 banti hai.'),
        variables: [
          { name: 'main::x', type: 'int', address: '0x1000', value: '5' },
          { name: 'addTen::n', type: 'int (copy)', address: '0x2000', value: '5', changed: true },
        ],
        callStack: [
          { fnName: 'addTen(5)', locals: 'n=5', status: 'active' },
          { fnName: 'main()', locals: 'x=5 (waiting)', status: 'waiting' },
        ],
        stdout: [],
        traceRow: { Line: 'L2', Frame: 'addTen', 'main:x': '5', 'addTen:n': '5', 'main:y': '—' },
        predictionCheck: {
          prompt: L('When Line 3 (`n = n + 10;`) runs, which RAM address changes?', 'লাইন ৩ চললে RAM-এর কোন অ্যাড্রেস বদলাবে?', 'Line 3 chalne par kaunsa RAM address badlega?'),
          options: [
            { id: 'a', label: 'Only 0x2000 (addTen::n -> 15); 0x1000 (main::x) stays 5', isCorrect: true, feedback: L('Exact! Separate stack frames mean separate memory cells.', 'একদম ঠিক! আলাদা ফ্রেম মানে আলাদা মেমোরি সেল।', 'Bilkul sahi! Alag stack frames ka matlab alag memory cells.') },
            { id: 'b', label: 'Both 0x1000 and 0x2000 become 15', isCorrect: false, feedback: L('Pass-by-value copies 5; addTen does not even know 0x1000 exists!', 'পাস-বাই-ভ্যালু শুধু কপি পাঠায়; addTen 0x1000 চেনেই না!', 'Pass-by-value sirf copy bhejta hai; addTen ko 0x1000 ka pata hi nahi!') },
          ],
        },
      },
      {
        stepNumber: 3,
        activeLine: 3,
        phase: L('Mutate copy n', 'কপি n আপডেট', 'Mutate copy n'),
        narration: L('addTen::n becomes 15 at 0x2000 while main::x at 0x1000 stays 5.', 'addTen::n 15 হয় কিন্তু main::x আগের মতোই 5 থাকে।', 'addTen::n 15 banta hai jabki main::x 5 hi rehta hai.'),
        variables: [
          { name: 'main::x', type: 'int', address: '0x1000', value: '5' },
          { name: 'addTen::n', type: 'int (copy)', address: '0x2000', value: '15', changed: true },
        ],
        callStack: [
          { fnName: 'addTen(5)', locals: 'n=15', status: 'active' },
          { fnName: 'main()', locals: 'x=5 (waiting)', status: 'waiting' },
        ],
        stdout: [],
        traceRow: { Line: 'L3', Frame: 'addTen', 'main:x': '5', 'addTen:n': '15', 'main:y': '—' },
      },
      {
        stepNumber: 4,
        activeLine: 4,
        phase: L('Return 15 & Pop', '15 ফেরত ও ফ্রেম পপ', 'Return 15 & Pop'),
        narration: L('addTen returns 15, pops its frame, and main() stores y = 15.', 'addTen 15 ফেরত দিয়ে ফ্রেম মুছে ফেলে, এবং main() y = 15 সংরক্ষণ করে।', 'addTen 15 return karke frame pop karta hai, main() y = 15 store karta hai.'),
        variables: [
          { name: 'main::x', type: 'int', address: '0x1000', value: '5' },
          { name: 'main::y', type: 'int', address: '0x1004', value: '15', changed: true },
        ],
        callStack: [{ fnName: 'main()', locals: 'x=5, y=15', status: 'active' }],
        stdout: [],
        traceRow: { Line: 'L8', Frame: 'main', 'main:x': '5', 'addTen:n': '(popped)', 'main:y': '15' },
      },
      {
        stepNumber: 5,
        activeLine: 9,
        phase: L('Print Result', 'আউটপুট প্রিন্ট', 'Print Result'),
        narration: L('Prints "x=5 y=15" to console.', 'কনসোলে "x=5 y=15" প্রিন্ট হয়।', 'Console par "x=5 y=15" print hota hai.'),
        variables: [
          { name: 'main::x', type: 'int', address: '0x1000', value: '5' },
          { name: 'main::y', type: 'int', address: '0x1004', value: '15' },
        ],
        stdout: ['x=5 y=15'],
        traceRow: { Line: 'L9', Frame: 'main', 'main:x': '5', 'addTen:n': '—', 'main:y': '15' },
      },
    ],
    traceQuiz: [
      {
        id: 'c04-q1',
        kind: 'output',
        prompt: L('What does calling count() twice print?', 'count() দুইবার কল করলে কী প্রিন্ট হবে?', 'count() 2 baar call karne par kya print hoga?'),
        codeSnippet: 'void count(void) {\n  static int c = 0;\n  c++;\n  printf("%d ", c);\n}',
        options: [
          { id: 'a', label: '1 2', isCorrect: true, feedback: L('Correct! static locals initialize ONCE and keep their value across calls.', 'সঠিক! static লোকাল একবারই 0 হয় এবং মান ধরে রাখে।', 'Sahi! static local ek baar initialize hota hai aur value persist karta hai.') },
          { id: 'b', label: '1 1', isCorrect: false, feedback: L('1 1 happens with normal `int c = 0;`, not `static int c = 0;`.', 'সাধারণ int c = 0 হলে 1 1 হতো; static মান মনে রাখে।', 'Normal int c = 0 mein 1 1 hota; static value yaad rakhta hai.') },
        ],
        hint: L('static variables survive after the stack frame pops.', 'static ভেরিয়েবল ফ্রেম মুছলেও টিকে থাকে।', 'static variables stack frame pop hone ke baad bhi persist karte hain.'),
      },
      {
        id: 'c04-q2',
        kind: 'bug',
        prompt: L('Why does `void swap(int a, int b) { int t=a; a=b; b=t; }` fail to swap x and y in main()?', 'void swap(int a, int b) কেন main()-এর x ও y বদলাতে পারে না?', 'void swap(int a, int b) main() ke x, y swap kyun nahi karta?'),
        options: [
          { id: 'a', label: 'a and b are local copies inside swap\'s stack frame', isCorrect: true, feedback: L('Spot on! Swapping local copies leaves main\'s originals unchanged.', 'একদম ঠিক! কপি অদলবদল করলে আসল ভেরিয়েবল বদলায় না।', 'Bilkul sahi! Copies swap karne se original variables change nahi hote.') },
          { id: 'b', label: 'swap cannot be void', isCorrect: false, feedback: L('Returning void is fine—passing pointers (Topic 08) fixes it.', 'void সমস্যা নয়—পয়েন্টার পাঠালে সমাধান হয়।', 'void issue nahi hai—pointers pass karne se fix hota hai.') },
        ],
        hint: L('Think about pass-by-value copies.', 'পাস-বাই-ভ্যালু কপির কথা ভাবুন।', 'Pass-by-value copies yaad karo.'),
      },
      {
        id: 'c04-q3',
        kind: 'state',
        prompt: L('When is a function prototype required above main()?', 'কখন main()-এর ওপরে ফাংশন প্রোটোটাইপ দিতে হয়?', 'main() ke upar function prototype kab zaroori hota hai?'),
        options: [
          { id: 'a', label: 'Whenever main() calls a function defined AFTER main()', isCorrect: true, feedback: L('Right! The compiler reads top-to-bottom and needs the signature first.', 'সঠিক! কম্পাইলার ওপর থেকে নিচে পড়ে, তাই আগে সিগনেচার জানতে হয়।', 'Sahi! Compiler top-to-bottom padhta hai, isliye pehle signature chahiye.') },
          { id: 'b', label: 'Only for functions with 3+ parameters', isCorrect: false, feedback: L('Any function defined below its call site needs a prototype.', 'কলের নিচে থাকা যেকোনো ফাংশনের জন্য প্রোটোটাইপ দরকার।', 'Call site ke neeche defined har function ko prototype chahiye.') },
        ],
        hint: L('C compiles from top to bottom.', 'C ওপর থেকে নিচে কম্পাইল করে।', 'C top-to-bottom compile hota hai.'),
      },
    ],
    conceptGate: {
      prompt: L(
        'In your own words, explain why mutating a parameter inside a C function does NOT modify the caller\'s variable, and how a static local differs from a normal local variable.',
        'নিজের ভাষায় ব্যাখ্যা করুন: ফাংশনের ভেতর প্যারামিটার বদলালে কেন কলারের ভেরিয়েবল বদলায় না, এবং সাধারণ লোকাল ও static লোকালের পার্থক্য কী?',
        'Apne shabdon mein samjhao: function ke andar parameter change karne se caller ka variable kyun nahi badalta, aur normal local vs static local mein kya farq hai?'
      ),
      rubricPoints: [
        'Explains pass-by-value: each call pushes a separate stack frame holding copies of arguments at distinct addresses, so caller variables are unaffected.',
        'Contrasts normal locals (created/destroyed every call) with static locals (initialized once, retain state across calls).',
      ],
      modelIdea: L(
        'C passes arguments by value, creating copied parameters inside a separate stack frame at different addresses; changing them leaves the caller\'s variables untouched. Normal locals vanish when the frame pops, while static locals are initialized once and persist across calls.',
        'C পাস-বাই-ভ্যালুতে আলাদা স্ট্যাক ফ্রেমে কপি তৈরি করে, তাই আসল ভেরিয়েবল বদলায় না। সাধারণ লোকাল ফ্রেমের সাথে মুছে যায়, কিন্তু static লোকাল প্রতি কলে মান ধরে রাখে।',
        'C pass-by-value se alag stack frame mein copies banata hai, isliye caller variable untouched rehta hai. Normal locals frame pop hote hi khatam hote hain, par static locals calls ke beech value yaad rakhte hain.'
      ),
      fallbackChecks: [
        {
          id: 'c04-fb1',
          kind: 'output',
          prompt: L('Deep Check 1: int f(int x){ x = 99; return x - 90; } What does printf("%d", f(5)); print?', 'গভীর যাচাই ১: printf("%d", f(5)); কী প্রিন্ট করবে?', 'Deep Check 1: printf("%d", f(5)); kya print karega?'),
          options: [
            { id: 'a', label: '9', isCorrect: true, feedback: L('Correct! x becomes 99, then 99 - 90 = 9.', 'সঠিক! 99 - 90 = 9।', 'Sahi! 99 - 90 = 9.') },
            { id: 'b', label: '5', isCorrect: false, feedback: L('f returns x - 90 after setting x = 99.', 'x = 99 হওয়ার পর 99 - 90 = 9 রিটার্ন হয়।', 'x = 99 ke baad 99 - 90 = 9 return hota hai.') },
          ],
          hint: L('Evaluate return with updated x = 99.', 'x = 99 বসিয়ে হিসাব করুন।', 'x = 99 rakh kar calculate karo.'),
        },
        {
          id: 'c04-fb2',
          kind: 'state',
          prompt: L('Deep Check 2: Where do normal local variables live during a function call?', 'গভীর যাচাই ২: সাধারণ লোকাল ভেরিয়েবল কোথায় থাকে?', 'Deep Check 2: Normal local variables kahan store hote hain?'),
          options: [
            { id: 'a', label: 'Inside the function\'s call stack frame', isCorrect: true, feedback: L('Correct! Automatically allocated on call and popped on return.', 'সঠিক! কল স্ট্যাক ফ্রেমে।', 'Sahi! Call stack frame mein.') },
            { id: 'b', label: 'On the heap until free()', isCorrect: false, feedback: L('Only malloc/calloc allocations live on the heap.', 'শুধু malloc/calloc হিপে থাকে।', 'Sirf malloc/calloc heap par hote hain.') },
          ],
          hint: L('Think LIFO call stack.', 'LIFO কল স্ট্যাক মনে করুন।', 'LIFO call stack yaad karo.'),
        },
      ],
    },
  },

  // =========================================================================
  // TOPIC 05: Recursion & Call Stack Unwinding
  // =========================================================================
  {
    id: 'c-05-recursion-stack',
    sequence: 5,
    moduleNumber: 2,
    title: L(
      'Recursion & Call Stack Unwinding',
      'রিকারশন ও কল স্ট্যাক আনওয়াইন্ডিং',
      'Recursion & Call Stack Unwinding'
    ),
    summary: L(
      'Watch recursive calls push separate stack frames down to the base case, then unwind upward multiplying return values.',
      'রিকার্সিভ কল কীভাবে বেস কেস পর্যন্ত আলাদা স্ট্যাক ফ্রেম জমা করে এবং ফেরার পথে মান ফিরিয়ে আনে তা দেখুন।',
      'Dekho recursive calls base case tak stack frames kaise push karte hain aur unwind hokar values combine karte hain.'
    ),
    estimatedMinutes: 15,
    keyConcepts: [
      L('Base case prevents Stack Overflow', 'বেস কেস স্ট্যাক ওভারফ্লো থামায়', 'Base case stops Stack Overflow'),
      L('Winding (push) vs Unwinding (pop)', 'পুশ বনাম আনওয়াইন্ড', 'Winding vs Unwinding'),
      L('Each call has its own local n', 'প্রতিটি কলের নিজস্ব n থাকে', 'Each call has its own n'),
    ],
    conceptBlocks: [
      {
        heading: L(
          'Recursion freezes each caller on the Call Stack until the base case returns',
          'রিকারশন বেস কেস রিটার্ন না করা পর্যন্ত প্রতিটি কলকে কল স্ট্যাকে ধরে রাখে',
          'Recursion base case return hone tak har caller frame ko Call Stack par pause rakhta hai'
        ),
        body: L(
          'When fact(3) calls fact(2), fact(3) pauses mid-expression at `3 * [wait]`. Calls push onto the LIFO call stack until base case `fact(1)` returns 1. Then frames pop in reverse: fact(2) computes 2 * 1 = 2, and fact(3) computes 3 * 2 = 6.',
          'fact(3) যখন fact(2) কল করে, তখন fact(3) `3 * [অপেক্ষা]` অবস্থায় থেমে থাকে। বেস কেস `fact(1)` 1 ফেরত দিলে উল্টো ক্রমে হিসাব শেষ হয়: fact(2)=2, fact(3)=6।',
          'Jab fact(3) fact(2) call karta hai, fact(3) `3 * [wait]` par ruka rehta hai. Base case fact(1) 1 return karta hai tab reverse order mein unwind hota hai: fact(2)=2, fact(3)=6.'
        ),
        keyRule: L(
          'Rule: Every recursive function MUST have a reachable base case and shrink toward it on every call.',
          'নিয়ম: প্রতিটি রিকার্সিভ ফাংশনে বেস কেস এবং তার দিকে এগিয়ে যাওয়ার ধাপ থাকতেই হবে।',
          'Rule: Har recursive function mein reachable base case aur uski taraf badhne wala step zaroori hai.'
        ),
      },
    ],
    programTitle: L(
      'Recursive Factorial Call Stack Trace (fact(3))',
      'রিকার্সিভ ফ্যাক্টোরিয়াল কল স্ট্যাক ট্রেস (fact(3))',
      'Recursive Factorial Call Stack Trace (fact(3))'
    ),
    programCode: [
      '#include <stdio.h>',
      'int fact(int n) {',
      '    if (n <= 1) return 1;',
      '    return n * fact(n - 1);',
      '}',
      'int main(void) {',
      '    int ans = fact(3);',
      '    printf("fact(3)=%d\\n", ans);',
      '    return 0;',
      '}',
    ].join('\n'),
    lineExplanations: [
      { line: 1, role: L('Header', 'হেডার', 'Header'), whatItDoes: L('Includes stdio.h.', 'stdio.h যুক্ত করে।', 'stdio.h include karta hai.'), whyItMatters: L('Needed for printf.', 'printf-এর জন্য।', 'printf ke liye.') },
      { line: 2, role: L('Recursive Function', 'রিকার্সিভ ফাংশন', 'Recursive Function'), whatItDoes: L('Opens a brand-new stack frame with its own local n.', 'নিজস্ব n-সহ নতুন স্ট্যাক ফ্রেম তৈরি করে।', 'Apne local n ke saath naya stack frame banata hai.'), whyItMatters: L('fact(3), fact(2), fact(1) each have separate n cells in RAM.', 'প্রতিটি কলের n মেমোরিতে আলাদা থাকে।', 'Har call ka apna alag n memory mein hota hai.'), isKeyLine: true },
      { line: 3, role: L('Base Case', 'বেস কেস', 'Base Case'), whatItDoes: L('Stops recursion when n <= 1 and returns 1.', 'n <= 1 হলে রিকারশন থামিয়ে 1 ফেরত দেয়।', 'n <= 1 par recursion rok kar 1 return karta hai.'), whyItMatters: L('Using <= 1 safely covers fact(0) too and prevents Stack Overflow.', '<= 1 দিলে fact(0)-ও নিরাপদ থাকে।', '<= 1 se fact(0) bhi safe rehta hai aur Stack Overflow rukta hai.'), isKeyLine: true },
      { line: 4, role: L('Recursive Step', 'রিকার্সিভ ধাপ', 'Recursive Step'), whatItDoes: L('Pauses `n * ...`, calls fact(n - 1), and multiplies once it unwinds.', 'fact(n - 1) কল করে অপেক্ষা করে, তারপর ফেরত মানের সাথে n গুণ করে।', 'fact(n - 1) call karke wait karta hai, phir return value ko n se multiply karta hai.'), whyItMatters: L('Decreasing n by 1 guarantees termination.', 'n-1 করায় বেস কেসে পৌঁছানো নিশ্চিত হয়।', 'n - 1 karne se base case guaranteed reach hota hai.'), isKeyLine: true },
      { line: 5, role: L('End fact', 'fact সমাপ্তি', 'End fact'), whatItDoes: L('Closes fact().', 'fact() শেষ করে।', 'fact() close karta hai.'), whyItMatters: L('Pops frame on return.', 'রিটার্নে ফ্রেম পপ হয়।', 'Return par frame pop hota hai.') },
      { line: 6, role: L('Entry Point', 'মূল ফাংশন', 'Entry Point'), whatItDoes: L('Starts main().', 'main() শুরু করে।', 'main() start karta hai.'), whyItMatters: L('Program entry.', 'শুরুর স্থান।', 'Entry point.') },
      { line: 7, role: L('Initial Call', 'প্রথম কল', 'Initial Call'), whatItDoes: L('Calls fact(3) and stores final unwound value 6 in ans.', 'fact(3) কল করে চূড়ান্ত মান 6 ans-এ রাখে।', 'fact(3) call karke final 6 ans mein store karta hai.'), whyItMatters: L('Starts the recursive stack chain.', 'রিকার্সিভ কল চেইন শুরু করে।', 'Recursive chain launch karta hai.'), isKeyLine: true },
      { line: 8, role: L('Print Result', 'ফলাফল প্রিন্ট', 'Print Result'), whatItDoes: L('Prints "fact(3)=6".', '"fact(3)=6" প্রিন্ট করে।', '"fact(3)=6" print karta hai.'), whyItMatters: L('Displays final result.', 'ফলাফল দেখায়।', 'Final output dikhata hai.') },
      { line: 9, role: L('Return 0', 'সমাপ্তি 0', 'Return 0'), whatItDoes: L('Exits cleanly.', 'সফলভাবে শেষ হয়।', 'Clean exit.'), whyItMatters: L('Exit code 0.', 'সমাপ্তি কোড 0।', 'Exit code 0.') },
      { line: 10, role: L('Close main()', 'main() সমাপ্তি', 'Close main()'), whatItDoes: L('Closes main().', 'main() বন্ধ করে।', 'main() close karta hai.'), whyItMatters: L('End of program.', 'প্রোগ্রাম শেষ।', 'End.') },
    ],
    traceColumns: ['Step', 'Active Frame', 'Depth', 'Operation'],
    dryRunFrames: [
      {
        stepNumber: 1,
        activeLine: 7,
        phase: L('Call fact(3)', 'fact(3) কল', 'Call fact(3)'),
        narration: L('main() calls fact(3) and waits.', 'main() ফাংশন fact(3) কল করে অপেক্ষা করে।', 'main() fact(3) call karke wait karta hai.'),
        variables: [{ name: 'fact(3)::n', type: 'int', address: '0x2000', value: '3', changed: true }],
        callStack: [
          { fnName: 'fact(3)', locals: 'n=3', status: 'active' },
          { fnName: 'main()', locals: 'ans=?', status: 'waiting' },
        ],
        stdout: [],
        traceRow: { Step: '1', 'Active Frame': 'fact(3)', Depth: '1', Operation: 'push n=3' },
      },
      {
        stepNumber: 2,
        activeLine: 4,
        phase: L('Wind -> fact(2)', 'কল -> fact(2)', 'Wind -> fact(2)'),
        narration: L('fact(3) pauses at `3 * fact(2)` and pushes fact(2).', 'fact(3) থেমে fact(2) ফ্রেম পুশ করে।', 'fact(3) pause hokar fact(2) push karta hai.'),
        variables: [
          { name: 'fact(3)::n', type: 'int', address: '0x2000', value: '3' },
          { name: 'fact(2)::n', type: 'int', address: '0x2020', value: '2', changed: true },
        ],
        callStack: [
          { fnName: 'fact(2)', locals: 'n=2', status: 'active' },
          { fnName: 'fact(3)', locals: '3 * [wait]', status: 'waiting' },
          { fnName: 'main()', locals: 'ans=?', status: 'waiting' },
        ],
        stdout: [],
        traceRow: { Step: '2', 'Active Frame': 'fact(2)', Depth: '2', Operation: 'push n=2' },
      },
      {
        stepNumber: 3,
        activeLine: 3,
        phase: L('Base Case fact(1)', 'বেস কেস fact(1)', 'Base Case fact(1)'),
        narration: L('fact(1) hits n <= 1 and returns 1!', 'fact(1)-এ n <= 1 মিলে যাওয়ায় 1 রিটার্ন হয়!', 'fact(1) mein n <= 1 hit hota hai aur 1 return hota hai!'),
        variables: [
          { name: 'fact(3)::n', type: 'int', address: '0x2000', value: '3' },
          { name: 'fact(2)::n', type: 'int', address: '0x2020', value: '2' },
          { name: 'fact(1)::n', type: 'int', address: '0x2040', value: '1', changed: true },
        ],
        callStack: [
          { fnName: 'fact(1)', locals: 'return 1', status: 'returning' },
          { fnName: 'fact(2)', locals: '2 * [wait]', status: 'waiting' },
          { fnName: 'fact(3)', locals: '3 * [wait]', status: 'waiting' },
          { fnName: 'main()', locals: 'ans=?', status: 'waiting' },
        ],
        stdout: [],
        traceRow: { Step: '3', 'Active Frame': 'fact(1)', Depth: '3', Operation: 'return 1' },
        predictionCheck: {
          prompt: L('When fact(1) returns 1, which paused frame resumes FIRST?', 'fact(1) 1 ফেরত দিলে কোন ফ্রেমটি আগে চলবে?', 'fact(1) 1 return karne par kaunsa frame PEHLE resume hoga?'),
          options: [
            { id: 'a', label: 'fact(2), computing 2 * 1 = 2', isCorrect: true, feedback: L('Right! Call stack is LIFO, so fact(2) resumes before fact(3).', 'সঠিক! কল স্ট্যাক LIFO, তাই fact(2) আগে চলে।', 'Sahi! Call stack LIFO hai, isliye fact(2) pehle resume hoga.') },
            { id: 'b', label: 'main(), setting ans = 1', isCorrect: false, feedback: L('fact(1) returns to its direct caller fact(2), not main().', 'fact(1) সরাসরি কলার fact(2)-এ ফেরে।', 'fact(1) apne caller fact(2) ko return karta hai.') },
          ],
        },
      },
      {
        stepNumber: 4,
        activeLine: 4,
        phase: L('Unwind fact(2)', 'fact(2) আনওয়াইন্ড', 'Unwind fact(2)'),
        narration: L('fact(2) computes 2 * 1 = 2 and returns 2 to fact(3).', 'fact(2) 2 * 1 = 2 হিসাব করে fact(3)-এ পাঠায়।', 'fact(2) 2 * 1 = 2 calculate karke fact(3) ko return karta hai.'),
        variables: [
          { name: 'fact(3)::n', type: 'int', address: '0x2000', value: '3' },
          { name: 'fact(2)::ret', type: 'int', address: '0x2020', value: '2', changed: true },
        ],
        callStack: [
          { fnName: 'fact(2)', locals: '2 * 1 -> 2', status: 'returning' },
          { fnName: 'fact(3)', locals: '3 * [wait]', status: 'waiting' },
          { fnName: 'main()', locals: 'ans=?', status: 'waiting' },
        ],
        stdout: [],
        traceRow: { Step: '4', 'Active Frame': 'fact(2)', Depth: '2', Operation: '2 * 1 = 2' },
      },
      {
        stepNumber: 5,
        activeLine: 4,
        phase: L('Unwind fact(3)', 'fact(3) আনওয়াইন্ড', 'Unwind fact(3)'),
        narration: L('fact(3) computes 3 * 2 = 6 and returns 6 to main().', 'fact(3) 3 * 2 = 6 হিসাব করে main()-এ ফেরত দেয়।', 'fact(3) 3 * 2 = 6 calculate karke main() ko return karta hai.'),
        variables: [{ name: 'fact(3)::ret', type: 'int', address: '0x2000', value: '6', changed: true }],
        callStack: [
          { fnName: 'fact(3)', locals: '3 * 2 -> 6', status: 'returning' },
          { fnName: 'main()', locals: 'ans=?', status: 'waiting' },
        ],
        stdout: [],
        traceRow: { Step: '5', 'Active Frame': 'fact(3)', Depth: '1', Operation: '3 * 2 = 6' },
      },
      {
        stepNumber: 6,
        activeLine: 8,
        phase: L('Print in main()', 'main()-এ প্রিন্ট', 'Print in main()'),
        narration: L('main() stores ans = 6 and prints "fact(3)=6".', 'main() ans = 6 নিয়ে "fact(3)=6" প্রিন্ট করে।', 'main() ans = 6 store karke "fact(3)=6" print karta hai.'),
        variables: [{ name: 'main::ans', type: 'int', address: '0x1000', value: '6', changed: true }],
        callStack: [{ fnName: 'main()', locals: 'ans=6', status: 'active' }],
        stdout: ['fact(3)=6'],
        traceRow: { Step: '6', 'Active Frame': 'main', Depth: '0', Operation: 'ans = 6' },
      },
    ],
    traceQuiz: [
      {
        id: 'c05-q1',
        kind: 'output',
        prompt: L('What does show(3) print?', 'show(3) কী প্রিন্ট করবে?', 'show(3) kya print karega?'),
        codeSnippet: 'void show(int n) {\n  if (n == 0) return;\n  show(n - 1);\n  printf("%d ", n);\n}',
        options: [
          { id: 'a', label: '1 2 3', isCorrect: true, feedback: L('Correct! printf is AFTER the recursive call, so it prints while unwinding: 1 2 3.', 'সঠিক! printf পরে থাকায় আনওয়াইন্ডিংয়ে 1 2 3 প্রিন্ট হয়।', 'Sahi! printf baad mein hai, toh unwind hote waqt 1 2 3 print hoga.') },
          { id: 'b', label: '3 2 1', isCorrect: false, feedback: L('3 2 1 happens only if printf comes BEFORE show(n - 1).', 'printf আগে থাকলে 3 2 1 হতো।', '3 2 1 tab hota jab printf pehle hota.') },
        ],
        hint: L('Wait until show(0) returns to see which printf runs first.', 'show(0) ফেরার পর কোন printf আগে চলে দেখুন।', 'Dekho show(0) ke baad kaunsa printf pehle chalta hai.'),
      },
      {
        id: 'c05-q2',
        kind: 'bug',
        prompt: L('What happens if base case is `if (n == 0) return 1;` and you call fact(-2)?', '`if (n == 0) return 1;` থাকলে fact(-2) কল করলে কী হবে?', 'Agar base case `n == 0` ho aur fact(-2) call karein toh kya hoga?'),
        options: [
          { id: 'a', label: 'Infinite recursion -> Stack Overflow crash', isCorrect: true, feedback: L('Exact! -2 -> -3 -> -4 ... never equals 0.', 'একদম ঠিক! -2, -3, -4 কখনো 0 হবে না।', 'Bilkul sahi! -2 -> -3 -> -4 kabhi 0 nahi banega.') },
          { id: 'b', label: 'Returns 1 immediately', isCorrect: false, feedback: L('-2 == 0 is false, so recursion never stops.', '-2 == 0 মিথ্যা, তাই থামবে না।', '-2 == 0 false hai, recursion rukega nahi.') },
        ],
        hint: L('Does subtracting 1 from -2 ever reach 0?', '-2 থেকে ১ বিয়োগ করলে কি কখনো 0 আসবে?', '-2 se 1 ghatane par kya kabhi 0 aayega?'),
      },
      {
        id: 'c05-q3',
        kind: 'state',
        prompt: L('At peak depth of fact(4), how many fact() frames sit on the call stack simultaneously?', 'fact(4)-এ সর্বোচ্চ কয়টি fact() ফ্রেম একসাথে স্ট্যাকে থাকে?', 'fact(4) ke peak par kitne fact() frames ek saath stack par hote hain?'),
        options: [
          { id: 'a', label: '4 frames (O(n) stack space)', isCorrect: true, feedback: L('Correct! fact(4), fact(3), fact(2), fact(1) all stay live until base case returns.', 'সঠিক! ৪টি ফ্রেমই একসাথে থাকে — O(n) স্পেস।', 'Sahi! 4 frames ek saath zinda rehte hain (O(n) space).') },
          { id: 'b', label: '1 reused frame', isCorrect: false, feedback: L('Each recursive call pushes a brand-new stack frame.', 'প্রতিটি কলে নতুন ফ্রেম তৈরি হয়।', 'Har call apna naya frame push karta hai.') },
        ],
        hint: L('Count from fact(4) down to fact(1).', 'fact(4) থেকে fact(1) পর্যন্ত গুনুন।', 'fact(4) se fact(1) tak gino.'),
      },
    ],
    conceptGate: {
      prompt: L(
        'Explain in your own words how the Call Stack executes a recursive function (winding vs unwinding) and why putting printf BEFORE vs AFTER the recursive call reverses output order.',
        'নিজের ভাষায় ব্যাখ্যা করুন: কল স্ট্যাক রিকার্সিভ ফাংশন কীভাবে চালায় (পুশ ও আনওয়াইন্ড) এবং কলের আগে বনাম পরে printf রাখলে আউটপুট উল্টে যায় কেন?',
        'Apne shabdon mein samjhao: Call Stack recursive function ko kaise chalata hai (winding vs unwinding) aur printf ko recursive call ke pehle vs baad rakhne se output reverse kyun hota hai?'
      ),
      rubricPoints: [
        'Explains LIFO stack frames pushing down to the base case (winding) and popping in reverse order (unwinding).',
        'Explains that statements before the recursive call run while winding down, while statements after wait until unwinding, reversing print order.',
      ],
      modelIdea: L(
        'Each recursive call pushes its own LIFO stack frame down to the base case (winding), then frames pop in reverse order (unwinding). Code before the recursive call runs on the way down (3 2 1), while code after waits until unwinding (1 2 3).',
        'প্রতিটি রিকার্সিভ কল বেস কেস পর্যন্ত LIFO ফ্রেম পুশ করে, তারপর উল্টো ক্রমে আনওয়াইন্ড হয়। কলের আগে printf নামার সময় চলে (3 2 1), আর পরে রাখলে ফেরার পথে চলে (1 2 3)।',
        'Har recursive call base case tak LIFO frames push karta hai, phir reverse order mein unwind hota hai. Call se pehle printf neeche jaate waqt chalta hai (3 2 1), aur baad wala unwind par (1 2 3).'
      ),
      fallbackChecks: [
        {
          id: 'c05-fb1',
          kind: 'output',
          prompt: L('Deep Check 1: int s(int n){ if(n==0) return 0; return n + s(n-1); } What is s(4)?', 'গভীর যাচাই ১: s(4)-এর মান কত?', 'Deep Check 1: s(4) kya return karega?'),
          options: [
            { id: 'a', label: '10', isCorrect: true, feedback: L('Correct! 4+3+2+1+0 = 10.', 'সঠিক! 4+3+2+1 = 10।', 'Sahi! 4+3+2+1 = 10.') },
            { id: 'b', label: '6', isCorrect: false, feedback: L('Include 4 as well: 4+3+2+1 = 10.', '4-কেও যোগ করুন: 10।', '4 ko bhi add karo: 10.') },
          ],
          hint: L('4 + 3 + 2 + 1 + 0.', '4 + 3 + 2 + 1 + 0।', '4 + 3 + 2 + 1 + 0.'),
        },
        {
          id: 'c05-fb2',
          kind: 'bug',
          prompt: L('Deep Check 2: What happens if a recursive call passes n instead of n - 1?', 'গভীর যাচাই ২: n - 1-এর বদলে n পাঠালে কী হবে?', 'Deep Check 2: n - 1 ki jagah n pass karne par kya hoga?'),
          options: [
            { id: 'a', label: 'Stack Overflow crash', isCorrect: true, feedback: L('Correct! It never moves toward the base case.', 'সঠিক! বেস কেসে পৌঁছাবে না।', 'Sahi! Base case kabhi reach nahi hoga.') },
            { id: 'b', label: 'Returns 0', isCorrect: false, feedback: L('It recurses infinitely until stack memory runs out.', 'স্ট্যাক শেষ না হওয়া পর্যন্ত চলতে থাকে।', 'Stack bharne tak infinitely call hota rehta hai.') },
          ],
          hint: L('Check whether n ever changes.', 'n কি বদলাচ্ছে?', 'Kya n change ho raha hai?'),
        },
      ],
    },
  },

  // =========================================================================
  // TOPIC 06: 1D/2D Arrays & Contiguous Memory
  // =========================================================================
  {
    id: 'c-06-arrays-memory',
    sequence: 6,
    moduleNumber: 2,
    title: L(
      '1D/2D Arrays & Contiguous Memory Layout',
      '1D/2D অ্যারে এবং ধারাবাহিক মেমোরি বিন্যাস',
      '1D/2D Arrays & Contiguous Memory Layout'
    ),
    summary: L(
      'Understand zero-based indexing, byte-address formulas, why passing an array mutates the original, and out-of-bounds hazards.',
      'শূন্য-ভিত্তিক ইনডেক্স, মেমোরি অ্যাড্রেস সূত্র, ফাংশনে অ্যারে পাঠালে আসল অ্যারে কেন বদলায় এবং বাউন্ডস ত্রুটি বুঝুন।',
      'Zero-based indexing, byte-address formula, function mein array pass karne par original kyun badalta hai aur out-of-bounds danger samjho.'
    ),
    estimatedMinutes: 14,
    keyConcepts: [
      L('Contiguous RAM: base + i * sizeof(T)', 'ধারাবাহিক RAM সূত্র', 'Contiguous RAM formula'),
      L('Array decays to base address', 'অ্যারে বেস অ্যাড্রেসে রূপান্তর', 'Array decays to pointer'),
      L('No automatic bounds check', 'অটো বাউন্ডস চেক নেই', 'No auto bounds check'),
    ],
    conceptBlocks: [
      {
        heading: L(
          'Arrays sit side-by-side in RAM and decay to a base address in function calls',
          'অ্যারের উপাদানগুলো RAM-এ পাশাপাশি থাকে এবং ফাংশনে বেস অ্যাড্রেস যায়',
          'Array elements RAM mein lagataar hote hain aur function mein base address jaata hai'
        ),
        body: L(
          '`int nums[3] = {4, 7, 9};` reserves 12 contiguous bytes (0x1000, 0x1004, 0x1008). Unlike plain ints, passing `nums` to a function sends its starting address 0x1000—not a copy—so writing `arr[i]` mutates main()\'s array directly.',
          '`int nums[3] = {4, 7, 9};` পরপর ১২ বাইট (0x1000, 0x1004, 0x1008) নেয়। ফাংশনে `nums` পাঠালে কপি নয়, শুরুর অ্যাড্রেস যায়—ফলে `arr[i]` বদলালে মূল অ্যারেই বদলে যায়।',
          '`int nums[3] = {4, 7, 9};` 12 continuous bytes (0x1000..0x1008) leta hai. Function mein `nums` pass karne par poora copy nahi balki base address jaata hai, isliye `arr[i]` original array ko change karta hai.'
        ),
        keyRule: L(
          'Rule: Valid indices for `a[N]` are ALWAYS `0` to `N - 1`. Always pass `n` alongside `arr[]` to functions.',
          'নিয়ম: `a[N]`-এর বৈধ ইনডেক্স `0` থেকে `N - 1`। ফাংশনে অ্যারের সাথে দৈর্ঘ্য `n` আলাদা পাঠাতে হয়।',
          'Rule: `a[N]` ke valid indices `0` se `N - 1` hote hain. Function mein `arr[]` ke saath size `n` zaroor pass karo.'
        ),
      },
    ],
    programTitle: L(
      'In-Place Array Doubling & Contiguous Address Trace',
      'ইন-প্লেস অ্যারে দ্বিগুণ ও মেমোরি অ্যাড্রেস ট্রেস',
      'In-Place Array Doubling & Contiguous Address Trace'
    ),
    programCode: [
      '#include <stdio.h>',
      'void doubleAll(int arr[], int n) {',
      '    for (int i = 0; i < n; i++) {',
      '        arr[i] = arr[i] * 2;',
      '    }',
      '}',
      'int main(void) {',
      '    int nums[3] = {4, 7, 9};',
      '    doubleAll(nums, 3);',
      '    printf("%d %d %d\\n", nums[0], nums[1], nums[2]);',
      '    return 0;',
      '}',
    ].join('\n'),
    lineExplanations: [
      { line: 1, role: L('Header', 'হেডার', 'Header'), whatItDoes: L('Includes stdio.h.', 'stdio.h যুক্ত করে।', 'stdio.h include karta hai.'), whyItMatters: L('Needed for printf.', 'printf-এর জন্য।', 'printf ke liye.') },
      { line: 2, role: L('Array Parameter', 'অ্যারে প্যারামিটার', 'Array Parameter'), whatItDoes: L('Receives base address of caller array in arr (int *) plus length n.', 'অ্যারের শুরুর অ্যাড্রেস arr-এ ও দৈর্ঘ্য n-এ গ্রহণ করে।', 'Array ka base address arr mein aur length n mein leta hai.'), whyItMatters: L('Because arr decays to a pointer, sizeof(arr) cannot tell length—so n is required.', 'পয়েন্টারে রূপান্তরিত হওয়ায় sizeof(arr) দৈর্ঘ্য বলে না, তাই n দরকার।', 'arr pointer ban jaata hai, isliye length ke liye n pass karna padta hai.'), isKeyLine: true },
      { line: 3, role: L('Bounds-Safe Loop', 'নিরাপদ লুপ', 'Bounds-Safe Loop'), whatItDoes: L('Loops i = 0, 1, 2 (stopping before n = 3).', 'i = 0, 1, 2 চালায় (n = 3-এর আগেই থামে)।', 'i = 0, 1, 2 chalata hai (n = 3 se pehle rukta hai).'), whyItMatters: L('Strict `< n` prevents out-of-bounds memory corruption.', '`< n` বাউন্ডসের বাইরে যাওয়া আটকায়।', 'Strict `< n` out-of-bounds rokta hai.'), isKeyLine: true },
      { line: 4, role: L('In-Place Write', 'মূল মেমোরিতে আপডেট', 'In-Place Write'), whatItDoes: L('Doubles the integer at `base + i * 4` directly inside main()\'s array.', 'সরাসরি main()-এর অ্যারের `base + i * 4` ঘরে মান দ্বিগুণ করে।', 'Seedha main() ke array mein `base + i * 4` ki value double karta hai.'), whyItMatters: L('Changes persist in main() without any return value.', 'কোনো return ছাড়াই main()-এ পরিবর্তন থেকে যায়।', 'Bina return ke main() ka array update hota hai.'), isKeyLine: true },
      { line: 5, role: L('End Loop', 'লুপ সমাপ্তি', 'End Loop'), whatItDoes: L('Closes loop body.', 'লুপ শেষ করে।', 'Loop band karta hai.'), whyItMatters: L('Advances i++.', 'i++ চালায়।', 'i++ chalata hai.') },
      { line: 6, role: L('End Function', 'ফাংশন সমাপ্তি', 'End Function'), whatItDoes: L('Returns to main().', 'main()-এ ফেরে।', 'main() ko return karta hai.'), whyItMatters: L('Pops doubleAll frame.', 'ফ্রেম মুক্ত করে।', 'Frame pop karta hai.') },
      { line: 7, role: L('Entry Point', 'মূল ফাংশন', 'Entry Point'), whatItDoes: L('Starts main().', 'main() শুরু করে।', 'main() start karta hai.'), whyItMatters: L('Entry point.', 'শুরুর স্থান।', 'Entry point.') },
      { line: 8, role: L('Contiguous Array', 'অ্যারে বরাদ্দ', 'Contiguous Array'), whatItDoes: L('Allocates 3 ints side-by-side at 0x1000, 0x1004, 0x1008.', '0x1000, 0x1004, 0x1008-এ পরপর ৩টি int বরাদ্দ করে।', '0x1000, 0x1004, 0x1008 par 3 contiguous ints reserve karta hai.'), whyItMatters: L('4-byte spacing enables O(1) random access.', '৪-বাইট ব্যবধান O(1) অ্যাক্সেস দেয়।', '4-byte spacing se O(1) access milta hai.'), isKeyLine: true },
      { line: 9, role: L('Pass Base Address', 'বেস অ্যাড্রেস পাঠানো', 'Pass Base Address'), whatItDoes: L('Passes &nums[0] (0x1000) and size 3.', 'শুরুর অ্যাড্রেস 0x1000 এবং আকার 3 পাঠায়।', '&nums[0] (0x1000) aur size 3 pass karta hai.'), whyItMatters: L('Array name decays to first element\'s address.', 'অ্যারের নাম প্রথম উপাদানের অ্যাড্রেস দেয়।', 'Array name first element ka address deta hai.'), isKeyLine: true },
      { line: 10, role: L('Print Result', 'ফলাফল প্রিন্ট', 'Print Result'), whatItDoes: L('Prints "8 14 18" proving in-place mutation.', '"8 14 18" প্রিন্ট করে ইন-প্লেস পরিবর্তন দেখায়।', '"8 14 18" print karke in-place update confirm karta hai.'), whyItMatters: L('Contrasts with Topic 04 plain int pass-by-value.', 'টপিক ০৪-এর সাধারণ int-এর সাথে পার্থক্য দেখায়।', 'Topic 04 ke plain int se contrast dikhata hai.'), isKeyLine: true },
      { line: 11, role: L('Return 0', 'সমাপ্তি 0', 'Return 0'), whatItDoes: L('Exits cleanly.', 'সফলভাবে শেষ।', 'Clean exit.'), whyItMatters: L('Exit code 0.', 'কোড 0।', 'Exit 0.') },
      { line: 12, role: L('Close main()', 'main() সমাপ্তি', 'Close main()'), whatItDoes: L('Closes main().', 'main() শেষ করে।', 'main() close karta hai.'), whyItMatters: L('End of program.', 'শেষ।', 'End.') },
    ],
    traceColumns: ['Step', 'i', 'nums[0]', 'nums[1]', 'nums[2]'],
    dryRunFrames: [
      {
        stepNumber: 1,
        activeLine: 8,
        phase: L('Allocate nums[3]', 'nums[3] বরাদ্দ', 'Allocate nums[3]'),
        narration: L('12 contiguous bytes: 4 @0x1000, 7 @0x1004, 9 @0x1008.', '১২ বাইট পাশাপাশি: 4 (0x1000), 7 (0x1004), 9 (0x1008)।', '12 continuous bytes: 4 @0x1000, 7 @0x1004, 9 @0x1008.'),
        variables: [
          { name: 'nums[0]', type: 'int', address: '0x1000', value: '4', changed: true },
          { name: 'nums[1]', type: 'int', address: '0x1004', value: '7', changed: true },
          { name: 'nums[2]', type: 'int', address: '0x1008', value: '9', changed: true },
        ],
        stdout: [],
        traceRow: { Step: '1', i: '—', 'nums[0]': '4', 'nums[1]': '7', 'nums[2]': '9' },
      },
      {
        stepNumber: 2,
        activeLine: 2,
        phase: L('Decay to 0x1000', 'বেস অ্যাড্রেস 0x1000', 'Decay to 0x1000'),
        narration: L('doubleAll receives arr = 0x1000 (pointing to main\'s nums[0]) and n = 3.', 'doubleAll পায় arr = 0x1000 এবং n = 3।', 'doubleAll ko arr = 0x1000 aur n = 3 milta hai.'),
        variables: [
          { name: 'arr', type: 'int *', address: '0x2000', value: '0x1000', changed: true },
          { name: 'nums[0]', type: 'int', address: '0x1000', value: '4' },
          { name: 'nums[1]', type: 'int', address: '0x1004', value: '7' },
          { name: 'nums[2]', type: 'int', address: '0x1008', value: '9' },
        ],
        callStack: [
          { fnName: 'doubleAll(0x1000, 3)', locals: 'arr=0x1000, n=3', status: 'active' },
          { fnName: 'main()', locals: 'nums[3] @0x1000', status: 'waiting' },
        ],
        stdout: [],
        traceRow: { Step: '2', i: '—', 'nums[0]': '4', 'nums[1]': '7', 'nums[2]': '9' },
      },
      {
        stepNumber: 3,
        activeLine: 4,
        phase: L('i=0: @0x1000', 'i=0: 0x1000 আপডেট', 'i=0: @0x1000'),
        narration: L('arr[0] (0x1000) becomes 4 * 2 = 8 directly in main\'s array.', 'arr[0] (0x1000) সরাসরি 8 হয়ে যায়।', 'arr[0] (0x1000) seedha 8 ban jaata hai.'),
        variables: [
          { name: 'i', type: 'int', address: '0x2008', value: '0', changed: true },
          { name: 'nums[0]', type: 'int', address: '0x1000', value: '8', changed: true },
          { name: 'nums[1]', type: 'int', address: '0x1004', value: '7' },
          { name: 'nums[2]', type: 'int', address: '0x1008', value: '9' },
        ],
        stdout: [],
        traceRow: { Step: '3', i: '0', 'nums[0]': '8', 'nums[1]': '7', 'nums[2]': '9' },
        predictionCheck: {
          prompt: L('At i = 1, what byte address holds arr[1] (4-byte int, base 0x1000)?', 'i = 1-এ arr[1]-এর অ্যাড্রেস কত (৪-বাইট int, বেস 0x1000)?', 'i = 1 par arr[1] ka address kya hoga (4-byte int, base 0x1000)?'),
          options: [
            { id: 'a', label: '0x1004', isCorrect: true, feedback: L('Correct! 0x1000 + 1 * 4 = 0x1004.', 'সঠিক! 0x1000 + 1 * 4 = 0x1004।', 'Sahi! 0x1000 + 1 * 4 = 0x1004.') },
            { id: 'b', label: '0x1001', isCorrect: false, feedback: L('Each int takes 4 bytes, so index 1 is at base + 4.', 'প্রতিটি int ৪ বাইট নেয়, তাই base + 4।', 'Har int 4 bytes leta hai, toh base + 4.') },
          ],
        },
      },
      {
        stepNumber: 4,
        activeLine: 4,
        phase: L('i=1: @0x1004', 'i=1: 0x1004 আপডেট', 'i=1: @0x1004'),
        narration: L('arr[1] (0x1004) becomes 14.', 'arr[1] (0x1004) হয় 14।', 'arr[1] (0x1004) 14 banta hai.'),
        variables: [
          { name: 'i', type: 'int', address: '0x2008', value: '1', changed: true },
          { name: 'nums[0]', type: 'int', address: '0x1000', value: '8' },
          { name: 'nums[1]', type: 'int', address: '0x1004', value: '14', changed: true },
          { name: 'nums[2]', type: 'int', address: '0x1008', value: '9' },
        ],
        stdout: [],
        traceRow: { Step: '4', i: '1', 'nums[0]': '8', 'nums[1]': '14', 'nums[2]': '9' },
      },
      {
        stepNumber: 5,
        activeLine: 4,
        phase: L('i=2: @0x1008', 'i=2: 0x1008 আপডেট', 'i=2: @0x1008'),
        narration: L('arr[2] (0x1008) becomes 18, then loop ends and returns.', 'arr[2] (0x1008) হয় 18, তারপর লুপ শেষ হয়ে ফেরে।', 'arr[2] (0x1008) 18 banta hai, phir loop exit hota hai.'),
        variables: [
          { name: 'i', type: 'int', address: '0x2008', value: '2', changed: true },
          { name: 'nums[0]', type: 'int', address: '0x1000', value: '8' },
          { name: 'nums[1]', type: 'int', address: '0x1004', value: '14' },
          { name: 'nums[2]', type: 'int', address: '0x1008', value: '18', changed: true },
        ],
        stdout: [],
        traceRow: { Step: '5', i: '2', 'nums[0]': '8', 'nums[1]': '14', 'nums[2]': '18' },
      },
      {
        stepNumber: 6,
        activeLine: 10,
        phase: L('Print in main()', 'main()-এ প্রিন্ট', 'Print in main()'),
        narration: L('main() prints "8 14 18"—the caller\'s array was mutated in place!', 'main() প্রিন্ট করে "8 14 18"!', 'main() "8 14 18" print karta hai!'),
        variables: [
          { name: 'nums[0]', type: 'int', address: '0x1000', value: '8' },
          { name: 'nums[1]', type: 'int', address: '0x1004', value: '14' },
          { name: 'nums[2]', type: 'int', address: '0x1008', value: '18' },
        ],
        stdout: ['8 14 18'],
        traceRow: { Step: '6', i: 'done', 'nums[0]': '8', 'nums[1]': '14', 'nums[2]': '18' },
      },
    ],
    traceQuiz: [
      {
        id: 'c06-q1',
        kind: 'state',
        prompt: L('In row-major order starting at 0x2000 (4-byte int), what is the address of m[1][1] in `int m[2][3]`?', 'রো-মেজর ক্রমে 0x2000 থেকে শুরু `int m[2][3]`-এ m[1][1]-এর অ্যাড্রেস কত?', 'Row-major mein 0x2000 se start `int m[2][3]` mein m[1][1] ka address kya hoga?'),
        options: [
          { id: 'a', label: '0x2010 (base + (1*3 + 1)*4 = +16 bytes)', isCorrect: true, feedback: L('Exact! Row 0 uses 12 bytes + col 1 uses 4 bytes = +16 (0x10) -> 0x2010.', 'একদম ঠিক! ১২ + ৪ = ১৬ বাইট (0x10) -> 0x2010।', 'Bilkul sahi! 12 + 4 = 16 bytes (0x10) -> 0x2010.') },
          { id: 'b', label: '0x2008', isCorrect: false, feedback: L('0x2008 is m[0][2], still in Row 0.', '0x2008 হলো m[0][2]।', '0x2008 m[0][2] hai.') },
        ],
        hint: L('Offset = (row * cols + col) * sizeof(int).', 'সূত্র: (row * cols + col) * 4।', 'Formula: (row * cols + col) * 4.'),
      },
      {
        id: 'c06-q2',
        kind: 'output',
        prompt: L('What are the 5 elements of `int a[5] = {7, 9};` ?', '`int a[5] = {7, 9};`-এর ৫টি উপাদান কী?', '`int a[5] = {7, 9};` ke 5 elements kya honge?'),
        options: [
          { id: 'a', label: '7, 9, 0, 0, 0', isCorrect: true, feedback: L('Correct! Partial array initialization zero-fills remaining elements.', 'সঠিক! বাকি ঘরগুলো C নিজে থেকে 0 করে দেয়।', 'Sahi! Partial initialization baaki elements ko 0 kar deta hai.') },
          { id: 'b', label: '7, 9, garbage, garbage, garbage', isCorrect: false, feedback: L('Only a completely uninitialized local array holds garbage.', 'সম্পূর্ণ খালি অ্যারেতে গারবেজ থাকে, আংশিক ইনিশিয়ালাইজেশনে নয়।', 'Sirf uninitialized array mein garbage hota hai.') },
        ],
        hint: L('Partial initializer zero-pads the rest.', 'বাকি ঘরগুলো 0 দিয়ে ভরে যায়।', 'Baaki elements 0 pad hote hain.'),
      },
      {
        id: 'c06-q3',
        kind: 'bug',
        prompt: L('Inside `void f(int a[])`, why does `sizeof(a) / sizeof(a[0])` give the WRONG array length?', '`void f(int a[])`-এ `sizeof(a) / sizeof(a[0])` কেন ভুল দৈর্ঘ্য দেয়?', '`void f(int a[])` ke andar `sizeof(a) / sizeof(a[0])` galat length kyun deta hai?'),
        options: [
          { id: 'a', label: 'a decayed into a pointer (int *), so sizeof(a) is pointer size, not array size', isCorrect: true, feedback: L('Spot on! Always pass length n explicitly alongside the array.', 'একদম ঠিক! তাই n আলাদা পাঠাতে হয়।', 'Bilkul sahi! Isliye size n alag pass karna padta hai.') },
          { id: 'b', label: 'sizeof does not work inside void functions', isCorrect: false, feedback: L('sizeof works anywhere, but a is a pointer.', 'sizeof চলে, কিন্তু a একটি পয়েন্টার হয়ে গেছে।', 'sizeof chalta hai, par a pointer ban chuka hai.') },
        ],
        hint: L('Remember array-to-pointer decay.', 'অ্যারে-থেকে-পয়েন্টার রূপান্তর মনে করুন।', 'Array-to-pointer decay yaad karo.'),
      },
    ],
    conceptGate: {
      prompt: L(
        'Explain in your own words: (1) why C arrays provide O(1) access to a[i], and (2) why changing arr[i] inside a function updates the caller\'s array whereas changing a plain int does not.',
        'নিজের ভাষায় ব্যাখ্যা করুন: (১) C অ্যারেতে a[i] কেন O(1) সময়ে পাওয়া যায়, এবং (২) ফাংশনের ভেতর arr[i] বদলালে আসল অ্যারে বদলায় কিন্তু সাধারণ int বদলায় না কেন?',
        'Apne shabdon mein samjhao: (1) C array mein a[i] O(1) time mein kaise milta hai, aur (2) function mein arr[i] change karne par original array kyun badalta hai jabki plain int nahi?'
      ),
      rubricPoints: [
        'Explains contiguous RAM storage and direct address math: base + i * sizeof(type) computes the element address in O(1).',
        'Explains array decay: passing an array sends its base address rather than copying all elements, so writes mutate caller memory directly.',
      ],
      modelIdea: L(
        'Array elements are stored contiguously with equal byte size, so the CPU jumps straight to base + i * sizeof(type) in O(1). Passing an array sends its starting address (pointer decay) rather than copying elements, so modifying arr[i] updates the caller\'s original memory.',
        'অ্যারের উপাদানগুলো পাশাপাশি সমান আকারে থাকে বলে base + i * sizeof(type) সূত্রে O(1) সময়ে পৌঁছানো যায়। ফাংশনে অ্যারের শুরুর অ্যাড্রেস যায় বলে arr[i] বদলালে আসল অ্যারেই বদলায়।',
        'Array elements RAM mein lagataar equal size mein hote hain, isliye base + i * sizeof(type) se O(1) access milta hai. Function mein array ka base address pass hota hai, toh arr[i] seedha caller ke array ko update karta hai.'
      ),
      fallbackChecks: [
        {
          id: 'c06-fb1',
          kind: 'bug',
          prompt: L('Deep Check 1: For `int a[5];`, which index is OUT OF BOUNDS?', 'গভীর যাচাই ১: `int a[5];`-এ কোন ইনডেক্স বাউন্ডসের বাইরে?', 'Deep Check 1: `int a[5];` mein kaunsa index OUT OF BOUNDS hai?'),
          options: [
            { id: 'a', label: 'a[5]', isCorrect: true, feedback: L('Correct! Valid indices are 0..4.', 'সঠিক! বৈধ ইনডেক্স ০ থেকে ৪।', 'Sahi! Valid indices 0..4 hain.') },
            { id: 'b', label: 'a[0]', isCorrect: false, feedback: L('a[0] is the first valid element.', 'a[0] প্রথম বৈধ উপাদান।', 'a[0] pehla valid element hai.') },
          ],
          hint: L('Last valid index is N - 1.', 'শেষ বৈধ ইনডেক্স N - 1।', 'Last valid index N - 1 hota hai.'),
        },
        {
          id: 'c06-fb2',
          kind: 'state',
          prompt: L('Deep Check 2: Total bytes occupied by `int grid[3][4];` (4-byte int)?', 'গভীর যাচাই ২: `int grid[3][4];` মোট কত বাইট নেয়?', 'Deep Check 2: `int grid[3][4];` total kitne bytes lega?'),
          options: [
            { id: 'a', label: '48 bytes', isCorrect: true, feedback: L('Correct! 3 * 4 * 4 = 48 bytes.', 'সঠিক! ৩ × ৪ × ৪ = ৪৮ বাইট।', 'Sahi! 3 × 4 × 4 = 48 bytes.') },
            { id: 'b', label: '28 bytes', isCorrect: false, feedback: L('Multiply 3 × 4 × 4 = 48.', '৩ × ৪ × ৪ = ৪৮।', '3 × 4 × 4 = 48.') },
          ],
          hint: L('12 ints × 4 bytes each.', '১২টি int × ৪ বাইট।', '12 ints × 4 bytes.'),
        },
      ],
    },
  },
];
