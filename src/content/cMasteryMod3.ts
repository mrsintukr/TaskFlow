import type { CTopic, LocalizedText } from '../types/cMastery.ts';

const L = (en: string, bn: string, hinglish: string): LocalizedText => ({
  en,
  bn,
  hinglish,
});

export const C_MASTERY_MOD_3: CTopic[] = [
  // =========================================================================
  // TOPIC 07: Strings, Null Terminator '\0' & string.h Internals
  // =========================================================================
  {
    id: 'c-07-strings-null',
    sequence: 7,
    moduleNumber: 2,
    title: L(
      'Strings, Null Terminator \'\\0\' & string.h Internals',
      'স্ট্রিং, নাল টার্মিনেটর \'\\0\' ও string.h',
      'Strings, Null Terminator \'\\0\' & string.h Internals'
    ),
    summary: L(
      'Learn why C has no built-in string type, how \'\\0\' marks the end of char arrays, and how strlen/strcmp/in-place reversal really work byte by byte.',
      'C-তে আলাদা স্ট্রিং টাইপ না থাকায় char অ্যারেতে \'\\0\' কীভাবে শেষ চিহ্নিত করে এবং strlen/strcmp কীভাবে বাইট-বাই-বাইট কাজ করে বুঝুন।',
      'Samjho C mein char array ke end par \'\\0\' kyun zaroori hai aur strlen/strcmp/string reverse byte-by-byte kaise kaam karte hain.'
    ),
    estimatedMinutes: 14,
    keyConcepts: [
      L('Null byte \'\\0\' (ASCII 0) ends strings', 'নাল বাইট \'\\0\' স্ট্রিং শেষ করে', 'Null byte \'\\0\' ends strings'),
      L('Buffer size = length + 1', 'বাফার আকার = দৈর্ঘ্য + ১', 'Buffer size = length + 1'),
      L('strcmp(a, b) == 0, never a == b', 'strcmp(a, b) == 0, কখনো a == b নয়', 'strcmp(a, b) == 0, never a == b'),
    ],
    conceptBlocks: [
      {
        heading: L(
          'A C string is just a char array ending with the invisible byte \'\\0\' (ASCII 0)',
          'C স্ট্রিং মানেই শেষে অদৃশ্য \'\\0\' (ASCII 0) থাকা একটি char অ্যারে',
          'C string sirf ek char array hai jiske end mein \'\\0\' (ASCII 0) hota hai'
        ),
        body: L(
          'When you write `char s[] = "CAT";`, C allocates 4 bytes: `\'C\', \'A\', \'T\', \'\\0\'`. Functions like `printf("%s", s)` and `strlen(s)` keep walking forward byte-by-byte until they hit `\'\\0\'`. If `\'\\0\'` is missing, they read right past the array into garbage RAM. Never compare two strings with `s1 == s2`—that compares their memory addresses, not their letters! Always use `strcmp(s1, s2) == 0`.',
          '`char s[] = "CAT";` মেমোরিতে ৪ বাইট নেয়: `\'C\', \'A\', \'T\', \'\\0\'`। `printf("%s", s)` বা `strlen(s)` ততক্ষণ এগোয় যতক্ষণ না `\'\\0\'` পায়। আর দুটি স্ট্রিং তুলনা করতে কখনো `s1 == s2` নয়—তা শুধু অ্যাড্রেস তুলনা করে—সবসময় `strcmp(s1, s2) == 0` ব্যবহার করুন।',
          '`char s[] = "CAT";` memory mein 4 bytes leta hai: `\'C\', \'A\', \'T\', \'\\0\'`. `printf("%s", s)` aur `strlen(s)` tab tak scan karte hain jab tak `\'\\0\'` na mile. Do strings ko `s1 == s2` se compare mat karo (woh address compare karta hai)—hamesha `strcmp(s1, s2) == 0` use karo.'
        ),
        keyRule: L(
          'Rule: Always reserve `len + 1` bytes for a C string so `\'\\0\'` fits, and compare string contents using `strcmp(...) == 0`.',
          'নিয়ম: `\'\\0\'`-এর জন্য সবসময় `দৈর্ঘ্য + ১` বাইট জায়গা রাখুন এবং তুলনায় `strcmp(...) == 0` ব্যবহার করুন।',
          'Rule: `\'\\0\'` ke liye hamesha `len + 1` bytes reserve karo aur comparison ke liye `strcmp(...) == 0` use karo.'
        ),
      },
    ],
    programTitle: L(
      'Manual String Length & In-Place Uppercase Conversion',
      'ম্যানুয়াল স্ট্রিং দৈর্ঘ্য ও ইন-প্লেস আপারকেস রূপান্তর',
      'Manual String Length & In-Place Uppercase Conversion'
    ),
    programCode: [
      '#include <stdio.h>',
      'int main(void) {',
      '    char s[4] = "cat";',
      '    int i = 0;',
      '    while (s[i] != \'\\0\') {',
      '        s[i] = s[i] - 32;',
      '        i++;',
      '    }',
      '    printf("%s len=%d\\n", s, i);',
      '    return 0;',
      '}',
    ].join('\n'),
    lineExplanations: [
      { line: 1, role: L('Header', 'হেডার', 'Header'), whatItDoes: L('Includes stdio.h.', 'stdio.h যুক্ত করে।', 'stdio.h include karta hai.'), whyItMatters: L('Needed for printf.', 'printf-এর জন্য।', 'printf ke liye.') },
      { line: 2, role: L('Entry Point', 'মূল ফাংশন', 'Entry Point'), whatItDoes: L('Starts main().', 'main() শুরু করে।', 'main() start karta hai.'), whyItMatters: L('Entry point.', 'শুরুর স্থান।', 'Entry point.') },
      { line: 3, role: L('Null-Terminated String', 'নাল-টার্মিনেটেড স্ট্রিং', 'Null-Terminated String'), whatItDoes: L('Stores 4 bytes: \'c\' (99), \'a\' (97), \'t\' (116), and \'\\0\' (0) at 0x1000..0x1003.', '0x1000..0x1003-এ ৪ বাইট রাখে: \'c\', \'a\', \'t\', \'\\0\'।', '0x1000..0x1003 par 4 bytes rakhta hai: \'c\', \'a\', \'t\', \'\\0\'.'), whyItMatters: L('Writing `char s[3] = "cat";` would leave NO room for \'\\0\', breaking printf("%s")!', '`char s[3] = "cat";` লিখলে \'\\0\' রাখার জায়গা থাকত না!', '`char s[3] = "cat";` mein \'\\0\' ki jagah nahi bachti!'), isKeyLine: true },
      { line: 4, role: L('Index Counter', 'ইনডেক্স কাউন্টার', 'Index Counter'), whatItDoes: L('Initializes index i = 0 to point at the first character.', 'প্রথম অক্ষর থেকে শুরু করতে i = 0 সেট করে।', 'Pehle character se start karne ke liye i = 0 set karta hai.'), whyItMatters: L('Also counts exact string length by the time loop finishes.', 'লুপ শেষে এই i-ই স্ট্রিংয়ের সঠিক দৈর্ঘ্য দেবে।', 'Loop end par yahi i exact string length deta hai.') },
      { line: 5, role: L('Sentinel Loop', 'নাল-সেন্টিনেল লুপ', 'Sentinel Loop'), whatItDoes: L('Loops until the invisible null terminator byte \'\\0\' (ASCII 0) is reached.', 'অদৃশ্য \'\\0\' বাইট না পাওয়া পর্যন্ত লুপ চালায়।', 'Jab tak \'\\0\' (ASCII 0) nahi milta tab tak chalta hai.'), whyItMatters: L('This exact loop is how `strlen()` works internally in C.', 'C-এর `strlen()` ঠিক এভাবেই কাজ করে।', 'C ka `strlen()` andar se bilkul yahi loop chalata hai.'), isKeyLine: true },
      { line: 6, role: L('ASCII Case Shift', 'ASCII আপারকেস রূপান্তর', 'ASCII Case Shift'), whatItDoes: L('Subtracts 32 from lowercase ASCII (\'c\' 99 -> \'C\' 67) directly inside s[i].', 'ছোট হাতের অক্ষরের ASCII থেকে 32 বিয়োগ করে বড় হাতের অক্ষর করে।', 'Lowercase ASCII se 32 subtract karke uppercase banata hai.'), whyItMatters: L('Because \'a\' (97) - \'A\' (65) == 32 for all ASCII letters a..z.', '\'a\' (97) - \'A\' (65) = 32 হওয়ায় সব ছোট অক্ষর বড় হয়।', '\'a\' (97) - \'A\' (65) = 32 hota hai ASCII mein.'), isKeyLine: true },
      { line: 7, role: L('Advance Byte', 'পরের বাইটে যাওয়া', 'Advance Byte'), whatItDoes: L('Increments i by 1 to inspect the next character byte.', 'পরের অক্ষরে যেতে i ১ বাড়ায়।', 'Agle character byte par jaane ke liye i++ karta hai.'), whyItMatters: L('Each char is exactly 1 byte apart.', 'প্রতিটি char ঠিক ১ বাইট দূরে থাকে।', 'Har char 1 byte apart hota hai.') },
      { line: 8, role: L('End Loop', 'লুপ সমাপ্তি', 'End Loop'), whatItDoes: L('Loops back to check s[i] != \'\\0\'.', 'আবার s[i] != \'\\0\' যাচাই করে।', 'Phir se s[i] != \'\\0\' check karta hai.'), whyItMatters: L('Stops safely at index 3 where s[3] == \'\\0\'.', 'ইনডেক্স ৩-এ \'\\0\' পেয়ে নিরাপদে থামে।', 'Index 3 par \'\\0\' milte hi ruk jaata hai.') },
      { line: 9, role: L('Print String & Len', 'স্ট্রিং ও দৈর্ঘ্য প্রিন্ট', 'Print String & Len'), whatItDoes: L('Prints "CAT len=3". Note \'\\0\' is NOT counted in length.', '"CAT len=3" প্রিন্ট করে। \'\\0\' দৈর্ঘ্যে গোনা হয় না।', '"CAT len=3" print karta hai. \'\\0\' length mein count nahi hota.'), whyItMatters: L('Shows sizeof(s) is 4 while strlen(s) is 3!', 'sizeof(s) = 4 কিন্তু strlen(s) = 3!', 'sizeof(s) 4 hai par strlen(s) 3 hai!'), isKeyLine: true },
      { line: 10, role: L('Return 0', 'সমাপ্তি 0', 'Return 0'), whatItDoes: L('Exits cleanly.', 'সফল সমাপ্তি।', 'Clean exit.'), whyItMatters: L('Exit 0.', 'কোড 0।', 'Exit 0.') },
      { line: 11, role: L('Close main()', 'main() সমাপ্তি', 'Close main()'), whatItDoes: L('Closes main().', 'main() শেষ করে।', 'main() close karta hai.'), whyItMatters: L('End of block.', 'ব্লক শেষ।', 'End.') },
    ],
    traceColumns: ['Step', 'i', 's[0..3]', 's[i] != \\0?'],
    dryRunFrames: [
      {
        stepNumber: 1,
        activeLine: 3,
        phase: L('Init char s[4]', 'char s[4] তৈরি', 'Init char s[4]'),
        narration: L('4 contiguous bytes: s[0]=\'c\', s[1]=\'a\', s[2]=\'t\', s[3]=\'\\0\' at 0x1000..0x1003.', '৪টি বাইটে \'c\', \'a\', \'t\', \'\\0\' জমা হলো।', '4 bytes mein \'c\', \'a\', \'t\', \'\\0\' store hue.'),
        variables: [
          { name: 's[0..3]', type: 'char[4]', address: '0x1000', value: "'c','a','t','\\0'", changed: true },
        ],
        stdout: [],
        traceRow: { Step: '1', i: '—', 's[0..3]': 'c a t \\0', 's[i] != \\0?': '—' },
      },
      {
        stepNumber: 2,
        activeLine: 6,
        phase: L('i=0: c -> C', 'i=0: c -> C', 'i=0: c -> C'),
        narration: L('s[0] is \'c\' (99 != 0). Subtracting 32 turns it into \'C\' (67).', 's[0]=\'c\' (99) থেকে 32 বিয়োগ হয়ে \'C\' (67) হলো।', 's[0]=\'c\' (99) - 32 = \'C\' (67).'),
        variables: [
          { name: 'i', type: 'int', address: '0x1004', value: '0', changed: true },
          { name: 's[0..3]', type: 'char[4]', address: '0x1000', value: "'C','a','t','\\0'", changed: true },
        ],
        stdout: [],
        traceRow: { Step: '2', i: '0', 's[0..3]': 'C a t \\0', 's[i] != \\0?': 'TRUE' },
      },
      {
        stepNumber: 3,
        activeLine: 6,
        phase: L('i=1: a -> A', 'i=1: a -> A', 'i=1: a -> A'),
        narration: L('s[1] is \'a\' (97) -> becomes \'A\' (65).', 's[1]=\'a\' হয়ে গেল \'A\'।', 's[1]=\'a\' ban gaya \'A\'.'),
        variables: [
          { name: 'i', type: 'int', address: '0x1004', value: '1', changed: true },
          { name: 's[0..3]', type: 'char[4]', address: '0x1000', value: "'C','A','t','\\0'", changed: true },
        ],
        stdout: [],
        traceRow: { Step: '3', i: '1', 's[0..3]': 'C A t \\0', 's[i] != \\0?': 'TRUE' },
        predictionCheck: {
          prompt: L('When i reaches 3 after converting \'t\' to \'T\', what does s[3] hold and what happens to the loop?', 'i = 3 হলে s[3]-এ কী থাকে এবং লুপের কী হবে?', 'i = 3 par s[3] mein kya hoga aur loop ka kya hoga?'),
          options: [
            { id: 'a', label: 's[3] is \'\\0\' (0), so the while condition becomes FALSE and the loop stops cleanly with i = 3', isCorrect: true, feedback: L('Exact! \'\\0\' is untouched and stops the loop at i = 3 (the true length).', 'একদম ঠিক! \'\\0\' পেয়ে i = 3-এ লুপ থেমে যায়।', 'Bilkul sahi! \'\\0\' milte hi loop i = 3 par stop ho jaata hai.') },
            { id: 'b', label: 's[3] becomes -32 and loops forever', isCorrect: false, feedback: L('The while condition checks s[i] != \'\\0\' BEFORE entering the body!', 'বডিতে ঢোকার আগেই s[i] != \'\\0\' যাচাই হয়!', 'Body se pehle hi s[i] != \'\\0\' check hota hai!') },
          ],
        },
      },
      {
        stepNumber: 4,
        activeLine: 6,
        phase: L('i=2: t -> T', 'i=2: t -> T', 'i=2: t -> T'),
        narration: L('s[2] is \'t\' (116) -> becomes \'T\' (84), then i increments to 3.', 's[2]=\'t\' হয় \'T\', তারপর i = 3।', 's[2]=\'t\' banta hai \'T\', phir i = 3.'),
        variables: [
          { name: 'i', type: 'int', address: '0x1004', value: '2', changed: true },
          { name: 's[0..3]', type: 'char[4]', address: '0x1000', value: "'C','A','T','\\0'", changed: true },
        ],
        stdout: [],
        traceRow: { Step: '4', i: '2', 's[0..3]': 'C A T \\0', 's[i] != \\0?': 'TRUE' },
      },
      {
        stepNumber: 5,
        activeLine: 5,
        phase: L('Hit \'\\0\' at i=3', 'i=3-এ \'\\0\'', 'Hit \'\\0\' at i=3'),
        narration: L('s[3] is \'\\0\' -> while condition is FALSE; exits loop with i = 3.', 's[3] হলো \'\\0\' -> শর্ত মিথ্যা, লুপ শেষ।', 's[3] == \'\\0\' -> condition FALSE, loop exit.'),
        variables: [
          { name: 'i', type: 'int', address: '0x1004', value: '3', changed: true },
          { name: 's[0..3]', type: 'char[4]', address: '0x1000', value: "'C','A','T','\\0'" },
        ],
        stdout: [],
        traceRow: { Step: '5', i: '3', 's[0..3]': 'C A T \\0', 's[i] != \\0?': 'FALSE (stop)' },
      },
      {
        stepNumber: 6,
        activeLine: 9,
        phase: L('Print Result', 'আউটপুট প্রিন্ট', 'Print Result'),
        narration: L('Prints "CAT len=3" to stdout.', 'কনসোলে "CAT len=3" প্রিন্ট হয়।', 'Console par "CAT len=3" print hota hai.'),
        variables: [
          { name: 'i', type: 'int', address: '0x1004', value: '3' },
          { name: 's[0..3]', type: 'char[4]', address: '0x1000', value: "'C','A','T','\\0'" },
        ],
        stdout: ['CAT len=3'],
        traceRow: { Step: '6', i: '3', 's[0..3]': 'C A T \\0', 's[i] != \\0?': 'printed' },
      },
    ],
    traceQuiz: [
      {
        id: 'c07-q1',
        kind: 'output',
        prompt: L('For `char w[] = "HELLO";`, what are `strlen(w)` and `sizeof(w)`?', '`char w[] = "HELLO";` হলে `strlen(w)` ও `sizeof(w)` কত?', '`char w[] = "HELLO";` ke liye `strlen(w)` aur `sizeof(w)` kya honge?'),
        options: [
          { id: 'a', label: 'strlen = 5, sizeof = 6', isCorrect: true, feedback: L('Correct! 5 visible letters plus 1 null terminator byte \'\\0\' = 6 bytes total.', 'সঠিক! ৫টি অক্ষর + ১টি \'\\0\' = মোট ৬ বাইট।', 'Sahi! 5 letters + 1 \'\\0\' byte = 6 bytes.') },
          { id: 'b', label: 'strlen = 5, sizeof = 5', isCorrect: false, feedback: L('Don\'t forget the invisible \'\\0\' byte stored at index 5!', 'ইনডেক্স ৫-এর অদৃশ্য \'\\0\' বাইট ভুলবেন না!', 'Index 5 ka invisible \'\\0\' byte mat bhoolo!') },
        ],
        hint: L('Count visible characters vs total bytes including \'\\0\'.', 'দৃশ্যমান অক্ষর বনাম \'\\0\'-সহ মোট বাইট গুনুন।', 'Visible chars vs \'\\0\' ke saath total bytes gino.'),
      },
      {
        id: 'c07-q2',
        kind: 'bug',
        prompt: L('Why does `char a[] = "hi"; char b[] = "hi"; if (a == b)` evaluate to FALSE?', '`char a[] = "hi"; char b[] = "hi";` হলে `a == b` কেন FALSE হয়?', '`char a[] = "hi"; char b[] = "hi";` par `a == b` FALSE kyun hota hai?'),
        options: [
          { id: 'a', label: 'a == b compares their two different memory addresses, NOT their characters; use strcmp(a, b) == 0', isCorrect: true, feedback: L('Spot on! a and b live at different stack addresses.', 'একদম ঠিক! a ও b-এর মেমোরি অ্যাড্রেস আলাদা; তুলনায় strcmp ব্যবহার করতে হয়।', 'Bilkul sahi! a aur b alag addresses par hain; strcmp(a, b) == 0 use karo.') },
          { id: 'b', label: 'C strings cannot be compared at all', isCorrect: false, feedback: L('Use `strcmp(a, b) == 0` from <string.h> to compare characters.', '<string.h>-এর `strcmp(a, b) == 0` দিয়ে তুলনা করা যায়।', '<string.h> ka `strcmp(a, b) == 0` characters compare karta hai.') },
        ],
        hint: L('What does an array name decay into inside an expression?', 'এক্সপ্রেশনে অ্যারের নাম কীসে রূপান্তরিত হয়?', 'Expression mein array name kis cheez mein decay hota hai?'),
      },
      {
        id: 'c07-q3',
        kind: 'state',
        prompt: L('What does `char s[] = "AB\\0CD"; printf("%s", s);` print?', '`char s[] = "AB\\0CD"; printf("%s", s);` কী প্রিন্ট করবে?', '`char s[] = "AB\\0CD"; printf("%s", s);` kya print karega?'),
        options: [
          { id: 'a', label: 'AB', isCorrect: true, feedback: L('Correct! %s stops immediately at the first \'\\0\' byte.', 'সঠিক! প্রথম \'\\0\' পেলেই %s প্রিন্ট করা থামিয়ে দেয়।', 'Sahi! Pehla \'\\0\' milte hi %s print karna rok deta hai.') },
          { id: 'b', label: 'ABCD', isCorrect: false, feedback: L('printf("%s") halts as soon as it sees \'\\0\' after B.', 'B-এর পরই \'\\0\' থাকায় ওখানেই থেমে যায়।', 'B ke baad \'\\0\' milte hi printf ruk jaata hai.') },
        ],
        hint: L('Every C string function stops at the very first \'\\0\'.', 'সব স্ট্রিং ফাংশন প্রথম \'\\0\'-এ থামে।', 'Har string function pehle \'\\0\' par rukta hai.'),
      },
    ],
    conceptGate: {
      prompt: L(
        'Explain in your own words: (1) why a 5-letter C string requires 6 bytes of memory, and (2) why `a == b` fails to compare two char arrays while `strcmp(a, b) == 0` works.',
        'নিজের ভাষায় ব্যাখ্যা করুন: (১) ৫ অক্ষরের C স্ট্রিংয়ের জন্য ৬ বাইট কেন লাগে, এবং (২) দুটি স্ট্রিং তুলনায় `a == b` কাজ না করে `strcmp(a, b) == 0` কেন কাজ করে?',
        'Apne shabdon mein samjhao: (1) 5-letter C string ko 6 bytes kyun chahiye, aur (2) `a == b` fail kyun hota hai jabki `strcmp(a, b) == 0` sahi kaam karta hai?'
      ),
      rubricPoints: [
        'Explains that C strings need an extra byte for the null terminator \'\\0\' (ASCII 0) so functions like printf/strlen know where the string ends.',
        'Explains that a == b compares base memory addresses of the two arrays, whereas strcmp compares characters byte-by-byte and returns 0 when equal.',
      ],
      modelIdea: L(
        'A 5-letter C string needs 6 bytes because C appends a null terminator byte \'\\0\' at the end so functions know where to stop reading. Writing a == b only compares the starting RAM addresses of the two arrays (which differ), while strcmp(a, b) compares characters one by one and returns 0 when identical.',
        '৫ অক্ষরের স্ট্রিংয়ের শেষে \'\\0\' বসানোর জন্য ৬ষ্ঠ বাইট লাগে যাতে ফাংশন জানে কোথায় থামতে হবে। আর a == b শুধু দুই অ্যারের শুরুর অ্যাড্রেস তুলনা করে, কিন্তু strcmp অক্ষর-বাই-অক্ষর মিলিয়ে সমান হলে 0 দেয়।',
        '5 letters + 1 null byte \'\\0\' = 6 bytes chahiye taaki functions ko pata chale string kahan khatam hui. a == b sirf dono arrays ke memory addresses compare karta hai, jabki strcmp character-by-character check karke equal hone par 0 return karta hai.'
      ),
      fallbackChecks: [
        {
          id: 'c07-fb1',
          kind: 'bug',
          prompt: L('Deep Check 1: What happens if you copy a 10-char string into `char buf[5];` with `strcpy(buf, src)`?', 'গভীর যাচাই ১: `char buf[5]`-এ ১০ অক্ষরের স্ট্রিং `strcpy` করলে কী হবে?', 'Deep Check 1: `char buf[5]` mein 10-char string `strcpy` karne par kya hoga?'),
          options: [
            { id: 'a', label: 'Buffer overflow corrupting adjacent stack memory', isCorrect: true, feedback: L('Correct! strcpy does not check destination size.', 'সঠিক! বাফার ওভারফ্লো হয়ে পাশের মেমোরি নষ্ট হবে।', 'Sahi! Buffer overflow hoga.') },
            { id: 'b', label: 'Automatically resizes buf to 11 bytes', isCorrect: false, feedback: L('Fixed C arrays never auto-resize.', 'C অ্যারে নিজে থেকে বড় হয় না।', 'Fixed C arrays auto-resize nahi hote.') },
          ],
          hint: L('strcpy writes blindly until src\'s \'\\0\'.', 'strcpy অন্ধভাবে \'\\0\' পর্যন্ত লিখতে থাকে।', 'strcpy bina size check kiye write karta hai.'),
        },
        {
          id: 'c07-fb2',
          kind: 'state',
          prompt: L('Deep Check 2: What does `strcmp("cat", "cat")` return?', 'গভীর যাচাই ২: `strcmp("cat", "cat")` কত রিটার্ন করে?', 'Deep Check 2: `strcmp("cat", "cat")` kya return karta hai?'),
          options: [
            { id: 'a', label: '0', isCorrect: true, feedback: L('Correct! 0 means zero difference (exact match).', 'সঠিক! 0 মানে কোনো পার্থক্য নেই (সমান)।', 'Sahi! 0 ka matlab exact match.') },
            { id: 'b', label: '1', isCorrect: false, feedback: L('strcmp returns 0 when equal, non-zero when different.', 'সমান হলে strcmp 0 দেয়।', 'Equal hone par strcmp 0 return karta hai.') },
          ],
          hint: L('Think of strcmp as computing difference between characters.', 'দুটি স্ট্রিংয়ের পার্থক্য হিসেবে ভাবুন।', 'Difference 0 matlab equal.'),
        },
      ],
    },
  },

  // =========================================================================
  // TOPIC 08: Pointers Fundamentals & Pass-by-Reference
  // =========================================================================
  {
    id: 'c-08-pointers-basics',
    sequence: 8,
    moduleNumber: 3,
    title: L(
      'Pointer Fundamentals (&, *) & Pass-by-Reference',
      'পয়েন্টারের মূল ভিত্তি (&, *) এবং পাস-বাই-রেফারেন্স',
      'Pointer Fundamentals (&, *) & Pass-by-Reference'
    ),
    summary: L(
      'Demystify pointers forever: understand that a pointer simply stores another variable\'s hex RAM address, master & vs *, and fix swap(&a, &b).',
      'পয়েন্টারের ভয় দূর করুন: পয়েন্টার শুধু অন্য ভেরিয়েবলের মেমোরি অ্যাড্রেস রাখে—& বনাম * বুঝুন এবং swap(&a, &b) ট্রেস করুন।',
      'Pointers ka dar khatam karo: pointer sirf doosre variable ka RAM address store karta hai—& vs * samjho aur swap(&a, &b) trace karo.'
    ),
    estimatedMinutes: 16,
    keyConcepts: [
      L('& gets address; * dereferences address', '& অ্যাড্রেস দেয়; * অ্যাড্রেসে মান পড়ে/লেখে', '& gives address; * dereferences'),
      L('int *p holds address of an int', 'int *p একটি int-এর অ্যাড্রেস রাখে', 'int *p stores int address'),
      L('Fixing swap(&a, &b) via pointers', 'পয়েন্টার দিয়ে আসল swap(&a, &b)', 'Fixing swap(&a, &b)'),
    ],
    conceptBlocks: [
      {
        heading: L(
          'A pointer is just a variable whose VALUE is another variable\'s RAM address',
          'পয়েন্টার হলো এমন একটি ভেরিয়েবল যার মান হলো অন্য ভেরিয়েবলের RAM অ্যাড্রেস',
          'Pointer bas ek variable hai jiski VALUE kisi doosre variable ka RAM address hoti hai'
        ),
        body: L(
          'If `int a = 10;` lives at address `0x1000`, then `int *p = &a;` creates a variable `p` holding `0x1000`. Reading `*p` follows the arrow to `0x1000` and reads `10`. Writing `*p = 25;` follows the arrow to `0x1000` and overwrites `a` directly! That is how `swap(&a, &b)` finally modifies variables inside `main()`\'s stack frame.',
          'যদি `int a = 10;` থাকে `0x1000` অ্যাড্রেসে, তবে `int *p = &a;` লিখলে `p`-এর ভেতর `0x1000` জমা হয়। `*p` লিখলে তীর ধরে `0x1000`-এ গিয়ে `a`-এর মান পড়া বা বদলানো যায়! এভাবেই `swap(&a, &b)` মূল `main()`-এর ভেরিয়েবল বদলাতে পারে।',
          'Agar `int a = 10;` `0x1000` par hai, toh `int *p = &a;` mein `p` ki value `0x1000` hoti hai. `*p = 25;` arrow follow karke `0x1000` par seedha `a` ko update karta hai! Isi se `swap(&a, &b)` main() ke variables swap kar paata hai.'
        ),
        keyRule: L(
          'Rule: Never dereference an uninitialized (wild) or NULL pointer! Always initialize pointers to a valid `&var` or `NULL`.',
          'নিয়ম: কখনো অনির্ধারিত (wild) বা NULL পয়েন্টার ডিরেফারেন্স (*p) করবেন না—প্রোগ্রাম সঙ্গে সঙ্গে ক্র্যাশ (SegFault) করবে!',
          'Rule: Kabhi uninitialized (wild) ya NULL pointer ko dereference (*p) mat karo—Segmentation Fault crash hoga!'
        ),
      },
    ],
    programTitle: L(
      'Pointer-Powered swap(&a, &b) Memory Address Dry Run',
      'পয়েন্টার-ভিত্তিক swap(&a, &b) মেমোরি অ্যাড্রেস ড্রাই-রান',
      'Pointer-Powered swap(&a, &b) Memory Address Dry Run'
    ),
    programCode: [
      '#include <stdio.h>',
      'void swap(int *p, int *q) {',
      '    int temp = *p;',
      '    *p = *q;',
      '    *q = temp;',
      '}',
      'int main(void) {',
      '    int a = 10, b = 25;',
      '    swap(&a, &b);',
      '    printf("a=%d b=%d\\n", a, b);',
      '    return 0;',
      '}',
    ].join('\n'),
    lineExplanations: [
      { line: 1, role: L('Header', 'হেডার', 'Header'), whatItDoes: L('Includes stdio.h.', 'stdio.h যুক্ত করে।', 'stdio.h include karta hai.'), whyItMatters: L('Needed for printf.', 'printf-এর জন্য।', 'printf ke liye.') },
      { line: 2, role: L('Pointer Parameters', 'পয়েন্টার প্যারামিটার', 'Pointer Parameters'), whatItDoes: L('Declares p and q as pointers to int—they receive memory addresses (&a, &b), not copies of 10 and 25.', 'p ও q-কে int পয়েন্টার হিসেবে নেয়—এগুলো 10 ও 25 নয়, তাদের RAM অ্যাড্রেস পায়।', 'p aur q int pointers hain—yeh 10 aur 25 nahi balki unke RAM addresses (&a, &b) lete hain.'), whyItMatters: L('Gives swap direct reach into main()\'s memory cells.', 'swap-কে main()-এর মেমোরিতে সরাসরি অ্যাক্সেস দেয়।', 'swap ko main() ke RAM cells tak direct access milta hai.'), isKeyLine: true },
      { line: 3, role: L('Dereference Read', 'ডিরেফারেন্স করে পড়া', 'Dereference Read'), whatItDoes: L('Follows pointer p (0x1000) to read main::a (10) and saves it safely in local temp.', 'p-এর অ্যাড্রেস (0x1000) ধরে main::a (10) পড়ে temp-এ সংরক্ষণ করে।', 'p (0x1000) follow karke main::a (10) padhta hai aur temp mein save karta hai.'), whyItMatters: L('Without temp, overwriting *p would permanently lose 10!', 'temp না রাখলে 10 চিরতরে হারিয়ে যেত!', 'Bina temp ke 10 overwrite hokar kho jaata!'), isKeyLine: true },
      { line: 4, role: L('Dereference Write', 'ডিরেফারেন্স করে লেখা', 'Dereference Write'), whatItDoes: L('Reads *q (25 from 0x1004) and writes it directly into *p (0x1000 -> main::a becomes 25).', '*q (0x1004 থেকে 25) পড়ে সরাসরি *p (0x1000, অর্থাৎ main::a)-এ লিখে দেয়।', '*q (25) padhkar seedha *p (0x1000 -> main::a) mein 25 write karta hai.'), whyItMatters: L('Notice p and q still hold 0x1000 and 0x1004—only the VALUES at those addresses changed!', 'p ও q-এর অ্যাড্রেস বদলায়নি, শুধু সেই অ্যাড্রেসের মান বদলেছে!', 'p aur q ke addresses nahi badle—sirf un addresses par rakhi values badli hain!'), isKeyLine: true },
      { line: 5, role: L('Complete Swap Write', 'দ্বিতীয় মান লেখা', 'Complete Swap Write'), whatItDoes: L('Writes saved temp (10) into *q (0x1004 -> main::b becomes 10).', 'temp (10) সরাসরি *q (0x1004, অর্থাৎ main::b)-এ লিখে দেয়।', 'temp (10) ko *q (0x1004 -> main::b) mein write karta hai.'), whyItMatters: L('Swap is now permanently committed in main()\'s RAM.', 'অদলবদল এখন main()-এর মেমোরিতে স্থায়ী।', 'Swap ab main() ki RAM mein commit ho chuka hai.'), isKeyLine: true },
      { line: 6, role: L('End swap', 'swap সমাপ্তি', 'End swap'), whatItDoes: L('Pops swap\'s frame (destroying p, q, temp), while main::a and main::b keep their swapped values.', 'swap ফ্রেম মুছে যায়, কিন্তু main::a ও main::b-এর নতুন মান থেকে যায়।', 'swap frame pop hota hai, par main::a aur main::b swapped rehte hain.'), whyItMatters: L('Proves why pointers bypass pass-by-value limits.', 'পয়েন্টারের মূল শক্তি এখানেই।', 'Yahi pointers ki power hai.') },
      { line: 7, role: L('Entry Point', 'মূল ফাংশন', 'Entry Point'), whatItDoes: L('Starts main().', 'main() শুরু করে।', 'main() start karta hai.'), whyItMatters: L('Entry point.', 'শুরু।', 'Entry.') },
      { line: 8, role: L('Caller Variables', 'মূল ভেরিয়েবল', 'Caller Variables'), whatItDoes: L('Allocates a = 10 at 0x1000 and b = 25 at 0x1004.', '0x1000-এ a = 10 এবং 0x1004-এ b = 25 তৈরি করে।', '0x1000 par a = 10 aur 0x1004 par b = 25 banata hai.'), whyItMatters: L('Two distinct stack cells.', 'দুটি আলাদা স্ট্যাক সেল।', 'Do alag stack cells.') },
      { line: 9, role: L('Pass Addresses (&)', 'অ্যাড্রেস পাঠানো (&)', 'Pass Addresses (&)'), whatItDoes: L('Uses & (address-of) to pass 0x1000 and 0x1004 to swap.', '& অপারেটর দিয়ে a ও b-এর অ্যাড্রেস (0x1000, 0x1004) পাঠায়।', '& operator se a aur b ke addresses (0x1000, 0x1004) swap ko bhejta hai.'), whyItMatters: L('Passing swap(a, b) without & is a type mismatch error!', '& না দিলে কম্পাইল টাইপ ত্রুটি হবে!', 'Bina & ke swap(a, b) compile type error dega!'), isKeyLine: true },
      { line: 10, role: L('Print Swapped', 'ফলাফল প্রিন্ট', 'Print Swapped'), whatItDoes: L('Prints "a=25 b=10" confirming real swap!', '"a=25 b=10" প্রিন্ট করে আসল অদলবদল প্রমাণ করে!', '"a=25 b=10" print karke real swap confirm karta hai!'), whyItMatters: L('Contrast directly with Topic 04.', 'টপিক ০৪-এর সাথে সরাসরি তুলনা।', 'Topic 04 se direct contrast.'), isKeyLine: true },
      { line: 11, role: L('Return 0', 'সমাপ্তি 0', 'Return 0'), whatItDoes: L('Exits cleanly.', 'সফল সমাপ্তি।', 'Clean exit.'), whyItMatters: L('Exit 0.', 'কোড 0।', 'Exit 0.') },
      { line: 12, role: L('Close main()', 'main() সমাপ্তি', 'Close main()'), whatItDoes: L('Closes main().', 'main() শেষ করে।', 'main() close karta hai.'), whyItMatters: L('End.', 'শেষ।', 'End.') },
    ],
    traceColumns: ['Line', 'main:a @0x1000', 'main:b @0x1004', 'p', 'q', 'temp'],
    dryRunFrames: [
      {
        stepNumber: 1,
        activeLine: 8,
        phase: L('Init a & b', 'a ও b তৈরি', 'Init a & b'),
        narration: L('main() allocates a = 10 at 0x1000 and b = 25 at 0x1004.', 'main() 0x1000-এ a=10 ও 0x1004-এ b=25 তৈরি করে।', 'main() 0x1000 par a=10 aur 0x1004 par b=25 banata hai.'),
        variables: [
          { name: 'main::a', type: 'int', address: '0x1000', value: '10', changed: true },
          { name: 'main::b', type: 'int', address: '0x1004', value: '25', changed: true },
        ],
        callStack: [{ fnName: 'main()', locals: 'a=10, b=25', status: 'active' }],
        stdout: [],
        traceRow: { Line: 'L8', 'main:a @0x1000': '10', 'main:b @0x1004': '25', p: '—', q: '—', temp: '—' },
      },
      {
        stepNumber: 2,
        activeLine: 2,
        phase: L('Pass &a, &b', '&a, &b পাঠানো', 'Pass &a, &b'),
        narration: L('swap frame pushes with p = 0x1000 (points to a) and q = 0x1004 (points to b).', 'swap ফ্রেমে p = 0x1000 (a-এর ঠিকানা) এবং q = 0x1004 (b-এর ঠিকানা) আসে।', 'swap frame mein p = 0x1000 (-> a) aur q = 0x1004 (-> b) store hote hain.'),
        variables: [
          { name: 'main::a', type: 'int', address: '0x1000', value: '10' },
          { name: 'main::b', type: 'int', address: '0x1004', value: '25' },
          { name: 'swap::p', type: 'int *', address: '0x2000', value: '0x1000 -> a', changed: true },
          { name: 'swap::q', type: 'int *', address: '0x2008', value: '0x1004 -> b', changed: true },
        ],
        callStack: [
          { fnName: 'swap(0x1000, 0x1004)', locals: 'p=0x1000, q=0x1004', status: 'active' },
          { fnName: 'main()', locals: 'a=10, b=25 (waiting)', status: 'waiting' },
        ],
        stdout: [],
        traceRow: { Line: 'L2', 'main:a @0x1000': '10', 'main:b @0x1004': '25', p: '0x1000', q: '0x1004', temp: '—' },
      },
      {
        stepNumber: 3,
        activeLine: 3,
        phase: L('Read *p -> temp', '*p পড়ে temp-এ', 'Read *p -> temp'),
        narration: L('*p follows 0x1000 -> reads 10 -> stores temp = 10.', '*p ধরে 0x1000 থেকে 10 পড়ে temp-এ রাখে।', '*p 0x1000 se 10 read karke temp = 10 rakhta hai.'),
        variables: [
          { name: 'main::a', type: 'int', address: '0x1000', value: '10' },
          { name: 'main::b', type: 'int', address: '0x1004', value: '25' },
          { name: 'swap::p', type: 'int *', address: '0x2000', value: '0x1000 -> a' },
          { name: 'swap::q', type: 'int *', address: '0x2008', value: '0x1004 -> b' },
          { name: 'swap::temp', type: 'int', address: '0x2010', value: '10', changed: true },
        ],
        stdout: [],
        traceRow: { Line: 'L3', 'main:a @0x1000': '10', 'main:b @0x1004': '25', p: '0x1000', q: '0x1004', temp: '10' },
        predictionCheck: {
          prompt: L('When Line 4 (`*p = *q;`) executes, what changes in RAM?', 'লাইন ৪ (`*p = *q;`) চললে RAM-এ কী বদলাবে?', 'Line 4 (`*p = *q;`) chalne par RAM mein kya badlega?'),
          options: [
            { id: 'a', label: 'main::a at 0x1000 becomes 25; p still holds 0x1000', isCorrect: true, feedback: L('Exact! `*p = ...` writes to the TARGET cell at 0x1000 without changing the address stored in p.', 'একদম ঠিক! `*p` 0x1000-এর মান বদলায়, p-এর অ্যাড্রেস নয়।', 'Bilkul sahi! `*p` 0x1000 ki value badalta hai, p ka address nahi.') },
            { id: 'b', label: 'p changes from 0x1000 to 0x1004', isCorrect: false, feedback: L('Changing p itself would be `p = q;` (without stars), which would NOT swap main::a!', 'p বদলাতে হলে `p = q;` লিখতে হতো (স্টার ছাড়া)।', 'p badalne ke liye `p = q;` hota (bina * ke)!') },
          ],
        },
      },
      {
        stepNumber: 4,
        activeLine: 4,
        phase: L('Write *p = *q', '*p = *q লেখা', 'Write *p = *q'),
        narration: L('Reads 25 from 0x1004 and writes 25 straight into 0x1000 -> main::a is now 25!', '0x1004 থেকে 25 এনে সরাসরি 0x1000-এ বসানো হলো -> main::a এখন 25!', '0x1004 se 25 laakar seedha 0x1000 par likha -> main::a ab 25 hai!'),
        variables: [
          { name: 'main::a', type: 'int', address: '0x1000', value: '25', changed: true },
          { name: 'main::b', type: 'int', address: '0x1004', value: '25' },
          { name: 'swap::p', type: 'int *', address: '0x2000', value: '0x1000 -> a' },
          { name: 'swap::q', type: 'int *', address: '0x2008', value: '0x1004 -> b' },
          { name: 'swap::temp', type: 'int', address: '0x2010', value: '10' },
        ],
        stdout: [],
        traceRow: { Line: 'L4', 'main:a @0x1000': '25', 'main:b @0x1004': '25', p: '0x1000', q: '0x1004', temp: '10' },
      },
      {
        stepNumber: 5,
        activeLine: 5,
        phase: L('Write *q = temp', '*q = temp লেখা', 'Write *q = temp'),
        narration: L('Writes temp (10) directly into 0x1004 -> main::b is now 10!', 'temp (10) সরাসরি 0x1004-এ লেখা হলো -> main::b এখন 10!', 'temp (10) seedha 0x1004 par write hua -> main::b ab 10 hai!'),
        variables: [
          { name: 'main::a', type: 'int', address: '0x1000', value: '25' },
          { name: 'main::b', type: 'int', address: '0x1004', value: '10', changed: true },
          { name: 'swap::p', type: 'int *', address: '0x2000', value: '0x1000 -> a' },
          { name: 'swap::q', type: 'int *', address: '0x2008', value: '0x1004 -> b' },
          { name: 'swap::temp', type: 'int', address: '0x2010', value: '10' },
        ],
        stdout: [],
        traceRow: { Line: 'L5', 'main:a @0x1000': '25', 'main:b @0x1004': '10', p: '0x1000', q: '0x1004', temp: '10' },
      },
      {
        stepNumber: 6,
        activeLine: 10,
        phase: L('Print in main()', 'main()-এ প্রিন্ট', 'Print in main()'),
        narration: L('swap popped! main() prints "a=25 b=10".', 'swap শেষ হয়ে main() প্রিন্ট করে "a=25 b=10"।', 'swap pop hua! main() "a=25 b=10" print karta hai.'),
        variables: [
          { name: 'main::a', type: 'int', address: '0x1000', value: '25' },
          { name: 'main::b', type: 'int', address: '0x1004', value: '10' },
        ],
        callStack: [{ fnName: 'main()', locals: 'a=25, b=10', status: 'active' }],
        stdout: ['a=25 b=10'],
        traceRow: { Line: 'L10', 'main:a @0x1000': '25', 'main:b @0x1004': '10', p: '—', q: '—', temp: '—' },
      },
    ],
    traceQuiz: [
      {
        id: 'c08-q1',
        kind: 'output',
        prompt: L('What does this print?', 'এটি কী প্রিন্ট করবে?', 'Yeh kya print karega?'),
        codeSnippet: 'int x = 12;\nint *p = &x;\n*p += 8;\nprintf("%d", x);',
        options: [
          { id: 'a', label: '20', isCorrect: true, feedback: L('Correct! *p refers directly to x in RAM, so *p += 8 updates x to 20.', 'সঠিক! *p সরাসরি x-কে নির্দেশ করে, তাই x হয় 20।', 'Sahi! *p seedha x ko point karta hai, toh x 20 banta hai.') },
          { id: 'b', label: '12', isCorrect: false, feedback: L('*p modifies x at its memory address!', '*p সরাসরি x-এর মেমোরি মান বদলে দেয়!', '*p seedha x ki memory update karta hai!') },
        ],
        hint: L('*p is an alias for x once p = &x.', 'p = &x হলে *p এবং x একই ঘর।', 'p = &x ke baad *p aur x same cell hain.'),
      },
      {
        id: 'c08-q2',
        kind: 'bug',
        prompt: L('What happens if you run `int *p; *p = 5;` (without assigning `p = &x`)?', '`int *p; *p = 5;` চালালে কী ঘটবে?', '`int *p; *p = 5;` chalane par kya hoga?'),
        options: [
          { id: 'a', label: 'Undefined behavior / Segmentation Fault (wild pointer write)', isCorrect: true, feedback: L('Exact! Uninitialized p holds a garbage address, so *p = 5 writes into forbidden RAM.', 'একদম ঠিক! wild pointer-এ লিখতে গিয়ে Segmentation Fault ক্র্যাশ হবে।', 'Bilkul sahi! Wild pointer random address par write karke SegFault crash karega.') },
          { id: 'b', label: 'C automatically creates an integer to store 5', isCorrect: false, feedback: L('C NEVER auto-allocates target memory for a pointer—you must point it to an existing variable or malloc().', 'C নিজে থেকে মেমোরি বানায় না—বৈধ অ্যাড্রেস বা malloc() দিতে হয়।', 'C kabhi auto-allocate nahi karta—valid address ya malloc() dena padta hai.') },
        ],
        hint: L('Where is an uninitialized pointer pointing?', 'ইনিশিয়ালাইজ না করা পয়েন্টার কোথায় নির্দেশ করে?', 'Uninitialized pointer kahan point karta hai?'),
      },
      {
        id: 'c08-q3',
        kind: 'state',
        prompt: L('If `int a = 5; int *p = &a;`, what is the difference between `p` and `*p`?', '`p` এবং `*p`-এর পার্থক্য কী?', '`p` aur `*p` mein kya difference hai?'),
        options: [
          { id: 'a', label: 'p is the memory address of a; *p is the integer value 5 stored at that address', isCorrect: true, feedback: L('Crystal clear! Address vs value-at-address.', 'একদম পরিষ্কার! অ্যাড্রেস বনাম অ্যাড্রেসের ভেতরের মান।', 'Bilkul clear! Address vs address par rakhi value.') },
          { id: 'b', label: 'p is 5; *p is the address of a', isCorrect: false, feedback: L('Reversed! `&a` gives the address (stored in `p`), and `*p` dereferences it back to `5`.', 'উল্টো হয়ে গেছে! p হলো অ্যাড্রেস, আর *p হলো 5।', 'Ulta hai! p address hai aur *p value 5 hai.') },
        ],
        hint: L('Read `*p` aloud as "value AT address p".', '`*p` মানে "p অ্যাড্রেসে থাকা মান"।', '`*p` ko "value AT address p" padho.'),
      },
    ],
    conceptGate: {
      prompt: L(
        'In your own words, explain the exact difference between `&a`, `p`, and `*p` when `int *p = &a;`, and explain why `swap(&a, &b)` succeeds where `swap(a, b)` failed.',
        'নিজের ভাষায় ব্যাখ্যা করুন: `int *p = &a;` হলে `&a`, `p` ও `*p`-এর পার্থক্য কী, এবং `swap(a, b)` ব্যর্থ হলেও `swap(&a, &b)` কেন সফল হয়?',
        'Apne shabdon mein samjhao: `int *p = &a;` mein `&a`, `p` aur `*p` ka exact difference kya hai, aur `swap(a, b)` fail kyun hota hai jabki `swap(&a, &b)` kaam karta hai?'
      ),
      rubricPoints: [
        'Correctly distinguishes &a (memory address of a), p (pointer variable storing that address), and *p (dereferencing to read/write the actual value inside a).',
        'Explains that swap(&a, &b) passes caller addresses so dereferencing *p and *q mutates main()\'s RAM directly instead of local copies.',
      ],
      modelIdea: L(
        '&a computes the RAM address of variable a, p is the pointer variable holding that address, and *p dereferences the address to read or modify a\'s actual value. Passing &a and &b to swap gives swap direct access to main()\'s memory cells via *p and *q instead of only swapping temporary local copies.',
        '&a হলো a-এর RAM অ্যাড্রেস, p হলো সেই অ্যাড্রেস ধারণকারী পয়েন্টার এবং *p সেই অ্যাড্রেসে গিয়ে a-এর মান পড়ে বা বদলায়। swap(&a, &b) অ্যাড্রেস পাঠানোয় *p ও *q সরাসরি main()-এর মেমোরি বদলে দেয়।',
        '&a variable a ka RAM address deta hai, p us address ko store karta hai, aur *p us address par jaakar a ki asli value read/write karta hai. swap(&a, &b) addresses pass karta hai isliye *p aur *q seedha main() ke variables swap kar dete hain.'
      ),
      fallbackChecks: [
        {
          id: 'c08-fb1',
          kind: 'output',
          prompt: L('Deep Check 1: int v = 4, *p = &v; (*p)++; printf("%d", v); prints:', 'গভীর যাচাই ১: কী প্রিন্ট করবে?', 'Deep Check 1: Kya print hoga?'),
          options: [
            { id: 'a', label: '5', isCorrect: true, feedback: L('Correct! (*p)++ increments v itself from 4 to 5.', 'সঠিক! (*p)++ সরাসরি v-কে 5 করে।', 'Sahi! (*p)++ v ko 4 se 5 kar deta hai.') },
            { id: 'b', label: '4', isCorrect: false, feedback: L('Parentheses ensure *p (i.e. v) is incremented, not pointer p.', 'বন্ধনীর কারণে p নয়, *p (অর্থাৎ v) বাড়ে।', 'Parentheses se *p (yaani v) increment hota hai.') },
          ],
          hint: L('(*p) is v.', '(*p) মানেই v।', '(*p) hi v hai.'),
        },
        {
          id: 'c08-fb2',
          kind: 'bug',
          prompt: L('Deep Check 2: What is the safest initial value for a pointer that does not point to any variable yet?', 'গভীর যাচাই ২: এখনও কোনো ভেরিয়েবলে নির্দেশ না করা পয়েন্টারের নিরাপদ প্রাথমিক মান কী?', 'Deep Check 2: Agar pointer abhi kisi variable ko point nahi kar raha toh safe initial value kya hai?'),
          options: [
            { id: 'a', label: 'NULL', isCorrect: true, feedback: L('Correct! `int *p = NULL;` allows safe `if (p != NULL)` checks.', 'সঠিক! NULL দিলে নিরাপদে `if (p != NULL)` যাচাই করা যায়।', 'Sahi! NULL se safe `if (p != NULL)` check kar sakte ho.') },
            { id: 'b', label: 'Leave uninitialized (`int *p;`)', isCorrect: false, feedback: L('Leaving it uninitialized creates a dangerous wild pointer.', 'খালি রাখলে বিপজ্জনক wild pointer তৈরি হয়।', 'Uninitialized rakhne se wild pointer banta hai.') },
          ],
          hint: L('Use the null pointer constant.', 'নাল পয়েন্টার কনস্ট্যান্ট ব্যবহার করুন।', 'Null pointer constant use karo.'),
        },
      ],
    },
  },

  // =========================================================================
  // TOPIC 09: Pointer Arithmetic, Arrays & Double Pointers (**)
  // =========================================================================
  {
    id: 'c-09-pointer-arith-double',
    sequence: 9,
    moduleNumber: 3,
    title: L(
      'Pointer Arithmetic, Arrays & Double Pointers (**)',
      'পয়েন্টার অ্যারিথমেটিক, অ্যারে ও ডাবল পয়েন্টার (**)',
      'Pointer Arithmetic, Arrays & Double Pointers (**)'
    ),
    summary: L(
      'See why `p + 1` jumps by `sizeof(*p)` bytes (not 1 byte), why `arr[i] == *(arr + i)`, and how `int **pp` lets functions modify a pointer itself.',
      'কেন `p + 1` ১ বাইট নয় বরং `sizeof(*p)` বাইট লাফ দেয়, কীভাবে `arr[i] == *(arr + i)` হয় এবং `int **pp` কীভাবে পয়েন্টারকে নিজেই বদলায় বুঝুন।',
      'Samjho `p + 1` `sizeof(*p)` bytes kyun jump karta hai, `arr[i] == *(arr + i)` kaise hota hai, aur `int **pp` pointer ko kaise modify karta hai.'
    ),
    estimatedMinutes: 15,
    keyConcepts: [
      L('Scaled arithmetic: p + k = p + k*sizeof(*p)', 'স্কেলড যোগ: p + k*sizeof(*p)', 'Scaled pointer math'),
      L('Equivalence: arr[i] === *(arr + i)', 'সমানতা: arr[i] === *(arr + i)', 'arr[i] === *(arr + i)'),
      L('Double pointer int **pp', 'ডাবল পয়েন্টার int **pp', 'Double pointer int **pp'),
    ],
    conceptBlocks: [
      {
        heading: L(
          'Adding 1 to a pointer steps to the NEXT ELEMENT—not the next single byte',
          'পয়েন্টারের সাথে ১ যোগ করলে পরের বাইটে নয়, পরের উপাদানে যায়',
          'Pointer mein 1 add karne par agle byte par nahi, agle ELEMENT par jump hota hai'
        ),
        body: L(
          'If `int *p` holds `0x1000` and `sizeof(int) == 4`, then `p + 1` computes `0x1004` automatically! In fact, C defines `arr[i]` as syntactic sugar for `*(arr + i)`. And when you need a function to redirect a pointer itself (like updating `head` in a linked list!), you pass the address of the pointer using a double pointer `int **pp`.',
          'যদি `int *p = 0x1000` হয় এবং `sizeof(int) = 4`, তবে `p + 1` স্বয়ংক্রিয়ভাবে `0x1004` হয়! C-তে `arr[i]` আসলে `*(arr + i)`-এরই সংক্ষিপ্ত রূপ। আর কোনো ফাংশনের ভেতর থেকে পয়েন্টার নিজেই বদলাতে হলে (যেমন লিংকড লিস্টের head) ডাবল পয়েন্টার `**pp` লাগে।',
          'Agar `int *p = 0x1000` aur `sizeof(int) = 4` hai, toh `p + 1` automatically `0x1004` banta hai! C mein `arr[i]` actually `*(arr + i)` hi hai. Aur agar function ke andar se pointer ko hi redirect karna ho (jaise linked list ka `head`), toh double pointer `**pp` use hota hai.'
        ),
        keyRule: L(
          'Rule: Pointer arithmetic scales by `sizeof(*p)`. Double pointer `**pp` dereferences twice: `*pp` is the pointer `p`, `**pp` is the int.',
          'নিয়ম: পয়েন্টার যোগ `sizeof(*p)` গুণিতকে এগোয়। `*pp` হলো পয়েন্টার `p`, আর `**pp` হলো আসল int মান।',
          'Rule: Pointer math `sizeof(*p)` se scale hoti hai. `*pp` pointer `p` hai, aur `**pp` asli int value hai.'
        ),
      },
    ],
    programTitle: L(
      'Pointer Walking an Array & Double Pointer Redirection',
      'পয়েন্টার দিয়ে অ্যারে ট্রাভার্সাল ও ডাবল পয়েন্টার রিডাইরেকশন',
      'Pointer Walking an Array & Double Pointer Redirection'
    ),
    programCode: [
      '#include <stdio.h>',
      'void advance(int **pp) {',
      '    *pp = *pp + 1;',
      '}',
      'int main(void) {',
      '    int a[3] = {10, 20, 30};',
      '    int *p = a;',
      '    advance(&p);',
      '    printf("*p=%d *(p+1)=%d\\n", *p, *(p + 1));',
      '    return 0;',
      '}',
    ].join('\n'),
    lineExplanations: [
      { line: 1, role: L('Header', 'হেডার', 'Header'), whatItDoes: L('Includes stdio.h.', 'stdio.h যুক্ত করে।', 'stdio.h include karta hai.'), whyItMatters: L('Needed for printf.', 'printf-এর জন্য।', 'printf ke liye.') },
      { line: 2, role: L('Double Pointer Param', 'ডাবল পয়েন্টার প্যারামিটার', 'Double Pointer Param'), whatItDoes: L('Takes `int **pp`, the memory address of caller\'s pointer variable `p`.', 'কলারের পয়েন্টার `p`-এর মেমোরি অ্যাড্রেস `int **pp`-এ গ্রহণ করে।', 'Caller ke pointer `p` ka address `int **pp` mein leta hai.'), whyItMatters: L('Just as `int *` mutates an `int`, `int **` mutates an `int *`!', '`int *` যেমন `int` বদলায়, `int **` তেমনি `int *` বদলায়!', 'Jaise `int *` ek `int` badalta hai, waise `int **` ek `int *` badalta hai!'), isKeyLine: true },
      { line: 3, role: L('Redirect Caller Pointer', 'কলার পয়েন্টার এগোনো', 'Redirect Caller Pointer'), whatItDoes: L('Adds 1 element (+4 bytes) to `*pp` (which IS `main::p`), moving `p` from 0x1000 to 0x1004!', '`*pp` (অর্থাৎ `main::p`)-কে ১ ধাপ (+৪ বাইট) এগিয়ে 0x1000 থেকে 0x1004 করে!', '`*pp` (yaani `main::p`) ko +4 bytes aage badha kar 0x1000 se 0x1004 karta hai!'), whyItMatters: L('Exact same pattern used to update `Node **head` in Linked Lists!', 'লিংকড লিস্টে `Node **head` আপডেট করতে ঠিক এই পদ্ধতিই লাগে!', 'Linked list mein `Node **head` update karne ka exact yahi pattern hai!'), isKeyLine: true },
      { line: 4, role: L('End advance', 'advance সমাপ্তি', 'End advance'), whatItDoes: L('Returns to main().', 'main()-এ ফেরে।', 'main() ko return karta hai.'), whyItMatters: L('Pops advance frame.', 'ফ্রেম মুক্ত করে।', 'Frame pop karta hai.') },
      { line: 5, role: L('Entry Point', 'মূল ফাংশন', 'Entry Point'), whatItDoes: L('Starts main().', 'main() শুরু করে।', 'main() start karta hai.'), whyItMatters: L('Entry point.', 'শুরু।', 'Entry.') },
      { line: 6, role: L('Array Init', 'অ্যারে তৈরি', 'Array Init'), whatItDoes: L('Allocates a[0]=10 @0x1000, a[1]=20 @0x1004, a[2]=30 @0x1008.', '0x1000, 0x1004, 0x1008-এ 10, 20, 30 তৈরি করে।', '0x1000, 0x1004, 0x1008 par 10, 20, 30 allocate karta hai.'), whyItMatters: L('4-byte stride between elements.', 'প্রতিটি উপাদান ৪ বাইট দূরে।', '4-byte stride.'), isKeyLine: true },
      { line: 7, role: L('Pointer to Element 0', 'প্রথম উপাদানের পয়েন্টার', 'Pointer to Element 0'), whatItDoes: L('Stores 0x1000 (&a[0]) inside pointer p (located at 0x1010).', 'পয়েন্টার p (0x1010)-এ a[0]-এর অ্যাড্রেস 0x1000 রাখে।', 'Pointer p (0x1010) mein &a[0] (0x1000) store karta hai.'), whyItMatters: L('Unlike array name `a` (which is fixed), pointer `p` can be moved!', 'অ্যারের নাম `a` স্থির, কিন্তু পয়েন্টার `p` সরানো যায়!', 'Array name `a` fixed rehta hai, par pointer `p` move ho sakta hai!'), isKeyLine: true },
      { line: 8, role: L('Pass Pointer Address', 'পয়েন্টারের অ্যাড্রেস পাঠানো', 'Pass Pointer Address'), whatItDoes: L('Passes `&p` (0x1010) so advance() can redirect `p` to 0x1004.', '`&p` (0x1010) পাঠায় যাতে advance() সরাসরি `p`-কে 0x1004-এ নিতে পারে।', '`&p` (0x1010) pass karta hai taaki advance() `p` ko 0x1004 par shift kar sake.'), whyItMatters: L('Passing just `p` would only move a local copy!', 'শুধু `p` পাঠালে লোকাল কপি সরত, main()-এর p নয়!', 'Sirf `p` pass karne par local copy move hoti, main() ka p nahi!'), isKeyLine: true },
      { line: 9, role: L('Dereference & Offset', 'ডিরেফারেন্স ও অফসেট', 'Dereference & Offset'), whatItDoes: L('`*p` reads 20 (@0x1004); `*(p + 1)` reads 30 (@0x1008). Prints "*p=20 *(p+1)=30".', '`*p` পড়ে 20 এবং `*(p + 1)` পড়ে 30 -> "*p=20 *(p+1)=30" প্রিন্ট করে।', '`*p` 20 aur `*(p + 1)` 30 read karke "*p=20 *(p+1)=30" print karta hai.'), whyItMatters: L('Notice `*(p + 1)` does NOT permanently move `p`.', '`*(p + 1)` করলে `p` নিজে সরে না।', '`*(p + 1)` se `p` permanently move nahi hota.'), isKeyLine: true },
      { line: 10, role: L('Return 0', 'সমাপ্তি 0', 'Return 0'), whatItDoes: L('Exits cleanly.', 'সফল সমাপ্তি।', 'Clean exit.'), whyItMatters: L('Exit 0.', 'কোড 0।', 'Exit 0.') },
      { line: 11, role: L('Close main()', 'main() সমাপ্তি', 'Close main()'), whatItDoes: L('Closes main().', 'main() শেষ করে।', 'main() close karta hai.'), whyItMatters: L('End.', 'শেষ।', 'End.') },
    ],
    traceColumns: ['Line', 'p (@0x1010)', '*p', 'pp', 'Output'],
    dryRunFrames: [
      {
        stepNumber: 1,
        activeLine: 7,
        phase: L('Init a & p', 'a ও p তৈরি', 'Init a & p'),
        narration: L('a[0..2] = {10,20,30} at 0x1000..0x1008. Pointer p (at 0x1010) holds 0x1000.', 'a তৈরি হলো 0x1000..0x1008-এ। p (0x1010)-এ আছে 0x1000।', 'a 0x1000..0x1008 par bana. p (0x1010) mein 0x1000 store hua.'),
        variables: [
          { name: 'a[0..2]', type: 'int[3]', address: '0x1000..08', value: '{10, 20, 30}', changed: true },
          { name: 'main::p', type: 'int *', address: '0x1010', value: '0x1000 -> a[0]', changed: true },
        ],
        stdout: [],
        traceRow: { Line: 'L7', 'p (@0x1010)': '0x1000', '*p': '10', pp: '—', Output: '—' },
      },
      {
        stepNumber: 2,
        activeLine: 2,
        phase: L('Enter advance(&p)', 'advance(&p)-এ প্রবেশ', 'Enter advance(&p)'),
        narration: L('pp receives 0x1010—the address of main::p!', 'pp পায় 0x1010—অর্থাৎ main::p-এর নিজের অ্যাড্রেস!', 'pp ko 0x1010 milta hai—main::p ka khud ka address!'),
        variables: [
          { name: 'main::p', type: 'int *', address: '0x1010', value: '0x1000 -> a[0]' },
          { name: 'advance::pp', type: 'int **', address: '0x2000', value: '0x1010 -> p', changed: true },
        ],
        callStack: [
          { fnName: 'advance(0x1010)', locals: 'pp=0x1010', status: 'active' },
          { fnName: 'main()', locals: 'p=0x1000', status: 'waiting' },
        ],
        stdout: [],
        traceRow: { Line: 'L2', 'p (@0x1010)': '0x1000', '*p': '10', pp: '0x1010', Output: '—' },
        predictionCheck: {
          prompt: L('When Line 3 (`*pp = *pp + 1;`) runs (with 4-byte ints), what hex address is stored in main::p?', 'লাইন ৩ (`*pp = *pp + 1;`) চলার পর main::p-এ কোন হেক্স অ্যাড্রেস জমা হবে?', 'Line 3 (`*pp = *pp + 1;`) ke baad main::p mein kaunsa hex address hoga?'),
          options: [
            { id: 'a', label: '0x1004 (scaled by sizeof(int) = 4 bytes -> points to a[1] = 20)', isCorrect: true, feedback: L('Exact! Adding 1 to an `int *` advances by 4 bytes to the next int.', 'একদম ঠিক! `int *`-এ +1 মানে +৪ বাইট এগিয়ে a[1]-এ যাওয়া।', 'Bilkul sahi! `int *` mein +1 ka matlab +4 bytes jump hokar a[1] par jaana.') },
            { id: 'b', label: '0x1001', isCorrect: false, feedback: L('Pointer arithmetic scales by sizeof(int) = 4, NOT 1 byte!', 'পয়েন্টার যোগ ১ বাইট নয়, sizeof(int) = ৪ বাইট এগোয়!', 'Pointer math 1 byte nahi, sizeof(int) = 4 bytes se scale hoti hai!') },
          ],
        },
      },
      {
        stepNumber: 3,
        activeLine: 3,
        phase: L('*pp += 1 (+4B)', '*pp += 1 (+৪ বাইট)', '*pp += 1 (+4B)'),
        narration: L('*pp updates main::p from 0x1000 to 0x1004 (now pointing to a[1] = 20)!', '*pp সরাসরি main::p-কে 0x1000 থেকে 0x1004 (a[1] = 20)-এ নিয়ে গেল!', '*pp ne seedha main::p ko 0x1000 se 0x1004 (a[1] = 20) kar diya!'),
        variables: [
          { name: 'main::p', type: 'int *', address: '0x1010', value: '0x1004 -> a[1] (20)', changed: true },
          { name: 'advance::pp', type: 'int **', address: '0x2000', value: '0x1010 -> p' },
        ],
        stdout: [],
        traceRow: { Line: 'L3', 'p (@0x1010)': '0x1004', '*p': '20', pp: '0x1010', Output: '—' },
      },
      {
        stepNumber: 4,
        activeLine: 9,
        phase: L('Print *p & *(p+1)', '*p ও *(p+1) প্রিন্ট', 'Print *p & *(p+1)'),
        narration: L('advance returned. *p reads 20 (@0x1004) and *(p + 1) reads 30 (@0x1008).', 'advance শেষ। *p = 20 এবং *(p + 1) = 30 প্রিন্ট হয়।', 'advance return hua. *p = 20 aur *(p + 1) = 30 print hota hai.'),
        variables: [
          { name: 'a[0..2]', type: 'int[3]', address: '0x1000..08', value: '{10, 20, 30}' },
          { name: 'main::p', type: 'int *', address: '0x1010', value: '0x1004 -> a[1] (20)' },
        ],
        callStack: [{ fnName: 'main()', locals: 'p=0x1004', status: 'active' }],
        stdout: ['*p=20 *(p+1)=30'],
        traceRow: { Line: 'L9', 'p (@0x1010)': '0x1004', '*p': '20', pp: '—', Output: '20, 30' },
      },
    ],
    traceQuiz: [
      {
        id: 'c09-q1',
        kind: 'state',
        prompt: L('If `double *dp` holds `0x3000` and `sizeof(double) == 8`, what address is `dp + 2`?', '`double *dp = 0x3000` এবং `sizeof(double) = 8` হলে `dp + 2` কত হবে?', '`double *dp = 0x3000` aur `sizeof(double) = 8` par `dp + 2` kya hoga?'),
        options: [
          { id: 'a', label: '0x3010 (0x3000 + 2 * 8 = +16 bytes)', isCorrect: true, feedback: L('Correct! 2 * 8 = 16 bytes = 0x10 in hex -> 0x3010.', 'সঠিক! ২ × ৮ = ১৬ বাইট (0x10) -> 0x3010।', 'Sahi! 2 × 8 = 16 bytes (0x10) -> 0x3010.') },
          { id: 'b', label: '0x3002', isCorrect: false, feedback: L('Pointer arithmetic multiplies by sizeof(double) = 8.', 'sizeof(double) = 8 দিয়ে গুণ হয়।', 'sizeof(double) = 8 se multiply hota hai.') },
        ],
        hint: L('Multiply offset 2 by sizeof(double) = 8, then convert 16 to hex (0x10).', '২ × ৮ = ১৬ বাইট, হেক্সে 0x10।', '2 × 8 = 16 bytes = 0x10 hex.'),
      },
      {
        id: 'c09-q2',
        kind: 'output',
        prompt: L('Given `int a[] = {5, 15, 25};`, what does `printf("%d", *(a + 2));` print?', '`int a[] = {5, 15, 25};` হলে `*(a + 2)` কী প্রিন্ট করবে?', '`int a[] = {5, 15, 25};` par `*(a + 2)` kya print karega?'),
        options: [
          { id: 'a', label: '25', isCorrect: true, feedback: L('Right! `*(a + 2)` is completely identical to `a[2]`.', 'সঠিক! `*(a + 2)` এবং `a[2]` একই কথা।', 'Sahi! `*(a + 2)` bilkul `a[2]` ke barabar hai.') },
          { id: 'b', label: '7', isCorrect: false, feedback: L('`*(a + 2)` adds 2 to the ADDRESS first, then dereferences; `*a + 2` would be 7.', '`*(a + 2)` আগে অ্যাড্রেস এগোয়; `*a + 2` হলে 7 হতো।', '`*(a + 2)` pehle address badhata hai; `*a + 2` 7 hota.') },
        ],
        hint: L('Compare `*(a + 2)` vs `*a + 2`.', '`*(a + 2)` বনাম `*a + 2` লক্ষ্য করুন।', '`*(a + 2)` aur `*a + 2` ka fark dekho.'),
      },
      {
        id: 'c09-q3',
        kind: 'bug',
        prompt: L('Why is `a++;` illegal when `int a[5];` is an array, while `int *p = a; p++;` is legal?', '`int a[5];` হলে `a++;` কেন অবৈধ, কিন্তু `int *p = a; p++;` বৈধ?', '`int a[5];` par `a++;` illegal kyun hai jabki `p++;` legal hai?'),
        options: [
          { id: 'a', label: 'Array name a is a fixed non-modifiable base address, whereas p is a real pointer variable', isCorrect: true, feedback: L('Spot on! You cannot reassign where an array lives in RAM, but you can move a pointer variable.', 'একদম ঠিক! অ্যারের নাম স্থির, কিন্তু পয়েন্টার ভেরিয়েবল সরানো যায়।', 'Bilkul sahi! Array ka base address fixed hai, par pointer variable move ho sakta hai.') },
          { id: 'b', label: '++ only works on floats', isCorrect: false, feedback: L('++ works on pointers and integers; only array names are non-modifiable lvalues.', '++ পয়েন্টারে চলে; শুধু অ্যারের নাম পরিবর্তনযোগ্য নয়।', '++ pointers par chalta hai; array name modifiable lvalue nahi hota.') },
        ],
        hint: L('An array name is NOT a mutable pointer variable.', 'অ্যারের নাম কোনো পরিবর্তনযোগ্য ভেরিয়েবল নয়।', 'Array name mutable variable nahi hai.'),
      },
    ],
    conceptGate: {
      prompt: L(
        'Explain in your own words: (1) why `p + 1` adds `sizeof(*p)` bytes instead of 1 byte, and (2) why modifying a caller\'s pointer inside a function requires a double pointer (`int **`).',
        'নিজের ভাষায় ব্যাখ্যা করুন: (১) `p + 1` কেন ১ বাইটের বদলে `sizeof(*p)` বাইট যোগ করে, এবং (২) ফাংশনের ভেতর থেকে কলারের পয়েন্টার বদলাতে কেন ডাবল পয়েন্টার (`int **`) লাগে?',
        'Apne shabdon mein samjhao: (1) `p + 1` 1 byte ki jagah `sizeof(*p)` bytes kyun add karta hai, aur (2) function ke andar se caller ka pointer badalne ke liye double pointer (`int **`) kyun chahiye?'
      ),
      rubricPoints: [
        'Explains scaled pointer arithmetic: adding 1 steps to the next whole typed element in memory (e.g., +4 bytes for int*, +8 for double*), making *(arr + i) identical to arr[i].',
        'Explains double pointers: pointers themselves are passed by value, so to change WHERE the caller\'s pointer points, the function must receive the pointer\'s own address (int **).',
      ],
      modelIdea: L(
        'Pointer arithmetic scales by sizeof(*p) so that `p + 1` lands cleanly on the start of the next element rather than mid-way through a multi-byte value, which is why `*(arr + i)` equals `arr[i]`. Because pointers are passed by value like any variable, changing a caller\'s pointer variable itself requires passing its address (`&p`) into a double pointer (`int **pp`).',
        'পয়েন্টার যোগ `sizeof(*p)` অনুযায়ী এগোয় যাতে `p + 1` ঠিক পরের উপাদানের শুরুতে পড়ে। আর পয়েন্টারও পাস-বাই-ভ্যালু হয় বলে কলারের পয়েন্টারকে নিজেই বদলাতে তার অ্যাড্রেস (`&p`) ডাবল পয়েন্টার (`int **pp`)-এ পাঠাতে হয়।',
        'Pointer arithmetic `sizeof(*p)` se scale hoti hai taaki `p + 1` seedha agle element ke start par pahunche. Kyunki pointer bhi pass-by-value hota hai, caller ke pointer ko redirect karne ke liye uska address (`&p`) double pointer (`int **pp`) mein bhejna padta hai.'
      ),
      fallbackChecks: [
        {
          id: 'c09-fb1',
          kind: 'output',
          prompt: L('Deep Check 1: int x = 7, *p = &x, **pp = &p; What is **pp?', 'গভীর যাচাই ১: **pp-এর মান কত?', 'Deep Check 1: **pp ki value kya hogi?'),
          options: [
            { id: 'a', label: '7', isCorrect: true, feedback: L('Correct! *pp -> p (&x), **pp -> x (7).', 'সঠিক! *pp = p, **pp = 7।', 'Sahi! *pp = p, **pp = 7.') },
            { id: 'b', label: 'Address of x', isCorrect: false, feedback: L('*pp is the address of x; **pp dereferences one more time to 7.', '*pp হলো x-এর অ্যাড্রেস; **pp হলো 7।', '*pp address hai; **pp 7 hai.') },
          ],
          hint: L('Peel one * at a time: *pp is p, then *(*pp) is *p = x.', 'ধাপে ধাপে * খুলুন: *pp = p -> **pp = *p = x।', 'Step by step: *pp = p -> **pp = *p = 7.'),
        },
        {
          id: 'c09-fb2',
          kind: 'state',
          prompt: L('Deep Check 2: Given `int a[] = {2, 4, 6}; int *p = a + 2;`, what is `p - a`?', 'গভীর যাচাই ২: `p - a`-এর মান কত?', 'Deep Check 2: `p - a` ki value kya hogi?'),
          options: [
            { id: 'a', label: '2 (number of int elements apart)', isCorrect: true, feedback: L('Correct! Pointer subtraction divides byte difference by sizeof(int), yielding 2 elements.', 'সঠিক! পয়েন্টার বিয়োগফল উপাদানের সংখ্যা (2) দেয়।', 'Sahi! Pointer subtraction elements ka count (2) deta hai.') },
            { id: 'b', label: '8', isCorrect: false, feedback: L('Byte gap is 8, but C pointer subtraction automatically scales down by sizeof(int) = 4 -> 2.', 'বাইট পার্থক্য ৮ হলেও ৪ দিয়ে ভাগ হয়ে 2 হয়।', 'Byte difference 8 ko sizeof(int)=4 se divide karke 2 milta hai.') },
          ],
          hint: L('Pointer subtraction returns element count, not raw bytes.', 'পয়েন্টার বিয়োগ উপাদানের সংখ্যা দেয়, বাইট নয়।', 'Pointer subtraction elements count return karta hai.'),
        },
      ],
    },
  },
];
