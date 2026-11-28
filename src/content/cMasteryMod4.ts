import type { CTopic } from '../types/cMastery.ts';

export const C_MASTERY_MOD4: CTopic[] = [
  // ===========================================================================
  // TOPIC 10: Dynamic Memory Allocation (malloc, calloc, realloc, free)
  // ===========================================================================
  {
    id: 'c-10-dynamic-memory',
    sequence: 10,
    moduleNumber: 3,
    title: {
      en: 'Dynamic Memory: Heap, malloc, free & Dangling Pointers',
      bn: 'ডায়নামিক মেমোরি: Heap, malloc, free ও Dangling Pointer',
      hinglish: 'Dynamic Memory: Heap, malloc, free aur Dangling Pointers',
    },
    summary: {
      en: 'Allocate runtime-sized memory on the Heap using malloc/calloc, guard against NULL, free every block cleanly, and eliminate dangling pointers.',
      bn: 'malloc/calloc দিয়ে Heap-এ রানটাইম মেমোরি বরাদ্দ, NULL চেক, সঠিকভাবে free করা এবং dangling pointer প্রতিরোধ করা শিখুন।',
      hinglish: 'malloc/calloc se Heap par runtime memory allocate karna, NULL check lagana, clean free() aur dangling pointers rokna seekho.',
    },
    estimatedMinutes: 18,
    keyConcepts: [
      { en: 'Stack vs Heap Lifetime', bn: 'Stack বনাম Heap লাইফটাইম', hinglish: 'Stack vs Heap Lifetime' },
      { en: 'malloc / calloc / realloc', bn: 'malloc / calloc / realloc', hinglish: 'malloc / calloc / realloc' },
      { en: 'NULL Allocation Guard', bn: 'NULL বরাদ্দ চেক', hinglish: 'NULL Allocation Guard' },
      { en: 'Memory Leak & Dangling Pointer', bn: 'মেমোরি লিক ও Dangling Pointer', hinglish: 'Memory Leak & Dangling Pointer' },
    ],
    conceptBlocks: [
      {
        heading: {
          en: 'Why Stack Arrays Are Not Enough — Enter the Heap',
          bn: 'কেন শুধু Stack অ্যারে যথেষ্ট নয় — Heap-এর ভূমিকা',
          hinglish: 'Sirf Stack Arrays Kaafi Kyun Nahi — Heap Ka Role',
        },
        body: {
          en: 'Local variables live on the Stack and vanish automatically when their function returns. When data size is only known at runtime or must outlive the creating function (like linked list nodes), C allocates bytes on the Heap using malloc(bytes) or calloc(count, size) from <stdlib.h>.',
          bn: 'লোকাল ভেরিয়েবল Stack-এ থাকে এবং ফাংশন শেষ হলেই মুছে যায়। কিন্তু ডেটার আকার রানটাইমে জানা গেলে বা ফাংশনের বাইরেও ডেটা ধরে রাখতে হলে (যেমন Linked List নোড), <stdlib.h>-এর malloc(bytes) বা calloc(count, size) দিয়ে Heap-এ মেমোরি নেওয়া হয়।',
          hinglish: 'Local variables Stack par rehte hain aur function khatam hote hi destroy ho jaate hain. Jab size runtime par pata chale ya data function ke baad bhi zinda rakhna ho (jaise linked list nodes), tab <stdlib.h> ke malloc() ya calloc() se Heap memory allocate hoti hai.',
        },
        keyRule: {
          en: 'malloc leaves garbage bytes; calloc zero-initializes every byte. Both return NULL if allocation fails.',
          bn: 'malloc গারবেজ মান রাখে; calloc প্রতিটি বাইট ০ করে দেয়। মেমোরি না মিললে দুটিই NULL রিটার্ন করে।',
          hinglish: 'malloc garbage bytes chhodta hai; calloc sab bytes ko 0 kar deta hai. Fail hone par dono NULL return karte hain.',
        },
      },
      {
        heading: {
          en: 'Memory Leaks vs Dangling Pointers',
          bn: 'মেমোরি লিক বনাম Dangling Pointer',
          hinglish: 'Memory Leaks vs Dangling Pointers',
        },
        body: {
          en: 'Heap memory stays reserved until you call free(ptr). Forgetting free() causes a memory leak. Calling free(ptr) releases the heap block, but ptr still holds the old hex address — turning it into a dangling pointer. Immediately setting ptr = NULL makes future accidental use safe to detect.',
          bn: 'free(ptr) কল না করা পর্যন্ত Heap মেমোরি দখল হয়েই থাকে — একেই মেমোরি লিক বলে। আবার free(ptr) করলে Heap ব্লক মুক্ত হয়, কিন্তু ptr-এর ভেতরে পুরোনো ঠিকানা থেকেই যায় (dangling pointer)। তাই free-এর পরপরই ptr = NULL করা বাধ্যতামূলক অভ্যাস।',
          hinglish: 'free(ptr) call kiye bina Heap memory release nahi hoti — isse memory leak hota hai. free(ptr) karne ke baad block free ho jaata hai, par ptr mein purana address bacha rehta hai (dangling pointer). Isliye turant ptr = NULL set karo.',
        },
        keyRule: {
          en: 'Always follow the 3-step Heap contract: check (ptr == NULL) -> use -> free(ptr); ptr = NULL;',
          bn: 'সবসময় ৩ ধাপ মানুন: (ptr == NULL) চেক -> ব্যবহার -> free(ptr); ptr = NULL;',
          hinglish: 'Hamesha 3-step Heap rule follow karo: check (ptr == NULL) -> use -> free(ptr); ptr = NULL;',
        },
      },
    ],
    programTitle: {
      en: 'Heap Array Lifecycle: Allocate, Fill, Print, Free & Nullify',
      bn: 'Heap অ্যারের জীবনচক্র: বরাদ্দ, ডেটা ভরা, প্রিন্ট, free ও NULL করা',
      hinglish: 'Heap Array Lifecycle: Allocate, Fill, Print, Free aur Nullify',
    },
    programCode: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n = 3;
    int *arr = (int *)malloc(n * sizeof(int));
    if (arr == NULL) return 1;
    for (int i = 0; i < n; i++) {
        arr[i] = (i + 1) * 10;
    }
    printf("arr[2] = %d\\n", arr[2]);
    free(arr);
    arr = NULL;
    return 0;
}`,
    lineExplanations: [
      {
        line: 1,
        role: { en: 'Standard I/O Header', bn: 'স্ট্যান্ডার্ড I/O হেডার', hinglish: 'Standard I/O Header' },
        whatItDoes: {
          en: 'Includes declarations for printf so formatted output can be printed to stdout.',
          bn: 'printf ব্যবহার করার জন্য স্ট্যান্ডার্ড ইনপুট-আউটপুট হেডার যুক্ত করে।',
          hinglish: 'printf use karne ke liye standard I/O header include karta hai.',
        },
        whyItMatters: {
          en: 'Calling printf without <stdio.h> triggers implicit declaration warnings or errors in modern C.',
          bn: '<stdio.h> ছাড়া printf কল করলে আধুনিক C কম্পাইলারে এরর বা ওয়ার্নিং আসে।',
          hinglish: '<stdio.h> ke bina printf call karne par modern C mein compiler error/warning aati hai.',
        },
      },
      {
        line: 2,
        role: { en: 'Heap Allocator Header', bn: 'Heap অ্যালোকেটর হেডার', hinglish: 'Heap Allocator Header' },
        whatItDoes: {
          en: 'Declares malloc, calloc, realloc, free, and NULL.',
          bn: 'malloc, calloc, realloc, free এবং NULL-এর ঘোষণা যুক্ত করে।',
          hinglish: 'malloc, calloc, realloc, free aur NULL ke declarations provide karta hai.',
        },
        whyItMatters: {
          en: 'Omitting <stdlib.h> can cause the compiler to assume malloc returns int, truncating 64-bit pointers and causing crashes.',
          bn: '<stdlib.h> বাদ দিলে কম্পাইলার malloc-কে int রিটার্ন ধরতে পারে, ফলে ৬৪-বিট পয়েন্টার ভেঙে ক্র্যাশ ঘটে।',
          hinglish: '<stdlib.h> bhool gaye toh compiler malloc ka return int maan sakta hai, jisse 64-bit pointer truncate hoke crash ho jaata hai.',
        },
        isKeyLine: true,
      },
      {
        line: 4,
        role: { en: 'Entry Function', bn: 'প্রবেশ ফাংশন', hinglish: 'Entry Function' },
        whatItDoes: {
          en: 'Starts execution by pushing main\'s stack frame onto the Call Stack.',
          bn: 'Call Stack-এ main-এর স্ট্যাক ফ্রেম তৈরি করে প্রোগ্রাম শুরু করে।',
          hinglish: 'Call Stack par main ka stack frame push karke execution start karta hai.',
        },
        whyItMatters: {
          en: 'Notice that the pointer variable arr itself will live on main\'s Stack frame, while the 12 bytes it points to live on the Heap.',
          bn: 'খেয়াল করুন: পয়েন্টার ভেরিয়েবল arr নিজে main-এর Stack-এ থাকবে, কিন্তু এটি যে ১২ বাইটকে নির্দেশ করে তা থাকবে Heap-এ।',
          hinglish: 'Dhyaan do: pointer variable arr khud main ke Stack par rahega, lekin jo 12 bytes woh point karega woh Heap par honge.',
        },
      },
      {
        line: 5,
        role: { en: 'Runtime Count Variable', bn: 'রানটাইম কাউন্ট ভেরিয়েবল', hinglish: 'Runtime Count Variable' },
        whatItDoes: {
          en: 'Creates local stack variable n = 3 representing how many ints we need dynamically.',
          bn: 'Stack-এ লোকাল ভেরিয়েবল n = 3 তৈরি করে, যা বলে আমাদের কতগুলো int দরকার।',
          hinglish: 'Stack par local variable n = 3 banata hai jo batata hai kitne ints dynamically chahiye.',
        },
        whyItMatters: {
          en: 'In real programs, n comes from user input or file length rather than a hardcoded constant.',
          bn: 'বাস্তব প্রোগ্রামে n সাধারণত ইউজার ইনপুট বা ফাইলের আকার থেকে আসে।',
          hinglish: 'Real programs mein n user input ya file size se aata hai.',
        },
      },
      {
        line: 6,
        role: { en: 'Heap Allocation (malloc)', bn: 'Heap বরাদ্দ (malloc)', hinglish: 'Heap Allocation (malloc)' },
        whatItDoes: {
          en: 'Requests 3 * sizeof(int) = 12 contiguous bytes on the Heap and stores the starting Heap address (0x5000) inside stack pointer arr.',
          bn: 'Heap-এ 3 * sizeof(int) = ১২ বাইট ধারাবাহিক মেমোরি বরাদ্দ করে এবং তার শুরুর ঠিকানা (0x5000) স্ট্যাক পয়েন্টার arr-এ রাখে।',
          hinglish: 'Heap par 3 * sizeof(int) = 12 contiguous bytes allocate karta hai aur starting Heap address (0x5000) stack pointer arr mein store karta hai.',
        },
        whyItMatters: {
          en: 'Always multiply by sizeof(int) instead of writing 4 directly — int size is platform-dependent, and forgetting * sizeof(int) allocates only 3 bytes instead of 12.',
          bn: 'কখনোই হাতে 4 লিখবেন না; * sizeof(int) ভুলে গেলে ১২ বাইটের বদলে মাত্র ৩ বাইট বরাদ্দ হয়ে বাফার ওভারফ্লো হবে।',
          hinglish: 'Kabhi direct 4 mat likho; * sizeof(int) bhool jaane par 12 ki jagah sirf 3 bytes allocate honge aur heap corruption hoga.',
        },
        isKeyLine: true,
      },
      {
        line: 7,
        role: { en: 'NULL Safety Guard', bn: 'NULL নিরাপত্তা চেক', hinglish: 'NULL Safety Guard' },
        whatItDoes: {
          en: 'Checks whether malloc failed and returned NULL; if so, exits main safely with error code 1.',
          bn: 'malloc ব্যর্থ হয়ে NULL দিয়েছে কি না তা যাচাই করে; ব্যর্থ হলে এরর কোড 1 দিয়ে নিরাপদে বের হয়।',
          hinglish: 'Check karta hai ki malloc fail hoke NULL toh nahi de diya; agar NULL hai toh error code 1 ke saath safely exit karta hai.',
        },
        whyItMatters: {
          en: 'Dereferencing a NULL pointer causes an immediate Segmentation Fault.',
          bn: 'NULL পয়েন্টার ডিরেফারেন্স করলে সাথে সাথে Segmentation Fault হয়।',
          hinglish: 'NULL pointer ko dereference karte hi turant Segmentation Fault crash hota hai.',
        },
        isKeyLine: true,
      },
      {
        line: 8,
        role: { en: 'Heap Traversal Loop Header', bn: 'Heap লুপ হেডার', hinglish: 'Heap Traversal Loop Header' },
        whatItDoes: {
          en: 'Loops i through 0, 1, 2 to visit all 3 allocated integer slots in the Heap block.',
          bn: 'Heap ব্লকের ৩টি পূর্ণসংখ্যার ঘর অ্যাক্সেস করতে i = 0, 1, 2 পর্যন্ত লুপ চালায়।',
          hinglish: 'Heap block ke teeno integer slots visit karne ke liye i = 0, 1, 2 loop chalata hai.',
        },
        whyItMatters: {
          en: 'Writing i <= n would write into arr[3], overflowing the Heap block and corrupting allocator metadata.',
          bn: 'i <= n লিখলে arr[3]-এ লেখা হবে, যা Heap বাফার ওভারফ্লো করে মেমোরি নষ্ট করবে।',
          hinglish: 'i <= n likhne par arr[3] par out-of-bounds heap write hoga jo allocator metadata corrupt kar deta hai.',
        },
      },
      {
        line: 9,
        role: { en: 'Indexed Heap Write', bn: 'ইনডেক্স দিয়ে Heap-এ লেখা', hinglish: 'Indexed Heap Write' },
        whatItDoes: {
          en: 'Computes *(arr + i) and writes 10, 20, 30 into Heap addresses 0x5000, 0x5004, 0x5008.',
          bn: '*(arr + i) হিসাব করে Heap-এর 0x5000, 0x5004, 0x5008 ঠিকানায় যথাক্রমে 10, 20, 30 সংরক্ষণ করে।',
          hinglish: '*(arr + i) calculate karke Heap addresses 0x5000, 0x5004, 0x5008 par 10, 20, 30 overwrite karta hai.',
        },
        whyItMatters: {
          en: 'malloc leaves uninitialized garbage; this loop overwrites every slot before we ever read it.',
          bn: 'malloc গারবেজ মান দিয়ে দেয়; পড়ার আগে প্রতিটি ঘর লিখে দেওয়া জরুরি।',
          hinglish: 'malloc garbage values deta hai; read karne se pehle har slot ko initialize karna zaroori hai.',
        },
        isKeyLine: true,
      },
      {
        line: 10,
        role: { en: 'Loop Body End', bn: 'লুপ বডি সমাপ্তি', hinglish: 'Loop Body End' },
        whatItDoes: {
          en: 'Closes the for-loop body and triggers i++ before rechecking i < n.',
          bn: 'for লুপের বডি শেষ করে এবং আবার শর্ত যাচাইয়ের আগে i++ চালায়।',
          hinglish: 'for loop body close karta hai aur condition recheck se pehle i++ chalata hai.',
        },
        whyItMatters: {
          en: 'When i becomes 3, i < 3 is false and execution proceeds to line 11.',
          bn: 'i এর মান 3 হলে i < 3 মিথ্যা হয় এবং প্রোগ্রাম ১১ নম্বর লাইনে চলে যায়।',
          hinglish: 'Jab i = 3 hota hai toh i < 3 false hoke control line 11 par aata hai.',
        },
      },
      {
        line: 11,
        role: { en: 'Heap Read & Output', bn: 'Heap থেকে পড়া ও আউটপুট', hinglish: 'Heap Read & Output' },
        whatItDoes: {
          en: 'Reads arr[2] (at address 0x5008, value 30) and prints "arr[2] = 30".',
          bn: 'arr[2] (ঠিকানা 0x5008, মান 30) পড়ে "arr[2] = 30" প্রিন্ট করে।',
          hinglish: 'arr[2] (address 0x5008, value 30) read karke "arr[2] = 30" print karta hai.',
        },
        whyItMatters: {
          en: 'We must finish reading the Heap data BEFORE calling free(arr); reading after free is Undefined Behavior (use-after-free).',
          bn: 'free(arr) কল করার আগেই Heap ডেটা পড়ে নিতে হবে; free-এর পরে পড়া use-after-free বাগ।',
          hinglish: 'Heap data ko free(arr) se PEHLE read karna zaroori hai; free ke baad read karna use-after-free bug hai.',
        },
      },
      {
        line: 12,
        role: { en: 'Release Heap Block', bn: 'Heap ব্লক মুক্ত করা', hinglish: 'Release Heap Block' },
        whatItDoes: {
          en: 'Returns the 12-byte Heap block at 0x5000 back to the OS/allocator so no memory is leaked.',
          bn: '0x5000 ঠিকানার ১২ বাইট Heap ব্লক সিস্টেমে ফেরত দেয় যাতে মেমোরি লিক না হয়।',
          hinglish: '0x5000 par allocated 12-byte Heap block allocator ko wapas de deta hai taaki memory leak na ho.',
        },
        whyItMatters: {
          en: 'free(arr) does NOT erase the address stored inside arr — right after line 12, arr is momentarily a dangling pointer!',
          bn: 'free(arr) কিন্তু arr ভেরিয়েবলের ভেতরের ঠিকানা মুছে দেয় না — ১২ নম্বর লাইনের ঠিক পরেই arr একটি dangling pointer হয়ে যায়!',
          hinglish: 'free(arr) pointer variable arr ke andar ka address nahi mitata — line 12 ke turant baad arr dangling pointer ban jaata hai!',
        },
        isKeyLine: true,
      },
      {
        line: 13,
        role: { en: 'Nullify Dangling Pointer', bn: 'Dangling Pointer নিষ্ক্রিয় করা', hinglish: 'Nullify Dangling Pointer' },
        whatItDoes: {
          en: 'Overwrites arr on the Stack with NULL (0x0) so it can never accidentally point to freed memory.',
          bn: 'Stack-এ থাকা arr-কে NULL (0x0) করে দেয় যাতে ভুলবশত মুক্ত করা মেমোরি অ্যাক্সেস না হয়।',
          hinglish: 'Stack variable arr ko NULL (0x0) set karta hai taaki galti se freed memory access ya double-free na ho.',
        },
        whyItMatters: {
          en: 'Calling free(NULL) is guaranteed safe (a no-op), whereas calling free() twice on a non-NULL dangling pointer causes a double-free crash.',
          bn: 'free(NULL) সম্পূর্ণ নিরাপদ, কিন্তু নন-NULL dangling pointer-এ দুবার free করলে double-free ক্র্যাশ হয়।',
          hinglish: 'free(NULL) bilkul safe no-op hota hai, jabki non-NULL dangling pointer par dobara free() karne se double-free crash hota hai.',
        },
        isKeyLine: true,
      },
      {
        line: 14,
        role: { en: 'Success Return', bn: 'সফল সমাপ্তি', hinglish: 'Success Return' },
        whatItDoes: {
          en: 'Returns exit status 0 to the operating system with zero leaked Heap bytes.',
          bn: 'শূন্য মেমোরি লিকসহ অপারেটিং সিস্টেমকে এক্সিট কোড 0 ফেরত দেয়।',
          hinglish: 'Zero leaked bytes ke saath OS ko status code 0 return karta hai.',
        },
        whyItMatters: {
          en: 'Clean teardown is essential in long-running systems and DSA linked-list destructors.',
          bn: 'দীর্ঘমেয়াদী প্রোগ্রাম ও DSA Linked List ডেস্ট্রাক্টরে পরিষ্কার মেমোরি মুক্ত করা অপরিহার্য।',
          hinglish: 'Long-running programs aur DSA linked-list destructors mein clean teardown bahut zaroori hai.',
        },
      },
      {
        line: 15,
        role: { en: 'End of main', bn: 'main সমাপ্তি', hinglish: 'End of main' },
        whatItDoes: {
          en: 'Pops main\'s Stack frame, automatically freeing local stack variables n and arr.',
          bn: 'main-এর স্ট্যাক ফ্রেম পপ করে, ফলে লোকাল ভেরিয়েবল n ও arr স্বয়ংক্রিয়ভাবে মুছে যায়।',
          hinglish: 'main ka stack frame pop karta hai, jisse local variables n aur arr automatically free ho jaate hain.',
        },
        whyItMatters: {
          en: 'Stack variables disappear automatically; Heap blocks never do unless you call free().',
          bn: 'Stack ভেরিয়েবল নিজে থেকে মুছে যায়; Heap ব্লক কখনোই free() ছাড়া মুছে যায় না।',
          hinglish: 'Stack variables khud hat jaate hain; Heap blocks free() ke bina nahi hat-te.',
        },
      },
    ],
    traceColumns: ['Line', 'i', 'arr (Stack)', 'Heap [0x5000..0x5008]'],
    dryRunFrames: [
      {
        stepNumber: 1,
        activeLine: 5,
        phase: { en: 'Stack Init', bn: 'Stack ইনিশিয়ালাইজ', hinglish: 'Stack Init' },
        narration: {
          en: 'main starts on the Call Stack and stores n = 3 at stack address 0x1000.',
          bn: 'Call Stack-এ main শুরু হয় এবং স্ট্যাক ঠিকানা 0x1000-এ n = 3 রাখে।',
          hinglish: 'main Call Stack par start hota hai aur stack address 0x1000 par n = 3 store karta hai.',
        },
        variables: [{ name: 'n', type: 'int', address: '0x1000', value: '3', changed: true }],
        callStack: [{ fnName: 'main()', locals: 'n=3', status: 'active' }],
        heapBlocks: [],
        stdout: [],
        traceRow: { Line: '5', i: '—', 'arr (Stack)': '—', 'Heap [0x5000..0x5008]': '(none)' },
      },
      {
        stepNumber: 2,
        activeLine: 6,
        phase: { en: 'Heap Alloc', bn: 'Heap বরাদ্দ', hinglish: 'Heap Alloc' },
        narration: {
          en: 'malloc(3 * 4) reserves 12 bytes on the Heap at 0x5000 containing garbage (?,?,?). Stack pointer arr holds 0x5000.',
          bn: 'malloc(3 * 4) Heap-এর 0x5000 ঠিকানায় ১২ বাইট গারবেজ (?,?,?) সহ বরাদ্দ করে। স্ট্যাক পয়েন্টার arr-এ 0x5000 জমা হয়।',
          hinglish: 'malloc(3 * 4) Heap par 0x5000 par 12 bytes reserve karta hai jisme garbage (?, ?, ?) hai. Stack pointer arr mein 0x5000 aata hai.',
        },
        variables: [
          { name: 'n', type: 'int', address: '0x1000', value: '3' },
          { name: 'arr', type: 'int *', address: '0x1008', value: '0x5000', changed: true, note: 'points to Heap' },
        ],
        callStack: [{ fnName: 'main()', locals: 'n=3, arr=0x5000', status: 'active' }],
        heapBlocks: [{ address: '0x5000', label: '12 bytes (3 ints)', values: '[ ?, ?, ? ]', status: 'allocated' }],
        stdout: [],
        traceRow: { Line: '6', i: '—', 'arr (Stack)': '0x5000', 'Heap [0x5000..0x5008]': '[?, ?, ?]' },
      },
      {
        stepNumber: 3,
        activeLine: 7,
        phase: { en: 'NULL Check', bn: 'NULL চেক', hinglish: 'NULL Check' },
        narration: {
          en: 'arr == NULL evaluates to false (0x5000 != 0x0), so allocation succeeded and execution continues.',
          bn: 'arr == NULL মিথ্যা (0x5000 != 0x0), তাই মেমোরি বরাদ্দ সফল হয়েছে এবং প্রোগ্রাম এগিয়ে চলে।',
          hinglish: 'arr == NULL false hai (0x5000 != 0x0), matlab allocation safal hua — aage badhte hain.',
        },
        variables: [
          { name: 'n', type: 'int', address: '0x1000', value: '3' },
          { name: 'arr', type: 'int *', address: '0x1008', value: '0x5000' },
        ],
        callStack: [{ fnName: 'main()', locals: 'n=3, arr=0x5000', status: 'active' }],
        heapBlocks: [{ address: '0x5000', label: '12 bytes (3 ints)', values: '[ ?, ?, ? ]', status: 'allocated' }],
        stdout: [],
        traceRow: { Line: '7', i: '—', 'arr (Stack)': '0x5000', 'Heap [0x5000..0x5008]': '[?, ?, ?]' },
      },
      {
        stepNumber: 4,
        activeLine: 9,
        phase: { en: 'Fill i=0,1', bn: 'মান ভরা i=0,1', hinglish: 'Fill i=0,1' },
        narration: {
          en: 'Loop iterations i = 0 and i = 1 write 10 into arr[0] (0x5000) and 20 into arr[1] (0x5004). Next is i = 2.',
          bn: 'i = 0 ও i = 1 ধাপে arr[0]-এ 10 এবং arr[1]-এ 20 লেখা হয়। এরপর i = 2 চলবে।',
          hinglish: 'Loop ke i = 0 aur i = 1 iterations mein arr[0] = 10 aur arr[1] = 20 likha jaata hai. Ab i = 2 aayega.',
        },
        variables: [
          { name: 'n', type: 'int', address: '0x1000', value: '3' },
          { name: 'arr', type: 'int *', address: '0x1008', value: '0x5000' },
          { name: 'i', type: 'int', address: '0x1010', value: '1', changed: true },
        ],
        callStack: [{ fnName: 'main()', locals: 'n=3, arr=0x5000, i=1', status: 'active' }],
        heapBlocks: [{ address: '0x5000', label: '12 bytes (3 ints)', values: '[ 10, 20, ? ]', status: 'allocated' }],
        stdout: [],
        traceRow: { Line: '9', i: '1', 'arr (Stack)': '0x5000', 'Heap [0x5000..0x5008]': '[10, 20, ?]' },
      },
      {
        stepNumber: 5,
        activeLine: 9,
        phase: { en: 'Fill i=2', bn: 'মান ভরা i=2', hinglish: 'Fill i=2' },
        narration: {
          en: 'For i = 2, arr[2] = (2 + 1) * 10 writes 30 to Heap address 0x5008. Now all 3 Heap slots hold clean values.',
          bn: 'i = 2-এর জন্য arr[2] = (2 + 1) * 10 হিসেব হয়ে Heap ঠিকানা 0x5008-এ 30 লেখা হয়। এখন সব ঘর পরিষ্কার মানে পূর্ণ।',
          hinglish: 'i = 2 par arr[2] = (2 + 1) * 10 se 30 Heap address 0x5008 par store hota hai. Ab teeno Heap slots initialized hain.',
        },
        variables: [
          { name: 'n', type: 'int', address: '0x1000', value: '3' },
          { name: 'arr', type: 'int *', address: '0x1008', value: '0x5000' },
          { name: 'i', type: 'int', address: '0x1010', value: '2', changed: true },
        ],
        callStack: [{ fnName: 'main()', locals: 'n=3, arr=0x5000, i=2', status: 'active' }],
        heapBlocks: [{ address: '0x5000', label: '12 bytes (3 ints)', values: '[ 10, 20, 30 ]', status: 'allocated' }],
        stdout: [],
        traceRow: { Line: '9', i: '2', 'arr (Stack)': '0x5000', 'Heap [0x5000..0x5008]': '[10, 20, 30]' },
      },
      {
        stepNumber: 6,
        activeLine: 11,
        phase: { en: 'Print Heap Value', bn: 'Heap মান প্রিন্ট', hinglish: 'Print Heap Value' },
        narration: {
          en: 'Loop exits (i = 3). printf reads arr[2] from Heap 0x5008 and outputs "arr[2] = 30".',
          bn: 'লুপ শেষ হয় (i = 3)। printf Heap-এর 0x5008 থেকে arr[2] পড়ে "arr[2] = 30" আউটপুট দেয়।',
          hinglish: 'Loop exit hota hai (i = 3). printf Heap 0x5008 se arr[2] read karke "arr[2] = 30" print karta hai.',
        },
        variables: [
          { name: 'n', type: 'int', address: '0x1000', value: '3' },
          { name: 'arr', type: 'int *', address: '0x1008', value: '0x5000' },
        ],
        callStack: [{ fnName: 'main()', locals: 'n=3, arr=0x5000', status: 'active' }],
        heapBlocks: [{ address: '0x5000', label: '12 bytes (3 ints)', values: '[ 10, 20, 30 ]', status: 'allocated' }],
        stdout: ['arr[2] = 30'],
        traceRow: { Line: '11', i: 'exit', 'arr (Stack)': '0x5000', 'Heap [0x5000..0x5008]': '[10, 20, 30]' },
        predictionCheck: {
          prompt: {
            en: 'Right AFTER line 12 (free(arr);) executes — BEFORE line 13 runs — what value is inside stack variable arr?',
            bn: '১২ নম্বর লাইন free(arr); চলার ঠিক পরে — ১৩ নম্বর লাইন চলার আগে — স্ট্যাক ভেরিয়েবল arr-এর মান কী থাকবে?',
            hinglish: 'Line 12 (free(arr);) chalne ke turant baad — line 13 se pehle — stack variable arr ke andar kya value hogi?',
          },
          options: [
            {
              id: 'a',
              label: 'NULL (0x0) automatically',
              isCorrect: false,
              feedback: {
                en: 'free() receives a copy of the address by value — it CANNOT modify the caller\'s variable arr. arr still holds 0x5000 (a dangling pointer)!',
                bn: 'free() ঠিকানার কপি (pass-by-value) পায় — তাই এটি arr-এর মান বদলাতে পারে না। arr-এ তখনো 0x5000-ই থাকবে (dangling pointer)!',
                hinglish: 'free() ko address pass-by-value milta hai — woh arr ko modify nahi kar sakta. arr mein abhi bhi 0x5000 hi rahega (dangling pointer)!',
              },
            },
            {
              id: 'b',
              label: 'Still 0x5000 (dangling pointer until line 13 sets NULL)',
              isCorrect: true,
              feedback: {
                en: 'Spot on. free(arr) releases the Heap block at 0x5000, but arr still stores 0x5000 until line 13 explicitly sets arr = NULL.',
                bn: 'একদম সঠিক। free(arr) শুধু 0x5000-এর Heap ব্লক মুক্ত করে, কিন্তু ১৩ নম্বর লাইনে arr = NULL না করা পর্যন্ত arr-এ 0x5000 থেকে যায়।',
                hinglish: 'Bilkul sahi. free(arr) sirf 0x5000 ka Heap block release karta hai; arr mein 0x5000 tab tak rehta hai jab tak line 13 usse NULL na kare.',
              },
            },
            {
              id: 'c',
              label: '30 (the last printed integer)',
              isCorrect: false,
              feedback: {
                en: 'arr is a pointer (int *), so it holds a memory address, not the element value 30.',
                bn: 'arr একটি পয়েন্টার (int *), তাই এতে মেমোরির ঠিকানা থাকে, উপাদানের মান 30 নয়।',
                hinglish: 'arr ek pointer (int *) hai, woh memory address rakhta hai, element value 30 nahi.',
              },
            },
          ],
        },
      },
      {
        stepNumber: 7,
        activeLine: 12,
        phase: { en: 'Heap Freed (Dangling)', bn: 'Heap মুক্ত (Dangling)', hinglish: 'Heap Freed (Dangling)' },
        narration: {
          en: 'free(arr) returns Heap block 0x5000 to the allocator. Notice arr STILL holds 0x5000 — it is now a dangling pointer!',
          bn: 'free(arr) 0x5000 ঠিকানার Heap ব্লক ফেরত দেয়। লক্ষ করুন arr-এ এখনো 0x5000 আছে — এটি এখন dangling pointer!',
          hinglish: 'free(arr) 0x5000 ka Heap block release karta hai. Dekho arr mein abhi bhi 0x5000 hai — yeh ab dangling pointer hai!',
        },
        variables: [
          { name: 'n', type: 'int', address: '0x1000', value: '3' },
          { name: 'arr', type: 'int *', address: '0x1008', value: '0x5000', note: 'DANGLING!' },
        ],
        callStack: [{ fnName: 'main()', locals: 'n=3, arr=0x5000 (dangling)', status: 'active' }],
        heapBlocks: [{ address: '0x5000', label: '12 bytes (FREED)', values: '[ freed ]', status: 'freed' }],
        stdout: ['arr[2] = 30'],
        traceRow: { Line: '12', i: '—', 'arr (Stack)': '0x5000 (!)', 'Heap [0x5000..0x5008]': '(freed)' },
      },
      {
        stepNumber: 8,
        activeLine: 13,
        phase: { en: 'Nullified Safely', bn: 'নিরাপদে NULL', hinglish: 'Nullified Safely' },
        narration: {
          en: 'arr = NULL clears the stale address. Now there is zero memory leak AND zero dangling pointer.',
          bn: 'arr = NULL পুরোনো ঠিকানা মুছে দেয়। এখন কোনো মেমোরি লিকও নেই, কোনো dangling pointer-ও নেই।',
          hinglish: 'arr = NULL purana address clear kar deta hai. Ab na memory leak hai aur na dangling pointer.',
        },
        variables: [
          { name: 'n', type: 'int', address: '0x1000', value: '3' },
          { name: 'arr', type: 'int *', address: '0x1008', value: 'NULL (0x0)', changed: true, note: 'safe' },
        ],
        callStack: [{ fnName: 'main()', locals: 'n=3, arr=NULL', status: 'returning' }],
        heapBlocks: [{ address: '0x5000', label: '12 bytes (FREED)', values: '[ freed ]', status: 'freed' }],
        stdout: ['arr[2] = 30'],
        traceRow: { Line: '13', i: '—', 'arr (Stack)': 'NULL', 'Heap [0x5000..0x5008]': '(freed)' },
      },
    ],
    traceQuiz: [
      {
        id: 'c10-q1',
        kind: 'state',
        prompt: {
          en: 'What is the key difference between malloc(5 * sizeof(int)) and calloc(5, sizeof(int))?',
          bn: 'malloc(5 * sizeof(int)) এবং calloc(5, sizeof(int))-এর মূল পার্থক্য কী?',
          hinglish: 'malloc(5 * sizeof(int)) aur calloc(5, sizeof(int)) mein main difference kya hai?',
        },
        options: [
          {
            id: 'a',
            label: 'malloc allocates on Stack; calloc allocates on Heap',
            isCorrect: false,
            feedback: {
              en: 'Both malloc and calloc allocate dynamically on the Heap.',
              bn: 'malloc এবং calloc দুটিই Heap-এ ডায়নামিক মেমোরি বরাদ্দ করে।',
              hinglish: 'malloc aur calloc dono Heap par hi memory allocate karte hain.',
            },
          },
          {
            id: 'b',
            label: 'calloc zero-initializes every byte; malloc leaves uninitialized garbage',
            isCorrect: true,
            feedback: {
              en: 'Correct. Both reserve the same number of Heap bytes, but calloc initializes all bits to zero.',
              bn: 'সঠিক। দুটিই সমান Heap বাইট নেয়, কিন্তু calloc সব বাইট ০ করে দেয়।',
              hinglish: 'Sahi. Dono same bytes Heap par reserve karte hain, par calloc sab bytes ko 0 se initialize karta hai.',
            },
          },
          {
            id: 'c',
            label: 'calloc automatically frees memory when the function exits',
            isCorrect: false,
            feedback: {
              en: 'Neither frees automatically; every malloc/calloc/realloc block requires an explicit free().',
              bn: 'কোনোটিই স্বয়ংক্রিয়ভাবে মুক্ত হয় না; সব ক্ষেত্রেই free() কল করতে হয়।',
              hinglish: 'Koi bhi auto-free nahi hota; har malloc/calloc/realloc block ke liye free() zaroori hai.',
            },
          },
        ],
        hint: {
          en: 'Think about what values sit inside the allocated bytes immediately after each call.',
          bn: 'কল করার ঠিক পরপরই বরাদ্দ করা বাইটের ভেতরে কী মান থাকে তা ভাবুন।',
          hinglish: 'Call ke turant baad allocated bytes ke andar kya initial values hoti hain, woh socho.',
        },
      },
      {
        id: 'c10-q2',
        kind: 'bug',
        prompt: {
          en: 'What bug occurs in the following snippet?',
          bn: 'নিচের কোডে কোন বাগটি ঘটেছে?',
          hinglish: 'Neeche diye gaye snippet mein kaunsa bug ho raha hai?',
        },
        codeSnippet: `int *p = (int *)malloc(sizeof(int));
*p = 42;
p = (int *)malloc(sizeof(int));`,
        options: [
          {
            id: 'a',
            label: 'Memory leak: the first Heap block (holding 42) loses its only pointer and can never be freed',
            isCorrect: true,
            feedback: {
              en: 'Exact diagnosis! Overwriting p before calling free(p) orphans the first Heap allocation permanently.',
              bn: 'নিখুঁত নির্ণয়! free(p) না করেই p-এ নতুন ঠিকানা রাখায় প্রথম Heap ব্লকটি হারিয়ে গিয়ে মেমোরি লিক হয়েছে।',
              hinglish: 'Exact! free(p) kiye bina p ko overwrite karne se pehle Heap block ka address kho gaya — permanent memory leak!',
            },
          },
          {
            id: 'b',
            label: 'Compile error because p cannot be reassigned',
            isCorrect: false,
            feedback: {
              en: 'A normal int * pointer can be reassigned freely; the compiler allows it, causing a runtime memory leak.',
              bn: 'সাধারণ int * পয়েন্টারে নতুন ঠিকানা রাখা যায়, তাই কম্পাইলার এরর দেয় না — কিন্তু রানটাইমে মেমোরি লিক হয়।',
              hinglish: 'Normal int * pointer reassign ho sakta hai, compiler error nahi dega — runtime memory leak hoga.',
            },
          },
          {
            id: 'c',
            label: 'Stack overflow',
            isCorrect: false,
            feedback: {
              en: 'malloc allocates on the Heap, and losing track of a Heap address is a memory leak, not a stack overflow.',
              bn: 'malloc Heap-এ মেমোরি নেয়, আর Heap ঠিকানা হারানোকে মেমোরি লিক বলে, স্ট্যাক ওভারফ্লো নয়।',
              hinglish: 'malloc Heap par allocate karta hai; Heap address kho jaana memory leak hai, stack overflow nahi.',
            },
          },
        ],
        hint: {
          en: 'After line 3 runs, is there any variable left holding the address of the block that stored 42?',
          bn: '৩ নম্বর লাইন চলার পর 42 রাখা ব্লকটির ঠিকানা কি আর কোনো ভেরিয়েবলে আছে?',
          hinglish: 'Line 3 ke baad kya koi bhi variable us block ka address hold karta hai jisme 42 tha?',
        },
      },
      {
        id: 'c10-q3',
        kind: 'bug',
        prompt: {
          en: 'Why is assigning p = NULL right after free(p) considered essential defensive C?',
          bn: 'free(p) করার ঠিক পরেই p = NULL লেখা কেন অত্যন্ত জরুরি?',
          hinglish: 'free(p) ke turant baad p = NULL set karna defensive C mein zaroori kyun hai?',
        },
        options: [
          {
            id: 'a',
            label: 'Because free(p) refuses to release memory unless p = NULL follows it',
            isCorrect: false,
            feedback: {
              en: 'free(p) already releases the Heap memory; p = NULL protects the pointer variable itself.',
              bn: 'free(p) নিজেই Heap মেমোরি মুক্ত করে দেয়; p = NULL পয়েন্টার ভেরিয়েবলটিকে নিরাপদ রাখে।',
              hinglish: 'free(p) khud hi Heap block release kar deta hai; p = NULL pointer variable ko safe banata hai.',
            },
          },
          {
            id: 'b',
            label: 'It eliminates the dangling pointer so accidental reuse or double-free cannot corrupt freed memory',
            isCorrect: true,
            feedback: {
              en: 'Correct. free(NULL) is a safe no-op, and any if (p != NULL) check reliably knows the block is gone.',
              bn: 'সঠিক। এতে dangling pointer দূর হয়, free(NULL) নিরাপদ থাকে এবং if (p != NULL) সঠিকভাবে কাজ করে।',
              hinglish: 'Sahi. Isse dangling pointer khatam ho jaata hai, free(NULL) safe rehta hai aur if (p != NULL) checks reliable bante hain.',
            },
          },
          {
            id: 'c',
            label: 'It erases the Stack frame immediately',
            isCorrect: false,
            feedback: {
              en: 'Stack frames only pop when their function returns, not when a pointer is set to NULL.',
              bn: 'ফাংশন রিটার্ন করলেই কেবল স্ট্যাক ফ্রেম পপ হয়, p = NULL করলে নয়।',
              hinglish: 'Stack frame sirf function return par pop hota hai, p = NULL se nahi.',
            },
          },
        ],
        hint: {
          en: 'Compare calling free() again on a stale hex address vs calling free(NULL).',
          bn: 'পুরোনো ঠিকানায় আবার free() করা বনাম free(NULL) করার পার্থক্য ভাবুন।',
          hinglish: 'Purane freed address par dobara free() karne aur free(NULL) karne ka farq socho.',
        },
      },
    ],
    conceptGate: {
      prompt: {
        en: 'Explain in your own words: (1) where the pointer arr lives vs where malloc\'s bytes live, (2) why we check arr == NULL, and (3) the difference between a memory leak and a dangling pointer.',
        bn: 'নিজের ভাষায় ব্যাখ্যা করুন: (১) পয়েন্টার arr কোথায় থাকে বনাম malloc-এর বাইটগুলো কোথায় থাকে, (২) arr == NULL কেন চেক করি, এবং (৩) memory leak ও dangling pointer-এর পার্থক্য কী।',
        hinglish: 'Apne shabdon mein samjhao: (1) pointer arr kahan rehta hai vs malloc ke bytes kahan rehte hain, (2) arr == NULL check kyun zaroori hai, aur (3) memory leak aur dangling pointer mein kya farq hai.',
      },
      rubricPoints: [
        'Distinguishes Stack (where pointer variable arr lives) from Heap (where malloc allocates dynamically sized memory that persists until free)',
        'Explains that malloc returns NULL on allocation failure and checking NULL prevents dereferencing a null pointer / segmentation fault',
        'Correctly contrasts memory leak (forgetting to free or losing pointer to allocated Heap block) with dangling pointer (pointer still holding address of freed Heap memory, fixed by setting pointer = NULL)',
      ],
      modelIdea: {
        en: 'The pointer variable arr lives on the Stack frame of main, while malloc reserves contiguous bytes on the Heap that stay alive until free(arr). We check if (arr == NULL) because allocation can fail and dereferencing NULL crashes. A memory leak happens when Heap memory is never freed (or its address is lost); a dangling pointer happens after free(arr) because arr still holds the old freed address until we set arr = NULL.',
        bn: 'পয়েন্টার arr থাকে main-এর Stack ফ্রেমে, আর malloc-এর বরাদ্দকৃত বাইটগুলো থাকে Heap-এ যা free(arr) না করা পর্যন্ত থাকে। বরাদ্দ ব্যর্থ হলে malloc NULL দেয়, তাই ক্র্যাশ এড়াতে NULL চেক করি। Heap মেমোরি free না করলে বা ঠিকানা হারিয়ে গেলে memory leak হয়; আর free করার পরও পয়েন্টারে পুরোনো ঠিকানা থেকে গেলে dangling pointer হয়, যা arr = NULL দিয়ে সমাধান করা হয়।',
        hinglish: 'Pointer variable arr Stack par rehta hai, jabki malloc ke bytes Heap par rehte hain aur free() tak zinda rehte hain. Allocation fail hone par malloc NULL deta hai isliye crash rokne ko NULL check karte hain. Heap block free na karna ya uska address kho dena memory leak hai; aur free() ke baad pointer mein purana address reh jaana dangling pointer hai jise arr = NULL se fix karte hain.',
      },
      fallbackChecks: [
        {
          id: 'c10-fb1',
          kind: 'state',
          prompt: {
            en: 'When `int *arr = malloc(3 * sizeof(int));` succeeds inside main(), where do `arr` and `arr[0]` live respectively?',
            bn: 'main()-এর ভেতরে `int *arr = malloc(3 * sizeof(int));` সফল হলে `arr` এবং `arr[0]` যথাক্রমে কোথায় থাকে?',
            hinglish: 'main() ke andar `int *arr = malloc(3 * sizeof(int));` safal hone par `arr` aur `arr[0]` kahan rehte hain?',
          },
          options: [
            {
              id: 'a',
              label: 'arr lives on the Stack; arr[0] lives on the Heap',
              isCorrect: true,
              feedback: {
                en: 'Correct! Local pointer variable arr is on main\'s Stack frame, pointing to the Heap block holding arr[0..2].',
                bn: 'সঠিক! লোকাল পয়েন্টার arr থাকে Stack-এ, আর arr[0..2] থাকে Heap-এ।',
                hinglish: 'Sahi! Local pointer arr Stack par rehta hai aur Heap block arr[0..2] ko point karta hai.',
              },
            },
            {
              id: 'b',
              label: 'Both arr and arr[0] live on the Heap',
              isCorrect: false,
              feedback: {
                en: 'Only the dynamically allocated bytes live on the Heap; local variable arr is still a Stack variable.',
                bn: 'শুধু malloc করা বাইটগুলোই Heap-এ থাকে; লোকাল ভেরিয়েবল arr নিজে Stack-এ থাকে।',
                hinglish: 'Sirf malloc wale bytes Heap par hote hain; local variable arr Stack par hi rehta hai.',
              },
            },
          ],
          hint: {
            en: 'Local variables declared inside a function always live on that function\'s Stack frame.',
            bn: 'ফাংশনের ভেতরে ঘোষিত লোকাল ভেরিয়েবল সবসময় সেই ফাংশনের Stack ফ্রেমে থাকে।',
            hinglish: 'Function ke andar declare kiya gaya local variable hamesha Stack frame par hota hai.',
          },
        },
        {
          id: 'c10-fb2',
          kind: 'bug',
          prompt: {
            en: 'A program calls free(ptr), does NOT set ptr = NULL, and later executes *ptr = 99;. What hazard is this?',
            bn: 'একটি প্রোগ্রাম free(ptr) করার পর ptr = NULL না করেই পরে *ptr = 99; চালায়। এটি কোন সমস্যা?',
            hinglish: 'Ek program free(ptr) ke baad ptr = NULL nahi karta aur baad mein *ptr = 99; chalata hai. Yeh kaunsa hazard hai?',
          },
          options: [
            {
              id: 'a',
              label: 'Dangling pointer dereference (use-after-free)',
              isCorrect: true,
              feedback: {
                en: 'Exact! ptr still held the freed address, so writing through it is undefined behavior.',
                bn: 'সঠিক! ptr-এ মুক্ত করা ঠিকানা থাকায় তাতে লেখা use-after-free বাগ।',
                hinglish: 'Bilkul sahi! ptr mein freed address tha, isliye use-after-free undefined behavior hoga.',
              },
            },
            {
              id: 'b',
              label: 'Memory leak',
              isCorrect: false,
              feedback: {
                en: 'The memory WAS freed — the bug here is using a dangling pointer after free.',
                bn: 'মেমোরি তো free করা হয়েছিল — এখানে বাগটি হলো free-এর পর dangling pointer ব্যবহার করা।',
                hinglish: 'Memory toh free ho chuki thi — yahan bug free ke baad dangling pointer use karna hai.',
              },
            },
          ],
          hint: {
            en: 'Did the programmer forget to free, or did they use the pointer AFTER freeing?',
            bn: 'প্রোগ্রামার কি free করতে ভুলেছেন, নাকি free করার পরে পয়েন্টার ব্যবহার করেছেন?',
            hinglish: 'Programmer free karna bhoola ya free karne ke BAAD pointer use kar raha hai?',
          },
        },
      ],
    },
  },

  // ===========================================================================
  // TOPIC 11: Structures, Unions & Self-Referential Nodes
  // ===========================================================================
  {
    id: 'c-11-structs-unions',
    sequence: 11,
    moduleNumber: 4,
    title: {
      en: 'Structures, Unions & Self-Referential Nodes (. vs ->)',
      bn: 'Structure, Union এবং স্ব-নির্দেশক নোড (. বনাম ->)',
      hinglish: 'Structures, Unions aur Self-Referential Nodes (. vs ->)',
    },
    summary: {
      en: 'Bundle heterogeneous fields with struct, contrast memory sharing in union, master dot (.) vs arrow (->), and build self-referential nodes for Linked Lists & Trees.',
      bn: 'struct দিয়ে ভিন্ন ডেটা টাইপ একত্রিত করা, union-এর মেমোরি শেয়ারিং, ডট (.) বনাম অ্যারো (->) এবং Linked List ও Tree-এর জন্য স্ব-নির্দেশক নোড তৈরি শিখুন।',
      hinglish: 'struct se alag types bundle karna, union memory sharing samajhna, dot (.) vs arrow (->) aur Linked Lists/Trees ke liye self-referential nodes banana seekho.',
    },
    estimatedMinutes: 17,
    keyConcepts: [
      { en: 'struct vs union Memory', bn: 'struct বনাম union মেমোরি', hinglish: 'struct vs union Memory' },
      { en: 'Dot (.) vs Arrow (->)', bn: 'ডট (.) বনাম অ্যারো (->)', hinglish: 'Dot (.) vs Arrow (->)' },
      { en: 'typedef Struct Alias', bn: 'typedef স্ট্রাক্ট অ্যালিয়াস', hinglish: 'typedef Struct Alias' },
      { en: 'Self-Referential Node', bn: 'স্ব-নির্দেশক নোড', hinglish: 'Self-Referential Node' },
    ],
    conceptBlocks: [
      {
        heading: {
          en: 'struct vs union — Separate Slots vs Shared Memory',
          bn: 'struct বনাম union — আলাদা ঘর বনাম শেয়ার্ড মেমোরি',
          hinglish: 'struct vs union — Alag Slots vs Shared Memory',
        },
        body: {
          en: 'A struct gives every member its own separate memory offset (total size >= sum of all members, plus alignment padding), so all members hold values simultaneously. A union overlays all members at the exact same starting address (size = largest member), so only one member is valid at a time.',
          bn: 'struct-এ প্রতিটি সদস্যের নিজস্ব আলাদা মেমোরি জায়গা থাকে (মোট আকার >= সব সদস্যের যোগফল + প্যাডিং), তাই সবাই একসাথে মান রাখতে পারে। কিন্তু union-এ সব সদস্য একই ঠিকানা শেয়ার করে (আকার = সবচেয়ে বড় সদস্যের সমান), ফলে একসময়ে একটির মানই বৈধ থাকে।',
          hinglish: 'struct mein har member ko apna alag offset milta hai (size >= sab members ka sum + padding), toh sab ek saath store hote hain. union mein sab members same address share karte hain (size = largest member), toh ek time par sirf ek value valid hoti hai.',
        },
        keyRule: {
          en: 'Use dot (node.data) with a struct value; use arrow (ptr->data, shorthand for (*ptr).data) with a struct pointer.',
          bn: 'স্ট্রাক্ট ভেরিয়েবলের সাথে ডট (node.data) এবং স্ট্রাক্ট পয়েন্টারের সাথে অ্যারো (ptr->data, অর্থাৎ (*ptr).data) ব্যবহার হয়।',
          hinglish: 'Struct variable ke saath dot (node.data) aur struct pointer ke saath arrow (ptr->data, jo (*ptr).data ka shortcut hai) use hota hai.',
        },
      },
      {
        heading: {
          en: 'Self-Referential Structures — The Bridge to DSA',
          bn: 'স্ব-নির্দেশক স্ট্রাকচার — DSA-এর মূল সেতু',
          hinglish: 'Self-Referential Structures — DSA Ka Bridge',
        },
        body: {
          en: 'A struct cannot contain a full copy of itself (that would require infinite memory), but it CAN contain a pointer to its own struct type: struct Node *next;. That single pointer field is how every Singly Linked List, Doubly Linked List, and Binary Tree in C connects nodes together.',
          bn: 'একটি struct নিজের পূর্ণ কপি ভেতরে রাখতে পারে না (অসীম মেমোরি লাগত), তবে নিজের টাইপের পয়েন্টার রাখতে পারে: struct Node *next;। এই একটি পয়েন্টার ফিল্ড দিয়েই C-তে Linked List ও Binary Tree-এর নোডগুলো জোড়া লাগে।',
          hinglish: 'Ek struct apne andar apni poori copy nahi rakh sakta (infinite size ho jayega), par apne type ka pointer rakh sakta hai: struct Node *next;. Isi ek pointer se C mein har Linked List aur Tree banta hai.',
        },
        keyRule: {
          en: 'Inside `typedef struct Node { ... } Node;`, use `struct Node *next;` because the typedef alias `Node` is not complete until the closing brace.',
          bn: '`typedef struct Node { ... } Node;`-এর ভেতরে `struct Node *next;` লিখতে হয়, কারণ শেষ ব্র্যাকেটের আগে `Node` অ্যালিয়াস তৈরি হয় না।',
          hinglish: '`typedef struct Node { ... } Node;` ke andar `struct Node *next;` likhna padta hai kyunki `Node` alias closing brace ke baad banta hai.',
        },
      },
    ],
    programTitle: {
      en: 'Linking Two Self-Referential Nodes & Traversing with ->',
      bn: 'দুটি স্ব-নির্দেশক নোড যুক্ত করা ও -> দিয়ে ট্রাভার্সাল',
      hinglish: 'Do Self-Referential Nodes Link Karna aur -> Se Traverse Karna',
    },
    programCode: `#include <stdio.h>

typedef struct Node {
    int data;
    struct Node *next;
} Node;

int main(void) {
    Node second = {20, NULL};
    Node first = {10, &second};
    Node *head = &first;
    printf("%d -> ", head->data);
    head = head->next;
    printf("%d\\n", head->data);
    return 0;
}`,
    lineExplanations: [
      {
        line: 1,
        role: { en: 'Header Include', bn: 'হেডার সংযোজন', hinglish: 'Header Include' },
        whatItDoes: {
          en: 'Includes <stdio.h> for printf and the NULL macro.',
          bn: 'printf এবং NULL ম্যাক্রোর জন্য <stdio.h> যুক্ত করে।',
          hinglish: 'printf aur NULL macro ke liye <stdio.h> include karta hai.',
        },
        whyItMatters: {
          en: 'NULL is defined in <stdio.h> (and <stddef.h>/<stdlib.h>) to represent an empty "end of list" pointer.',
          bn: 'লিস্টের শেষ বোঝাতে খালি পয়েন্টার হিসেবে NULL ব্যবহার করা হয়।',
          hinglish: 'List ka end dikhane ke liye empty pointer NULL use hota hai.',
        },
      },
      {
        line: 3,
        role: { en: 'Struct Tag & typedef Start', bn: 'স্ট্রাক্ট ট্যাগ ও typedef শুরু', hinglish: 'Struct Tag & typedef Start' },
        whatItDoes: {
          en: 'Starts defining a composite type named struct Node with a typedef alias.',
          bn: 'struct Node নামের একটি যৌগিক টাইপ এবং তার typedef অ্যালিয়াস সংজ্ঞায়িত করা শুরু করে।',
          hinglish: 'struct Node composite type aur uske typedef alias ki definition start karta hai.',
        },
        whyItMatters: {
          en: 'Giving the struct tag `Node` here is required so line 5 can refer to `struct Node *next`.',
          bn: 'এখানে `Node` ট্যাগ নামটি দেওয়া জরুরি যাতে ৫ নম্বর লাইনে `struct Node *next` লেখা যায়।',
          hinglish: 'Yahan tag name `Node` dena zaroori hai taaki line 5 mein `struct Node *next` likha ja sake.',
        },
        isKeyLine: true,
      },
      {
        line: 4,
        role: { en: 'Data Payload Field', bn: 'ডেটা ফিল্ড', hinglish: 'Data Payload Field' },
        whatItDoes: {
          en: 'Declares an integer member `data` stored inside every Node instance.',
          bn: 'প্রতিটি Node-এর ভেতরে একটি পূর্ণসংখ্যা সদস্য `data` ঘোষণা করে।',
          hinglish: 'Har Node instance ke andar ek integer member `data` declare karta hai.',
        },
        whyItMatters: {
          en: 'Each Node stores its own payload independently (unlike a union).',
          bn: 'প্রতিটি নোড নিজস্ব ডেটা আলাদাভাবে সংরক্ষণ করে (union-এর মতো ওভাররাইট হয় না)।',
          hinglish: 'Har Node apna data independently rakhta hai (union ki tarah overwrite nahi hota).',
        },
      },
      {
        line: 5,
        role: { en: 'Self-Referential Pointer', bn: 'স্ব-নির্দেশক পয়েন্টার', hinglish: 'Self-Referential Pointer' },
        whatItDoes: {
          en: 'Declares `next`, a pointer that holds the memory address of the next Node (or NULL).',
          bn: '`next` পয়েন্টার ঘোষণা করে যা পরবর্তী Node-এর ঠিকানা (অথবা NULL) ধারণ করে।',
          hinglish: '`next` pointer declare karta hai jo agle Node ka address (ya NULL) store karega.',
        },
        whyItMatters: {
          en: 'Must be a pointer (`*next`), never a direct `struct Node next;`, because a pointer has a fixed size (8 bytes on 64-bit) instead of infinite recursion.',
          bn: 'এটি অবশ্যই পয়েন্টার (`*next`) হতে হবে; সরাসরি `struct Node next;` লিখলে অসীম আকারের কারণে কম্পাইল এরর হবে।',
          hinglish: 'Yeh hamesha pointer (`*next`) hona chahiye; direct `struct Node next;` likhne par infinite size error aayega.',
        },
        isKeyLine: true,
      },
      {
        line: 6,
        role: { en: 'typedef Alias Completion', bn: 'typedef অ্যালিয়াস সমাপ্তি', hinglish: 'typedef Alias Completion' },
        whatItDoes: {
          en: 'Completes the type definition so we can write `Node` cleanly instead of `struct Node` everywhere below.',
          bn: 'টাইপ সংজ্ঞা শেষ করে যাতে নিচে `struct Node`-এর বদলে সংক্ষেপে `Node` লেখা যায়।',
          hinglish: 'Definition close karke `Node` shorthand alias bana deta hai taaki baar-baar `struct Node` na likhna pade.',
        },
        whyItMatters: {
          en: 'Never forget the trailing semicolon `;` after a struct definition — missing it produces confusing syntax errors on main().',
          bn: 'স্ট্রাক্টের শেষে সেমিকোলন `;` ভুললে পরবর্তী ফাংশনে অদ্ভুত সিনট্যাক্স এরর আসে।',
          hinglish: 'Struct definition ke baad `;` bhool jaane par agle function mein ajeeb syntax error aata hai.',
        },
      },
      {
        line: 8,
        role: { en: 'Entry Function', bn: 'প্রবেশ ফাংশন', hinglish: 'Entry Function' },
        whatItDoes: {
          en: 'Begins program execution inside main().',
          bn: 'main()-এর ভেতরে প্রোগ্রাম শুরু করে।',
          hinglish: 'main() ke andar program start karta hai.',
        },
        whyItMatters: {
          en: 'Here we create two Nodes on the Stack to inspect addresses clearly; in full DSA lists, Nodes are allocated on the Heap with malloc.',
          bn: 'ঠিকানা স্পষ্টভাবে দেখাতে এখানে দুটি নোড Stack-এ তৈরি হয়েছে; পূর্ণ DSA লিস্টে এগুলো malloc দিয়ে Heap-এ তৈরি হয়।',
          hinglish: 'Addresses clearly trace karne ke liye yahan 2 Nodes Stack par banaye gaye hain; full DSA lists mein yeh malloc se Heap par bante hain.',
        },
      },
      {
        line: 9,
        role: { en: 'Tail Node Initialization', bn: 'শেষ নোড ইনিশিয়ালাইজ', hinglish: 'Tail Node Initialization' },
        whatItDoes: {
          en: 'Creates `second` at 0x2000 with `second.data = 20` and `second.next = NULL`.',
          bn: '0x2000 ঠিকানায় `second` নোড তৈরি করে যেখানে `data = 20` এবং `next = NULL`।',
          hinglish: '0x2000 par `second` Node banata hai jisme `second.data = 20` aur `second.next = NULL` hai.',
        },
        whyItMatters: {
          en: 'We define `second` before `first` so `&second` already exists on line 10.',
          bn: '`first`-এর আগে `second` তৈরি করা হয়েছে যাতে ১০ নম্বর লাইনে `&second` পাওয়া যায়।',
          hinglish: '`second` ko `first` se pehle banaya gaya hai taaki line 10 mein `&second` available ho.',
        },
      },
      {
        line: 10,
        role: { en: 'Link First Node to Second', bn: 'প্রথম নোডকে দ্বিতীয়টির সাথে যুক্ত করা', hinglish: 'Link First Node to Second' },
        whatItDoes: {
          en: 'Creates `first` at 0x2010 with `first.data = 10` and `first.next = 0x2000` (`&second`).',
          bn: '0x2010 ঠিকানায় `first` নোড তৈরি করে যেখানে `data = 10` এবং `next = 0x2000` (`&second`)।',
          hinglish: '0x2010 par `first` Node banata hai jisme `first.data = 10` aur `first.next = 0x2000` (`&second`) store hota hai.',
        },
        whyItMatters: {
          en: 'Even if `first` and `second` sit at non-contiguous addresses, the pointer link `0x2000` chains them logically.',
          bn: 'নোড দুটি পাশাপাশি মেমোরিতে না থাকলেও `0x2000` পয়েন্টার লিংক তাদের যৌক্তিকভাবে যুক্ত রাখে।',
          hinglish: 'Chahe nodes memory mein kahin bhi hon, `0x2000` pointer link unhe logically chain kar deta hai.',
        },
        isKeyLine: true,
      },
      {
        line: 11,
        role: { en: 'Head Pointer Setup', bn: 'Head পয়েন্টার সেটআপ', hinglish: 'Head Pointer Setup' },
        whatItDoes: {
          en: 'Creates pointer `head` holding `0x2010` (`&first`), the entry point of our 2-node list.',
          bn: '`head` পয়েন্টার তৈরি করে `0x2010` (`&first`) রাখে, যা আমাদের লিস্টের প্রবেশদ্বার।',
          hinglish: 'Pointer `head` banata hai jo `0x2010` (`&first`) hold karta hai — list ka entry point.',
        },
        whyItMatters: {
          en: 'Because `head` is a `Node *` (pointer), we access its target\'s fields using `head->data`, not `head.data`.',
          bn: '`head` একটি `Node *` পয়েন্টার হওয়ায় এর ফিল্ড অ্যাক্সেস করতে `head->data` লিখতে হয়, `head.data` নয়।',
          hinglish: '`head` ek `Node *` pointer hai, isliye fields access karne ke liye `head->data` lagega, `head.data` nahi.',
        },
        isKeyLine: true,
      },
      {
        line: 12,
        role: { en: 'Arrow Dereference Read', bn: 'অ্যারো (->) ডিরেফারেন্স', hinglish: 'Arrow Dereference Read' },
        whatItDoes: {
          en: 'Follows `head` (0x2010) to `first`, reads `(*head).data` = 10, and prints "10 -> ".',
          bn: '`head` (0x2010) অনুসরণ করে `first`-এ যায়, `(*head).data` = 10 পড়ে "10 -> " প্রিন্ট করে।',
          hinglish: '`head` (0x2010) follow karke `first` par jaata hai, `(*head).data` = 10 padhke "10 -> " print karta hai.',
        },
        whyItMatters: {
          en: 'Notice `head->data` is 100% identical to `(*head).data`; writing `*head.data` fails because `.` binds tighter than `*`.',
          bn: '`head->data` আর `(*head).data` একই; কিন্তু `*head.data` ভুল, কারণ `.`-এর প্রাধান্য `*`-এর চেয়ে বেশি।',
          hinglish: '`head->data` exactly `(*head).data` ke barabar hai; `*head.data` galat hota kyunki `.` ki precedence `*` se zyada hai.',
        },
        isKeyLine: true,
      },
      {
        line: 13,
        role: { en: 'Pointer Hop Traversal', bn: 'পরবর্তী নোডে লাফ', hinglish: 'Pointer Hop Traversal' },
        whatItDoes: {
          en: 'Reads `first.next` (0x2000) via `head->next` and updates `head` to `0x2000` (now pointing to `second`).',
          bn: '`head->next` থেকে `first.next` (0x2000) পড়ে `head`-কে `0x2000`-এ (`second`-এ) আপডেট করে।',
          hinglish: '`head->next` se `first.next` (0x2000) read karke `head` ko `0x2000` (`second`) par move kar deta hai.',
        },
        whyItMatters: {
          en: 'This single line `curr = curr->next;` is the heartbeat of every linked-list traversal loop in DSA.',
          bn: 'এই `curr = curr->next;` লাইনটিই DSA-এর প্রতিটি Linked List ট্রাভার্সাল লুপের প্রাণ।',
          hinglish: 'Yahi ek line `curr = curr->next;` DSA ke har linked-list traversal loop ki jaan hai.',
        },
        isKeyLine: true,
      },
      {
        line: 14,
        role: { en: 'Read Second Node', bn: 'দ্বিতীয় নোড পড়া', hinglish: 'Read Second Node' },
        whatItDoes: {
          en: 'Follows updated `head` (0x2000) to `second`, reads `data` = 20, and prints "20\\n".',
          bn: 'নতুন `head` (0x2000) অনুসরণ করে `second`-এর `data` = 20 পড়ে "20\\n" প্রিন্ট করে।',
          hinglish: 'Updated `head` (0x2000) follow karke `second.data` = 20 padhta hai aur "20\\n" print karta hai.',
        },
        whyItMatters: {
          en: 'If we hopped one more time (`head = head->next;`), `head` would become `NULL`, and reading `head->data` then would crash.',
          bn: 'আর একবার লাফ দিলে `head` হবে `NULL`, তখন `head->data` পড়লে প্রোগ্রাম ক্র্যাশ করবে।',
          hinglish: 'Ek aur hop karne par `head` NULL ho jaata, aur tab `head->data` read karne par crash hota.',
        },
      },
      {
        line: 15,
        role: { en: 'Program Exit', bn: 'প্রোগ্রাম সমাপ্তি', hinglish: 'Program Exit' },
        whatItDoes: {
          en: 'Returns 0 to indicate successful execution.',
          bn: 'সফল সমাপ্তি জানাতে 0 রিটার্ন করে।',
          hinglish: 'Successful execution dikhane ke liye 0 return karta hai.',
        },
        whyItMatters: {
          en: 'Completes the traversal cleanly before dereferencing NULL.',
          bn: 'NULL ডিরেফারেন্স করার আগেই নিরাপদে লিস্ট ট্রাভার্সাল শেষ হয়েছে।',
          hinglish: 'NULL dereference karne se pehle hi safely traversal khatam ho gaya.',
        },
      },
      {
        line: 16,
        role: { en: 'End of main', bn: 'main সমাপ্তি', hinglish: 'End of main' },
        whatItDoes: {
          en: 'Closes main() and cleans up local structs and pointer from the Stack.',
          bn: 'main() বন্ধ করে এবং Stack থেকে লোকাল স্ট্রাক্ট ও পয়েন্টার মুছে দেয়।',
          hinglish: 'main() close karta hai aur Stack se local structs aur head pointer clean kar deta hai.',
        },
        whyItMatters: {
          en: 'You now know the exact C memory mechanics behind Linked Lists and Trees!',
          bn: 'এখন আপনি Linked List ও Tree-এর পেছনের মূল C মেমোরি মেকানিজম জানেন!',
          hinglish: 'Ab aapko Linked Lists aur Trees ke peeche ki exact C memory mechanics samajh aa gayi!',
        },
      },
    ],
    traceColumns: ['Line', 'head', 'head->data', 'head->next'],
    dryRunFrames: [
      {
        stepNumber: 1,
        activeLine: 9,
        phase: { en: 'Create Tail Node', bn: 'শেষ নোড তৈরি', hinglish: 'Create Tail Node' },
        narration: {
          en: 'Creates struct `second` at 0x2000 with data = 20 and next = NULL.',
          bn: '0x2000 ঠিকানায় `second` স্ট্রাক্ট তৈরি হয়: data = 20, next = NULL।',
          hinglish: '0x2000 par `second` struct banta hai: data = 20, next = NULL.',
        },
        variables: [
          { name: 'second.data', type: 'int', address: '0x2000', value: '20', changed: true },
          { name: 'second.next', type: 'Node *', address: '0x2008', value: 'NULL', changed: true },
        ],
        stdout: [],
        traceRow: { Line: '9', head: '—', 'head->data': '—', 'head->next': '—' },
      },
      {
        stepNumber: 2,
        activeLine: 10,
        phase: { en: 'Link First -> Second', bn: 'First -> Second যুক্ত', hinglish: 'Link First -> Second' },
        narration: {
          en: 'Creates `first` at 0x2010 with data = 10 and next = 0x2000 (&second), linking the two nodes.',
          bn: '0x2010 ঠিকানায় `first` তৈরি হয়: data = 10 এবং next = 0x2000 (&second)। দুটি নোড যুক্ত হলো।',
          hinglish: '0x2010 par `first` banta hai: data = 10 aur next = 0x2000 (&second). Dono nodes link ho gaye.',
        },
        variables: [
          { name: 'second.data', type: 'int', address: '0x2000', value: '20' },
          { name: 'second.next', type: 'Node *', address: '0x2008', value: 'NULL' },
          { name: 'first.data', type: 'int', address: '0x2010', value: '10', changed: true },
          { name: 'first.next', type: 'Node *', address: '0x2018', value: '0x2000', changed: true, note: '&second' },
        ],
        stdout: [],
        traceRow: { Line: '10', head: '—', 'head->data': '—', 'head->next': '—' },
      },
      {
        stepNumber: 3,
        activeLine: 11,
        phase: { en: 'Point head -> first', bn: 'head -> first নির্দেশ', hinglish: 'Point head -> first' },
        narration: {
          en: 'Pointer `head` receives 0x2010 (&first). Now head->data is 10 and head->next is 0x2000.',
          bn: '`head` পয়েন্টারে 0x2010 (&first) জমা হয়। এখন head->data হলো 10 এবং head->next হলো 0x2000।',
          hinglish: '`head` pointer ko 0x2010 (&first) milta hai. Ab head->data = 10 aur head->next = 0x2000 hai.',
        },
        variables: [
          { name: 'second', type: 'Node', address: '0x2000', value: '{20, NULL}' },
          { name: 'first', type: 'Node', address: '0x2010', value: '{10, 0x2000}' },
          { name: 'head', type: 'Node *', address: '0x2020', value: '0x2010', changed: true, note: '-> first' },
        ],
        stdout: [],
        traceRow: { Line: '11', head: '0x2010', 'head->data': '10', 'head->next': '0x2000' },
      },
      {
        stepNumber: 4,
        activeLine: 12,
        phase: { en: 'Print First Node', bn: 'প্রথম নোড প্রিন্ট', hinglish: 'Print First Node' },
        narration: {
          en: 'head->data dereferences 0x2010 and reads 10, printing "10 -> ".',
          bn: 'head->data 0x2010 ডিরেফারেন্স করে 10 পড়ে এবং "10 -> " প্রিন্ট করে।',
          hinglish: 'head->data 0x2010 dereference karke 10 padhta hai aur "10 -> " print karta hai.',
        },
        variables: [
          { name: 'second', type: 'Node', address: '0x2000', value: '{20, NULL}' },
          { name: 'first', type: 'Node', address: '0x2010', value: '{10, 0x2000}' },
          { name: 'head', type: 'Node *', address: '0x2020', value: '0x2010', note: '-> first' },
        ],
        stdout: ['10 -> '],
        traceRow: { Line: '12', head: '0x2010', 'head->data': '10', 'head->next': '0x2000' },
        predictionCheck: {
          prompt: {
            en: 'Line 13 executes `head = head->next;`. What address will `head` hold next, and what will `head->next` be?',
            bn: '১৩ নম্বর লাইনে `head = head->next;` চললে `head`-এর নতুন ঠিকানা এবং নতুন `head->next` কী হবে?',
            hinglish: 'Line 13 par `head = head->next;` chalne ke baad `head` ka naya address aur naya `head->next` kya hoga?',
          },
          options: [
            {
              id: 'a',
              label: 'head = 0x2000 (&second), and head->next = NULL',
              isCorrect: true,
              feedback: {
                en: 'Exactly! first.next was 0x2000, so head moves to second, whose next pointer is NULL.',
                bn: 'একদম ঠিক! first.next ছিল 0x2000, তাই head এখন second-এ চলে যাবে, যার next হলো NULL।',
                hinglish: 'Bilkul sahi! first.next 0x2000 tha, toh head ab second par aa jayega jiska next NULL hai.',
              },
            },
            {
              id: 'b',
              label: 'head = 0x2014 (0x2010 + 4), and head->next = 20',
              isCorrect: false,
              feedback: {
                en: 'Linked nodes do not move by +4 address arithmetic; `head = head->next` copies the stored link address 0x2000.',
                bn: 'Linked List-এ +4 যোগ করে এগোয় না; `head = head->next` সরাসরি সংরক্ষিত লিংক ঠিকানা 0x2000 কপি করে।',
                hinglish: 'Linked list mein +4 pointer arithmetic nahi hota; `head = head->next` stored link address 0x2000 copy karta hai.',
              },
            },
            {
              id: 'c',
              label: 'head = NULL immediately',
              isCorrect: false,
              feedback: {
                en: 'first.next points to &second (0x2000), not NULL. Only second.next is NULL.',
                bn: 'first.next নির্দেশ করে &second (0x2000)-কে, NULL-কে নয়। কেবল second.next হলো NULL।',
                hinglish: 'first.next &second (0x2000) ko point karta hai, NULL ko nahi. Sirf second.next NULL hai.',
              },
            },
          ],
        },
      },
      {
        stepNumber: 5,
        activeLine: 13,
        phase: { en: 'Advance Pointer', bn: 'পয়েন্টার এগিয়ে নেওয়া', hinglish: 'Advance Pointer' },
        narration: {
          en: 'head becomes 0x2000 (the address of `second`). Notice `first` itself was NOT modified — only `head` moved.',
          bn: 'head এখন 0x2000 (`second`-এর ঠিকানা)। লক্ষ করুন `first` মোটেও বদলায়নি — শুধু `head` সরেছে।',
          hinglish: 'head ab 0x2000 (`second` ka address) ban gaya. Dekho `first` bilkul nahi badla — sirf `head` move hua.',
        },
        variables: [
          { name: 'second', type: 'Node', address: '0x2000', value: '{20, NULL}' },
          { name: 'first', type: 'Node', address: '0x2010', value: '{10, 0x2000}' },
          { name: 'head', type: 'Node *', address: '0x2020', value: '0x2000', changed: true, note: '-> second' },
        ],
        stdout: ['10 -> '],
        traceRow: { Line: '13', head: '0x2000', 'head->data': '20', 'head->next': 'NULL' },
      },
      {
        stepNumber: 6,
        activeLine: 14,
        phase: { en: 'Print Second Node', bn: 'দ্বিতীয় নোড প্রিন্ট', hinglish: 'Print Second Node' },
        narration: {
          en: 'head->data follows 0x2000 to `second.data` (20), completing stdout "10 -> 20".',
          bn: 'head->data 0x2000 অনুসরণ করে `second.data` (20) পড়ে, পুরো আউটপুট হয় "10 -> 20"।',
          hinglish: 'head->data 0x2000 follow karke `second.data` (20) padhta hai, complete output "10 -> 20" banta hai.',
        },
        variables: [
          { name: 'second', type: 'Node', address: '0x2000', value: '{20, NULL}' },
          { name: 'first', type: 'Node', address: '0x2010', value: '{10, 0x2000}' },
          { name: 'head', type: 'Node *', address: '0x2020', value: '0x2000', note: '-> second' },
        ],
        stdout: ['10 -> 20'],
        traceRow: { Line: '14', head: '0x2000', 'head->data': '20', 'head->next': 'NULL' },
      },
    ],
    traceQuiz: [
      {
        id: 'c11-q1',
        kind: 'state',
        prompt: {
          en: 'Suppose `union Data { int i; double d; char c; };` on a 64-bit machine (int=4, double=8, char=1). What is `sizeof(union Data)`?',
          bn: 'ধরুন ৬৪-বিট মেশিনে `union Data { int i; double d; char c; };` (int=4, double=8, char=1)। `sizeof(union Data)` কত হবে?',
          hinglish: '64-bit machine par `union Data { int i; double d; char c; };` (int=4, double=8, char=1) hai. `sizeof(union Data)` kya hoga?',
        },
        options: [
          {
            id: 'a',
            label: '13 bytes (4 + 8 + 1)',
            isCorrect: false,
            feedback: {
              en: 'Summing members is how a struct works (plus padding). A union shares memory across all members.',
              bn: 'সদস্যদের আকার যোগ হয় struct-এ। union-এ সব সদস্য একই মেমোরি শেয়ার করে।',
              hinglish: 'Members ka sum struct mein hota hai. union mein sab members same memory share karte hain.',
            },
          },
          {
            id: 'b',
            label: '8 bytes (size of the largest member, double)',
            isCorrect: true,
            feedback: {
              en: 'Correct! A union allocates just enough memory to hold its largest member (8 bytes for double).',
              bn: 'সঠিক! union তার সবচেয়ে বড় সদস্যের (double = ৮ বাইট) সমান মেমোরি বরাদ্দ করে।',
              hinglish: 'Sahi! union sirf apne sabse bade member (double = 8 bytes) jitni memory allocate karta hai.',
            },
          },
          {
            id: 'c',
            label: '1 byte (size of the smallest member)',
            isCorrect: false,
            feedback: {
              en: 'If it were 1 byte, storing a double would overflow the union.',
              bn: '১ বাইট হলে double সংরক্ষণ করা যেত না।',
              hinglish: '1 byte mein double store hi nahi ho paata.',
            },
          },
        ],
        hint: {
          en: 'All union members overlap at offset 0 — how big must the shared box be to fit ANY one of them?',
          bn: 'union-এর সব সদস্য ০ অফসেটে থাকে — যেকোনো একটিকে আঁটাতে বক্সটি অন্তত কত বড় হতে হবে?',
          hinglish: 'Sab union members offset 0 par overlap karte hain — sabse bade member ko fit karne ke liye kitne bytes chahiye?',
        },
      },
      {
        id: 'c11-q2',
        kind: 'bug',
        prompt: {
          en: 'Given `Node *p = &first;`, which expression is INVALID in C?',
          bn: '`Node *p = &first;` দেওয়া থাকলে নিচের কোন এক্সপ্রেশনটি C-তে অবৈধ (INVALID)?',
          hinglish: 'Agar `Node *p = &first;` diya hai, toh inme se kaunsa expression C mein INVALID hai?',
        },
        options: [
          {
            id: 'a',
            label: 'p->data',
            isCorrect: false,
            feedback: {
              en: 'p->data is valid and idiomatic when p is a pointer to a struct.',
              bn: 'p স্ট্রাক্ট পয়েন্টার হলে p->data সম্পূর্ণ বৈধ।',
              hinglish: 'p struct pointer hai toh p->data bilkul valid hai.',
            },
          },
          {
            id: 'b',
            label: '(*p).data',
            isCorrect: false,
            feedback: {
              en: '(*p).data is valid — p->data is literally syntactic sugar for (*p).data.',
              bn: '(*p).data বৈধ — p->data আসলে (*p).data-এরই সংক্ষিপ্ত রূপ।',
              hinglish: '(*p).data valid hai — p->data literally (*p).data ka hi shortcut hai.',
            },
          },
          {
            id: 'c',
            label: 'p.data',
            isCorrect: true,
            feedback: {
              en: 'Correct! The dot operator `.` only works on an actual struct value, NOT on a pointer to a struct.',
              bn: 'সঠিক! ডট অপারেটর `.` শুধু সরাসরি স্ট্রাক্ট ভেরিয়েবলের সাথে কাজ করে, পয়েন্টারের সাথে নয়।',
              hinglish: 'Sahi! Dot operator `.` sirf direct struct variable par lagta hai, struct pointer par nahi.',
            },
          },
        ],
        hint: {
          en: 'Check whether `p` is a `Node` value or a `Node *` pointer.',
          bn: 'দেখুন `p` কি সরাসরি `Node`, নাকি `Node *` পয়েন্টার।',
          hinglish: 'Dekho `p` direct `Node` value hai ya `Node *` pointer.',
        },
      },
      {
        id: 'c11-q3',
        kind: 'bug',
        prompt: {
          en: 'Why does `struct Bad { int x; struct Bad next; };` fail to compile, whereas `struct Good { int x; struct Good *next; };` succeeds?',
          bn: 'কেন `struct Bad { int x; struct Bad next; };` কম্পাইল হয় না, কিন্তু `struct Good { int x; struct Good *next; };` সফল হয়?',
          hinglish: '`struct Bad { int x; struct Bad next; };` compile kyun nahi hota jabki `struct Good { int x; struct Good *next; };` ho jaata hai?',
        },
        options: [
          {
            id: 'a',
            label: 'Embedding `struct Bad` by value creates an infinite size recursion; a pointer `*next` has a fixed known size',
            isCorrect: true,
            feedback: {
              en: 'Spot on! Every struct must have a finite compile-time size; a pointer is always a fixed width (e.g., 8 bytes).',
              bn: 'একদম সঠিক! প্রতিটি স্ট্রাক্টের আকার কম্পাইল সময়ে নির্দিষ্ট হতে হয়; পয়েন্টারের আকার সর্বদা স্থির।',
              hinglish: 'Bilkul sahi! Har struct ka compile-time size finite hona chahiye; pointer ka size hamesha fixed hota hai.',
            },
          },
          {
            id: 'b',
            label: 'C forbids structs from having more than one member with the same type',
            isCorrect: false,
            feedback: {
              en: 'A struct can contain as many members of another already-defined struct as you want — the problem is containing ITSELF directly.',
              bn: 'অন্য স্ট্রাক্টের একাধিক সদস্য থাকতেই পারে — সমস্যা হলো নিজের ভেতরে নিজেকে সরাসরি রাখা।',
              hinglish: 'Doosre structs ke kitne bhi members ho sakte hain — problem khud ko direct value ke roop mein rakhne se hai.',
            },
          },
          {
            id: 'c',
            label: 'The name `next` is a reserved keyword in C',
            isCorrect: false,
            feedback: {
              en: '`next` is a normal identifier, not a C keyword.',
              bn: '`next` কোনো সংরক্ষিত কীওয়ার্ড নয়, সাধারণ ভেরিয়েবল নাম।',
              hinglish: '`next` C keyword nahi hai, normal identifier hai.',
            },
          },
        ],
        hint: {
          en: 'Ask the compiler: "How many bytes is sizeof(struct Bad)?"',
          bn: 'কম্পাইলারকে প্রশ্ন করুন: "sizeof(struct Bad) কত বাইট?"',
          hinglish: 'Compiler ke nazar se socho: "sizeof(struct Bad) kitne bytes hoga?"',
        },
      },
    ],
    conceptGate: {
      prompt: {
        en: 'Explain in your own words: (1) how a struct and a union store their members differently in memory, (2) when to use `.` vs `->`, and (3) why a linked-list Node uses `struct Node *next` instead of `struct Node next`.',
        bn: 'নিজের ভাষায় ব্যাখ্যা করুন: (১) মেমোরিতে struct ও union কীভাবে আলাদাভাবে সদস্য রাখে, (২) কখন `.` আর কখন `->` ব্যবহার হয়, এবং (৩) Linked List নোডে `struct Node next`-এর বদলে `struct Node *next` কেন লেখা হয়।',
        hinglish: 'Apne shabdon mein samjhao: (1) struct aur union memory mein members ko alag kaise store karte hain, (2) `.` aur `->` kab use hota hai, aur (3) linked-list Node mein `struct Node next` ki jagah `struct Node *next` kyun hota hai.',
      },
      rubricPoints: [
        'Explains that struct allocates separate memory for every member (all active together) while union shares one overlapping memory block sized to the largest member',
        'Correctly states dot (.) is used on struct values while arrow (->) dereferences a struct pointer (equivalent to (*ptr).field)',
        'Explains that self-referential struct must use a pointer (*next) because embedding the struct by value would create infinite size, whereas a pointer has fixed size and stores the address of the next node',
      ],
      modelIdea: {
        en: 'A struct gives each member its own memory space so all fields exist at once, while a union overlaps all members in one block sized to its largest field. We use `.` on a struct variable and `->` on a struct pointer (short for (*p).field). A Node uses `struct Node *next` because embedding `struct Node` directly would cause infinite size, whereas a pointer has a fixed size and links to the next node\'s address.',
        bn: 'struct প্রতিটি সদস্যের জন্য আলাদা মেমোরি দেয়, আর union সব সদস্যের জন্য সবচেয়ে বড় সদস্যের সমান একটিই শেয়ার্ড ব্লক রাখে। সরাসরি স্ট্রাক্টের সাথে `.` এবং পয়েন্টারের সাথে `->` ((*p).field) ব্যবহার হয়। সরাসরি `struct Node` রাখলে আকার অসীম হয়ে যেত, তাই নির্দিষ্ট আকারের পয়েন্টার `struct Node *next` দিয়ে পরের নোডের ঠিকানা রাখা হয়।',
        hinglish: 'struct har member ko alag memory deta hai taaki sab ek saath rahein, jabki union sabko ek hi shared block (largest member size) mein rakhta hai. Direct struct par `.` aur struct pointer par `->` ((*p).field) lagta hai. Direct `struct Node` rakhne se infinite size error hoga, isliye fixed-size pointer `struct Node *next` agle node ka address rakhta hai.',
      },
      fallbackChecks: [
        {
          id: 'c11-fb1',
          kind: 'output',
          prompt: {
            en: 'If `Node *p = &first;` where `first = {10, &second}` and `second = {20, NULL}`, what does `p->next->data` evaluate to?',
            bn: 'যদি `Node *p = &first;` হয় যেখানে `first = {10, &second}` ও `second = {20, NULL}`, তবে `p->next->data`-এর মান কত?',
            hinglish: 'Agar `Node *p = &first;` hai jahan `first = {10, &second}` aur `second = {20, NULL}`, toh `p->next->data` ki value kya hogi?',
          },
          options: [
            {
              id: 'a',
              label: '20',
              isCorrect: true,
              feedback: {
                en: 'Correct! p->next evaluates to &second, and (&second)->data evaluates to 20.',
                bn: 'সঠিক! p->next হলো &second, আর তার ->data হলো 20।',
                hinglish: 'Sahi! p->next = &second, aur uska ->data = 20.',
              },
            },
            {
              id: 'b',
              label: '10',
              isCorrect: false,
              feedback: {
                en: '10 is p->data. Following ->next moves to the second node.',
                bn: '10 হলো p->data। ->next অনুসরণ করলে দ্বিতীয় নোডে যাওয়া হয়।',
                hinglish: '10 toh p->data hai. ->next follow karke second node par jaate hain.',
              },
            },
          ],
          hint: {
            en: 'Evaluate left-to-right: first `p->next`, then `->data` on that address.',
            bn: 'বাম থেকে ডানে হিসাব করুন: আগে `p->next`, তারপর তার `->data`।',
            hinglish: 'Left-to-right evaluate karo: pehle `p->next`, phir us address ka `->data`.',
          },
        },
        {
          id: 'c11-fb2',
          kind: 'state',
          prompt: {
            en: 'In a union `u` containing `int a` and `float b`, you set `u.a = 10;` and then `u.b = 3.5f;`. What happens to `u.a`?',
            bn: 'একটি union `u`-তে `int a` ও `float b` আছে। `u.a = 10;` করার পর `u.b = 3.5f;` লিখলে `u.a`-এর কী হয়?',
            hinglish: 'Ek union `u` mein `int a` aur `float b` hain. `u.a = 10;` ke baad `u.b = 3.5f;` likhne par `u.a` ka kya hota hai?',
          },
          options: [
            {
              id: 'a',
              label: 'u.a is overwritten because a and b share the exact same memory bytes',
              isCorrect: true,
              feedback: {
                en: 'Correct! Writing to one union member overwrites the shared bytes used by all other members.',
                bn: 'সঠিক! union-এ নতুন সদস্যে লিখলে শেয়ার করা মেমোরির আগের মান ওভাররাইট হয়ে যায়।',
                hinglish: 'Sahi! Ek union member mein likhne se shared memory bytes overwrite ho jaate hain.',
              },
            },
            {
              id: 'b',
              label: 'u.a stays 10 independently alongside u.b',
              isCorrect: false,
              feedback: {
                en: 'That describes a struct, not a union.',
                bn: 'সেটি struct-এর বৈশিষ্ট্য, union-এর নয়।',
                hinglish: 'Woh struct ka behavior hai, union ka nahi.',
              },
            },
          ],
          hint: {
            en: 'Remember that union members start at the exact same address.',
            bn: 'মনে রাখুন union-এর সব সদস্য একই ঠিকানা থেকে শুরু হয়।',
            hinglish: 'Yaad rakho union ke sab members exact same starting address share karte hain.',
          },
        },
      ],
    },
  },

  // ===========================================================================
  // TOPIC 12: File I/O & Preprocessor Macro Traps
  // ===========================================================================
  {
    id: 'c-12-file-io-macros',
    sequence: 12,
    moduleNumber: 4,
    title: {
      en: 'File I/O (FILE *, fopen, fclose) & Preprocessor Macros',
      bn: 'ফাইল I/O (FILE *, fopen, fclose) ও প্রিপ্রসেসর ম্যাক্রো',
      hinglish: 'File I/O (FILE *, fopen, fclose) aur Preprocessor Macros',
    },
    summary: {
      en: 'Persist data safely with FILE pointers, modes ("r", "w", "a"), NULL checks, and fclose(), while avoiding classic #define macro expansion traps.',
      bn: 'FILE পয়েন্টার, মোড ("r", "w", "a"), NULL চেক ও fclose() দিয়ে নিরাপদ ফাইল I/O এবং #define ম্যাক্রোর ব্র্যাকেট-ফাঁদ এড়ানো শিখুন।',
      hinglish: 'FILE pointers, modes ("r", "w", "a"), NULL checks aur fclose() se safe File I/O seekho, aur #define macro precedence traps se bacho.',
    },
    estimatedMinutes: 16,
    keyConcepts: [
      { en: 'Preprocessor Text Substitution', bn: 'প্রিপ্রসেসর টেক্সট প্রতিস্থাপন', hinglish: 'Preprocessor Text Substitution' },
      { en: 'Macro Parenthesis Hygiene', bn: 'ম্যাক্রোতে বন্ধনীর সতর্কতা', hinglish: 'Macro Parenthesis Hygiene' },
      { en: 'FILE * & Open Modes', bn: 'FILE * ও ফাইল মোড', hinglish: 'FILE * & Open Modes' },
      { en: 'NULL Guard & fclose()', bn: 'NULL চেক ও fclose()', hinglish: 'NULL Guard & fclose()' },
    ],
    conceptBlocks: [
      {
        heading: {
          en: 'Preprocessor Macros Are Blind Text Replacement',
          bn: 'প্রিপ্রসেসর ম্যাক্রো হলো অন্ধ টেক্সট প্রতিস্থাপন',
          hinglish: 'Preprocessor Macros Blind Text Replacement Hote Hain',
        },
        body: {
          en: 'Before the C compiler even parses your code, the preprocessor expands every #define macro by pure text substitution. If you write #define BAD_SQ(x) x * x and call BAD_SQ(3 + 1), it expands literally to 3 + 1 * 3 + 1 = 7 instead of 16! Wrapping every parameter and the whole body in parentheses — #define SQ(x) ((x) * (x)) — prevents operator-precedence bugs.',
          bn: 'কম্পাইলার কোড পড়ার আগেই প্রিপ্রসেসর প্রতিটি #define ম্যাক্রোকে সরাসরি টেক্সট বসিয়ে প্রসারিত করে। #define BAD_SQ(x) x * x লিখলে BAD_SQ(3 + 1) হয়ে যায় 3 + 1 * 3 + 1 = 7 (16 নয়)! তাই প্রতিটি প্যারামিটার ও পুরো এক্সপ্রেশন ব্র্যাকেটে ঘিরে #define SQ(x) ((x) * (x)) লিখতে হয়।',
          hinglish: 'Compiler code parse karne se pehle preprocessor har #define ko seedha text paste karke expand karta hai. Agar #define BAD_SQ(x) x * x likha toh BAD_SQ(3 + 1) expand hoke 3 + 1 * 3 + 1 = 7 ban jaata hai, 16 nahi! Isliye har parameter aur poore body ko parentheses mein rakho: #define SQ(x) ((x) * (x)).',
        },
        keyRule: {
          en: 'In function-like macros, parenthesize EVERY parameter AND the entire macro body — and never pass side effects like SQ(i++).',
          bn: 'ম্যাক্রোতে প্রতিটি প্যারামিটার এবং পুরো বডি ব্র্যাকেটে রাখুন — আর কখনো SQ(i++)-এর মতো সাইড-ইফেক্ট দেবেন না।',
          hinglish: 'Macro mein har parameter AUR poori body ko parentheses mein rakho — aur SQ(i++) jaise side-effects kabhi mat pass karo.',
        },
      },
      {
        heading: {
          en: 'Safe File I/O Lifecycle in C',
          bn: 'C-তে নিরাপদ ফাইল I/O জীবনচক্র',
          hinglish: 'C Mein Safe File I/O Lifecycle',
        },
        body: {
          en: 'fopen(filename, mode) opens a file stream and returns a FILE * handle ("r" read, "w" create/overwrite, "a" append). If the file cannot be opened (missing file in "r" mode or permission denied), fopen returns NULL. Always check fp == NULL, read/write with fscanf/fprintf/fgets, and call fclose(fp) to flush buffers to disk.',
          bn: 'fopen(filename, mode) ফাইল খুলে একটি FILE * হ্যান্ডেল দেয় ("r" পড়া, "w" নতুন লেখা/ওভাররাইট, "a" শেষে যোগ করা)। ফাইল খোলা না গেলে fopen NULL রিটার্ন করে। তাই সর্বদা fp == NULL চেক করুন, কাজ শেষে বাফার ডিস্কে ফ্লাশ করতে fclose(fp) কল করুন।',
          hinglish: 'fopen(filename, mode) file stream kholke FILE * handle deta hai ("r" read, "w" overwrite/create, "a" append). Fail hone par fopen NULL return karta hai. Hamesha fp == NULL check karo, fprintf/fscanf se kaam karo, aur buffers flush karne ke liye fclose(fp) zaroor call karo.',
        },
        keyRule: {
          en: 'Without fclose(fp), buffered output may stay trapped in RAM and never reach the disk file.',
          bn: 'fclose(fp) না করলে বাফারে থাকা ডেটা RAM-এই আটকে থাকতে পারে, ডিস্কে পুরোটা নাও পৌঁছাতে পারে।',
          hinglish: 'fclose(fp) na karne par buffered data RAM mein atka reh sakta hai aur file mein write nahi hota.',
        },
      },
    ],
    programTitle: {
      en: 'Safe Macro Expansion & Writing Results to a Disk File',
      bn: 'নিরাপদ ম্যাক্রো প্রসারণ ও ফলাফল ডিস্ক ফাইলে সংরক্ষণ',
      hinglish: 'Safe Macro Expansion aur Result Disk File Mein Save Karna',
    },
    programCode: `#include <stdio.h>
#define SQ(x) ((x) * (x))

int main(void) {
    int val = 3 + 1;
    int sq = SQ(3 + 1);
    FILE *fp = fopen("score.txt", "w");
    if (fp == NULL) return 1;
    fprintf(fp, "sq=%d\\n", sq);
    fclose(fp);
    fp = NULL;
    printf("Saved sq=%d (val=%d)\\n", sq, val);
    return 0;
}`,
    lineExplanations: [
      {
        line: 1,
        role: { en: 'Standard I/O & File Header', bn: 'স্ট্যান্ডার্ড I/O ও ফাইল হেডার', hinglish: 'Standard I/O & File Header' },
        whatItDoes: {
          en: 'Declares FILE, fopen, fprintf, fclose, printf, and NULL.',
          bn: 'FILE, fopen, fprintf, fclose, printf এবং NULL-এর ঘোষণা যুক্ত করে।',
          hinglish: 'FILE, fopen, fprintf, fclose, printf aur NULL declarations include karta hai.',
        },
        whyItMatters: {
          en: 'Both console I/O (printf) and disk file I/O (fopen/fprintf/fclose) live in <stdio.h>.',
          bn: 'কনসোল I/O এবং ডিস্ক ফাইল I/O — দুটিই <stdio.h>-এর ভেতরে থাকে।',
          hinglish: 'Console I/O aur file I/O dono <stdio.h> ke andar milte hain.',
        },
      },
      {
        line: 2,
        role: { en: 'Parenthesized Macro', bn: 'ব্র্যাকেটযুক্ত ম্যাক্রো', hinglish: 'Parenthesized Macro' },
        whatItDoes: {
          en: 'Defines text-replacement rule SQ(x) -> ((x) * (x)) applied during preprocessing before compilation.',
          bn: 'প্রিপ্রসেসিং ধাপে টেক্সট প্রতিস্থাপনের নিয়ম SQ(x) -> ((x) * (x)) নির্ধারণ করে।',
          hinglish: 'Preprocessing ke dauraan lagne wala text-replacement rule SQ(x) -> ((x) * (x)) define karta hai.',
        },
        whyItMatters: {
          en: 'No semicolon at the end of #define! Adding `;` would paste a stray semicolon wherever SQ(...) is used.',
          bn: '#define-এর শেষে কখনোই সেমিকোলন `;` দেবেন না — দিলে ম্যাক্রো বসার জায়গায় বাড়তি `;` বসে এরর তৈরি করবে।',
          hinglish: '#define ke end mein `;` kabhi mat lagao — warna jahan SQ(...) use hoga wahan extra `;` paste hoke syntax tod dega.',
        },
        isKeyLine: true,
      },
      {
        line: 4,
        role: { en: 'Entry Function', bn: 'প্রবেশ ফাংশন', hinglish: 'Entry Function' },
        whatItDoes: {
          en: 'Starts execution of the compiled program.',
          bn: 'কম্পাইল করা প্রোগ্রামের নির্বাহ শুরু করে।',
          hinglish: 'Compiled program ka execution start karta hai.',
        },
        whyItMatters: {
          en: 'By the time main() runs at runtime, SQ(3 + 1) on line 6 has ALREADY been replaced with ((3 + 1) * (3 + 1)).',
          bn: 'রানটাইমে main() চলার আগেই ৬ নম্বর লাইনের SQ(3 + 1) রূপান্তরিত হয়ে ((3 + 1) * (3 + 1)) হয়ে গেছে।',
          hinglish: 'Runtime par main() chalne se pehle hi line 6 ka SQ(3 + 1) replace hoke ((3 + 1) * (3 + 1)) ban chuka hota hai.',
        },
      },
      {
        line: 5,
        role: { en: 'Baseline Value', bn: 'মূল মান', hinglish: 'Baseline Value' },
        whatItDoes: {
          en: 'Evaluates 3 + 1 = 4 and stores it in local int `val`.',
          bn: '3 + 1 = 4 হিসাব করে লোকাল ভেরিয়েবল `val`-এ রাখে।',
          hinglish: '3 + 1 = 4 calculate karke local int `val` mein store karta hai.',
        },
        whyItMatters: {
          en: 'Used to verify that the square of 4 really is 16.',
          bn: '4-এর বর্গ যে সত্যিই 16 হয়েছে তা মিলিয়ে দেখতে এটি রাখা হয়েছে।',
          hinglish: 'Verify karne ke liye ki 4 ka square sach mein 16 aaya hai.',
        },
      },
      {
        line: 6,
        role: { en: 'Expanded Macro Call', bn: 'প্রসারিত ম্যাক্রো কল', hinglish: 'Expanded Macro Call' },
        whatItDoes: {
          en: 'Preprocessor rewrote this line to `int sq = ((3 + 1) * (3 + 1));`, which evaluates to 4 * 4 = 16.',
          bn: 'প্রিপ্রসেসর এই লাইনটিকে `int sq = ((3 + 1) * (3 + 1));` বানিয়ে দেয়, যার মান হয় 4 * 4 = 16।',
          hinglish: 'Preprocessor ne is line ko `int sq = ((3 + 1) * (3 + 1));` bana diya, jo 4 * 4 = 16 deta hai.',
        },
        whyItMatters: {
          en: 'Without the inner parentheses around (x), `3 + 1 * 3 + 1` would multiply 1*3 first and silently give 7!',
          bn: '(x)-এর ব্র্যাকেট না থাকলে `3 + 1 * 3 + 1`-এ আগে 1*3 গুণ হয়ে চুপিচুপি 7 চলে আসত!',
          hinglish: '(x) par parentheses na hote toh `3 + 1 * 3 + 1` mein pehle 1*3 hota aur silently 7 aa jaata!',
        },
        isKeyLine: true,
      },
      {
        line: 7,
        role: { en: 'Open File Stream', bn: 'ফাইল স্ট্রিম খোলা', hinglish: 'Open File Stream' },
        whatItDoes: {
          en: 'Asks the OS to open/create "score.txt" in write ("w") mode and returns a `FILE *` stream handle.',
          bn: '"score.txt" ফাইলটি write ("w") মোডে খুলতে/তৈরি করতে OS-কে বলে এবং `FILE *` হ্যান্ডেল পায়।',
          hinglish: 'OS se "score.txt" ko write ("w") mode mein open/create karne bolta hai aur `FILE *` handle leta hai.',
        },
        whyItMatters: {
          en: 'Mode "w" truncates (erases) any existing file with that name; use "a" (append) if you want to keep previous lines.',
          bn: '"w" মোড আগের ফাইলের সব লেখা মুছে নতুন করে লেখে; আগের লেখা রাখতে চাইলে "a" (append) মোড ব্যবহার করুন।',
          hinglish: '"w" mode purana file content erase kar deta hai; purana data bachane ke liye "a" (append) mode use karo.',
        },
        isKeyLine: true,
      },
      {
        line: 8,
        role: { en: 'File Open NULL Guard', bn: 'ফাইল খোলায় NULL চেক', hinglish: 'File Open NULL Guard' },
        whatItDoes: {
          en: 'Checks whether fopen failed (e.g., read-only directory or disk full) before attempting any file write.',
          bn: 'ফাইল লেখার আগে fopen ব্যর্থ হয়েছে কি না (যেমন পারমিশন নেই) তা যাচাই করে।',
          hinglish: 'File write karne se pehle check karta hai ki fopen fail toh nahi hua (jaise permission denied).',
        },
        whyItMatters: {
          en: 'Passing a NULL FILE * to fprintf or fclose causes undefined behavior / crash.',
          bn: 'NULL FILE * দিয়ে fprintf বা fclose কল করলে প্রোগ্রাম ক্র্যাশ করে।',
          hinglish: 'NULL FILE * ko fprintf ya fclose mein pass karne par crash / undefined behavior hota hai.',
        },
        isKeyLine: true,
      },
      {
        line: 9,
        role: { en: 'Formatted File Write', bn: 'ফাইলে ফরম্যাটেড লেখা', hinglish: 'Formatted File Write' },
        whatItDoes: {
          en: 'Writes "sq=16\\n" into the buffered file stream associated with `fp`.',
          bn: '`fp`-এর সাথে যুক্ত বাফার্ড ফাইল স্ট্রিমে "sq=16\\n" লেখে।',
          hinglish: '`fp` se jude buffered file stream mein "sq=16\\n" write karta hai.',
        },
        whyItMatters: {
          en: 'fprintf works just like printf, except its first argument is the destination `FILE *` stream.',
          bn: 'fprintf একদম printf-এর মতোই, শুধু প্রথম আর্গুমেন্ট হিসেবে `FILE *` স্ট্রিম দিতে হয়।',
          hinglish: 'fprintf bilkul printf jaisa hai, bas pehla argument destination `FILE *` stream hota hai.',
        },
      },
      {
        line: 10,
        role: { en: 'Flush & Close File', bn: 'ফাইল ফ্লাশ ও বন্ধ করা', hinglish: 'Flush & Close File' },
        whatItDoes: {
          en: 'Flushes buffered bytes ("sq=16\\n") onto disk and releases the OS file descriptor.',
          bn: 'বাফারে জমে থাকা বাইটগুলো ("sq=16\\n") ডিস্কে ফ্লাশ করে এবং OS ফাইল ডিস্ক্রিপ্টর মুক্ত করে।',
          hinglish: 'Buffered bytes ("sq=16\\n") ko disk par flush karta hai aur OS file descriptor release karta hai.',
        },
        whyItMatters: {
          en: 'Forgetting fclose() leaks OS file handles and risks losing buffered data if the program crashes later.',
          bn: 'fclose() ভুলে গেলে OS ফাইল হ্যান্ডেল লিক হয় এবং বাফার্ড ডেটা হারিয়ে যেতে পারে।',
          hinglish: 'fclose() bhoolne se OS file handle leak hota hai aur buffered data disk tak nahi pahunchta.',
        },
        isKeyLine: true,
      },
      {
        line: 11,
        role: { en: 'Clear Closed Handle', bn: 'বন্ধ হ্যান্ডেল পরিষ্কার', hinglish: 'Clear Closed Handle' },
        whatItDoes: {
          en: 'Sets fp = NULL so the closed FILE pointer cannot be accidentally reused.',
          bn: 'বন্ধ করা FILE পয়েন্টারটি ভুলবশত আবার ব্যবহার হওয়া ঠেকাতে fp = NULL করে।',
          hinglish: 'Closed FILE pointer ko galti se dobara use hone se rokne ke liye fp = NULL karta hai.',
        },
        whyItMatters: {
          en: 'Same defensive habit as setting heap pointers to NULL after free().',
          bn: 'free()-এর পর পয়েন্টার NULL করার মতোই এটি চমৎকার নিরাপদ অভ্যাস।',
          hinglish: 'free() ke baad NULL set karne jaisi hi safe defensive habit hai.',
        },
      },
      {
        line: 12,
        role: { en: 'Console Confirmation', bn: 'কনসোল নিশ্চিতকরণ', hinglish: 'Console Confirmation' },
        whatItDoes: {
          en: 'Prints "Saved sq=16 (val=4)" to standard output.',
          bn: 'কনসোলে "Saved sq=16 (val=4)" প্রিন্ট করে।',
          hinglish: 'Standard output par "Saved sq=16 (val=4)" print karta hai.',
        },
        whyItMatters: {
          en: 'Notice stdout (screen) and fp ("score.txt") are two completely separate output streams.',
          bn: 'লক্ষ করুন stdout (স্ক্রিন) এবং fp ("score.txt") দুটি সম্পূর্ণ আলাদা আউটপুট স্ট্রিম।',
          hinglish: 'Dhyaan do stdout (screen) aur fp ("score.txt") do alag-alag output streams hain.',
        },
      },
      {
        line: 13,
        role: { en: 'Success Return', bn: 'সফল সমাপ্তি', hinglish: 'Success Return' },
        whatItDoes: {
          en: 'Exits main() with status code 0.',
          bn: 'স্ট্যাটাস কোড 0 দিয়ে main() শেষ করে।',
          hinglish: 'Status code 0 ke saath main() exit karta hai.',
        },
        whyItMatters: {
          en: 'All files are cleanly flushed and closed before returning.',
          bn: 'রিটার্ন করার আগেই সব ফাইল সঠিকভাবে ফ্লাশ ও বন্ধ করা হয়েছে।',
          hinglish: 'Return karne se pehle saari files cleanly flush aur close ho chuki hain.',
        },
      },
      {
        line: 14,
        role: { en: 'End of main', bn: 'main সমাপ্তি', hinglish: 'End of main' },
        whatItDoes: {
          en: 'Ends main() and completes the Core C Programming Mastery roadmap!',
          bn: 'main() শেষ করে এবং Core C প্রোগ্রামিং মাস্টারি রোডম্যাপ সম্পূর্ণ করে!',
          hinglish: 'main() khatam karta hai aur Core C Programming Mastery roadmap complete hota hai!',
        },
        whyItMatters: {
          en: 'With pointers, dynamic memory, structs, files, and macros mastered, every MAKAUT DSA implementation in C is now transparent.',
          bn: 'পয়েন্টার, ডায়নামিক মেমোরি, স্ট্রাক্ট, ফাইল ও ম্যাক্রো আয়ত্ত হওয়ায় এখন MAKAUT DSA-এর প্রতিটি C কোড আপনার কাছে পরিষ্কার।',
          hinglish: 'Pointers, dynamic memory, structs, files aur macros master karne ke baad MAKAUT DSA ka har C implementation crystal clear ho jaata hai.',
        },
      },
    ],
    traceColumns: ['Line', 'val', 'sq', 'fp / File State'],
    dryRunFrames: [
      {
        stepNumber: 1,
        activeLine: 5,
        phase: { en: 'Compute val', bn: 'val হিসাব', hinglish: 'Compute val' },
        narration: {
          en: 'Local variable val = 3 + 1 = 4 is stored on the Stack.',
          bn: 'Stack-এ লোকাল ভেরিয়েবল val = 3 + 1 = 4 সংরক্ষিত হয়।',
          hinglish: 'Stack par local variable val = 3 + 1 = 4 store hota hai.',
        },
        variables: [{ name: 'val', type: 'int', address: '0x1000', value: '4', changed: true }],
        stdout: [],
        traceRow: { Line: '5', val: '4', sq: '—', 'fp / File State': 'closed' },
      },
      {
        stepNumber: 2,
        activeLine: 6,
        phase: { en: 'Macro Evaluation', bn: 'ম্যাক্রো মূল্যায়ন', hinglish: 'Macro Evaluation' },
        narration: {
          en: 'Preprocessor already expanded SQ(3 + 1) to ((3 + 1) * (3 + 1)). Evaluating 4 * 4 stores sq = 16.',
          bn: 'প্রিপ্রসেসর আগেই SQ(3 + 1)-কে ((3 + 1) * (3 + 1)) বানিয়েছে। ফলে 4 * 4 = 16 জমা হয় sq-এ।',
          hinglish: 'Preprocessor ne SQ(3 + 1) ko pehle hi ((3 + 1) * (3 + 1)) bana diya tha. 4 * 4 = 16 sq mein store hota hai.',
        },
        variables: [
          { name: 'val', type: 'int', address: '0x1000', value: '4' },
          { name: 'sq', type: 'int', address: '0x1004', value: '16', changed: true, note: '((3+1)*(3+1))' },
        ],
        stdout: [],
        traceRow: { Line: '6', val: '4', sq: '16', 'fp / File State': 'closed' },
        predictionCheck: {
          prompt: {
            en: 'If line 2 had been written WITHOUT inner parentheses as `#define SQ(x) (x * x)`, what would `SQ(3 + 1)` have evaluated to?',
            bn: '২ নম্বর লাইনে ভেতরের ব্র্যাকেট ছাড়া `#define SQ(x) (x * x)` লেখা হলে `SQ(3 + 1)`-এর মান কত হতো?',
            hinglish: 'Agar line 2 mein inner parentheses ke bina `#define SQ(x) (x * x)` likha hota, toh `SQ(3 + 1)` kya value deta?',
          },
          options: [
            {
              id: 'a',
              label: '16 (same result)',
              isCorrect: false,
              feedback: {
                en: 'Macros do pure text substitution — they do NOT compute 3 + 1 before substituting!',
                bn: 'ম্যাক্রো আগে 3 + 1 হিসাব করে না — সরাসরি টেক্সট বসিয়ে দেয়!',
                hinglish: 'Macros pehle 3 + 1 calculate nahi karte — seedha text paste kar dete hain!',
              },
            },
            {
              id: 'b',
              label: '7 (because 3 + 1 * 3 + 1 multiplies 1 * 3 first)',
              isCorrect: true,
              feedback: {
                en: 'Spot on! `(3 + 1 * 3 + 1)` = `3 + 3 + 1` = `7`. That is why every macro parameter MUST be parenthesized.',
                bn: 'একদম ঠিক! `(3 + 1 * 3 + 1)` = `3 + 3 + 1` = `7`। এজন্যই প্রতিটি প্যারামিটার ব্র্যাকেটে রাখা জরুরি।',
                hinglish: 'Bilkul sahi! `(3 + 1 * 3 + 1)` = `3 + 3 + 1` = `7`. Isliye har macro parameter par parentheses lagana zaroori hai.',
              },
            },
            {
              id: 'c',
              label: 'Compile error',
              isCorrect: false,
              feedback: {
                en: '`(3 + 1 * 3 + 1)` is completely valid C syntax, making it a silent logic bug rather than a compile error.',
                bn: '`(3 + 1 * 3 + 1)` বৈধ C সিনট্যাক্স, তাই কম্পাইলার এরর দেবে না — চুপিচুপি ভুল উত্তর দেবে।',
                hinglish: '`(3 + 1 * 3 + 1)` valid C syntax hai, isliye compile error nahi aata — silent bug banta hai.',
              },
            },
          ],
        },
      },
      {
        stepNumber: 3,
        activeLine: 7,
        phase: { en: 'Open File', bn: 'ফাইল খোলা', hinglish: 'Open File' },
        narration: {
          en: 'fopen("score.txt", "w") opens/creates score.txt and returns stream handle 0x7F10.',
          bn: 'fopen("score.txt", "w") ফাইলটি খুলে/তৈরি করে স্ট্রিম হ্যান্ডেল 0x7F10 রিটার্ন করে।',
          hinglish: 'fopen("score.txt", "w") file open/create karke stream handle 0x7F10 return karta hai.',
        },
        variables: [
          { name: 'val', type: 'int', address: '0x1000', value: '4' },
          { name: 'sq', type: 'int', address: '0x1004', value: '16' },
          { name: 'fp', type: 'FILE *', address: '0x1008', value: '0x7F10', changed: true, note: 'score.txt (w)' },
        ],
        stdout: [],
        traceRow: { Line: '7', val: '4', sq: '16', 'fp / File State': '0x7F10 open(w)' },
      },
      {
        stepNumber: 4,
        activeLine: 9,
        phase: { en: 'Write Buffer', bn: 'বাফারে লেখা', hinglish: 'Write Buffer' },
        narration: {
          en: 'Line 8 confirmed fp != NULL. Line 9 writes "sq=16\\n" into the stream buffer for score.txt.',
          bn: '৮ নম্বর লাইনে fp != NULL নিশ্চিত হওয়ার পর ৯ নম্বর লাইন score.txt-এর বাফারে "sq=16\\n" লেখে।',
          hinglish: 'Line 8 ne fp != NULL verify kiya. Line 9 "sq=16\\n" ko score.txt ke stream buffer mein write karti hai.',
        },
        variables: [
          { name: 'val', type: 'int', address: '0x1000', value: '4' },
          { name: 'sq', type: 'int', address: '0x1004', value: '16' },
          { name: 'fp', type: 'FILE *', address: '0x1008', value: '0x7F10', note: 'buf: "sq=16\\n"' },
        ],
        stdout: [],
        traceRow: { Line: '9', val: '4', sq: '16', 'fp / File State': 'buffered "sq=16"' },
      },
      {
        stepNumber: 5,
        activeLine: 10,
        phase: { en: 'Flush & Close', bn: 'ফ্লাশ ও বন্ধ', hinglish: 'Flush & Close' },
        narration: {
          en: 'fclose(fp) flushes "sq=16\\n" to disk and closes the OS file handle. Line 11 then sets fp = NULL.',
          bn: 'fclose(fp) ডিস্কে "sq=16\\n" ফ্লাশ করে ফাইল হ্যান্ডেল বন্ধ করে। এরপর ১১ নম্বর লাইন fp = NULL করে।',
          hinglish: 'fclose(fp) disk par "sq=16\\n" flush karke OS handle band karta hai. Line 11 phir fp = NULL karti hai.',
        },
        variables: [
          { name: 'val', type: 'int', address: '0x1000', value: '4' },
          { name: 'sq', type: 'int', address: '0x1004', value: '16' },
          { name: 'fp', type: 'FILE *', address: '0x1008', value: 'NULL (0x0)', changed: true, note: 'flushed & closed' },
        ],
        stdout: [],
        traceRow: { Line: '10-11', val: '4', sq: '16', 'fp / File State': 'NULL (flushed)' },
      },
      {
        stepNumber: 6,
        activeLine: 12,
        phase: { en: 'Console Output', bn: 'কনসোল আউটপুট', hinglish: 'Console Output' },
        narration: {
          en: 'printf outputs "Saved sq=16 (val=4)" to stdout, and main returns 0 cleanly.',
          bn: 'printf কনসোলে "Saved sq=16 (val=4)" প্রিন্ট করে এবং main নিরাপদে 0 রিটার্ন করে।',
          hinglish: 'printf stdout par "Saved sq=16 (val=4)" print karta hai aur main cleanly 0 return karta hai.',
        },
        variables: [
          { name: 'val', type: 'int', address: '0x1000', value: '4' },
          { name: 'sq', type: 'int', address: '0x1004', value: '16' },
          { name: 'fp', type: 'FILE *', address: '0x1008', value: 'NULL (0x0)' },
        ],
        stdout: ['Saved sq=16 (val=4)'],
        traceRow: { Line: '12', val: '4', sq: '16', 'fp / File State': 'NULL (saved)' },
      },
    ],
    traceQuiz: [
      {
        id: 'c12-q1',
        kind: 'output',
        prompt: {
          en: 'With `#define DOUBLE(x) (x + x)`, what does `10 / DOUBLE(5)` evaluate to?',
          bn: '`#define DOUBLE(x) (x + x)` থাকলে `10 / DOUBLE(5)` এবং `#define BAD_DOUBLE(x) x + x` থাকলে `10 / BAD_DOUBLE(5)`-এর মধ্যে `10 / BAD_DOUBLE(5)`-এর মান কত হবে?',
          hinglish: 'Agar `#define BAD_DOUBLE(x) x + x` (bina outer parentheses) likha hai, toh `10 / BAD_DOUBLE(5)` ki value kya hogi?',
        },
        codeSnippet: `#define BAD_DOUBLE(x) x + x
int ans = 10 / BAD_DOUBLE(5);`,
        options: [
          {
            id: 'a',
            label: '1 (10 / 10)',
            isCorrect: false,
            feedback: {
              en: 'Without outer parentheses, `10 / BAD_DOUBLE(5)` expands to `10 / 5 + 5`, NOT `10 / (5 + 5)`!',
              bn: 'বাইরের ব্র্যাকেট না থাকায় `10 / BAD_DOUBLE(5)` হয়ে যায় `10 / 5 + 5`, `10 / (5 + 5)` নয়!',
              hinglish: 'Outer parentheses na hone se yeh `10 / 5 + 5` expand hota hai, `10 / (5 + 5)` nahi!',
            },
          },
          {
            id: 'b',
            label: '7 (expands to 10 / 5 + 5 = 2 + 5)',
            isCorrect: true,
            feedback: {
              en: 'Exact! Because `/` has higher precedence than `+`, `10 / 5 + 5` evaluates to `2 + 5 = 7`.',
              bn: 'নিখুঁত! `/`-এর প্রাধান্য `+`-এর চেয়ে বেশি হওয়ায় `10 / 5 + 5` = `2 + 5 = 7` হয়।',
              hinglish: 'Exact! `/` ki precedence `+` se zyada hai, isliye `10 / 5 + 5` = `2 + 5 = 7` banta hai.',
            },
          },
          {
            id: 'c',
            label: '2',
            isCorrect: false,
            feedback: {
              en: 'Don\'t forget the second `+ 5` after `10 / 5`!',
              bn: '`10 / 5`-এর পরের `+ 5` যোগ করতে ভুলবেন না!',
              hinglish: '`10 / 5` ke baad wala `+ 5` bhool mat jaana!',
            },
          },
        ],
        hint: {
          en: 'Replace `BAD_DOUBLE(5)` with literal text `5 + 5` right inside `10 / ...`.',
          bn: '`10 / ...`-এর ভেতরে সরাসরি `BAD_DOUBLE(5)`-এর জায়গায় `5 + 5` বসিয়ে দেখুন।',
          hinglish: '`10 / ...` mein seedha `BAD_DOUBLE(5)` ki jagah `5 + 5` paste karke precedence dekho.',
        },
      },
      {
        id: 'c12-q2',
        kind: 'state',
        prompt: {
          en: 'An existing file `log.txt` contains 50 lines. You open it with `fopen("log.txt", "w")`. What happens to those 50 lines?',
          bn: 'একটি ফাইল `log.txt`-এ আগে থেকে ৫০ লাইন লেখা আছে। আপনি `fopen("log.txt", "w")` দিয়ে খুললে ওই ৫০ লাইনের কী হবে?',
          hinglish: 'Ek existing file `log.txt` mein 50 lines hain. Aapne `fopen("log.txt", "w")` se open kiya. Un 50 lines ka kya hoga?',
        },
        options: [
          {
            id: 'a',
            label: 'They are preserved and new text is added at the end',
            isCorrect: false,
            feedback: {
              en: 'Appending at the end requires mode "a", not "w".',
              bn: 'শেষে যোগ করতে হলে "a" মোড দিতে হয়, "w" নয়।',
              hinglish: 'End mein add karne ke liye "a" mode chahiye, "w" nahi.',
            },
          },
          {
            id: 'b',
            label: 'They are immediately truncated (erased to 0 bytes)',
            isCorrect: true,
            feedback: {
              en: 'Correct! Write mode "w" truncates existing files to zero length. Use "a" when preserving old content.',
              bn: 'সঠিক! "w" মোড আগের সব লেখা মুছে ০ বাইট করে দেয়। আগের লেখা বাঁচাতে "a" মোড ব্যবহার করুন।',
              hinglish: 'Sahi! "w" mode existing file ko 0 bytes par truncate kar deta hai. Purana data bachane ke liye "a" use karo.',
            },
          },
          {
            id: 'c',
            label: 'fopen fails and returns NULL if the file already exists',
            isCorrect: false,
            feedback: {
              en: 'Standard "w" mode silently overwrites existing files rather than returning NULL.',
              bn: 'সাধারণ "w" মোড NULL না দিয়ে চুপিচুপি আগের ফাইল ওভাররাইট করে।',
              hinglish: 'Standard "w" mode NULL return nahi karta — purani file ko silently overwrite kar deta hai.',
            },
          },
        ],
        hint: {
          en: 'Compare "w" (write/create) vs "a" (append).',
          bn: '"w" (write) এবং "a" (append)-এর পার্থক্য মনে করুন।',
          hinglish: '"w" (write) aur "a" (append) ka farq yaad karo.',
        },
      },
      {
        id: 'c12-q3',
        kind: 'bug',
        prompt: {
          en: 'Why is calling `SQ(i++)` with `#define SQ(x) ((x) * (x))` dangerous?',
          bn: '`#define SQ(x) ((x) * (x))` ম্যাক্রোতে `SQ(i++)` কল করা কেন বিপজ্জনক?',
          hinglish: '`#define SQ(x) ((x) * (x))` macro ke saath `SQ(i++)` call karna dangerous kyun hai?',
        },
        options: [
          {
            id: 'a',
            label: 'It expands to `((i++) * (i++))`, incrementing `i` TWICE and causing undefined behavior',
            isCorrect: true,
            feedback: {
              en: 'Exact! Because macros substitute text rather than evaluating arguments once like a function, `i++` runs twice!',
              bn: 'একদম ঠিক! এটি `((i++) * (i++))`-এ পরিণত হয়, ফলে `i` দুবার বাড়ে এবং undefined behavior ঘটে!',
              hinglish: 'Exact! Macro text paste karta hai, function ki tarah argument ek baar evaluate nahi karta — `((i++) * (i++))` mein `i` do baar badhta hai!',
            },
          },
          {
            id: 'b',
            label: 'Macros cannot accept integer variables, only numbers',
            isCorrect: false,
            feedback: {
              en: 'Macros accept any token sequence, including variables — the trap is multiple evaluation of side effects.',
              bn: 'ম্যাক্রো ভেরিয়েবল নিতেই পারে — আসল ফাঁদ হলো সাইড-ইফেক্ট একাধিকবার চলা।',
              hinglish: 'Macros variables accept karte hain — asli trap side-effect ka multiple evaluation hai.',
            },
          },
          {
            id: 'c',
            label: 'It causes a memory leak on the Heap',
            isCorrect: false,
            feedback: {
              en: 'No Heap allocation is involved; this is a macro multiple-evaluation bug.',
              bn: 'এখানে Heap মেমোরির কোনো সম্পর্ক নেই; এটি ম্যাক্রোর একাধিকবার মূল্যায়নজনিত বাগ।',
              hinglish: 'Yahan Heap ka koi role nahi; yeh macro multiple-evaluation bug hai.',
            },
          },
        ],
        hint: {
          en: 'Substitute `x` with `i++` inside `((x) * (x))` and count how many times `i++` appears.',
          bn: '`((x) * (x))`-এ `x`-এর জায়গায় `i++` বসিয়ে গুনুন `i++` কয়বার এলো।',
          hinglish: '`((x) * (x))` mein `x` ki jagah `i++` paste karo aur gino `i++` kitni baar aaya.',
        },
      },
    ],
    conceptGate: {
      prompt: {
        en: 'Explain in your own words: (1) why #define macros need parentheses around every parameter and the whole body, (2) the difference between fopen modes "w" and "a", and (3) why both `if (fp == NULL)` and `fclose(fp)` are mandatory.',
        bn: 'নিজের ভাষায় ব্যাখ্যা করুন: (১) কেন #define ম্যাক্রোর প্রতিটি প্যারামিটার ও পুরো বডিতে ব্র্যাকেট দিতে হয়, (২) fopen-এর "w" ও "a" মোডের পার্থক্য কী, এবং (৩) কেন `if (fp == NULL)` ও `fclose(fp)` দুটিই বাধ্যতামূলক।',
        hinglish: 'Apne shabdon mein samjhao: (1) #define macros mein har parameter aur poori body par parentheses kyun lagte hain, (2) fopen ke "w" aur "a" modes mein kya farq hai, aur (3) `if (fp == NULL)` aur `fclose(fp)` dono mandatory kyun hain.',
      },
      rubricPoints: [
        'Explains that #define performs raw preprocessor text substitution before compilation, so missing parentheses cause operator precedence bugs (e.g., 3+1*3+1)',
        'Distinguishes fopen mode "w" (creates or truncates/erases existing file) from "a" (appends to the end without erasing existing content)',
        'Explains that checking fp == NULL prevents crashing when opening fails, and fclose(fp) flushes buffered data to disk and releases the OS file handle',
      ],
      modelIdea: {
        en: '#define macros do literal text substitution before compilation, so parentheses around every parameter and the full expression prevent operator-precedence bugs like 3+1*3+1=7. In fopen, "w" creates or erases an existing file while "a" keeps existing content and writes at the end. Checking fp == NULL prevents crashing on failed opens, and fclose(fp) flushes buffered output to disk and frees the OS file handle.',
        bn: '#define ম্যাক্রো কম্পাইলের আগে সরাসরি টেক্সট বসায়, তাই প্রতিটি প্যারামিটার ও পুরো বডিতে ব্র্যাকেট না দিলে অপারেটর প্রাধান্যের বাগ (যেমন 3+1*3+1=7) ঘটে। fopen-এ "w" আগের লেখা মুছে দেয় আর "a" শেষে যোগ করে। ফাইল না খুললে ক্র্যাশ ঠেকাতে fp == NULL চেক এবং বাফার ডিস্কে ফ্লাশ ও হ্যান্ডেল মুক্ত করতে fclose(fp) বাধ্যতামূলক।',
        hinglish: '#define macros compilation se pehle literal text substitution karte hain, isliye har parameter aur poore body par parentheses operator-precedence bugs (jaise 3+1*3+1=7) rokte hain. fopen mein "w" purana file content erase kar deta hai jabki "a" end mein append karta hai. fp == NULL check crash rokta hai aur fclose(fp) buffer ko disk par flush karke OS file handle release karta hai.',
      },
      fallbackChecks: [
        {
          id: 'c12-fb1',
          kind: 'output',
          prompt: {
            en: 'Given `#define MUL(a, b) a * b`, what does `MUL(2 + 3, 4)` expand to and evaluate to?',
            bn: '`#define MUL(a, b) a * b` থাকলে `MUL(2 + 3, 4)` কী হিসেবে প্রসারিত হয়ে কত মান দেয়?',
            hinglish: '`#define MUL(a, b) a * b` ke saath `MUL(2 + 3, 4)` kaise expand hoga aur kya value dega?',
          },
          options: [
            {
              id: 'a',
              label: '2 + 3 * 4 = 14',
              isCorrect: true,
              feedback: {
                en: 'Correct! Without parentheses around (a) and (b), 3 * 4 runs first, yielding 14 instead of 20.',
                bn: 'সঠিক! ব্র্যাকেট না থাকায় 3 * 4 আগে গুণ হয়ে 20-এর বদলে 14 হয়।',
                hinglish: 'Sahi! Parentheses na hone se 3 * 4 pehle hota hai, 20 ki jagah 14 milta hai.',
              },
            },
            {
              id: 'b',
              label: '(2 + 3) * 4 = 20',
              isCorrect: false,
              feedback: {
                en: 'The preprocessor never adds parentheses for you — it pastes `2 + 3 * 4` literally.',
                bn: 'প্রিপ্রসেসর নিজে থেকে ব্র্যাকেট যোগ করে না — সরাসরি `2 + 3 * 4` বসিয়ে দেয়।',
                hinglish: 'Preprocessor khud parentheses nahi jodta — woh seedha `2 + 3 * 4` paste karta hai.',
              },
            },
          ],
          hint: {
            en: 'Do literal find-and-replace: replace `a` with `2 + 3` and `b` with `4`.',
            bn: 'সরাসরি টেক্সট বসান: `a`-এর জায়গায় `2 + 3` আর `b`-এর জায়গায় `4`।',
            hinglish: 'Literal find-and-replace karo: `a` ki jagah `2 + 3` aur `b` ki jagah `4`.',
          },
        },
        {
          id: 'c12-fb2',
          kind: 'bug',
          prompt: {
            en: 'You try to read a missing file using `FILE *fp = fopen("missing.txt", "r");`. What does `fopen` return?',
            bn: 'অস্তিত্বহীন ফাইল `missing.txt` পড়তে `fopen("missing.txt", "r")` কল করলে কী রিটার্ন হয়?',
            hinglish: 'Agar `missing.txt` exist nahi karti aur aap `fopen("missing.txt", "r")` call karte ho, toh `fopen` kya return karega?',
          },
          options: [
            {
              id: 'a',
              label: 'NULL (read mode never creates a missing file)',
              isCorrect: true,
              feedback: {
                en: 'Correct! Mode "r" returns NULL when the file does not exist, which is why `if (fp == NULL)` is mandatory.',
                bn: 'সঠিক! "r" মোড নতুন ফাইল তৈরি করে না, ফাইল না থাকলে NULL দেয়। তাই `if (fp == NULL)` জরুরি।',
                hinglish: 'Sahi! "r" mode missing file nahi banata balki NULL return karta hai — isliye `if (fp == NULL)` mandatory hai.',
              },
            },
            {
              id: 'b',
              label: 'A valid FILE * pointing to a newly created empty file',
              isCorrect: false,
              feedback: {
                en: 'Only write/append modes ("w", "a") create missing files; "r" requires the file to already exist.',
                bn: 'শুধু "w" বা "a" মোড নতুন ফাইল তৈরি করে; "r" মোডে ফাইল আগে থেকেই থাকতে হয়।',
                hinglish: 'Sirf "w" aur "a" nayi file create karte hain; "r" mode mein file pehle se honi chahiye.',
              },
            },
          ],
          hint: {
            en: 'Does read-only mode "r" create files on disk?',
            bn: 'শুধু পড়ার মোড "r" কি ডিস্কে নতুন ফাইল তৈরি করে?',
            hinglish: 'Kya read-only mode "r" disk par nayi file banata hai?',
          },
        },
      ],
    },
  },
];
