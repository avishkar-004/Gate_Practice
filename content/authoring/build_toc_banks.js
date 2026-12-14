const fs = require('node:fs');
const path = require('node:path');

const packageDir = path.resolve(__dirname, '..', 'subjects', 'theory-of-computation');
const banks = Array.from({length: 8}, () => []);
function mcq(topic, prompt, options, answer, explanation, difficulty = 'MODERATE') {
  banks[topic].push({id: `toc-${['regex','fa','regular','cfg','pda','cfl','tm','dec'][topic]}-${String(banks[topic].length + 1).padStart(3,'0')}`,
    topicIndex: topic, type: 'MCQ', difficulty, prompt, options, answer: [answer], explanation});
}

// Topic 1: regular-expression semantics, algebra, and language construction.
mcq(0, 'Over Σ={0,1}, which language is described by (0+1)*01?',
  ['All strings ending in 01', 'All strings containing exactly one 01', 'All strings beginning in 01', 'Only the string 01'], 'All strings ending in 01',
  'The starred prefix can be any binary string, while the final two symbols are fixed as 0 then 1. Thus the expression describes exactly the strings whose suffix is 01.');
mcq(0, 'Which expression denotes all binary strings containing exactly one occurrence of 1?',
  ['0*10*', '(0+1)*1(0+1)*', '0*1*', '1(0+1)*'], '0*10*',
  'The single unstarred 1 is the only 1 in the generated string; both surrounding factors contain only zeroes. The other expressions permit additional 1s or omit strings.');
mcq(0, 'What language does (01+10)* denote?',
  ['Concatenations of zero or more blocks, each equal to 01 or 10', 'All even-length binary strings', 'Strings with equal numbers of 0s and 1s in any order', 'Alternating strings that must begin with 0'], 'Concatenations of zero or more blocks, each equal to 01 or 10',
  'Each repetition contributes exactly one block, either 01 or 10. For example, 0110 is allowed, while 0011 is not; the empty string is allowed by the Kleene star.');
mcq(0, 'Which expression denotes binary strings that begin and end with 0 and have length at least two?',
  ['0(0+1)*0', '0(0+1)*', '(0+1)*0', '00(0+1)*'], '0(0+1)*0',
  'The first and last zeroes are explicit, and the middle factor may be empty or any binary string. The shortest generated string is 00, so the length condition also holds.');
mcq(0, 'Which expression denotes strings over {0,1} containing exactly one 0 and at least one 1?',
  ['11*01* + 1*01+1*', '1*01*', '(0+1)*0(0+1)*', '10*1'], '11*01* + 1*01+1*',
  'The first alternative requires at least one 1 before the unique 0; the second requires at least one 1 after it. Their union excludes the lone string 0 while allowing every other string with exactly one zero.');
mcq(0, 'Let R=(0+1)*0(0+1)*. Which statement about L(R) is correct?',
  ['It is the set of all binary strings containing at least one 0', 'It is the set of strings ending in 0', 'It is the set of nonempty strings beginning in 0', 'It is the set of strings containing exactly one 0'], 'It is the set of all binary strings containing at least one 0',
  'The arbitrary prefix and suffix may be empty or any binary strings, while the middle 0 is mandatory. Other zeroes may occur in either arbitrary part.');
mcq(0, 'For Σ={0,1}, what is L(0*+1*)?',
  ['All-zero strings and all-one strings, including ε', 'All binary strings', 'Strings with at most one 1', 'Strings that contain both symbols'], 'All-zero strings and all-one strings, including ε',
  'The plus operator here is union: choose either zero or more 0s, or zero or more 1s. Both branches include ε, but neither produces a mixed string.');
mcq(0, 'Which string belongs to L((00+11)*) but not to L((00+11)+)?',
  ['ε', '0011', '0000', '11'], 'ε',
  'The Kleene star permits zero blocks and therefore includes ε. The plus closure requires at least one block, so ε is excluded while the other listed strings are generated.');
mcq(0, 'Which statement characterizes L((0+10)*)?',
  ['Every 1 is immediately followed by 0', 'Every 1 is immediately preceded by 0', 'The string must end in 1', 'No two 0s can be adjacent'], 'Every 1 is immediately followed by 0',
  'Each token is either 0 or 10. A 1 can occur only at the start of a 10 token and is always followed by its 0; adjacent zeroes are allowed.');
mcq(0, 'Which expression denotes binary strings containing the substring 00?',
  ['(0+1)*00(0+1)*', '0*(1+0)*', '(00+11)*', '0(0+1)*'], '(0+1)*00(0+1)*',
  'The fixed middle substring forces two consecutive zeroes, and arbitrary binary prefixes and suffixes allow them anywhere.');
mcq(0, 'Which expression denotes binary strings with exactly two occurrences of 1?',
  ['0*10*10*', '0*1*0*', '(0+1)*11(0+1)*', '1(0+1)*1'], '0*10*10*',
  'The two unstarred 1s are mandatory and all other factors contain only zeroes, so no additional 1 can occur.');
mcq(0, 'Which expression denotes strings ending in either 00 or 11?',
  ['(0+1)*(00+11)', '(00+11)(0+1)*', '(0+1)*00(0+1)*11', '(00+11)*'], '(0+1)*(00+11)',
  'The arbitrary prefix is followed by one of the two fixed suffixes. The second choice only begins with a pair, while the third requires both substrings.');
mcq(0, 'Which expression denotes all binary strings with no adjacent 1s?',
  ['(0+10)*(ε+1)', '(0+11)*(ε+1)', '(10+01)*', '0*(10*)*1'], '(0+10)*(ε+1)',
  'Within each repeated block, a 1 is paired with a following 0; the optional final 1 can therefore occur only at the end. This generates exactly strings avoiding 11.');
mcq(0, 'What language is described by 1(0+1)*1 + 0?',
  ['Strings equal to 0, together with strings of length at least two that begin and end in 1', 'All strings beginning in 1 or equal to 0', 'Strings with exactly two 1s, together with 0', 'Strings ending in 1, together with 0'], 'Strings equal to 0, together with strings of length at least two that begin and end in 1',
  'The first union branch fixes a 1 at each end with any binary middle, including empty. The second branch contributes only the one-character string 0.');
mcq(0, 'How many binary strings of length 7 are generated by (0+1)*?',
  ['64', '7', '128', '256'], '128',
  'Each of the seven positions can independently contain 0 or 1. Hence the number of strings is 2^7=128; the empty string is irrelevant because the length is fixed.');
mcq(0, 'How many strings of length 8 are in L(1*0*)?',
  ['8', '9', '16', '17'], '9',
  'A generated string consists of k ones followed by 8−k zeroes. The split point k can be any integer from 0 through 8, giving nine strings.');
mcq(0, 'For n≥1, how many length-n strings contain exactly one 1?',
  ['n', '2n', 'n−1', '2^(n−1)'], 'n',
  'Choose the unique position of the 1 from the n positions; every other position must be 0. There are n choices, matching the language 0*10*.');
mcq(0, 'How many length-10 strings belong to (01)*?',
  ['1', '5', '10', '0'], '1',
  'The only generated length-10 string is the repetition of the block 01 five times. The block length fixes every symbol, so there is exactly one such string.');
mcq(0, 'How many strings of length 6 are in (00+11)*?',
  ['4', '8', '16', '32'], '8',
  'A length-6 string consists of three independently chosen blocks, each 00 or 11. Thus there are 2^3=8 generated strings.');
mcq(0, 'The expression (0+10)* generates strings of length n. For n≥1, how many does it generate?',
  ['F(n+1), where F(1)=F(2)=1', '2^n', 'n+1', '2^(n−1)'], 'F(n+1), where F(1)=F(2)=1',
  'A string is a unique concatenation of tokens of lengths one (0) and two (10). The number of tilings of length n obeys a Fibonacci recurrence, with counts 1, 2, 3, 5, … .');
mcq(0, 'For n≥0, how many length-n strings are generated by (0+1)(0+1)…(0+1), with exactly n factors?',
  ['2^n', 'n^2', '2n', 'n!'], '2^n',
  'Every factor independently contributes one of the two symbols. The choices are position-wise independent, giving 2^n strings.');
mcq(0, 'Which is the number of strings of length 4 in (01+10)*?',
  ['4', '8', '16', '2'], '4',
  'A length-4 string has exactly two blocks. Each block has two choices, so 2^2=4 strings are generated.');
mcq(0, 'How many strings of length 5 are in 0*10*?',
  ['5', '6', '10', '32'], '5',
  'The unique 1 can occupy any one of the five positions. All other symbols are zero, so the count is five.');
mcq(0, 'Let L=(0+11)*. Which recurrence gives the number a_n of strings in L of length n, with a_0=1 and a_1=1?',
  ['a_n=a_(n−1)+a_(n−2) for n≥2', 'a_n=2a_(n−1)', 'a_n=a_(n−1)+1', 'a_n=2^n'], 'a_n=a_(n−1)+a_(n−2) for n≥2',
  'A generated string either begins with token 0, leaving length n−1, or begins with token 11, leaving length n−2. These disjoint cases yield the recurrence.');
mcq(0, 'Which string is the only length-4 string generated by (10)*?',
  ['1010', '0101', '1100', '1001'], '1010',
  'Every token is exactly 10. Two repetitions give 1010; the other choices do not decompose into copies of 10.');
mcq(0, 'How many strings of length 6 are generated by (0+11)*?',
  ['13', '8', '21', '32'], '13',
  'The counts satisfy a_n=a_(n−1)+a_(n−2), with a_0=a_1=1. Thus a_2=2, a_3=3, a_4=5, a_5=8, and a_6=13.');
mcq(0, 'For k≥0, how many strings of length 2k are in (00+11)*?',
  ['2^k', 'k^2', '2k', '2^(2k)'], '2^k',
  'The length forces exactly k two-symbol blocks. Each block independently chooses 00 or 11, yielding 2^k strings.');
mcq(0, 'Which expression generates exactly the binary strings of length 3?',
  ['(0+1)(0+1)(0+1)', '(0+1)*', '(0+1)(0+1)', '0*1*'], '(0+1)(0+1)(0+1)',
  'Three concatenated choices each produce one symbol, so every string has length three. The star allows arbitrary lengths, while the other choices do not generate all length-three strings.');
mcq(0, 'Over any alphabet, which identity is valid for every regular expression R?',
  ['R+∅=R', 'R+ε=R', 'R∅=R', 'R*=R'], 'R+∅=R',
  'Union with the empty language adds no strings. By contrast, union with ε may add ε, concatenation with ∅ yields ∅, and star generally adds strings.');
mcq(0, 'Which expression is equivalent to (R*)* for every language L(R)?',
  ['R*', 'R+', 'R*R', 'ε'], 'R*',
  'The inner star already contains every finite concatenation of strings from R, including ε. Taking star again does not add any new strings.');
mcq(0, 'Which language is denoted by 0*1*?',
  ['All zeroes followed by all ones, with either block possibly empty', 'All strings with at most one 1', 'All strings ending in 1', 'All binary strings'], 'All zeroes followed by all ones, with either block possibly empty',
  'The expression first emits zero or more zeroes and then zero or more ones. It cannot emit a 0 after a 1, and it includes ε.');
mcq(0, 'Which expression denotes strings with at least one occurrence of 1?',
  ['(0+1)*1(0+1)*', '0*', '(0+1)*', '1*0*'], '(0+1)*1(0+1)*',
  'A mandatory 1 appears between arbitrary binary prefix and suffix. The other expressions either permit no 1 or include strings with no 1.');
mcq(0, 'Which expression denotes strings that start with 1?',
  ['1(0+1)*', '(0+1)*1', '0*1*', '1*0*'], '1(0+1)*',
  'The first symbol is fixed to 1 and the remainder is arbitrary. The second expression instead fixes the final symbol.');
mcq(0, 'Which expression is equivalent to (0+1)* over {0,1}?',
  ['0*(10*)*', '0*1*', '(01)*', '0+1'], '0*(10*)*',
  'Any binary string can be written as an initial run of zeroes followed by zero or more repetitions of a 1 and its following zero run. Hence every binary string is generated.');
mcq(0, 'Which identity is valid for all regular expressions R and S?',
  ['R+S=S+R', 'RS=SR', 'R+R=RR', 'R*=R+ε'], 'R+S=S+R',
  'Language union is commutative. Concatenation is not generally commutative, idempotence does not equate union with concatenation, and star includes arbitrarily many copies.');
mcq(0, 'Which is always true for every regular expression R?',
  ['ε belongs to L(R*)', 'ε belongs to L(R)', 'L(R*)=L(R)', 'R* contains only nonempty strings'], 'ε belongs to L(R*)',
  'Kleene star permits zero repetitions, which produce ε regardless of whether ε belongs to L(R). The other statements fail for general R.');
mcq(0, 'For R=0 and S=1, which string proves that RS and SR need not denote the same language?',
  ['01', 'ε', '00', '11'], '01',
  'RS denotes the one-string language {01}, whereas SR denotes {10}. Thus 01 belongs to RS and not to SR, demonstrating noncommutativity.');
mcq(0, 'Which expression denotes all strings with at most one block of 1s (zeroes may occur before and after that block)?',
  ['0*1*0*', '(0+1)*', '0*10*10*', '(01)*'], '0*1*0*',
  'The three ordered runs allow zeroes, then ones, then zeroes, with any run empty. Therefore there is at most one contiguous block of ones.');
mcq(0, 'Which expression denotes binary strings that contain no 1?',
  ['0*', '1*', '(0+1)*', '0*1*'], '0*',
  'The only allowed symbol in the repeated factor is 0, so the expression produces exactly ε, 0, 00, and so on.');
mcq(0, 'Which language is denoted by (0+1)*1?',
  ['All binary strings ending in 1', 'All binary strings containing exactly one 1', 'All nonempty binary strings', 'All binary strings beginning in 1'], 'All binary strings ending in 1',
  'The arbitrary prefix is followed by a mandatory final 1. The prefix can itself contain any number of 1s.');
mcq(0, 'Which statement about L((0+1)*00) is correct?',
  ['Every generated string ends in 00', 'Every generated string contains exactly two zeroes', 'Every generated string begins with 00', 'Every generated string has even length'], 'Every generated string ends in 00',
  'The fixed suffix is 00 and the prefix has arbitrary length and contents. The prefix may add zeroes or change the overall parity.');
mcq(0, 'Which expression describes binary strings whose third symbol from the right is 1?',
  ['(0+1)*1(0+1)(0+1)', '(0+1)(0+1)1(0+1)*', '(0+1)*11(0+1)', '1(0+1)*'], '(0+1)*1(0+1)(0+1)',
  'Two arbitrary symbols follow the specified 1, placing it exactly third from the right; any prefix is allowed.');
mcq(0, 'Over the unary alphabet {a}, which expression denotes strings of odd length?',
  ['a(aa)*', '(aa)*', 'aa*', 'a*a'], 'a(aa)*',
  'The first a contributes one symbol and each repeated aa contributes two more, so every generated length is odd.');
mcq(0, 'Over {a,b}, which expression denotes strings containing exactly one b?',
  ['a*ba*', 'a*b*a*', '(a+b)*b(a+b)*', 'b(a+b)*'], 'a*ba*',
  'The single unstarred b is the only b, and both surrounding factors contain only a symbols.');
mcq(0, 'Which expression denotes strings over {a,b} with exactly two occurrences of b?',
  ['a*ba*ba*', 'a*b*a*', '(a+b)*bb(a+b)*', 'b*a*b*'], 'a*ba*ba*',
  'There are exactly two unstarred b symbols; all remaining positions arise from a-only runs, so no third b is possible.');
mcq(0, 'Which expression denotes strings over {a,b} that begin with a and end with b?',
  ['a(a+b)*b', '(a+b)*a(a+b)*b', 'a*b*', 'a(a+b)*'], 'a(a+b)*b',
  'The first and last symbols are fixed, with an arbitrary (possibly empty) middle. The shortest string is ab.');
mcq(0, 'What is L(a(ba)*) over {a,b}?',
  ['a, aba, ababa, …', 'ε, ba, baba, …', 'All strings beginning in a', 'All strings with an odd number of a symbols'], 'a, aba, ababa, …',
  'The expression starts with a and repeats the two-symbol block ba any number of times. Each repetition appends ba, giving the listed sequence of strings.');
mcq(0, 'Which language is denoted by (a+b)(a+b)?',
  ['All strings of length exactly two over {a,b}', 'All nonempty strings over {a,b}', 'All strings containing both a and b', 'Only ab and ba'], 'All strings of length exactly two over {a,b}',
  'Each of the two factors independently chooses a or b, producing aa, ab, ba, or bb and no other lengths.');
mcq(0, 'Which expression denotes strings over {a,b} ending in abb?',
  ['(a+b)*abb', 'abb(a+b)*', 'a*b*', '(a+b)*ab(a+b)*'], '(a+b)*abb',
  'The arbitrary prefix is followed by the fixed suffix abb, so every generated string ends with those three symbols.');
mcq(0, 'Which expression denotes nonempty strings over {a,b}?',
  ['(a+b)(a+b)*', '(a+b)*', 'a*b*', 'ab*'], '(a+b)(a+b)*',
  'One symbol is mandatory in the first factor, and the starred factor adds any number of further symbols.');
mcq(0, 'Which regular expression denotes strings over {a,b} with at most one contiguous block of b symbols?',
  ['a*b*a*', '(a+b)*', 'a*ba*ba*', '(ab)*'], 'a*b*a*',
  'All a symbols occur before or after a single run of b symbols. Since the middle b* may be empty, the expression also includes all-a strings.');
mcq(0, 'Which expression is equivalent to a+aa over {a}, where + denotes union?',
  ['a(ε+a)', 'a*', 'aa*', 'ε+a'], 'a(ε+a)',
  'Factoring the common initial a gives a(ε+a), which generates a from the ε choice and aa from the a choice.');
mcq(0, 'Which expression denotes strings of length two or three over {0,1}?',
  ['(0+1)(0+1) + (0+1)(0+1)(0+1)', '(0+1)(0+1)*', '(0+1)^2(0+1)*', '(0+1)(0+1)(0+1)'], '(0+1)(0+1) + (0+1)(0+1)(0+1)',
  'The union combines one expression with exactly two symbol choices and one with exactly three. The starred alternatives allow additional lengths.');
mcq(0, 'Over {0,1}, which expression denotes strings with an even number of symbols?',
  ['((0+1)(0+1))*', '(0+1)*', '(00+11)*', '(0+1)((0+1)(0+1))*'], '((0+1)(0+1))*',
  'Each repeated block contributes exactly two independently chosen symbols. Repeating such blocks yields every even length, including zero.');
mcq(0, 'Which expression denotes strings of odd length over {0,1}?',
  ['(0+1)((0+1)(0+1))*', '((0+1)(0+1))*', '(0+1)*', '(00+11)*'], '(0+1)((0+1)(0+1))*',
  'One arbitrary symbol is followed by zero or more two-symbol blocks, so every generated length is one plus an even number.');
mcq(0, 'What is the shortest string in L((0+1)*101(0+1)*)?',
  ['101', 'ε', '0101', '110'], '101',
  'The arbitrary prefix and suffix may both be empty. The mandatory middle substring 101 therefore gives the shortest generated string.');
mcq(0, 'Which expression denotes binary strings with an even number of 1s?',
  ['0*(10*10*)*', '0*10*(10*)*', '(0+11)*', '(0+1)*00(0+1)*'], '0*(10*10*)*',
  'After an initial zero run, each repeated block contributes exactly two 1s with arbitrary zero runs around them; a final zero run is included in each block.');
mcq(0, 'Which expression denotes binary strings with an odd number of 1s?',
  ['0*10*(10*10*)*', '0*(10*10*)*', '(0+11)*', '(0+1)*1(0+1)*'], '0*10*(10*10*)*',
  'The initial 1 contributes one occurrence, and every repeated block contributes two more. Arbitrary zero runs do not change the parity.');
mcq(0, 'Which expression denotes strings over {0,1} that contain no substring 00?',
  ['(1+01)*(ε+0)', '(0+10)*(ε+1)', '(0+1)*00(0+1)*', '(1*0*)*'], '(1+01)*(ε+0)',
  'Each zero in a repeated block is paired with a following 1, and a final zero is optional. Thus no two zeroes can be adjacent, and every string avoiding 00 is generated.');
mcq(0, 'Which string is not in L(0*1*)?',
  ['101', '00111', 'ε', '000'], '101',
  'The expression permits only a run of zeroes followed by a run of ones. In 101, a zero appears after a one, so no decomposition into those ordered factors exists.');
mcq(0, 'Which string belongs to L((0+10)*)?',
  ['0100', '11', '1011', '001'], '0100',
  'The string 0100 decomposes as 0·10·0, using only allowed tokens. The other choices either contain an unpaired 1 or end with an unpaired 1.');
mcq(0, 'Which expression denotes strings containing both symbols 0 and 1, in either order?',
  ['(0+1)*0(0+1)*1(0+1)* + (0+1)*1(0+1)*0(0+1)*', '(0+1)*01(0+1)*', '0*1*', '(01)*'], '(0+1)*0(0+1)*1(0+1)* + (0+1)*1(0+1)*0(0+1)*',
  'Any string containing both symbols has either a 0 before a 1 or a 1 before a 0. The union covers both orders without constraining intervening symbols.');
mcq(0, 'Which expression denotes strings over {a,b} that contain at least two occurrences of a?',
  ['(a+b)*a(a+b)*a(a+b)*', 'b*ab*', '(a+b)*a', 'a(a+b)*'], '(a+b)*a(a+b)*a(a+b)*',
  'Two mandatory a symbols appear in order, with arbitrary strings between and around them. The two selected occurrences may be separated by additional a symbols.');
mcq(0, 'Which regular expression describes binary strings whose first two symbols are equal?',
  ['(00+11)(0+1)*', '(01+10)(0+1)*', '(0+1)*(00+11)', '0(0+1)*0 + 1(0+1)*1'], '(00+11)(0+1)*',
  'The prefix is either 00 or 11, and the suffix is arbitrary. The last option instead constrains the first and last symbols.');
mcq(0, 'Which expression denotes strings over {a,b} in which every a is immediately followed by b?',
  ['(b+ab)*', '(a+b)*ab', '(ab)*', 'b*(ab)*'], '(b+ab)*',
  'Each token is either a standalone b or an a immediately paired with b. This allows any number of b symbols while forbidding an unpaired a.');
mcq(0, 'Which string is generated by (ab+ba)* but not by (ab)*?',
  ['ba', 'abab', 'ε', 'ab'], 'ba',
  'The first expression permits ba as one complete block, whereas (ab)* generates only repetitions of ab.');
mcq(0, 'Which expression generates all strings over {a,b} with no occurrence of aa?',
  ['(b+ab)*(ε+a)', '(a+ba)*(ε+b)', '(a+b)*aa(a+b)*', '(b* a*)*'], '(b+ab)*(ε+a)',
  'Every a in a repeated token is followed by b; the optional final a can occur only at the end. Therefore no two a symbols are adjacent.');
mcq(0, 'Which binary strings are in L((0+1)*01(0+1)*)?',
  ['Exactly strings containing the substring 01', 'Exactly strings ending in 01', 'Exactly strings with one 0 followed by one 1', 'All strings containing both symbols'], 'Exactly strings containing the substring 01',
  'Arbitrary binary strings may occur before and after the required adjacent substring 01, so this is containment anywhere, not necessarily a suffix.');
mcq(0, 'Which expression denotes strings over {a,b} with an even number of a symbols?',
  ['b*(ab*ab*)*', 'b*(ab*)*', '(a+b)*bb(a+b)*', '(bb+a)*'], 'b*(ab*ab*)*',
  'The initial b* allows leading b symbols, and every repeated block contains exactly two a symbols with arbitrary b runs. Thus the total number of a symbols is even.');
mcq(0, 'Which expression denotes strings over {0,1} whose length is a positive multiple of 3?',
  ['((0+1)(0+1)(0+1))((0+1)(0+1)(0+1))*', '(0+1)(0+1)(0+1)*', '((0+1)(0+1)(0+1))*', '(0+1)*'], '((0+1)(0+1)(0+1))((0+1)(0+1)(0+1))*',
  'Each repeated block contributes three arbitrary symbols, and positive closure requires at least one block. This gives lengths 3, 6, 9, and so on.');
mcq(0, 'In regular-expression syntax where + means union and concatenation binds more tightly, what does 0+10* denote?',
  ['The language {0} ∪ {10^k : k≥0}', 'All strings beginning in 0 or 1', 'The language {0,10}*', 'Strings containing exactly one 0'], 'The language {0} ∪ {10^k : k≥0}',
  'Concatenation binds before union, so the expression parses as 0 + (1·0*). The first branch is only 0; the second is 1 followed by any number of zeroes.');
mcq(0, 'Which string witnesses that (0+1)* is strictly larger than 0*+1*?',
  ['01', '000', '111', 'ε'], '01',
  'The universal binary expression includes 01. The union 0*+1* contains only all-zero strings or all-one strings, so it excludes this mixed string.');
mcq(0, 'For R=0 and S=1, which string belongs to (R+S)* but not to R*S*?',
  ['10', '000111', 'ε', '0011'], '10',
  '(R+S)* permits arbitrary alternation and therefore contains 10. R*S* requires all zeroes before all ones and cannot generate 10.');
mcq(0, 'Which language inclusion is always true for regular expressions R and S?',
  ['L(R) ⊆ L(R+S)', 'L(R+S) ⊆ L(R)', 'L(RS) ⊆ L(R)', 'L(R*) ⊆ L(R)'], 'L(R) ⊆ L(R+S)',
  'Union includes every string from either operand. The other inclusions do not hold in general because union may add strings, concatenation appends strings, and star includes ε and repetitions.');
mcq(0, 'Let R denote strings ending in 0 and S strings ending in 1. What does R+S denote over {0,1}?',
  ['All nonempty binary strings', 'All binary strings', 'Only strings of length one', 'Strings containing both symbols'], 'All nonempty binary strings',
  'Every nonempty binary string has exactly one final symbol, either 0 or 1, so it belongs to R or S. The empty string belongs to neither.');
mcq(0, 'Which expression is equivalent to 0(0+1)* + 1(0+1)*?',
  ['All nonempty binary strings', '(0+1)*', 'Strings containing both symbols', 'Strings beginning and ending in the same symbol'], 'All nonempty binary strings',
  'The first term covers nonempty strings beginning with 0 and the second covers those beginning with 1. Their union excludes only ε.');
mcq(0, 'Let A=(0+1)*01 and B=(0+1)*. Which relation holds?',
  ['L(A) is a proper subset of L(B)', 'L(B) is a proper subset of L(A)', 'The languages are equal', 'They are disjoint'], 'L(A) is a proper subset of L(B)',
  'Every string in A is binary, hence belongs to B. But B includes ε, which does not end in 01, so the inclusion is proper.');
mcq(0, 'Which expression is equivalent to (0+1)0*?',
  ['0(0*) + 10*', '0*+1*', '(0+1)*', '0*1*'], '0(0*) + 10*',
  'The expression chooses initial 0 or 1, then appends zeroes. The 0 branch yields one or more zeroes (0+), and the 1 branch yields 10*.');
mcq(0, 'Which regular expression denotes one or more zeroes?',
  ['00*', '0*', '0+ε', 'ε*'], '00*',
  'The first zero is mandatory and the starred factor adds any number of further zeroes. By contrast, 0* includes ε.');
mcq(0, 'Which expression denotes all strings over {a,b} that do not end in a?',
  ['ε + (a+b)*b', 'b(a+b)*', '(a+b)*a', 'a*b*'], 'ε + (a+b)*b',
  'A string not ending in a is either empty or has final symbol b, with any prefix. The union captures both cases.');
mcq(0, 'Which expression denotes strings over {a,b} with a as the penultimate symbol?',
  ['(a+b)*a(a+b)', '(a+b)*aa', '(a+b)a(a+b)*', 'a(a+b)*'], '(a+b)*a(a+b)',
  'The arbitrary prefix is followed by a and exactly one arbitrary final symbol, placing a in the penultimate position.');
mcq(0, 'For R=0*, which language is denoted by R*?',
  ['0*', '0+', 'ε only', '∅'], '0*',
  'Zero or more concatenations of zero-only strings still produce exactly zero-only strings, including ε. Thus applying star again changes nothing.');
mcq(0, 'Which expression represents binary strings with exactly one occurrence of 00 and no other restriction?',
  ['(1+01)*00(1+10)*', '(0+1)*00(0+1)*', '1*00 1*', '(00+11)*'], '(1+01)*00(1+10)*',
  'Before the distinguished 00, tokens 1 and 01 avoid any earlier 00; after it, tokens 1 and 10 avoid another 00. The middle pair is therefore the unique occurrence.','CHALLENGING');
mcq(0, 'Which statement about the expression (0+1)*01(0+1)* is true?',
  ['It is closed under adding arbitrary prefixes and suffixes', 'It contains only strings ending in 01', 'It contains no string with 01 as an internal substring', 'It denotes exactly one string'], 'It is closed under adding arbitrary prefixes and suffixes',
  'The arbitrary prefix and suffix factors permit any context around the required substring 01. The string need not end in 01 and the language is infinite.');
mcq(0, 'Which expression denotes strings over {a,b} with exactly one b?',
  ['a*ba*', '(a+b)*b(a+b)*', 'a*b*', 'b*a*'], 'a*ba*',
  'The single unstarred b is the only b; the zero or more a symbols on either side can vary independently.');
mcq(0, 'Which expression denotes strings over {a,b} that start and end with a and have length at least two?',
  ['a(a+b)*a', 'a(a+b)*', '(a+b)*a', 'aa(a+b)*'], 'a(a+b)*a',
  'The first and last symbols are both fixed as a, with an arbitrary middle. Two explicit endpoints guarantee length at least two.');
mcq(0, 'Which expression denotes strings over {a,b} containing aa or bb as a substring?',
  ['(a+b)*(aa+bb)(a+b)*', '(aa+bb)*', 'a*b*', '(a+b)*ab(a+b)*'], '(a+b)*(aa+bb)(a+b)*',
  'The middle union selects either adjacent equal pair, while arbitrary contexts allow it to occur anywhere in the string.');
mcq(0, 'Which expression denotes all alternating strings over {a,b}, including ε?',
  ['(ab)*(ε+a) + (ba)*(ε+b)', '(ab)*', '(a+b)*', '(aa+bb)*'], '(ab)*(ε+a) + (ba)*(ε+b)',
  'The first branch generates alternating strings beginning with a; the second handles those beginning with b. Their optional final symbol permits both parities and ε.');
mcq(0, 'Which string is generated by (ab)* but not by (ba)*?',
  ['ab', 'ba', 'ε', 'ababba'], 'ab',
  'The string ab is one complete ab block, while every nonempty string in (ba)* begins with b. ε belongs to both, and the last string is not a repetition of either block.');
mcq(0, 'Which expression denotes strings over {a,b} with an odd number of b symbols?',
  ['a*ba*(ba*ba*)*', 'a*(ba*ba*)*', '(a+b)*b(a+b)*', 'a*b*'], 'a*ba*(ba*ba*)*',
  'The initial b contributes one b; every repeated group contributes two more, and a-runs may separate them. Thus the total number of b symbols is odd.');
mcq(0, 'Which expression generates strings over {0,1} whose last two symbols differ?',
  ['(0+1)*(01+10)', '(0+1)*(00+11)', '(01+10)*', '(0+1)*01(0+1)*'], '(0+1)*(01+10)',
  'The suffix is exactly 01 or 10, so the final two bits differ. The prefix is unrestricted.');
mcq(0, 'Which language is denoted by (a+b)*a(a+b)*?',
  ['Strings containing at least one a', 'Strings ending in a', 'Strings containing exactly one a', 'Strings beginning in a'], 'Strings containing at least one a',
  'The mandatory a may occur anywhere because arbitrary strings are allowed on both sides. Those contexts may contain additional a symbols.');
mcq(0, 'Which expression denotes strings over {0,1} whose first symbol is 0 and whose final two symbols are 11?',
  ['0(0+1)*11', '(0+1)*011', '0(0+1)*1', '0*11'], '0(0+1)*11',
  'The expression fixes the first symbol to 0, permits any middle string, then fixes the two-symbol suffix 11.');
mcq(0, 'Which expression denotes binary strings in which every 0 occurs before every 1?',
  ['0*1*', '1*0*', '(0+1)*', '1*01*'], '0*1*',
  'The zero run is generated first and the one run second, so no zero can occur after a one. Either run may be empty.');
mcq(0, 'Which expression denotes strings of length at least one over {a,b} whose first and last symbols are different?',
  ['a(a+b)*b + b(a+b)*a', 'a(a+b)*a + b(a+b)*b', '(a+b)*ab(a+b)*', '(ab+ba)*'], 'a(a+b)*b + b(a+b)*a',
  'The two union branches cover the only possibilities for distinct endpoint symbols: a…b and b…a.');
mcq(0, 'For the language L={0^i1^j : i,j≥0}, which string is not in L?',
  ['101', '000111', '111', 'ε'], '101',
  'Strings in L have a zero block followed by a one block and cannot return to 0 after a 1. The string 101 violates that order.');
mcq(0, 'Which expression denotes {a^n b^n : n≥0}?',
  ['No regular expression over {a,b} denotes this language', 'a*b*', '(ab)*', 'a*(ba*)*'], 'No regular expression over {a,b} denotes this language',
  'The language requires the number of a symbols to equal the number of following b symbols and is non-regular. Regular expressions denote only regular languages.','CHALLENGING');
mcq(0, 'Which string is in L((a+b)*ab) but not in L((a+b)*ba)?',
  ['aab', 'aba', 'baba', 'ba'], 'aab',
  'The expression ending in ab accepts aab. It does not end in ba, while the other listed strings either end in ba or fail the stated distinction.');
mcq(0, 'What language does (00+0)* denote over {0}?',
  ['All strings 0^n for n≥0', 'Only strings of even length', 'Strings of positive even length', 'Only ε and 0'], 'All strings 0^n for n≥0',
  'Each token contributes one or two zeroes. Repeating the one-zero token alone produces every nonnegative length, and no other symbols are possible.');
mcq(0, 'Which expression denotes strings over {a,b} of length at most two?',
  ['ε+(a+b)+(a+b)(a+b)', '(a+b)(a+b)*', 'ε+(a+b)*', '(a+b)(a+b)'], 'ε+(a+b)+(a+b)(a+b)',
  'The three union branches generate length zero, exactly one, and exactly two symbols, respectively; no branch generates a longer string.');
mcq(0, 'How many distinct strings are denoted by ε+(0+1)+(0+1)(0+1)?',
  ['7', '6', '8', '9'], '7',
  'The branches contribute one empty string, two one-symbol strings, and four two-symbol strings. Their lengths differ, so the total is 1+2+4=7.');
mcq(0, 'Which statement correctly distinguishes ∅ from ε in regular expressions?',
  ['∅ denotes no strings, while ε denotes the language containing the empty string', 'Both denote the empty string', '∅ denotes {ε}, while ε denotes no strings', 'Both denote the empty language'], '∅ denotes no strings, while ε denotes the language containing the empty string',
  'The empty language has cardinality zero; the language {ε} has one element, namely the length-zero string. Confusing them changes union and concatenation results.');
mcq(0, 'What is L(∅*)?',
  ['{ε}', '∅', '∅* is undefined', 'All strings over the alphabet'], '{ε}',
  'A star permits zero repetitions. Repeating a string from the empty language cannot add any nonempty string, but zero repetitions still yield ε.');
mcq(0, 'What is the result of concatenating any language L with {ε}?',
  ['L', '{ε}', '∅', 'L∪{ε} in every case'], 'L',
  'Concatenating ε to a string leaves that string unchanged, so L{ε}=L and {ε}L=L.');
mcq(0, 'What is L(R∅) for every regular expression R?',
  ['∅', 'L(R)', '{ε}', 'L(R)∪{ε}'], '∅',
  'Concatenation requires one string from each operand. Since ∅ supplies no string, no concatenated pair exists.');
mcq(0, 'Which relationship holds for every language L?',
  ['L ⊆ L*', 'L* ⊆ L', 'L*=L∪{ε} only', 'L and L* are disjoint'], 'L ⊆ L*',
  'Every string in L is a one-fold concatenation and therefore belongs to L*. The star may additionally contain ε and concatenations of multiple L strings.');
mcq(0, 'Which expression denotes one or more copies of the string ab?',
  ['(ab)*(ab)', '(ab)*', 'a*b*', '(ab)+(ε)'], '(ab)*(ab)',
  'The final explicit ab ensures at least one copy; the starred prefix permits any additional copies. The plain star also includes zero copies.');
mcq(0, 'Which is a counterexample to the claim L((01)*) ⊆ L(0*1*)?',
  ['0101', '01', 'ε', '0011'], '0101',
  'The string 0101 is two repetitions of 01, so it belongs to (01)*. It is not a zero-run followed by a one-run because a 0 occurs after a 1.');
mcq(0, 'Which expression is a proper subset of (0+1)*?',
  ['(01)*', '(0+1)*', '0*+1*+ (01)*', '(0+1)*(0+1)*'], '(01)*',
  '(01)* generates only repetitions of the fixed block 01, so it is contained in the set of all binary strings. It is proper because, for example, 1 is not generated.');
mcq(0, 'Which expression is equivalent to (0+00)*?',
  ['0*', '(00)*', '0+', 'ε+00'], '0*',
  'The token 0 alone can be repeated any number of times, producing every zero-only string, including ε. No nonzero symbol can be produced.');
mcq(0, 'For any language L, what language is denoted by L*L*?',
  ['L*', 'L', 'L∅', '{ε}'], 'L*',
  'Concatenating two finite sequences of L strings yields another finite sequence, so L*L*⊆L*. Conversely, L*=L*{ε}⊆L*L*, since ε∈L*.');
mcq(0, 'Which string is not generated by 0*+0*10*?',
  ['000111', '000', '0100', '00100'], '000111',
  'The expression allows either only zeroes or exactly one 1 surrounded by zeroes. The string 000111 contains three ones and cannot be generated.');

// Topic 2: finite automata, state construction, conversion, and minimization.
mcq(1, 'A DFA over {0,1} accepts exactly strings ending in 1. What is the minimum number of states?',
  ['2', '1', '3', '4'], '2',
  'The machine must distinguish prefixes that currently end in 1 from those that do not. These two residual behaviors are different and a two-state DFA suffices.');
mcq(1, 'A complete DFA over {0,1} accepts strings containing substring 01. What is the minimum state count?',
  ['3', '2', '4', '5'], '3',
  'The states track: no useful 0 seen, a 0 that may begin 01, and substring 01 already found. Once found, the accepting state can loop on both symbols.');
mcq(1, 'What is the minimum number of states in a DFA that accepts binary strings with an even number of 1s?',
  ['2', '1', '3', '4'], '2',
  'Only the parity of the number of 1s matters. One state represents even parity and is accepting; the other represents odd parity, with 1 toggling between them.');
mcq(1, 'Over a unary alphabet {a}, what is the minimum DFA state count for lengths divisible by 5?',
  ['5', '4', '6', '10'], '5',
  'The automaton must remember the length modulo 5. All five remainders have different acceptance behavior under suitable additional a symbols, so five states are necessary and sufficient.');
mcq(1, 'A DFA must accept strings whose length is congruent to 2 modulo 4. What is the minimum number of states over any nonempty alphabet?',
  ['4', '2', '5', '8'], '4',
  'The machine cycles through the four possible length remainders. The accepting state is remainder 2; the other residues cannot be merged because future suffix lengths distinguish them.');
mcq(1, 'Consider a DFA with start state q0 and final state q1. On each symbol, it moves to q1 for input 1 and to q0 for input 0, regardless of its current state. What does it recognize?',
  ['Strings ending in 1', 'Strings containing at least one 1', 'Strings with an odd number of 1s', 'The string 1 only'], 'Strings ending in 1',
  'After every input symbol the state records that symbol: q1 for 1 and q0 for 0. Thus acceptance depends only on the last symbol.');
mcq(1, 'A two-state DFA has qE as start and only accepting state. Input 1 toggles qE↔qO, while input 0 leaves the state unchanged. Which language is accepted?',
  ['Strings with an even number of 1s', 'Strings with an even number of 0s', 'Strings ending in 0', 'All strings containing 1'], 'Strings with an even number of 1s',
  'Each 1 changes the parity state and each 0 preserves it. The machine ends in qE exactly when the number of 1s is even, including zero.');
mcq(1, 'A DFA accepts strings containing substring 11. How many states are required in a complete minimal DFA?',
  ['3', '4', '2', '8'], '3',
  'The machine distinguishes no pending 1, a last symbol 1 that may begin 11, and the accepting state where 11 has already occurred. These three residual behaviors are distinct.');
mcq(1, 'A complete DFA over {0,1} accepts strings whose third symbol from the right is 1. What is the minimum number of states?',
  ['8', '4', '3', '16'], '8',
  'The DFA must retain the last three bits so that the oldest of them is known at end of input. All 2^3 possible length-three suffixes are distinguishable, requiring eight states.');
mcq(1, 'A DFA has δ(q0,0)=q1, δ(q0,1)=q0, δ(q1,0)=q2, δ(q1,1)=q0, and q2 is the only accepting state. Starting at q0, which input is accepted?',
  ['00', '01', '10', '11'], '00',
  'On the first 0 the machine moves to q1; the second 0 moves it to q2, the accepting state. Each listed alternative ends in a nonaccepting state.');
mcq(1, 'For an NFA with state set Q of size n, what is the largest number of states in the DFA obtained by subset construction?',
  ['2^n', 'n^2', '2n', 'n!'], '2^n',
  'Each DFA state represents a subset of Q, and an n-element set has 2^n subsets. Some subsets may be unreachable, but none beyond this bound are needed.');
mcq(1, 'In subset construction, the start state of the equivalent DFA for an NFA without ε-transitions is:',
  ['The singleton set containing the NFA start state', 'The set of all NFA states', 'The set of NFA final states', 'The empty set'], 'The singleton set containing the NFA start state',
  'Before any input is read, the NFA is in its start state only. Therefore the initial subset is {q0}; ε-closure is added only when ε-transitions exist.');
mcq(1, 'An NFA has start state q0 and transitions δ(q0,a)={q1}, δ(q1,b)={q2}; q2 is final and there are no other transitions. Which string is accepted?',
  ['ab', 'aab', 'b', 'aba'], 'ab',
  'On a the NFA may remain in q0 or move to q1; the following b from q1 reaches final q2. No other listed string has a path consuming the entire input and ending final.');
mcq(1, 'For an NFA whose ε-transitions include q0→q1 and q1→q2, what is ε-closure(q0)?',
  ['{q0,q1,q2}', '{q1,q2}', '{q0}', '{q0,q2}'], '{q0,q1,q2}',
  'The ε-closure contains q0 itself and every state reachable using only ε-transitions. The chain reaches both q1 and q2.');
mcq(1, 'In the subset construction, δD({q0,q1},a) equals:',
  ['δN(q0,a)∪δN(q1,a), with ε-closure if needed', 'δN(q0,a)∩δN(q1,a)', 'A single arbitrarily chosen successor', 'The set {q0,q1} for every symbol'], 'δN(q0,a)∪δN(q1,a), with ε-closure if needed',
  'The DFA tracks every NFA state that could be active. After reading a, it unions all a-successors of states in the current subset and then closes under ε if the NFA has such moves.');
mcq(1, 'When is a subset-state S accepting in the DFA produced from an NFA?',
  ['When S contains at least one NFA accepting state', 'Only when every state in S is accepting', 'When S is nonempty', 'When S contains the NFA start state'], 'When S contains at least one NFA accepting state',
  'An NFA accepts if at least one computation path ends in a final state. The subset DFA must therefore accept exactly those subsets intersecting the NFA final-state set.');
mcq(1, 'A DFA with 12 states has 5 unreachable states. What is the state count after removing unreachable states, before any further minimization?',
  ['7', '5', '12', '17'], '7',
  'Unreachable states can never occur during a computation from the start state. Removing the five leaves seven reachable states.');
mcq(1, 'Two DFA states p and q are equivalent if:',
  ['Every suffix is accepted from p exactly when it is accepted from q', 'They have identical names', 'Both are accepting or both are nonaccepting', 'They have the same outgoing transition labels'], 'Every suffix is accepted from p exactly when it is accepted from q',
  'State equivalence is behavioral: no continuation distinguishes the states with respect to acceptance. Equal final/nonfinal status alone is insufficient.');
mcq(1, 'In DFA minimization, a final state and a nonfinal state can be merged only if:',
  ['Never; ε distinguishes them', 'Their outgoing transitions are identical', 'They have no incoming edges', 'The alphabet has one symbol'], 'Never; ε distinguishes them',
  'The empty suffix is accepted from a final state and rejected from a nonfinal state. Hence their right languages differ and they cannot be equivalent.');
mcq(1, 'A complete DFA over alphabet Σ has a missing transition from state q on symbol a. How is it completed without changing its language?',
  ['Add a nonfinal sink and direct the missing transition and all sink transitions to it', 'Delete q', 'Make q final', 'Redirect the transition to the start state'], 'Add a nonfinal sink and direct the missing transition and all sink transitions to it',
  'The sink represents a computation that can never recover to acceptance. Sending the missing transition there and looping on every symbol preserves the recognized language.');
mcq(1, 'A complete DFA has n states and another complete DFA has m states over the same alphabet. What is an upper bound on the states in the standard product DFA for their intersection?',
  ['nm', 'n+m', '2^(n+m)', 'max(n,m)'], 'nm',
  'A product state is an ordered pair consisting of one state from each machine. There are n·m such pairs, though some may be unreachable.');
mcq(1, 'In a product construction for L(A)∩L(B), which product states are accepting?',
  ['Pairs in which both component states are accepting', 'Pairs in which at least one component is accepting', 'Pairs in which neither component is accepting', 'All pairs reachable from the start'], 'Pairs in which both component states are accepting',
  'A string belongs to an intersection only if it is accepted by both automata. Therefore both coordinates of the ending product state must be final.');
mcq(1, 'For a product DFA recognizing L(A)∪L(B), what is the final-state condition?',
  ['At least one component state is accepting', 'Both component states are accepting', 'Neither component is accepting', 'The first component is accepting only'], 'At least one component state is accepting',
  'Union accepts a string if either machine accepts it. Thus a product state is final whenever at least one coordinate is final.');
mcq(1, 'A complete DFA for L has final set F. Which final set gives the complement language?',
  ['Q\\F', 'F', 'Q∩F', 'The set of states with self-loops'], 'Q\\F',
  'The complement machine retains the same complete transition graph and makes exactly the formerly nonfinal states accepting.');
mcq(1, 'Why is completeness needed before complementing a DFA by swapping final and nonfinal states?',
  ['A missing transition otherwise rejects implicitly and may not be complemented by a final-state swap alone', 'Completeness guarantees the DFA is minimal', 'Incomplete DFAs cannot recognize languages', 'A complete DFA has no accepting states'], 'A missing transition otherwise rejects implicitly and may not be complemented by a final-state swap alone',
  'If a transition is undefined, the original computation may reject without reaching a state. Swapping final states cannot turn that missing computation into acceptance; first add a rejecting sink.');
mcq(1, 'An NFA has no transition on input symbol 1 from state q. What successor set does it have on 1?',
  ['∅', '{q}', 'The set of all final states', 'An unspecified but nonempty set'], '∅',
  'An absent NFA transition means there is no computation path for that symbol from q. In set notation, its successor set is empty.');
mcq(1, 'An NFA accepts by final state and has an ε-path from its start state to a final state. Which additional string must it accept?',
  ['ε', 'Every one-symbol string', 'No string; ε moves consume input', 'Only the label on the path'], 'ε',
  'An ε-transition consumes no input. The path reaches a final state before reading any symbol, so the empty string is accepted.');
mcq(1, 'For a DFA transition function δ, which recursive definition of the extended transition δ* is correct?',
  ['δ*(q,wa)=δ(δ*(q,w),a)', 'δ*(q,wa)=δ(q,a)', 'δ*(q,ε)=δ(q,ε)', 'δ*(q,wa)=δ*(δ(q,w),a)'], 'δ*(q,wa)=δ(δ*(q,w),a)',
  'First process the prefix w to reach δ*(q,w), then process the final symbol a using the ordinary one-symbol transition δ. Also δ*(q,ε)=q.');
mcq(1, 'In DFA minimization, if two states are distinguished by suffix w, what does that mean?',
  ['Exactly one of the two states reaches a final state after w', 'Both states are unreachable', 'The states have different transition labels', 'w is accepted from both states'], 'Exactly one of the two states reaches a final state after w',
  'A distinguishing suffix separates their right languages: starting from one state it leads to acceptance, and starting from the other it does not.');
mcq(1, 'If two states of a DFA are equivalent, what can be said about their outgoing transitions on symbol a?',
  ['Their a-successor states are equivalent', 'Their a-successors must be the same state', 'Both successors must be final', 'Both successors must be nonfinal'], 'Their a-successor states are equivalent',
  'If the successors could be distinguished by some suffix, prefixing that suffix with a would distinguish the original states. Equality of successor identities is not required.');
mcq(1, 'A DFA has two distinct states p and q with identical right languages. What does minimization do to them?',
  ['Merges them into one equivalence class', 'Deletes both states', 'Makes both accepting', 'Adds a new start state between them'], 'Merges them into one equivalence class',
  'States with the same accepted continuations are equivalent and can be represented by a single state in the quotient DFA.');
mcq(1, 'An NFA has n states. What is the number of possible subsets that could appear as subset-construction states, including the empty set?',
  ['2^n', '2^n−1', 'n!', 'n^2'], '2^n',
  'The power set contains every subset, including ∅, and has cardinality 2^n. The empty subset acts as a dead state when reached.');
mcq(1, 'An NFA with 4 states is converted by subset construction. What is the maximum possible number of reachable DFA states?',
  ['16', '15', '8', '24'], '16',
  'There are 2^4=16 subsets of the four NFA states. A particular NFA may reach fewer, but 16 is the general maximum.');
mcq(1, 'A DFA has 9 states, of which 4 are reachable from the start. After minimization, how many states can the result have at most?',
  ['4', '5', '9', '13'], '4',
  'Minimization first discards unreachable states. It can merge equivalent reachable states but cannot increase their count, so at most four remain.');
mcq(1, 'For a complete DFA with one state q and alphabet {a,b}, what must its transitions be?',
  ['δ(q,a)=q and δ(q,b)=q', 'At least one transition must be undefined', 'The machine must have a second state', 'Only a may have a transition'], 'δ(q,a)=q and δ(q,b)=q',
  'Completeness requires a transition for each state-symbol pair. With only q available, both symbols must loop to q.');
mcq(1, 'A one-state complete DFA recognizes which languages over a fixed alphabet?',
  ['Either Σ* or ∅', 'Only {ε}', 'Only the empty language', 'Every finite language'], 'Either Σ* or ∅',
  'The sole state is either accepting, in which case every input ends there and Σ* is accepted, or nonaccepting, in which case no input is accepted.');
mcq(1, 'An NFA transition on a symbol leads from one state to two states. Does this make the automaton more expressive than a DFA?',
  ['No; every NFA has an equivalent DFA', 'Yes; it can recognize nonregular languages', 'Yes, but only over unary alphabets', 'No; such transitions are not allowed'], 'No; every NFA has an equivalent DFA',
  'Nondeterminism can be eliminated by tracking the set of possible states. This may increase the state count exponentially, but it does not increase language-recognition power.');
mcq(1, 'How can a DFA for the reversal of a language recognized by an NFA be constructed?',
  ['Reverse all transitions, make the old final states initial, and the old start state final (using a new start if needed)', 'Swap final and nonfinal states only', 'Reverse each transition label', 'Delete all transitions entering a final state'], 'Reverse all transitions, make the old final states initial, and the old start state final (using a new start if needed)',
  'Reversing every accepting path reverses the recognized string. Multiple old final states are handled by a new start state with ε-transitions to them.','CHALLENGING');
mcq(1, 'A DFA A has L(A)=Σ*. What does complementing its final states produce?',
  ['∅', 'Σ*', '{ε}', 'Σ'], '∅',
  'Every string was accepted by A. After final states are swapped in a complete DFA, every string is rejected, giving the empty language.');
mcq(1, 'An NFA has states {p,q,r}, start p, final r, and transitions δ(p,0)={p,q}, δ(p,1)={p}, δ(q,1)={r}. What subset follows from {p} on input 0?',
  ['{p,q}', '{p}', '{q,r}', '{p,q,r}'], '{p,q}',
  'The 0-successors of p are p and q. Subset construction takes their union, giving {p,q}; no ε-transitions are specified.');
mcq(1, 'For the same NFA, what subset follows from {p,q} on input 1?',
  ['{p,r}', '{p}', '{q,r}', '{p,q,r}'], '{p,r}',
  'On 1, p reaches p and q reaches r. Their union is {p,r}, which is accepting because it contains final state r.');
mcq(1, 'Using the NFA above, is 01 accepted?',
  ['Yes, because p can move to q on 0 and then to r on 1', 'No, because the first move is nondeterministic', 'No, because r is not the start state', 'Yes, but only if every path reaches r'], 'Yes, because p can move to q on 0 and then to r on 1',
  'An NFA accepts when at least one path consumes the full input and ends in a final state. The path p→q on 0 followed by q→r on 1 is accepting.');
mcq(1, 'An NFA accepts by final state. If one complete path on input w ends in a final state and another ends in a nonfinal state, what is the NFA result?',
  ['It accepts w', 'It rejects w', 'The result is undefined', 'It accepts only if both paths are final'], 'It accepts w',
  'Nondeterministic acceptance is existential: one accepting computation suffices. Nonaccepting alternative paths do not invalidate it.');
mcq(1, 'A DFA for strings ending in 00 has states representing suffixes ε, 0, and 00. What happens after reading 1 from the state representing suffix 00?',
  ['It moves to the state representing ε', 'It remains in state 00', 'It moves to state 0', 'It enters a rejecting sink'], 'It moves to the state representing ε',
  'After appending 1, the current string ends in 1 and has no nonempty suffix matching a prefix of 00. The relevant remembered suffix is therefore ε.');
mcq(1, 'For a DFA that accepts strings ending in 00, what is the transition from the state “last symbol was 0 but suffix 00 not yet formed” on input 0?',
  ['To the accepting state for suffix 00', 'To the initial suffix state', 'To a dead state', 'To itself'], 'To the accepting state for suffix 00',
  'The newly read 0 combines with the previously remembered 0 to form the required suffix 00.');
mcq(1, 'Suppose a DFA has reachable states p and q with different final status. Which statement follows?',
  ['They are distinguishable by ε and cannot be merged', 'They can always be merged if their transitions match', 'They are equivalent if both are reachable', 'They must have different outgoing degrees'], 'They are distinguishable by ε and cannot be merged',
  'The empty continuation preserves the current state. It is accepted from the final state and rejected from the nonfinal state, so it distinguishes p and q.');
mcq(1, 'A minimal DFA has two states p and q. What property must hold for every distinct pair of states?',
  ['Some suffix distinguishes them', 'They must have different final status', 'One must be unreachable', 'They must transition to different states on every symbol'], 'Some suffix distinguishes them',
  'If no suffix distinguished a pair, the states would have identical right languages and could be merged. Minimality therefore requires pairwise distinguishability.');
mcq(1, 'The transition graph of a DFA is reversed and initial/final states are exchanged. What issue arises if the original DFA had multiple final states?',
  ['The reversed machine has multiple initial states, handled with a new start and ε-transitions', 'The reversed machine necessarily becomes deterministic', 'The language is unchanged', 'No issue; a DFA can have multiple initial states'], 'The reversed machine has multiple initial states, handled with a new start and ε-transitions',
  'Every old final state is a start state of a reversed accepting path. A standard NFA adds one new start with ε-transitions to all of them.');
mcq(1, 'A complete DFA has m states. What is the upper bound on the number of states in the standard product DFA for the symmetric difference of two such m-state DFAs?',
  ['m^2', '2m', '2^m', 'm!'], 'm^2',
  'The product state space consists of ordered pairs, one state from each m-state component, so it has m·m=m² states at most.');
mcq(1, 'In a product automaton, the final condition for symmetric difference is:',
  ['Exactly one component state is final', 'Both component states are final', 'Neither component state is final', 'The first component is final'], 'Exactly one component state is final',
  'Symmetric difference contains strings accepted by one of the two languages but not both. Therefore precisely one coordinate must be accepting.');
mcq(1, 'A complete DFA recognizes L. Which DFA property ensures swapping final and nonfinal states recognizes the complement?',
  ['Every input string has exactly one computation ending in a state', 'Every state is accepting', 'The DFA is minimal', 'The alphabet is binary'], 'Every input string has exactly one computation ending in a state',
  'Completeness and determinism ensure every string ends in exactly one state. Flipping that state’s acceptance status reverses the decision for every string.');
mcq(1, 'A DFA has 6 states and its alphabet has 3 symbols. How many entries are in its complete transition table?',
  ['18', '9', '6', '216'], '18',
  'A complete transition table has one entry for every state-symbol pair. There are 6×3=18 such pairs.');
mcq(1, 'A DFA’s transition function maps a state-symbol pair to:',
  ['Exactly one state', 'A set of states', 'A string of states', 'A final-state flag only'], 'Exactly one state',
  'Determinism means that for each state and input symbol there is one defined next state. An NFA instead maps to a set of possible next states.');
mcq(1, 'Which statement about DFA and NFA language recognition is correct?',
  ['They recognize exactly the regular languages', 'NFAs recognize all context-free languages', 'DFAs are strictly more powerful than NFAs', 'NFAs cannot recognize finite languages'], 'They recognize exactly the regular languages',
  'Every DFA is an NFA, and subset construction converts every NFA to an equivalent DFA. Thus both models recognize precisely the regular languages.');
mcq(1, 'A DFA has an accepting state reachable from the start. What can be concluded about its language?',
  ['It is nonempty', 'It contains ε', 'It is infinite', 'It is Σ*'], 'It is nonempty',
  'A path from the start to an accepting state is labeled by some finite string, which the DFA accepts. The path may be nonempty, and there may be only finitely many accepted strings.');
mcq(1, 'How can DFA language emptiness be decided?',
  ['Check whether any accepting state is reachable from the start', 'Check whether every state has a self-loop', 'Count all strings in the language', 'Minimize and see whether there are two states'], 'Check whether any accepting state is reachable from the start',
  'A DFA accepts some string exactly when an accepting state is reachable by a path from the start. Graph reachability decides this in finite time.');
mcq(1, 'An NFA has a reachable final state, but every path to it requires an ε-transition and no input symbols. Which string is accepted?',
  ['ε', 'No string', 'Every string', 'The ε-transition label is not an input string'], 'ε',
  'ε-transitions consume no symbols, so the path is a complete accepting computation on the empty input.');
mcq(1, 'A DFA with one accepting state and one rejecting sink loops in each state on every symbol. If the start is the accepting state, what language does it recognize?',
  ['Σ*', '∅', '{ε}', 'Only strings of length one'], 'Σ*',
  'Every input keeps the machine in the accepting start state because all transitions loop there. The sink is unreachable, so all strings are accepted.');
mcq(1, 'What is the minimum number of states in a DFA over {0,1} that accepts strings ending in 01?',
  ['3', '2', '4', '5'], '3',
  'The machine distinguishes no useful suffix, a suffix 0 that may begin 01, and a completed suffix 01. These three residual behaviors are pairwise distinguishable.');
mcq(1, 'What is the minimum number of states in a complete DFA that accepts strings containing at least two a symbols?',
  ['3', '2', '4', '5'], '3',
  'The states record zero a symbols, exactly one a, or at least two a symbols. These cases have distinct future acceptance behavior.');
mcq(1, 'A DFA over {a,b} accepts strings with an odd number of a symbols. What transition behavior is sufficient?',
  ['a toggles between two parity states and b leaves the state unchanged', 'Both symbols toggle between two states', 'a loops and b toggles', 'Every transition goes to a final state'], 'a toggles between two parity states and b leaves the state unchanged',
  'Only parity of a-count matters. Reading a flips parity, while b does not affect the count; the odd state is accepting.');
mcq(1, 'A complete DFA tracks the length modulo 6. How many states are needed in the direct remainder construction?',
  ['6', '3', '7', '12'], '6',
  'One state for each residue 0 through 5 suffices; every input symbol advances the residue by one modulo 6.');
mcq(1, 'Which DFA construction recognizes L1∩L2 when given complete DFAs A1 and A2?',
  ['Product states, accepting only pairs whose two components are final', 'Union of the state sets, accepting either final set', 'Reverse A1 and keep A2 unchanged', 'Use only states final in both inputs'], 'Product states, accepting only pairs whose two components are final',
  'The product simulates both machines on the same string. Acceptance requires that both component computations finish in final states.');
mcq(1, 'A product DFA for L(A)−L(B) should accept a pair (p,q) exactly when:',
  ['p is final in A1 and q is nonfinal in A2', 'p and q are both final', 'p is nonfinal and q is final', 'p or q is final'], 'p is final in A1 and q is nonfinal in A2',
  'Set difference contains strings accepted by A1 but rejected by A2. The product acceptance condition therefore combines finality in the first component with nonfinality in the second.');
mcq(1, 'A complete DFA A has 5 states and B has 7 states. Which is the tightest general upper bound for a direct product recognizing L(A)∩L(B)?',
  ['35', '12', '128', '25'], '35',
  'The Cartesian product has 5×7=35 ordered pairs. Reachability or equivalence may reduce the actual size, but 35 is the direct construction bound.');
mcq(1, 'An NFA has four states and subset construction reaches only five subsets from the start. How many states are in the resulting reachable DFA?',
  ['5', '16', '4', '20'], '5',
  'The construction may have up to 2^4=16 subsets, but only reachable subsets are retained in the reachable DFA. The problem states that exactly five are reached.');
mcq(1, 'An NFA has state set {p,q,r}, start p, and ε-transitions p→q and q→r. What is ε-closure({q})?',
  ['{q,r}', '{p,q,r}', '{q}', '{p,r}'], '{q,r}',
  'The closure contains q and states reachable from q using only ε-moves. From q the machine reaches r, but there is no ε-path backward to p.');
mcq(1, 'For an NFA with ε-transitions, what is the initial subset used in subset construction?',
  ['ε-closure of the NFA start state', 'The set of all states', 'The final-state set', 'The empty set'], 'ε-closure of the NFA start state',
  'Before consuming input, the NFA may follow any number of ε-transitions from its start. The DFA initial state must include all such reachable states.');
mcq(1, 'In a subset-construction DFA, if the current subset is ∅, what is its transition on every input symbol?',
  ['It remains ∅', 'It becomes the NFA start state', 'It becomes the set of final states', 'It is undefined'], 'It remains ∅',
  'No NFA state is active, so there are no successors on any symbol. The empty subset transitions to itself and behaves as a rejecting sink.');
mcq(1, 'Two states p and q of a DFA have the same final status, but δ(p,0) and δ(q,0) are distinguishable. What follows?',
  ['p and q are distinguishable by a suffix beginning with 0', 'p and q are equivalent', 'p and q must be unreachable', 'They can be merged because final status matches'], 'p and q are distinguishable by a suffix beginning with 0',
  'A suffix z distinguishing the 0-successors yields the suffix 0z distinguishing p and q. Equal current final status is not enough for equivalence.');
mcq(1, 'After the initial partition into final and nonfinal states in table-filling minimization, what is the next test for a pair p,q?',
  ['Whether some symbol sends them to an already distinguishable pair', 'Whether p and q have the same names', 'Whether either state is unreachable', 'Whether they have equal numbers of incoming edges'], 'Whether some symbol sends them to an already distinguishable pair',
  'If a symbol leads to states already known to differ, that symbol followed by a distinguishing suffix separates p and q. Repeating this test refines the partition.');
mcq(1, 'A DFA is minimized after removing unreachable states. Can its state count increase?',
  ['No; minimization only removes or merges states', 'Yes, every merge creates two states', 'Yes, one sink is always added', 'Only if the alphabet has more than two symbols'], 'No; minimization only removes or merges states',
  'The quotient by equivalent states has no more states than the reachable machine. A sink is added only if needed to complete an incomplete transition graph, not as a minimization step.');
mcq(1, 'Which transition function type is allowed in a DFA?',
  ['δ: Q×Σ→Q', 'δ: Q×Σ→2^Q only', 'δ: Q→Σ', 'δ: Σ→Q×Q'], 'δ: Q×Σ→Q',
  'A DFA assigns exactly one next state for each state and input symbol. The power-set codomain describes an NFA transition function.');
mcq(1, 'A DFA state q is reachable if:',
  ['Some string takes the start state to q', 'q has an outgoing transition', 'q is final', 'Every string takes the start state to q'], 'Some string takes the start state to q',
  'Reachability is defined from the start by a finite input path. It is independent of whether q is accepting or has outgoing transitions.');
mcq(1, 'A DFA has a reachable nonfinal state from which no final state is reachable. What is true about all prefixes reaching that state?',
  ['No extension of such a prefix is accepted', 'The prefix itself must be accepted', 'Every extension is accepted', 'The language is necessarily infinite'], 'No extension of such a prefix is accepted',
  'From that state no accepting state can be reached, so appending any suffix cannot lead to acceptance. Such a state may be merged with a dead state if its future behavior matches.');
mcq(1, 'A DFA accepts the language of strings containing at least one 1. What is the minimum state count?',
  ['2', '1', '3', '4'], '2',
  'One state records that no 1 has appeared and is nonfinal; the other records that a 1 has appeared and is final. The latter loops on both symbols.');
mcq(1, 'A complete DFA over {0,1} accepts strings whose numeric value is divisible by 2, with leading zeroes allowed and ε excluded. Which design is sufficient?',
  ['A start state plus even- and odd-remainder states', 'Only two remainder states with remainder 0 as the start', 'Three parity states', 'A single accepting state'], 'A start state plus even- and odd-remainder states',
  'After at least one bit, divisibility by 2 depends on the final bit, giving even and odd states. A distinct nonfinal start state prevents ε from being mistaken for the representation of zero.');
mcq(1, 'A DFA over {a,b} tracks #a modulo 2 and #b modulo 3. How many states are in the direct product construction?',
  ['6', '5', '2', '8'], '6',
  'The first counter has two residues and the second has three. Their product has 2×3=6 state pairs.');
mcq(1, 'A DFA tracks whether the number of a symbols is even and whether the number of b symbols is even. How many product states are sufficient?',
  ['4', '2', '3', '8'], '4',
  'Each of the two independent parities has two values. The state is their ordered pair, so four combinations suffice.');
mcq(1, 'A DFA accepts when the number of 0s is even and the input ends in 1. What is the size of the direct product construction?',
  ['4', '3', '2', '6'], '4',
  'Track the parity of zeroes in two states and the last-symbol condition in two states. The direct product therefore has four pairs.');
mcq(1, 'A language over {a,b} requires #a−#b ≡ 0 (mod 5). Which finite-state information is sufficient?',
  ['The difference #a−#b modulo 5', 'The exact values of #a and #b', 'Only the last symbol', 'The total length modulo 2'], 'The difference #a−#b modulo 5',
  'Each a increments the residue and each b decrements it modulo 5. The exact counts are unnecessary; the current residue completely determines future acceptance.');
mcq(1, 'A DFA recognizes strings with an even number of a symbols and an even number of b symbols. Which state invariant is useful?',
  ['The ordered pair of parities (a-count mod 2, b-count mod 2)', 'The last two symbols', 'The total number of symbols exactly', 'Whether an a has ever occurred'], 'The ordered pair of parities (a-count mod 2, b-count mod 2)',
  'Appending a toggles only the first component and appending b toggles only the second. The accepting state is (even,even).');
mcq(1, 'A minimal DFA has 8 states for a language over a binary alphabet. What does this imply about the language?',
  ['Its Myhill–Nerode equivalence has exactly 8 classes', 'The language contains exactly 8 strings', 'Every string has length at most 8', 'The DFA has exactly 8 accepting states'], 'Its Myhill–Nerode equivalence has exactly 8 classes',
  'The number of states in a minimal DFA equals the number of equivalence classes of indistinguishable prefixes, not the number of strings or accepting states.');
mcq(1, 'For L={w∈{0,1}*: the third symbol from the right is 1}, why can distinct length-3 suffixes require distinct DFA states?',
  ['A suitable continuation can make one suffix accepted and the other rejected', 'All suffixes have the same length', 'Every suffix is accepting', 'A DFA cannot remember suffixes'], 'A suitable continuation can make one suffix accepted and the other rejected',
  'Two different three-bit histories differ at some position. By appending enough symbols, that differing bit can be shifted into the third-from-right position, distinguishing the histories.','CHALLENGING');
mcq(1, 'Consider prefixes 0 and 1 for the language of binary strings ending in 0. Which suffix distinguishes these prefixes?',
  ['ε', '00', '01', '10'], 'ε',
  'After prefix 0 the current string is accepted, while after prefix 1 it is rejected. The empty suffix already distinguishes the two prefixes.');
mcq(1, 'For the language of strings ending in 01, which pair of prefixes is distinguished by suffix 1?',
  ['ε and 0', '01 and 010', '10 and 101', '00 and 100'], 'ε and 0',
  'Appending 1 to ε gives 1, which does not end in 01; appending 1 to 0 gives 01, which does. Hence suffix 1 distinguishes these prefixes.');
mcq(1, 'A DFA state records that the input seen so far ends in suffix 10. What should happen on the next input 1 when tracking the pattern 101?',
  ['Move to the state for suffix 101 already found', 'Move to the start state', 'Remain in suffix 10', 'Move to suffix 0'], 'Move to the state for suffix 101 already found',
  'The new symbol completes the target substring 101. A DFA for substring detection can enter an accepting sink that records it has been seen.');
mcq(1, 'A DFA for substring 101 tracks the longest suffix of the input that is also a prefix of 101. After reading 10, which state is represented?',
  ['The state for matched prefix 10', 'The accepting state', 'The state for matched prefix 1', 'The start state'], 'The state for matched prefix 10',
  'The last two symbols 10 form the longest prefix of 101 that is also a suffix of the input, so the machine records a partial match of length two.');
mcq(1, 'A DFA for strings ending in 01 is in its “last symbol is 0” state. On reading 0, what should it remember?',
  ['The last symbol is still 0', 'The string now ends in 01', 'It must accept', 'No suffix of the pattern is present'], 'The last symbol is still 0',
  'Appending another 0 leaves the input ending in 0, which can still begin the target suffix 01. It does not yet complete 01.');
mcq(1, 'A DFA for strings ending in 01 is in its accepting state and reads another 1. Which state information is correct?',
  ['The current suffix is 1, so the machine is in the “last symbol 1” state', 'It stays accepting because 01 occurred earlier', 'It moves to the empty-language sink', 'It returns to the state for suffix 0'], 'The current suffix is 1, so the machine is in the “last symbol 1” state',
  'The language requires the string to end in 01, not merely contain it. After appending 1 the ending is 11; the suffix 1 may begin a future match.');
mcq(1, 'A DFA accepts strings in which every occurrence of 0 is followed immediately by 1. Which state must distinguish “just saw 0” from the safe state?',
  ['A state that requires the next symbol to be 1', 'An accepting sink', 'A state that requires another 0', 'No additional state is needed'], 'A state that requires the next symbol to be 1',
  'After reading 0, the property is not yet violated but the next symbol is constrained. A following 1 returns to a safe state; a following 0 violates the condition.');
mcq(1, 'For the condition “every 0 is immediately followed by 1,” what happens if the input ends while the DFA is in the just-saw-0 state?',
  ['Reject, because the final 0 has no following 1', 'Accept, because the next symbol is unconstrained', 'Accept only if the string is nonempty', 'The DFA cannot decide'], 'Reject, because the final 0 has no following 1',
  'The required successor 1 is absent at end of input. The pending state must therefore be nonfinal; a dead state handles a violation earlier in the input.');
mcq(1, 'A DFA for binary strings with no adjacent 1s reads the prefix 101. What information should its state retain?',
  ['The last symbol was 1, but no violation has occurred', 'A violation has occurred', 'The prefix has an even number of 1s', 'The string must end in 0'], 'The last symbol was 1, but no violation has occurred',
  'The prefix 101 contains no 11, and its last symbol is 1. A following 1 would violate the rule, so the automaton must retain that last-symbol fact.');
mcq(1, 'For strings with no adjacent 1s, after the prefix 11 has been read, what state behavior is appropriate?',
  ['A rejecting sink', 'An accepting state that loops on 0', 'The start state', 'A state waiting for 0 before accepting'], 'A rejecting sink',
  'The forbidden substring has already occurred and cannot be undone by later input. The automaton must remain rejecting for every continuation.');
mcq(1, 'A complete DFA for a language has a rejecting sink. Which property defines that sink?',
  ['It is nonfinal and every symbol loops to it', 'It is final and every symbol loops to it', 'It has no outgoing transitions', 'It is the only reachable state'], 'It is nonfinal and every symbol loops to it',
  'Once computation enters the sink, no continuation can lead to acceptance. Completeness is maintained by looping on every alphabet symbol.');
mcq(1, 'A DFA transition table has states q0,q1,q2 and alphabet {a,b}. How many transition entries must be specified for completeness?',
  ['6', '3', '5', '9'], '6',
  'Completeness requires an entry for each of the three states under each of the two symbols: 3×2=6 transitions.');
mcq(1, 'A DFA tracks the remainder modulo 3 of a binary number read left to right using r′=(2r+b) mod 3. Starting at remainder 0, what state follows input 110?',
  ['Remainder 0', 'Remainder 1', 'Remainder 2', 'No state; leading 1 is invalid'], 'Remainder 0',
  'The input 110 represents decimal 6. Since 6 mod 3=0, the transition recurrence returns to remainder state 0.');
mcq(1, 'Using the same binary-remainder DFA, where does state r=1 move on input bit 0?',
  ['r=2', 'r=0', 'r=1', 'A sink state'], 'r=2',
  'The new remainder is (2·1+0) mod 3=2. The state update follows the binary positional-value recurrence.');
mcq(1, 'A DFA over {a,b} accepts exactly the string ab and rejects all other strings. What is the minimum state count in a complete DFA?',
  ['4', '3', '2', '5'], '4',
  'The machine needs states for the start, after a, after the complete accepted string ab, and a dead state for any mismatch or extra symbol. These behaviors are distinguishable.');
mcq(1, 'Over unary alphabet {a}, what is the minimum complete DFA state count for the finite language {ε,a}?',
  ['3', '2', '1', '4'], '3',
  'The start accepts ε, the next state accepts a, and a further a must reach a rejecting sink. These three residual languages differ.');
mcq(1, 'For a nonempty alphabet, what is the minimum complete DFA size for strings of length at most 2?',
  ['4', '3', '2', '5'], '4',
  'The machine distinguishes lengths 0, 1, and 2, all accepting, plus length at least 3, which is rejecting and remains so. Appending symbols separates each length class.');
mcq(1, 'A complete DFA over {a,b} accepts strings whose first two symbols are ab, regardless of the suffix. How many states are sufficient in a minimal construction?',
  ['4', '3', '2', '5'], '4',
  'Track the start, a matched first a, the accepting state after ab, and a dead state for a first-symbol mismatch or a wrong second symbol.');
mcq(1, 'A DFA recognizes strings containing both a and b. How many states are needed in the direct “symbols seen” construction?',
  ['4', '3', '2', '5'], '4',
  'The four histories are neither symbol seen, only a seen, only b seen, and both seen. The last is accepting and loops on both symbols.');
mcq(1, 'A DFA over {a,b} accepts strings containing substring ab. What is its minimum state count?',
  ['3', '2', '4', '5'], '3',
  'The states represent no pending a, a just-seen a that may start ab, and an accepting state after ab is found. These behaviors cannot be merged.');
mcq(1, 'For a DFA recognizing strings containing substring ab, which transition is correct from the “just saw a” state on symbol a?',
  ['Remain in the “just saw a” state', 'Enter the accepting state', 'Return to the state with no pending a', 'Enter a rejecting sink'], 'Remain in the “just saw a” state',
  'The new a can itself be the first symbol of a future ab. No target substring is completed, so the machine continues to remember a pending a.');
mcq(1, 'For strings containing substring ab, which transition is correct from the “just saw a” state on symbol b?',
  ['Enter the accepting state', 'Remain in the start state', 'Enter a dead state', 'Return to the “just saw a” state'], 'Enter the accepting state',
  'The sequence a followed by b completes the required substring. Once found, all continuations remain accepted.');
mcq(1, 'A language requires both that the input end in a and that it contain an even number of b symbols. How many states are in the direct product of the two basic DFAs?',
  ['4', '3', '2', '6'], '4',
  'The ending-symbol DFA has two states and the b-parity DFA has two states. Their direct product contains four pairs.');
mcq(1, 'A DFA state is accepting exactly when the number of a symbols seen is divisible by 3. On input a, what is the transition from residue state 2?',
  ['To residue 0', 'To residue 1', 'Remain in residue 2', 'To a sink'], 'To residue 0',
  'Reading another a increments the count: (2+1) mod 3=0. The residue-zero state is accepting.');
mcq(1, 'A DFA over {a,b} tracks the number of a symbols modulo 3. What happens to its state on input b?',
  ['It stays in the same residue state', 'It advances one residue', 'It returns to the start state', 'It enters a sink'], 'It stays in the same residue state',
  'The symbol b does not change the count of a symbols, so the modulo-3 residue is unchanged.');
mcq(1, 'A DFA for strings with a number of 1s congruent to 2 modulo 4 is currently in residue state 2. What is true before reading another symbol?',
  ['The state is accepting', 'The state is rejecting', 'The machine has not read input', 'The input must end in 1'], 'The state is accepting',
  'The acceptance condition is precisely residue 2 modulo 4. The symbol history and final input symbol do not matter beyond the stored residue.');
mcq(1, 'A DFA tracks length modulo 3, with residue 0 as the only final state. Which input lengths are accepted?',
  ['Multiples of 3, including zero', 'Lengths congruent to 1 modulo 3', 'Positive lengths only', 'All odd lengths'], 'Multiples of 3, including zero',
  'The start state records residue 0 and is accepting, so ε is included along with lengths 3,6,9,… .');
mcq(1, 'Suppose a DFA has a transition path from the start to a final state labeled w. What conclusion follows?',
  ['w belongs to the language', 'Every prefix of w belongs to the language', 'The language is infinite', 'The DFA is minimal'], 'w belongs to the language',
  'The deterministic computation on w ends in the reachable final state, which is exactly the acceptance condition. Nothing here implies infinitely many accepted strings or minimality.');
mcq(1, 'A DFA accepts one string w and no other strings. If |w|=k over a nonempty alphabet, what is an upper bound on a straightforward complete DFA construction?',
  ['k+2 states', 'k states', '2^k states', '2k states'], 'k+2 states',
  'Use a start state, one state after each of the k matching prefixes, and a dead state for any mismatch or extra symbol. This gives k+2 states.');
mcq(1, 'An NFA has two initial states in an equivalent-NFA convention. How can it be converted to the standard single-initial-state form?',
  ['Add a new start state with ε-transitions to both old initial states', 'Choose either old initial state and discard the other', 'Make all states initial', 'Reverse all transitions'], 'Add a new start state with ε-transitions to both old initial states',
  'The new start nondeterministically enters either old initial state without consuming input, preserving all original accepting computations.');
mcq(1, 'When converting a DFA to an NFA, how many possible next states does each state-symbol pair have?',
  ['Exactly one', 'Zero or more arbitrarily', 'At least two', 'One final and one nonfinal'], 'Exactly one',
  'A DFA is a special case of an NFA: every transition set contains exactly the one state selected by the deterministic transition function.');

// Topic 3: regular-language properties, decision procedures, and pumping lemma.
mcq(2, 'If L1 and L2 are regular, which construction proves that L1∪L2 is regular?',
  ['A product DFA accepting when either component is final', 'A PDA that pushes one symbol per input', 'A Turing machine with an unbounded tape', 'A grammar requiring equal numbers of symbols'], 'A product DFA accepting when either component is final',
  'The product automaton simulates both finite automata in parallel. Marking a pair final when at least one coordinate is final recognizes the union.');
mcq(2, 'Regular languages are closed under intersection because:',
  ['A product DFA can require both component states to be final', 'Every intersection is finite', 'A regex can always be obtained by concatenating the expressions', 'Intersection removes nondeterminism'], 'A product DFA can require both component states to be final',
  'The product machine tracks both component states on the same input and accepts exactly when both machines accept.');
mcq(2, 'If L is regular, what is needed to construct a DFA for its complement by swapping final states?',
  ['A complete DFA for L', 'A minimal NFA for L', 'A context-free grammar for L', 'A DFA with exactly one final state'], 'A complete DFA for L',
  'Completeness ensures every string ends in a state whose acceptance can be flipped. An incomplete DFA needs a rejecting sink added first.');
mcq(2, 'If L1 and L2 are regular, why is L1−L2 regular?',
  ['L1−L2=L1∩complement(L2), and regular languages are closed under complement and intersection', 'Difference is always finite', 'A PDA recognizes every difference', 'Difference equals concatenation'], 'L1−L2=L1∩complement(L2), and regular languages are closed under complement and intersection',
  'A string belongs to the difference exactly when it belongs to L1 and not L2. Closure under complement followed by intersection proves regularity.');
mcq(2, 'Which operation on regular languages is implemented directly by concatenating their regular expressions?',
  ['Concatenation', 'Intersection', 'Complement', 'Difference'], 'Concatenation',
  'If R and S denote L1 and L2, then RS denotes all strings xy with x∈L1 and y∈L2, which is language concatenation.');
mcq(2, 'If L is regular, why is L* regular?',
  ['A finite automaton can be augmented with ε-transitions to repeat accepting computations', 'Kleene star makes every language finite', 'The complement of L is regular', 'A DFA can have infinitely many states'], 'A finite automaton can be augmented with ε-transitions to repeat accepting computations',
  'An NFA can restart an accepting run after each accepted word and may accept ε via a zero-repetition path. NFAs recognize regular languages.');
mcq(2, 'If L is regular, is its reversal L^R regular?',
  ['Yes; reverse transitions and exchange initial/final roles using an NFA construction', 'No; reversal requires a stack', 'Only if L is finite', 'Only if the DFA is minimal'], 'Yes; reverse transitions and exchange initial/final roles using an NFA construction',
  'Reverse every transition and use the old final states as initial states (with a new ε-start if needed), while making the old start final. The resulting NFA recognizes reversed strings.');
mcq(2, 'For a homomorphism h on symbols, if L is regular, what is true of h(L)?',
  ['h(L) is regular', 'h(L) must be context-free but not regular', 'h(L) is finite', 'Regularity is preserved only if h is one-to-one'], 'h(L) is regular',
  'Replace each transition label a by the finite string h(a), using intermediate states for multi-symbol labels and ε-moves for erased symbols. This yields a finite automaton.');
mcq(2, 'If L is regular and h is a homomorphism that erases some symbols, must h(L) remain regular?',
  ['Yes', 'No, erasing a symbol can create a nonregular language', 'Only if L is finite', 'Only if no accepting state is reachable'], 'Yes',
  'Homomorphic images of regular languages remain regular even when a symbol maps to ε; the corresponding automaton transition becomes an ε-transition.');
mcq(2, 'If L is regular and h is a homomorphism, what can be said about h^−1(L)?',
  ['It is regular', 'It is necessarily finite', 'It is nonregular when h is not injective', 'It is always equal to L'], 'It is regular',
  'An automaton for L can simulate the image h(w) while reading w, replacing each input symbol by its fixed image string. The inverse image is therefore regular.');
mcq(2, 'Which statement about finite languages over a finite alphabet is correct?',
  ['Every finite language is regular', 'Only singleton languages are regular', 'A finite language is regular only if it contains ε', 'Finite languages are context-free but not regular'], 'Every finite language is regular',
  'A finite automaton can recognize each fixed word with a path and combine finitely many such paths using a finite union construction.');
mcq(2, 'Which statement about cofinite languages over a finite alphabet is correct?',
  ['Every cofinite language is regular', 'A cofinite language is never regular', 'It is regular only when its complement is empty', 'It must be finite'], 'Every cofinite language is regular',
  'A cofinite language has a finite complement. Finite languages are regular, and regular languages are closed under complement.');
mcq(2, 'How can emptiness of a DFA language be decided?',
  ['Perform graph reachability from the start and check whether a final state is reachable', 'Enumerate all strings in lexicographic order', 'Check whether every state is final', 'Minimize and check whether the start has a self-loop'], 'Perform graph reachability from the start and check whether a final state is reachable',
  'A DFA accepts some string exactly if its transition graph has a path from the start to an accepting state. Finite graph search decides this.');
mcq(2, 'How can equivalence of two DFAs A and B be decided?',
  ['Test emptiness of their symmetric-difference language', 'Compare their state counts', 'Check whether their final states have the same names', 'Compare only transitions from the start'], 'Test emptiness of their symmetric-difference language',
  'The machines are equivalent exactly when no string is accepted by one and rejected by the other. A product DFA recognizes the symmetric difference, whose emptiness is decidable.');
mcq(2, 'How can inclusion L(A)⊆L(B) of two regular languages be decided?',
  ['Test whether L(A)∩complement(L(B)) is empty', 'Compare the number of final states', 'Check whether A has fewer states than B', 'Test whether L(A)∩L(B) is empty'], 'Test whether L(A)∩complement(L(B)) is empty',
  'A counterexample to inclusion is a string accepted by A and rejected by B. The intersection with B’s complement captures exactly those counterexamples.');
mcq(2, 'How can universality of a DFA language over Σ be decided?',
  ['Check emptiness of its complement', 'Check whether the start state is final', 'Check whether every state is reachable', 'Check whether the DFA has one state'], 'Check emptiness of its complement',
  'The language equals Σ* exactly when its complement contains no string. Complementing a complete DFA and testing emptiness decides universality.');
mcq(2, 'A DFA has no reachable final state. What follows?',
  ['Its language is empty', 'Its language is Σ*', 'Its language contains ε', 'Its language is infinite'], 'Its language is empty',
  'Acceptance requires reaching a final state from the start. If none is reachable, no input can lead to acceptance.');
mcq(2, 'Which property of regular languages lets a DFA decide whether two regular expressions denote the same language?',
  ['Equivalence is decidable by converting each expression to an automaton and testing symmetric difference for emptiness', 'Regular expressions can only denote finite languages', 'Every pair of expressions has identical syntax', 'The intersection of two expressions is empty'], 'Equivalence is decidable by converting each expression to an automaton and testing symmetric difference for emptiness',
  'Each expression can be converted to a finite automaton. Their symmetric difference is regular, and reachability determines whether it is empty.');
mcq(2, 'If L1 and L2 are regular, what is true of L1∩L2?',
  ['It is regular even if it is empty or infinite', 'It is regular only when both are finite', 'It is always finite', 'It may be undecidable'], 'It is regular even if it is empty or infinite',
  'Intersection closure applies to arbitrary regular languages, regardless of their cardinality or whether the result is empty.');
mcq(2, 'Which statement is the pumping lemma condition for a regular language with pumping length p?',
  ['Every w∈L with |w|≥p has some split w=xyz with |xy|≤p, |y|≥1, and xy^iz∈L for every i≥0', 'Every w∈L has every split pumpable', 'Some string of length p can be pumped for i=1 only', 'Every long string has a split with |y|=p'], 'Every w∈L with |w|≥p has some split w=xyz with |xy|≤p, |y|≥1, and xy^iz∈L for every i≥0',
  'The lemma quantifies over every sufficiently long string in L, then guarantees at least one valid decomposition whose nonempty y segment can be repeated any number of times.');
mcq(2, 'For a DFA with n states recognizing L, what pumping length can be chosen?',
  ['n', '2^n only', 'n! only', 'The number of accepting states'], 'n',
  'Any string of length at least n visits n+1 state positions and repeats a state. The loop between the repeated states supplies a nonempty pumpable segment.');
mcq(2, 'In the regular-language pumping lemma, why must |y| be at least 1?',
  ['To ensure pumping changes the string rather than leaving it unchanged', 'To force x to be nonempty', 'To ensure y contains every alphabet symbol', 'To guarantee xy is accepted'], 'To ensure pumping changes the string rather than leaving it unchanged',
  'If y were empty, xy^iz would equal the original string for every i, providing no useful consequence about repeated transitions or string length.');
mcq(2, 'What does the condition |xy|≤p ensure when applying the lemma to w=0^p1^p?',
  ['The segment y lies entirely within the initial block of zeroes', 'The segment y contains a 1', 'The segment z is empty', 'The split must have x=ε'], 'The segment y lies entirely within the initial block of zeroes',
  'Since the first p symbols are all zeroes and y is nonempty while ending by position p, y consists only of one or more zeroes.');
mcq(2, 'To prove L={0^n1^n:n≥0} is nonregular using pumping length p, which witness is appropriate?',
  ['0^p1^p', '0^p1^(p+1)', '1^p0^p1^p', '0^p'], '0^p1^p',
  'The chosen string belongs to L and has length at least p. Every legal y lies among its first p zeroes, so pumping changes the zero count but not the one count.');
mcq(2, 'For w=0^p1^p and any legal split w=xyz with |xy|≤p and |y|>0, what form must y have?',
  ['0^k for some k≥1', '1^k for some k≥1', '0^i1^j with i,j>0', 'A string containing equal numbers of 0 and 1'], '0^k for some k≥1',
  'The first p symbols of w are zeroes, and y is a nonempty segment ending within those positions. It therefore consists exclusively of zeroes.');
mcq(2, 'In the standard pumping-lemma proof for {0^n1^n}, what does pumping down with i=0 produce?',
  ['0^(p−k)1^p, which has unequal block lengths', '0^p1^(p−k), which remains in the language', '0^p1^p', 'ε'], '0^(p−k)1^p, which has unequal block lengths',
  'Since y=0^k for k≥1, deleting it reduces the number of zeroes while leaving p ones. The resulting string violates the equal-count condition.');
mcq(2, 'Why must a nonregularity proof using the pumping lemma handle every valid decomposition of the chosen string?',
  ['The lemma guarantees that some decomposition works for a regular language, so a contradiction must rule out all candidates', 'The lemma says the decomposition is unique', 'There are no restrictions on x,y,z', 'Only the shortest decomposition matters'], 'The lemma guarantees that some decomposition works for a regular language, so a contradiction must rule out all candidates',
  'To contradict the existential decomposition promised by regularity, one must show that every decomposition satisfying the bounds fails for some pumping exponent.');
mcq(2, 'Which quantifier order correctly captures a pumping-lemma nonregularity argument?',
  ['For every proposed p, choose w; then for every legal split, choose an i that makes xy^iz∉L', 'Choose one p and one split that fail', 'For every split, choose a different language', 'Choose i first, then allow p to depend on the split'], 'For every proposed p, choose w; then for every legal split, choose an i that makes xy^iz∉L',
  'The proof negates the lemma’s universal claim: no pumping length can work, because a witness string defeats every legal decomposition with an appropriate exponent.');
mcq(2, 'The pumping lemma is necessary for regularity. If a language satisfies the pumping condition for some p, what follows?',
  ['Not necessarily that the language is regular', 'It must be finite', 'It must be accepted by a one-state DFA', 'It must be context-free but nonregular'], 'Not necessarily that the language is regular',
  'The pumping lemma gives a necessary property, not a sufficient characterization. Some nonregular languages also satisfy the pumping condition, so it cannot alone prove regularity.');
mcq(2, 'Can the pumping lemma be used to prove that a language is regular?',
  ['No; use a construction or closure argument for regularity', 'Yes, if one string pumps', 'Yes, if the language is infinite', 'Only when the alphabet is unary'], 'No; use a construction or closure argument for regularity',
  'Showing the pumping property does not establish regularity. A DFA, NFA, regular expression, or closure construction is needed to prove a language regular.');
mcq(2, 'A language is finite with maximum string length M. Does this contradict the pumping lemma for regular languages?',
  ['No; choose a pumping length greater than M, making the long-string condition vacuous', 'Yes; every language must contain a string of length p', 'Yes; finite languages cannot be regular', 'No; pump every string including ε'], 'No; choose a pumping length greater than M, making the long-string condition vacuous',
  'If p>M, no string in the finite language has length at least p. The lemma’s implication is then true vacuously, consistent with every finite language being regular.');
mcq(2, 'For a regular language with pumping length p, what is guaranteed about strings w∈L with |w|≥p?',
  ['At least one legal decomposition can be pumped for all i≥0', 'Every substring of length p can be pumped', 'The first p symbols repeat in w', 'The string contains a loop in every DFA'], 'At least one legal decomposition can be pumped for all i≥0',
  'A repeated state in a DFA run yields one nonempty loop segment within the first p symbols. The lemma promises existence, not that every segment works.');
mcq(2, 'In a pumping-lemma proof, is the pumping length necessarily the minimum DFA state count?',
  ['No; the lemma only guarantees that some suitable p exists', 'Yes, always', 'It equals the alphabet size', 'It equals the longest accepted string'], 'No; the lemma only guarantees that some suitable p exists',
  'The number of DFA states is one possible pumping length, but a larger value may also work. The lemma does not identify the minimum automaton size.');
mcq(2, 'For L={a^nb^n:n≥0}, a proposed pumping length is p=4. Which string is the standard witness?',
  ['aaaabbbb', 'aaaabbbbb', 'bbbb', 'abababab'], 'aaaabbbb',
  'The string a^4b^4 belongs to L and has length at least 4. Any legal y lies in the initial a-block, so pumping it down breaks equality.');
mcq(2, 'If a language is regular, which statement must hold for every string w∈L of length at least its pumping length?',
  ['There exists a decomposition satisfying the pumping conditions', 'For every decomposition, pumping preserves membership', 'Pumping up by any substring preserves membership', 'Deleting any prefix preserves membership'], 'There exists a decomposition satisfying the pumping conditions',
  'Only one suitable decomposition is promised for each sufficiently long w. The lemma does not claim arbitrary decompositions or arbitrary deletions work.');
mcq(2, 'Which error invalidates the usual pumping proof for {0^n1^n}?',
  ['Choosing y to contain both a 0 and a 1 despite |xy|≤p', 'Choosing w=0^p1^p', 'Pumping with i=0', 'Showing the pumped string has unequal block counts'], 'Choosing y to contain both a 0 and a 1 despite |xy|≤p',
  'The bound |xy|≤p forces y into the initial block of p zeroes. A proof cannot assume y crosses into the one-block.');
mcq(2, 'A student chooses one convenient split of 0^p1^p and pumps it down. Why is that insufficient by itself?',
  ['The regular-language lemma could use a different legal split', 'A split cannot be pumped down', 'The witness string is not in the language', 'Pumping length must be one'], 'The regular-language lemma could use a different legal split',
  'The decomposition is existential from the lemma’s perspective. A contradiction must show that every legal split fails, not just a chosen convenient one.');
mcq(2, 'For a DFA with p states and an accepted string w of length p or more, why does some nonempty loop occur within the first p input symbols?',
  ['The p+1 visited state positions include a repeated state', 'A DFA has p transitions total', 'The accepting state must repeat', 'The input alphabet has p symbols'], 'The p+1 visited state positions include a repeated state',
  'By the pigeonhole principle, among the states after reading 0,1,…,p symbols, two positions have the same state. The intervening nonempty substring labels a loop.');
mcq(2, 'Which witness is suitable for proving {a^nb^nc^m:n=m} is nonregular by the regular pumping lemma?',
  ['a^p b^p c^p', 'a^p b^(p+1)c^p', 'a^p b^p', 'c^p'], 'a^p b^p c^p',
  'This string belongs to the language. Since |xy|≤p, the pumpable y consists only of a symbols; pumping down changes the a count but leaves the matching c count fixed.');
mcq(2, 'Let L={0^n:n is a perfect square}. For a proposed pumping length p, choose w=0^(q^2) with 2q−1>p. Why does pumping down any legal y=0^k fail?',
  ['q²−k lies strictly between (q−1)² and q² and is not a square', 'It creates a 1 symbol', 'The pumped word becomes longer than q²', 'It remains a perfect square for every k'], 'q²−k lies strictly between (q−1)² and q² and is not a square',
  'Because 1≤k≤p<2q−1, we have (q−1)²<q²−k<q². No integer square lies strictly between consecutive squares, so the pumped string leaves L.','CHALLENGING');
mcq(2, 'For L={0^n:n is prime}, choose prime q≥p and w=0^q. If y=0^k with k≥1, which pumping exponent makes the length composite?',
  ['i=q+1', 'i=0', 'i=1', 'i=2 always'], 'i=q+1',
  'The pumped length is q−k+(q+1)k=q+qk=q(1+k), a product of two integers greater than one. Thus it is not prime.','CHALLENGING');
mcq(2, 'Let L={a^i b^j:i>j}. With witness a^p b^(p−1), what form does every legal y have?',
  ['a^k with 1≤k≤p', 'b^k with 1≤k≤p−1', 'a^k b^k', 'A string containing both symbols'], 'a^k with 1≤k≤p',
  'The first p symbols of the witness are a symbols and |xy|≤p, so the nonempty y segment lies wholly in that initial block.');
mcq(2, 'In the proof for L={a^i b^j:i>j}, why does pumping down y=a^k from a^p b^(p−1) leave L?',
  ['The a count becomes p−k≤p−1, so it is no longer greater than the b count', 'The string contains a c', 'The b count becomes zero', 'The pumped string has equal length blocks in every case'], 'The a count becomes p−k≤p−1, so it is no longer greater than the b count',
  'Since k≥1, p−k is at most p−1, while the number of b symbols remains p−1. The strict inequality required by L is violated.');
mcq(2, 'For L={0^i1^j:i≠j}, why does the witness 0^p1^(p+1) not immediately yield a pumping contradiction by deleting y?',
  ['The pumped string may still have unequal block lengths and remain in L', 'It is not in L', 'Every y contains both symbols', 'Pumping down is not allowed'], 'The pumped string may still have unequal block lengths and remain in L',
  'This language includes unequal block lengths in either direction. Deleting some leading zeroes still leaves unequal counts, so that choice alone does not contradict membership.');
mcq(2, 'Which conclusion follows from closure under complement?',
  ['If the complement of L is nonregular, then L is nonregular', 'If L is nonregular, its complement is regular', 'Every complement is finite', 'Regularity is not preserved by complement'], 'If the complement of L is nonregular, then L is nonregular',
  'If L were regular, closure would make its complement regular. The contrapositive gives the stated implication.');
mcq(2, 'If L is nonregular and R is regular, can L∩R be regular?',
  ['Yes; nonregularity of L alone does not determine the intersection', 'No, intersections with regular languages preserve nonregularity', 'Only if R is finite', 'Never, because regular languages are closed under intersection'], 'Yes; nonregularity of L alone does not determine the intersection',
  'The intersection could discard the part responsible for nonregularity or even be empty. Closure says regular∩regular is regular, not that intersecting a nonregular language with a regular one remains nonregular.');
mcq(2, 'Let L be nonregular and R regular. If L∩R is shown nonregular, what can be concluded about L?',
  ['L is nonregular', 'L must be regular', 'R is nonregular', 'No conclusion is possible'], 'L is nonregular',
  'If L were regular, then intersection closure with regular R would make L∩R regular. The observed nonregular intersection contradicts that assumption.');
mcq(2, 'Can the union of two nonregular languages be regular?',
  ['Yes; nonregular languages can have a regular union', 'No; a union is regular only if both operands are regular', 'Only over unary alphabets', 'No, because union preserves nonregularity'], 'Yes; nonregular languages can have a regular union',
  'For any nonregular L over Σ, its complement is also nonregular; their union is Σ*, which is regular. Union closure applies only when both inputs are regular.');
mcq(2, 'If L1∪L2 is nonregular, which statement must be true?',
  ['At least one of L1 or L2 is nonregular', 'Both L1 and L2 are nonregular', 'Neither language is regular', 'Their intersection is nonregular'], 'At least one of L1 or L2 is nonregular',
  'If both component languages were regular, closure under union would make their union regular. Thus a nonregular union requires at least one nonregular operand.');
mcq(2, 'If L1∩L2 is nonregular, what follows?',
  ['At least one of L1 or L2 is nonregular', 'Both must be nonregular', 'Both must be regular', 'Their union is empty'], 'At least one of L1 or L2 is nonregular',
  'The intersection of two regular languages is regular. Therefore a nonregular intersection implies that at least one operand is nonregular.');
mcq(2, 'Suppose L is nonregular and R is regular. Which transformation can be used to derive a contradiction if L∩R is regular?',
  ['No contradiction follows without additional information about L and R', 'Closure under intersection proves L regular', 'Closure under union proves R nonregular', 'Complementing L∩R proves L nonregular'], 'No contradiction follows without additional information about L and R',
  'A regular intersection does not imply either operand is regular. One needs a chosen R for which the intersection recovers a known nonregular language.');
mcq(2, 'Why is intersection with a carefully chosen regular language useful in a nonregularity proof?',
  ['It can isolate a structured subset; if that intersection is known nonregular, the original language cannot be regular', 'It turns every language into a finite language', 'It avoids checking pumping-lemma quantifiers', 'It proves the regular language itself is nonregular'], 'It can isolate a structured subset; if that intersection is known nonregular, the original language cannot be regular',
  'If the original language were regular, closure under intersection with the chosen regular set would make the isolated language regular, giving a contradiction.');
mcq(2, 'Let L={0^n1^n:n≥1}∪1*. Which regular language R isolates {0^n1^n:n≥1} through L∩R?',
  ['0(0+1)*', '1*', '0*', '(0+1)*'], '0(0+1)*',
  'The target strings all begin with 0, while every string in the extra component 1* does not. Intersecting with strings beginning in 0 retains exactly the equal-count component.','CHALLENGING');
mcq(2, 'Why is R=0*1* not a valid isolating language for L={0^n1^n:n≥1}∪1*?',
  ['The extra component 1* is already a subset of 0*1*', '0*1* is nonregular', 'No target string belongs to 0*1*', 'The target strings contain alternating symbols'], 'The extra component 1* is already a subset of 0*1*',
  'Every all-one string has a zero prefix of length zero followed by a one run, so it belongs to 0*1*. The intersection would retain the unwanted component.');
mcq(2, 'For a language L, what is a valid way to prove L is regular using closure properties?',
  ['Express L using known regular languages and operations that preserve regularity', 'Show that every long string pumps', 'Show L is infinite', 'Show its complement is nonempty'], 'Express L using known regular languages and operations that preserve regularity',
  'Starting from known regular languages, finite applications of union, concatenation, star, complement, and other valid closure operations establish regularity.');
mcq(2, 'For a regular language L, is the left quotient K⁻¹L regular for every language K?',
  ['Yes; for a DFA for L, mark states reachable from an initial state after some word in K', 'No; only if K is regular', 'Only if K is finite', 'It equals L in every case'], 'Yes; for a DFA for L, mark states reachable from an initial state after some word in K',
  'The left quotient contains x when some y∈K makes yx∈L. The finite DFA can use as initial states all states reachable by such y, giving a regular language.','CHALLENGING');
mcq(2, 'Regular languages are closed under symmetric difference because it can be expressed as:',
  ['(L1∩complement(L2))∪(L2∩complement(L1))', 'L1L2∩L2L1', 'complement(L1∪L2)', 'L1∩L2'], '(L1∩complement(L2))∪(L2∩complement(L1))',
  'A string belongs to symmetric difference when it is in exactly one language. The expression is a union of the two one-sided differences, built from closure-preserving operations.');
mcq(2, 'If L is regular, which construction demonstrates that its reversal L^R is regular?',
  ['Reverse the edges of an NFA for L and exchange start/final roles', 'Complement the DFA for L', 'Delete all loops in the DFA', 'Apply the pumping lemma to every string'], 'Reverse the edges of an NFA for L and exchange start/final roles',
  'A path labeled w in the original automaton becomes a path labeled w^R after edge reversal. A new ε-start handles multiple old final states.');
mcq(2, 'Let h(a)=01 and h(b)=ε. If L is regular, what is true of h(L)?',
  ['It is regular', 'It is necessarily finite', 'It is nonregular because b is erased', 'It equals L'], 'It is regular',
  'A regular automaton can replace each a transition with a path labeled 01 and each b transition with an ε-transition, producing an NFA for h(L).');
mcq(2, 'Which statement about the homomorphic image of a regular language is correct?',
  ['It remains regular even if some symbols map to multi-symbol strings', 'It remains regular only for one-symbol images', 'It can become context-free but not regular', 'It is regular only if h is injective'], 'It remains regular even if some symbols map to multi-symbol strings',
  'Finite strings used as homomorphic images can be realized by finite paths with intermediate states. Erasures use ε-transitions, so injectivity is not required.');
mcq(2, 'If R is regular and h is a homomorphism, why is h^−1(R) regular?',
  ['An automaton can simulate the fixed image h(a) whenever it reads symbol a', 'Inverse images require a stack', 'The preimage is always finite', 'Only bijective homomorphisms preserve regularity'], 'An automaton can simulate the fixed image h(a) whenever it reads symbol a',
  'For each input symbol, the automaton updates through the finite sequence h(a) in the automaton for R. This recognizes exactly strings whose image lies in R.');
mcq(2, 'If L is regular and F is finite, what can be said about L∩F?',
  ['It is finite and regular', 'It may be nonregular', 'It is always empty', 'It equals L'], 'It is finite and regular',
  'A subset of a finite language is finite, and every finite language has a regular expression or finite automaton.');
mcq(2, 'Is the finite union of regular languages regular?',
  ['Yes', 'No, unless the languages are disjoint', 'Only if each language is finite', 'Only over unary alphabets'], 'Yes',
  'Repeated application of closure under binary union proves closure under every finite union.');
mcq(2, 'Is an arbitrary infinite union of regular languages necessarily regular?',
  ['No; an infinite union can be nonregular', 'Yes, by repeated finite union', 'Yes, if every component is a singleton', 'No infinite union is a language'], 'No; an infinite union can be nonregular',
  'Each singleton language is regular, but the union of the singleton sets {0^n1^n} over all n is {0^n1^n}, which is nonregular. Finite-union closure does not extend to arbitrary infinite unions.');
mcq(2, 'Why does closure under finite union not imply closure under arbitrary infinite union?',
  ['A finite automaton construction uses finitely many component automata; an infinite union may require unbounded structure', 'Infinite unions are not sets', 'The union operator is not associative', 'Every infinite union is empty'], 'A finite automaton construction uses finitely many component automata; an infinite union may require unbounded structure',
  'Closure proofs combine finitely many finite machines. An infinite family can encode a nonregular language, so no finite iteration argument suffices.');
mcq(2, 'For languages L and K, what does x∈L/K mean for the right quotient?',
  ['There exists y∈K such that xy∈L', 'There exists y∈K such that yx∈L', 'For every y∈K, xy∈L', 'x belongs to both L and K'], 'There exists y∈K such that xy∈L',
  'Right quotient removes a suffix from L: x qualifies when some word y from K can be appended to x to produce a string in L.');
mcq(2, 'If L is regular and K is arbitrary, why is L/K regular?',
  ['A DFA for L can mark states from which some suffix in K reaches a final state', 'K must be finite', 'The quotient is a subset of K', 'The operation is equivalent to complement'], 'A DFA for L can mark states from which some suffix in K reaches a final state',
  'There are finitely many DFA states. Mark as final each state admitting some continuation in K to an old final state; this finite final set recognizes the quotient.','CHALLENGING');
mcq(2, 'If L is regular, which language is guaranteed regular by concatenation closure?',
  ['LΣ*', 'The set of all prefixes of strings in L is always finite', 'The set {ww:w∈L}', 'The set of prime-length strings in L'], 'LΣ*',
  'The language Σ* is regular and regular languages are closed under concatenation. The other constructions are not guaranteed to preserve regularity.');
mcq(2, 'Is the set of prefixes of a regular language regular?',
  ['Yes; make final every state from which some old final state is reachable', 'No, prefixes require unbounded memory', 'Only when the language is finite', 'Only when ε is not in the language'], 'Yes; make final every state from which some old final state is reachable',
  'A prefix is accepted when the current state can be extended to an old final state. The set of such states is finite, so changing the final set yields a DFA.');
mcq(2, 'Is the set of suffixes of a regular language regular?',
  ['Yes; use as NFA initial states states reachable after prefixes of accepted strings', 'No, suffixes cannot be recognized finitely', 'Only if the original language is finite', 'Only for a unary alphabet'], 'Yes; use as NFA initial states states reachable after prefixes of accepted strings',
  'There are finitely many states that can occur after prefixes of accepted strings. Making these possible states initial in an NFA recognizes the suffixes.');
mcq(2, 'If L is regular and K is nonregular, is L/K necessarily regular?',
  ['Yes; right quotient of a regular language by any language is regular', 'No; both operands must be regular', 'Only if K is finite', 'It is always equal to L'], 'Yes; right quotient of a regular language by any language is regular',
  'A DFA for L has only finitely many states. The quotient is recognized by changing its final-state set to states from which some K-suffix reaches an old final state.','CHALLENGING');
mcq(2, 'Which operation is not guaranteed to preserve regularity when applied to a regular language?',
  ['Commutative closure', 'Reversal', 'Complement', 'Homomorphic image'], 'Commutative closure',
  'The commutative closure of (ab)* contains exactly strings with equal numbers of a and b, a nonregular language. The other listed operations preserve regularity.','CHALLENGING');
mcq(2, 'If L1 and L2 are regular, what follows about their symmetric difference?',
  ['It is regular', 'It is necessarily finite', 'It is necessarily nonempty', 'It equals their concatenation'], 'It is regular',
  'Symmetric difference is a union of intersections with complements. Regular languages are closed under each of those operations.');
mcq(2, 'If L is nonregular, what follows about its complement?',
  ['Its complement is nonregular', 'Its complement is regular', 'Its complement is finite', 'It equals L'], 'Its complement is nonregular',
  'If the complement were regular, closure under complement would make L regular as well, contradicting the premise.');
mcq(2, 'Which statement about intersecting a nonregular language L with a regular language R is valid?',
  ['The result may be regular or nonregular, depending on R', 'The result must be nonregular', 'The result must be regular', 'The result must be empty'], 'The result may be regular or nonregular, depending on R',
  'Choosing R=∅ gives a regular empty intersection; a carefully chosen R can isolate a nonregular subset. There is no fixed outcome from L being nonregular alone.');
mcq(2, 'If L∩R is nonregular and R is regular, what follows about L?',
  ['L is nonregular', 'L is regular', 'R is nonregular', 'L must be finite'], 'L is nonregular',
  'If L were regular, closure under intersection with regular R would imply L∩R is regular, contradicting the given nonregularity.');
mcq(2, 'For L={0^n1^n:n≥0}, choose w=0^p1^p. If every legal y is 0^k, what exponent makes the pumped string have too many zeroes?',
  ['i=2', 'i=0', 'i=1', 'i=−1'], 'i=2',
  'Pumping up gives 0^(p+k)1^p with k≥1, so the zero and one counts differ. The exponent i=2 is allowed by the lemma’s requirement i≥0.');
mcq(2, 'Let L={0^n1^n:n≥0}. In a pumping-lemma proof, which property of w=0^p1^p ensures the argument covers every legal y?',
  ['The first p symbols are all 0', 'The last p symbols are all 1', 'The string has odd length', 'The alphabet is unary'], 'The first p symbols are all 0',
  'The bound |xy|≤p confines y to the first p input positions. Since those positions are all zeroes, every legal nonempty y is a zero-only string.');
mcq(2, 'Which language can be shown nonregular by pumping a block of leading zeroes in 0^p1 0^p?',
  ['Binary palindromes', 'Strings ending in 1', '0*1*', 'Strings with an even number of zeroes'], 'Binary palindromes',
  'The witness 0^p1 0^p is a palindrome. Any legal y lies in the leading zero block; pumping it down makes the two sides of the central 1 have different lengths.');
mcq(2, 'Let L={a^i b^j:i≤j}. For witness a^p b^p, legal y lies in the a-block. Which pumping exponent violates i≤j?',
  ['i=2', 'i=0', 'i=1', 'No exponent can violate it'], 'i=2',
  'Pumping y=a^k up produces a^(p+k)b^p. Since k≥1, the number of a symbols becomes greater than the number of b symbols.');
mcq(2, 'For L={a^i b^j:i<j}, use w=a^p b^(p+1) and legal y=a^k. If k=1, which pumping exponent gives a string outside L?',
  ['i=3', 'i=0', 'i=1', 'i=2'], 'i=3',
  'With k=1 and i=3, the a-count is p+2 while the b-count is p+1, so the strict inequality a-count < b-count fails.');
mcq(2, 'For L={a^i b^j:i<j}, with w=a^p b^(p+1) and y=a^k where k≥2, which exponent suffices?',
  ['i=2', 'i=0', 'i=1', 'i=3 always'], 'i=2',
  'Pumping once beyond the original copy gives p+k a symbols and p+1 b symbols. Since k≥2, p+k>p+1, violating the required inequality.');
mcq(2, 'Which proof strategy correctly shows that L={w∈{0,1}*: #0(w)=#1(w)} is nonregular?',
  ['Choose 0^p1^p; any legal y lies in the zero block, and pumping down breaks equality', 'Choose 01 and pump its final symbol', 'Use closure under union alone', 'Show every string has a repeated symbol'], 'Choose 0^p1^p; any legal y lies in the zero block, and pumping down breaks equality',
  'The witness has equal counts and length at least p. Since the first p symbols are zeroes, deleting a nonempty y decreases only the zero count.');
mcq(2, 'Which choice of witness is appropriate to show {a^nb^nc^n:n≥0} is not regular?',
  ['a^p b^p c^p', 'a^p b^(p+1)c^p', 'a^p', 'b^pc^p'], 'a^p b^p c^p',
  'The witness belongs to the language and the first p symbols are all a. Pumping that segment changes only the a-count, so all three counts can no longer be equal.');
mcq(2, 'For L={0^n:n is a power of 2}, choose w=0^(2^m) with 2^(m−1)>p. Why does pumping down a legal y=0^k leave L?',
  ['2^m−k lies strictly between consecutive powers 2^(m−1) and 2^m', 'The result contains a 1', 'The resulting length is negative', 'The exponent becomes odd'], '2^m−k lies strictly between consecutive powers 2^(m−1) and 2^m',
  'The pump segment length satisfies 1≤k≤p<2^(m−1). Therefore 2^(m−1)<2^m−k<2^m, an interval containing no power of two.','CHALLENGING');
mcq(2, 'What is the key role of the pumping length in a regular-language pumping proof?',
  ['It is fixed by the assumed regular language before the witness string is chosen', 'It can be chosen after seeing the decomposition', 'It must equal the witness length', 'It is the number of alphabet symbols'], 'It is fixed by the assumed regular language before the witness string is chosen',
  'To negate regularity, the proof assumes some pumping length p exists, then selects a sufficiently long witness depending on p. Choosing p after the split reverses the quantifiers.');
mcq(2, 'If a nonregularity proof finds one valid decomposition that pumps successfully, what has been shown?',
  ['Nothing decisive about regularity; other legal decompositions may fail', 'The language is regular', 'The pumping lemma is false', 'The language is finite'], 'Nothing decisive about regularity; other legal decompositions may fail',
  'For a regular language, the lemma only needs one successful split for each long string. Finding one split that works does not prove such a split exists for every long string.');
mcq(2, 'If a language fails the pumping lemma condition for every possible pumping length, what follows?',
  ['It is nonregular', 'It is context-free', 'It is finite', 'It is undecidable'], 'It is nonregular',
  'Every regular language satisfies the pumping lemma for some pumping length. Failure for all candidate lengths contradicts regularity.');
mcq(2, 'For a finite language L, which statement about the regular pumping lemma is correct?',
  ['A pumping length larger than every word length makes the condition vacuously true', 'No pumping length can work', 'Every word must be pumped to a longer word in L', 'Finite languages are nonregular'], 'A pumping length larger than every word length makes the condition vacuously true',
  'With p greater than the maximum word length, there are no strings in L of length at least p, so the universal condition over such strings has no counterexample.');
mcq(2, 'A regular language has a DFA with 9 states. Which is a guaranteed pumping length?',
  ['9', '8', '1', 'The number of final states'], '9',
  'Any string of length at least 9 visits at least 10 state positions, forcing a repeated state and a nonempty loop within the first 9 symbols.');
mcq(2, 'A DFA has p states. For an input string of length p, how many state positions are visited including the initial state?',
  ['p+1', 'p', '2p', 'p−1'], 'p+1',
  'The computation starts at one state and visits one state after each of the p input symbols, for p+1 positions total.');
mcq(2, 'Suppose a language is regular and a long string w has two repeated states along its DFA computation. What can be inferred?',
  ['The input segment between those visits can be pumped while preserving acceptance', 'Every substring can be pumped', 'The DFA has no accepting states', 'The language is finite'], 'The input segment between those visits can be pumped while preserving acceptance',
  'The repeated-state segment labels a loop. Traversing it zero, one, or multiple times returns to the same state before the remaining suffix is read.');
mcq(2, 'Which condition on the pumpable substring y in the regular pumping lemma is correct?',
  ['It is nonempty and lies within the first p symbols when |xy|≤p', 'It must be the final p symbols', 'It must contain a final state', 'It must have length exactly p'], 'It is nonempty and lies within the first p symbols when |xy|≤p',
  'The lemma requires |y|≥1 and |xy|≤p. Therefore y is nonempty and its end occurs no later than position p.');
mcq(2, 'The regular pumping lemma allows which values of i?',
  ['Every integer i≥0', 'Only i=0 and i=1', 'Every positive real number', 'Only i≥2'], 'Every integer i≥0',
  'The exponent counts repetitions of y and can be zero (delete y), one (original string), or any larger integer.');
mcq(2, 'Why is the empty pumping exponent i=0 especially useful in proofs?',
  ['It deletes y and can expose a violated length or symbol-count constraint', 'It repeats y infinitely often', 'It changes only the suffix z', 'It guarantees the result is empty'], 'It deletes y and can expose a violated length or symbol-count constraint',
  'Since xy^0z=xz, pumping down removes the loop segment. Carefully chosen witnesses make that deletion break the defining condition of the language.');
mcq(2, 'A DFA accepts infinitely many strings exactly when its transition graph has:',
  ['A reachable cycle from which some accepting state is reachable', 'Any cycle anywhere in the graph', 'An unreachable accepting state', 'A self-loop at the start state only'], 'A reachable cycle from which some accepting state is reachable',
  'The cycle can be traversed arbitrarily many times before continuing to a final state, producing infinitely many accepted strings. An irrelevant or unreachable cycle does not suffice.');
mcq(2, 'A DFA has a cycle reachable from the start, but no accepting state is reachable from that cycle. What does this imply about the language?',
  ['The cycle alone does not make the language infinite', 'The language must be infinite', 'The language must be Σ*', 'The DFA is nonregular'], 'The cycle alone does not make the language infinite',
  'Accepted strings must eventually reach a final state. If the cycle cannot lead to any final state, looping there creates no accepted strings.');
mcq(2, 'How can finiteness of a DFA language be decided?',
  ['Check whether a cycle is reachable from the start and can reach a final state', 'Count the accepted strings directly', 'Check whether the DFA is minimal', 'Count its final states'], 'Check whether a cycle is reachable from the start and can reach a final state',
  'Such a useful cycle can be repeated to produce infinitely many accepted strings. If none exists, every accepting path has bounded length and the language is finite.');
mcq(2, 'If a DFA has a path from its start state to a final state, what can be concluded even if the language is finite?',
  ['The language is nonempty', 'The language is infinite', 'The language contains every string on the path prefix', 'The DFA is minimal'], 'The language is nonempty',
  'The labels on that path form an accepted string. A cycle is needed for the language to be infinite; a single accepting path only proves nonemptiness.');
mcq(2, 'A regular language L is finite. What can be said about the number of strings of length at least p for sufficiently large p?',
  ['There are none once p exceeds the maximum accepted length', 'There are infinitely many', 'There is exactly one', 'The pumping lemma forces a cycle'], 'There are none once p exceeds the maximum accepted length',
  'A finite language has a maximum word length (unless empty, when the statement is immediate). Choosing p above it leaves no long strings to test.');
mcq(2, 'In the regular pumping lemma, may x or z be empty?',
  ['Yes; only y is required to be nonempty', 'No; all three parts must be nonempty', 'Only x may be empty', 'Only z may be empty'], 'Yes; only y is required to be nonempty',
  'The constraints are |xy|≤p and |y|≥1. They impose no positive lower bound on |x| or |z|.');
mcq(2, 'Does the regular pumping lemma guarantee a decomposition for strings shorter than p?',
  ['No; it makes no claim about strings of length less than p', 'Yes, for every string', 'Only for ε', 'Only when the language is infinite'], 'No; it makes no claim about strings of length less than p',
  'The implication applies only to w∈L with |w|≥p. Shorter accepted strings need not admit a useful pumpable decomposition.');
mcq(2, 'When a regular language pumping length is p, is every substring y of length at most p pumpable?',
  ['No; the lemma guarantees existence of a suitable split, not arbitrary y', 'Yes, every such substring works', 'Only substrings at the end work', 'Only if y begins at position p'], 'No; the lemma guarantees existence of a suitable split, not arbitrary y',
  'The decomposition is existential and must satisfy both |xy|≤p and the all-exponents membership property. An arbitrary substring need not label a loop.');
mcq(2, 'For a regular language, what does pumping with i=1 produce?',
  ['The original string w=xyz', 'The string with y removed', 'A string with y duplicated', 'The empty string'], 'The original string w=xyz',
  'Since y^1=y, xy^1z=xyz=w. The nontrivial consequences arise from exponents different from one.');
mcq(2, 'Why is a witness string for a pumping-lemma proof chosen after assuming a pumping length p?',
  ['Its structure must depend on p while ensuring |w|≥p', 'The witness must be shorter than p', 'The lemma lets the prover choose the split first', 'The witness must be accepted for every p without changing'], 'Its structure must depend on p while ensuring |w|≥p',
  'The proof assumes a candidate p and then selects a member of L long enough to trigger the lemma, commonly using p in its block lengths.');
mcq(2, 'Which statement about pumping up is correct?',
  ['For a valid split of a regular-language witness, xy^iz remains in L for every integer i≥0', 'Only i=2 is guaranteed', 'Pumping up is allowed only when y is one symbol', 'The result need not remain in L'], 'For a valid split of a regular-language witness, xy^iz remains in L for every integer i≥0',
  'The pumping property covers zero, one, and arbitrarily many repetitions of the same nonempty segment y.');
mcq(2, 'A language L is nonregular. Could it still have some pumping length p for which every sufficiently long w∈L has a pumpable decomposition?',
  ['Yes; the pumping condition is necessary but not sufficient for regularity', 'No; satisfying it proves L regular', 'Only if L is finite', 'Only if its complement is finite'], 'Yes; the pumping condition is necessary but not sufficient for regularity',
  'The regular pumping lemma is a one-way implication. There exist nonregular languages satisfying its string-pumping condition, so other methods may be needed to prove nonregularity.');
mcq(2, 'Which is the safest method to prove a language is regular?',
  ['Give a finite automaton or regular expression that recognizes it', 'Show one long string pumps', 'Fail to find a pumping counterexample', 'Show the language is infinite'], 'Give a finite automaton or regular expression that recognizes it',
  'An explicit finite-state recognizer or regular expression directly establishes regularity. Pumping behavior alone is only a necessary test and infinitude is not decisive.');
mcq(2, 'If two regular expressions denote L1 and L2, how can one find a counterexample to L1⊆L2?',
  ['Search the DFA for L1∩complement(L2) for a reachable accepting state', 'Search only L1 for an accepting state', 'Compare expression lengths', 'Check whether L2 is infinite'], 'Search the DFA for L1∩complement(L2) for a reachable accepting state',
  'Any accepted string in the difference is a witness in L1 but not L2. Product construction and reachability find one if inclusion fails.');
mcq(2, 'If the symmetric difference of two regular languages is empty, what follows?',
  ['The languages are equal', 'One language is empty', 'Both are finite', 'Their intersection is empty'], 'The languages are equal',
  'Symmetric difference contains exactly strings belonging to one language but not the other. It is empty precisely when membership agrees for every string.');
mcq(2, 'Suppose DFA A and B are equivalent. What is the language of their symmetric-difference product?',
  ['∅', 'Σ*', 'L(A)', 'L(A)∩L(B)'], '∅',
  'Equivalent automata agree on every string, so no string is accepted by exactly one of them. Their symmetric difference is empty.');
mcq(2, 'If L is regular, which statement about its complement relative to alphabet Σ is correct?',
  ['Σ*−L is regular', 'Σ−L is always the complement', 'The complement is finite', 'It equals the reversal of L'], 'Σ*−L is regular',
  'The universe of strings over Σ is Σ*. A complete DFA for L with final states swapped recognizes exactly Σ*−L.');
mcq(2, 'For a DFA language L, what does an accepting cycle reachable from the start imply if the cycle has at least one transition?',
  ['L is infinite', 'L is finite', 'L is empty', 'L contains only ε'], 'L is infinite',
  'A nonempty cycle can be traversed zero, one, two, and arbitrarily many times along a path to acceptance, yielding accepted strings of unbounded lengths.');
mcq(2, 'A cycle lies on some path from the start to a final state. Why does this prove the DFA language is infinite?',
  ['Repeat the cycle different numbers of times to obtain accepted strings of unbounded length', 'A cycle makes every state final', 'The DFA has infinitely many states', 'The cycle must be an ε-transition'], 'Repeat the cycle different numbers of times to obtain accepted strings of unbounded length',
  'The path before and after the cycle remains fixed, while repeating a nonempty cycle adds input symbols each time and preserves arrival at a final state.');

// Topic 4: context-free grammars, derivations, ambiguity, and normal forms.
mcq(3, 'For grammar S→aSb | ε, which language is generated?',
  ['{a^n b^n:n≥0}', '{a^n b^m:n,m≥0}', '{a^n b^n c^n:n≥0}', 'All palindromes over {a,b}'], '{a^n b^n:n≥0}',
  'Each use of S→aSb adds one a to the left and one b to the right; the final ε terminates. Every generated word has equal ordered blocks.');
mcq(3, 'What language is generated by S→aS | b?',
  ['{a^n b:n≥0}', '{a^n b^m:n,m≥0}', '{a^n b^n:n≥0}', '{a,b}*'], '{a^n b:n≥0}',
  'The recursive rule adds any number of leading a symbols, and the only terminating rule appends exactly one b.');
mcq(3, 'For S→SS | a, which statement about the generated language is correct?',
  ['It is {a^n:n≥1} and the grammar is ambiguous for strings of length at least 3', 'It generates only a', 'It generates a* and is unambiguous', 'It generates strings with equal numbers of a and b'], 'It is {a^n:n≥1} and the grammar is ambiguous for strings of length at least 3',
  'The base rule yields one a and repeated S→SS concatenates positive-length a strings. For aaa, the split as a·aa or aa·a gives distinct parse trees.');
mcq(3, 'Let S→0S1 | ε. Which string is generated?',
  ['0011', '0101', '0110', '0001111'], '0011',
  'Each recursive step adds one 0 at the left and one 1 at the right. Two steps followed by ε produce 0011.');
mcq(3, 'For S→aSb | ab, what is the shortest generated string?',
  ['ab', 'ε', 'aabb', 'aab'], 'ab',
  'The recursive rule requires another use of S, while the base production gives ab. No production generates ε or a shorter terminal string.');
mcq(3, 'For S→aS | Sb | ε, what language is generated?',
  ['a*b*', 'a*b* with at least one symbol', '(a+b)*', '{a^n b^n:n≥0}'], 'a*b*',
  'The first rule adds a symbols before S and the second adds b symbols after S. Terminating with ε yields any number of a symbols followed by any number of b symbols.');
mcq(3, 'For S→AB, A→aA|a, B→bB|ε, which language is generated?',
  ['a+b*', 'a+b* is ambiguous', 'a+ b* as strings with at least one a followed by zero or more b', 'a*b+'], 'a+ b* as strings with at least one a followed by zero or more b',
  'A generates one or more a symbols and B generates zero or more b symbols. Their concatenation is a nonempty a-block followed by a b-block.');
mcq(3, 'For S→AB, A→a|ε, B→b, what is L(G)?',
  ['{b,ab}', '{ε,a,b,ab}', '{ab}', '{a^n b:n≥0}'], '{b,ab}',
  'A contributes either ε or a, while B always contributes b. Thus the only terminal strings are b and ab.');
mcq(3, 'For S→aA, A→b|c, how many strings are in L(G)?',
  ['2', '1', '3', 'Infinite'], '2',
  'The first production fixes an initial a. The nonterminal A has two terminal alternatives, producing exactly ab and ac.');
mcq(3, 'Given S→aA|b, A→cS|d, which string is generated?',
  ['acb', 'acd', 'abc', 'bd'], 'acb',
  'Choose S→aA, then A→cS, then S→b. The resulting terminal string is acb.');
mcq(3, 'For S→SS|a|b, which statement is true?',
  ['Every nonempty string over {a,b} is generated, and the grammar is ambiguous', 'Only strings with equal a and b counts are generated', 'Only one-symbol strings are generated', 'The grammar is unambiguous'], 'Every nonempty string over {a,b} is generated, and the grammar is ambiguous',
  'The leaves of repeated S→SS may independently become a or b, yielding any nonempty string. Different binary groupings of a length-three string give distinct parse trees.');
mcq(3, 'For S→aSb | ε, how many applications of S→aSb are needed to derive a^5b^5?',
  ['5', '4', '6', '10'], '5',
  'Each recursive application contributes exactly one a and one b. Five pairs are required before applying the terminating production S→ε.');
mcq(3, 'For S→aS | bS | ε, what is the language?',
  ['{a,b}*', '{a,b}+', 'a*b*', '{ε}'], '{a,b}*',
  'Each recursive step adds either terminal a or b, and ε terminates at any point. Therefore all finite strings over {a,b}, including ε, are generated.');
mcq(3, 'For S→aS | b, what is the leftmost derivation of aaab?',
  ['S⇒aS⇒aaS⇒aaaS⇒aaab', 'S⇒b⇒aaab', 'S⇒aSb⇒aaab', 'S⇒aaS⇒aab'], 'S⇒aS⇒aaS⇒aaaS⇒aaab',
  'At each step the leftmost nonterminal S uses S→aS three times, then S→b terminates with the final b.');
mcq(3, 'A parse tree for a CFG is primarily determined by:',
  ['The production applied at each nonterminal node and the ordered children it creates', 'The order in which grammar rules are printed', 'The names assigned to nonterminals', 'The number of terminals in the alphabet'], 'The production applied at each nonterminal node and the ordered children it creates',
  'An internal node labeled A has children matching the right-hand side of the production used for A. The leaves, read left to right, form the derived string.');
mcq(3, 'If a grammar has two distinct leftmost derivations for the same terminal string, what follows?',
  ['The grammar is ambiguous', 'The language is non-context-free', 'The grammar generates no strings', 'The grammar is in Chomsky normal form'], 'The grammar is ambiguous',
  'Ambiguity means at least one string has more than one parse tree; distinct leftmost derivations correspond to distinct parse trees.');
mcq(3, 'For E→E+E|E*E|id, why is the grammar ambiguous?',
  ['The string id+id*id has parses with different operator groupings', 'It cannot derive any terminal string', 'Every derivation is rightmost', 'It contains no recursion'], 'The string id+id*id has parses with different operator groupings',
  'The grammar permits either id+(id*id) or (id+id)*id because it encodes no precedence or associativity constraints.');
mcq(3, 'Which grammar enforces multiplication precedence over addition for expressions with id, +, and *?',
  ['E→E+T|T; T→T*F|F; F→id', 'E→E+E|E*E|id', 'E→id|+|*', 'E→ET|ε; T→E+E'], 'E→E+T|T; T→T*F|F; F→id',
  'The nonterminal T groups multiplication-level expressions, while E combines T expressions with addition. This structure places * below + in the parse hierarchy.');
mcq(3, 'A CFG is ambiguous if:',
  ['At least one string in its language has two distinct parse trees', 'Some nonterminal has two productions', 'It contains left recursion', 'It generates an infinite language'], 'At least one string in its language has two distinct parse trees',
  'Multiple alternatives alone do not imply ambiguity. Ambiguity is about multiple parse structures for the same terminal string.');
mcq(3, 'For S→aS|Sa|ε, what language is generated?',
  ['a*', '{a^n:n≥1}', 'Only ε and a', 'a+b*'], 'a*',
  'Each recursive production adds one a, and ε terminates. The rules generate every nonnegative number of a symbols, including the empty string.');
mcq(3, 'For S→aS|Sa|ε, why is the grammar ambiguous?',
  ['For aa, the first a can be added on the left or the right in distinct derivations', 'It generates only one string', 'It has no recursive rules', 'It cannot derive ε'], 'For aa, the first a can be added on the left or the right in distinct derivations',
  'The derivations S⇒aS⇒aSa⇒aa and S⇒Sa⇒aSa⇒aa apply the left- and right-recursive rules in different orders, giving distinct parse trees.');
mcq(3, 'For S→0S0|1S1|0|1|ε, which language is generated?',
  ['All palindromes over {0,1}', 'All strings of even length', 'All strings with equal numbers of 0 and 1', 'Only odd-length palindromes'], 'All palindromes over {0,1}',
  'Each recursive rule adds matching symbols around the current string, and the base cases are ε, 0, and 1. This yields exactly binary palindromes.');
mcq(3, 'For S→aS|Sb|ab, which language is generated?',
  ['{a^i b^j:i≥1,j≥1}', '{a^n b^n:n≥1}', 'a*b*', '{a,b}*'], '{a^i b^j:i≥1,j≥1}',
  'The base string is ab. Each use of aS adds an a on the left, while Sb adds a b on the right, independently increasing the two positive counts.');
mcq(3, 'For S→AB, A→aA|ε, B→bB|ε, what is L(G)?',
  ['a*b*', '(a+b)*', 'a*b+', '{a^n b^n:n≥0}'], 'a*b*',
  'A generates any number of a symbols and B any number of b symbols. Concatenation puts all a symbols before all b symbols.');
mcq(3, 'For S→AB, A→a|ε, B→b|ε, which set is L(G)?',
  ['{ε,a,b,ab}', '{a,b,ab}', '{ε,ab}', 'a*b*'], '{ε,a,b,ab}',
  'A and B independently choose their terminal or ε production. The four combinations yield ε, a, b, and ab.');
mcq(3, 'In the grammar S→AB, A→a|ε, B→b|ε, which nonterminals are nullable?',
  ['A, B, and S', 'Only A and B', 'Only S', 'None'], 'A, B, and S',
  'A and B each derive ε directly. Then S derives ε through S→AB using both nullable variables.');
mcq(3, 'For S→AB, A→aA|ε, B→b, which string is not generated?',
  ['ba', 'b', 'ab', 'aaab'], 'ba',
  'A generates a*, then B contributes a final b, so strings must be a^n b. The string ba has a symbol after b and cannot be produced.');
mcq(3, 'A variable A is nullable if:',
  ['A⇒*ε', 'A produces only terminals', 'A appears in every sentential form', 'A has a unit production'], 'A⇒*ε',
  'Nullable means the nonterminal can derive the empty string in zero or more production steps.');
mcq(3, 'Consider S→AB, A→a|ε, B→b|ε. After eliminating ε-productions while preserving ε in the language, which rule for a new start symbol is needed?',
  ['S0→S|ε', 'S0→AB only', 'A→ε only', 'B→ε only'], 'S0→S|ε',
  'Because the original start S is nullable, a fresh start symbol with an ε alternative preserves the empty string while allowing ε-productions to be removed elsewhere.');
mcq(3, 'When eliminating a nullable variable B from production A→aBb, which replacement must be considered?',
  ['A→ab', 'A→b', 'A→a', 'A→ε only'], 'A→ab',
  'Since B may derive ε, omitting that nullable occurrence yields the alternative A→ab. The original production remains to derive strings where B contributes terminals.');
mcq(3, 'In grammar simplification, a generating nonterminal is one that:',
  ['Derives some terminal string', 'Is reachable from the start only', 'Derives ε only', 'Appears on a right-hand side'], 'Derives some terminal string',
  'A generating symbol can eventually produce a string containing terminals only, possibly ε depending on the convention. Reachability is a separate property.');
mcq(3, 'A nonterminal is reachable if:',
  ['It occurs in some sentential form derived from the start symbol', 'It derives a terminal string', 'It derives ε', 'It is the only symbol on a right-hand side'], 'It occurs in some sentential form derived from the start symbol',
  'Reachability concerns whether the symbol can appear from the start; a symbol can be generating but unreachable, or reachable but non-generating.');
mcq(3, 'A grammar contains a nonterminal U that is unreachable from S but derives terminal string xyz. Is U useful for L(G)?',
  ['No; it never appears in a derivation from S', 'Yes; it adds xyz to L(G)', 'Yes, if xyz is nonempty', 'Only if U is nullable'], 'No; it never appears in a derivation from S',
  'Productions for an unreachable symbol cannot participate in any derivation from the start. Its ability to generate terminals does not add strings to the grammar language.');
mcq(3, 'A nonterminal A is reachable from S but cannot derive any terminal string. What is its status?',
  ['Reachable but non-generating', 'Unreachable but generating', 'Nullable and useful', 'A terminal symbol'], 'Reachable but non-generating',
  'The premise gives reachability, while inability to derive a terminal string means A is non-generating. Both properties must be checked independently.');
mcq(3, 'Why should non-generating symbols generally be removed before checking reachability during grammar simplification?',
  ['Removing them can make productions and symbols unreachable', 'Reachability creates ε-productions', 'Generating symbols cannot be identified first', 'The order changes the language'], 'Removing them can make productions and symbols unreachable',
  'Once productions involving non-generating variables are removed, some remaining variables may no longer be reachable from the start; a second pass then removes them.');
mcq(3, 'A unit production has which form?',
  ['A→B, where A and B are nonterminals', 'A→a, where a is terminal', 'A→BC, where B,C are nonterminals', 'A→ε only'], 'A→B, where A and B are nonterminals',
  'A unit rule replaces one variable by exactly one variable. It is eliminated by transferring the target variable’s non-unit productions to the source.');
mcq(3, 'Given A→B, B→bC|a, eliminating the unit production A→B adds which productions for A?',
  ['A→bC and A→a', 'A→B only', 'A→b and A→C', 'A→ε'], 'A→bC and A→a',
  'The unit chain A⇒B can be bypassed by copying B’s non-unit alternatives to A, preserving the strings derivable through B.');
mcq(3, 'A grammar has A→A and A→a. What language does A generate?',
  ['{a}', '∅', 'a*', '{ε,a}'], '{a}',
  'The self-loop A→A adds no terminal symbols and may be repeated arbitrarily, but eventual termination must use A→a. Thus only a is generated.');
mcq(3, 'Which production form is allowed in Chomsky normal form?',
  ['A→BC or A→a', 'A→BCD', 'A→aB', 'A→B'], 'A→BC or A→a',
  'CNF productions have either two nonterminals on the right or one terminal. A start-symbol ε-production may be allowed under the standard exception when ε is in the language.');
mcq(3, 'Which grammar is already in Chomsky normal form?',
  ['S→AB|a; A→a; B→b', 'S→aAB; A→b', 'S→A; A→a', 'S→εA; A→b'], 'S→AB|a; A→a; B→b',
  'Every production is either a pair of nonterminals or one terminal. The other choices contain a long right-hand side, a unit rule, or a terminal mixed with a variable.');
mcq(3, 'In a CNF conversion, a terminal appearing in a right-hand side of length greater than one is usually replaced by:',
  ['A new variable that produces that terminal', 'ε', 'The start symbol', 'A unit production'], 'A new variable that produces that terminal',
  'For example, introduce T_a→a and replace a in longer right-hand sides by T_a, ensuring mixed terminal-variable strings no longer occur.');
mcq(3, 'How is a production A→BCD converted to binary branching while preserving its derivation?',
  ['Introduce X and use A→BX, X→CD', 'Replace it by A→B|C|D', 'Delete C', 'Use A→BCD as it is already CNF'], 'Introduce X and use A→BX, X→CD',
  'The new variable groups the final two symbols. Both resulting productions have exactly two nonterminals on their right-hand sides.');
mcq(3, 'For a CNF grammar with no ε-production, how many production applications occur in a parse tree deriving a string of length n≥1?',
  ['2n−1', 'n', '2n', 'n²'], '2n−1',
  'A binary parse tree with n terminal leaves has n−1 binary-variable nodes, plus n terminal-producing productions. The total is (n−1)+n=2n−1.');
mcq(3, 'In a CNF parse tree for a nonempty string of length n, how many variable-to-two-variable expansions occur?',
  ['n−1', 'n', '2n−1', '2^n'], 'n−1',
  'A full binary tree with n leaves has n−1 internal binary nodes. Each such node corresponds to a variable-to-two-variable production.');
mcq(3, 'Why is a fresh start variable introduced before some grammar transformations?',
  ['To preserve ε when the original start symbol appears on right-hand sides or is nullable', 'To make every grammar ambiguous', 'To remove all terminal symbols', 'To force the language to be finite'], 'To preserve ε when the original start symbol appears on right-hand sides or is nullable',
  'A new start symbol can isolate the start role and allow an ε-production only at the new start while safely removing nullable rules elsewhere.');
mcq(3, 'When converting a grammar to CNF, what language must the resulting grammar preserve?',
  ['The same language, with ε handled by the permitted start-symbol exception if necessary', 'Only strings of even length', 'The set of nonterminals', 'The set of parse trees exactly'], 'The same language, with ε handled by the permitted start-symbol exception if necessary',
  'Normal-form conversion changes the grammar’s structure but must preserve its terminal language, including ε when the original language contains it.');
mcq(3, 'For S→SS|a, how many distinct parse trees does the string aaa have?',
  ['2', '1', '3', '0'], '2',
  'The root can split aaa as a·aa or aa·a. Each two-symbol subtree has one split, giving exactly two distinct binary parse trees.');
mcq(3, 'A grammar has one parse tree for every string it generates. What property does it have?',
  ['It is unambiguous', 'It is left recursive', 'It is in CNF', 'It is regular'], 'It is unambiguous',
  'Unambiguous means each generated string has exactly one parse tree (equivalently, one leftmost derivation). This says nothing by itself about normal form or regularity.');
mcq(3, 'Can two different CFGs generate the same language while one is ambiguous and the other is unambiguous?',
  ['Yes; ambiguity is a property of a grammar, not just its language', 'No; ambiguity belongs only to languages', 'Only if the language is finite', 'Only if the grammars have different alphabets'], 'Yes; ambiguity is a property of a grammar, not just its language',
  'A language may have an ambiguous grammar and also an unambiguous grammar. Inherent ambiguity is a stronger property of a language, but ambiguity of one grammar does not prove it.');
mcq(3, 'For grammar E→E+E|id, how many parse trees does id+id+id have?',
  ['2', '1', '3', '0'], '2',
  'The expression can group as (id+id)+id or id+(id+id). Both groupings are permitted by the grammar and have distinct parse trees.');
mcq(3, 'Which grammar generates a+ and is unambiguous?',
  ['S→aS|a', 'S→SS|a', 'S→S|a', 'S→aS|Sa|ε'], 'S→aS|a',
  'Each recursive use contributes one leading a and the final production contributes one last a, giving a unique derivation for each positive length.');
mcq(3, 'For S→aS|a, how many leftmost derivations does a^5 have?',
  ['1', '2', '4', '5'], '1',
  'To generate five a symbols, apply S→aS exactly four times and then S→a. No other production sequence yields that length.');
mcq(3, 'A grammar has productions A→BC and B→b. Which role does A→BC play in a CNF parse tree?',
  ['It creates two child nonterminals B and C', 'It emits the terminal string BC', 'It is a unit production', 'It removes C'], 'It creates two child nonterminals B and C',
  'In CNF, a binary rule expands one variable node into two variable children. Terminals are emitted later through single-terminal productions.');
mcq(3, 'Which production is a unit production that must be removed for CNF?',
  ['A→B', 'A→a', 'A→BC', 'S→ε when ε is permitted'], 'A→B',
  'A unit production has exactly one nonterminal on its right-hand side. A→a and A→BC are valid CNF forms; the start ε-rule is a special exception.');
mcq(3, 'A derivation S⇒*lmw where l and m are terminals and w contains the only remaining nonterminal is:',
  ['A sentential form if it is derived from S', 'Always a terminal string', 'A parse tree', 'An ε-production'], 'A sentential form if it is derived from S',
  'A sentential form is any string of terminals and nonterminals derived from the start. It need not be fully terminal.');
mcq(3, 'A derivation is leftmost when each step replaces:',
  ['The leftmost nonterminal in the current sentential form', 'The rightmost terminal', 'Any terminal symbol', 'The start symbol only'], 'The leftmost nonterminal in the current sentential form',
  'The defining constraint is that the leftmost variable is expanded at every derivation step. A rightmost derivation instead always expands the rightmost variable.');
mcq(3, 'For S→AB, A→a|ε, B→b, which is a valid rightmost derivation of ab?',
  ['S⇒AB⇒Ab⇒ab', 'S⇒AB⇒aB⇒ab', 'S⇒b⇒ab', 'S⇒A⇒ab'], 'S⇒AB⇒Ab⇒ab',
  'The rightmost nonterminal in AB is B, so first use B→b; then replace the remaining A by a.');
mcq(3, 'For S→AB, A→a|ε, B→b, which is a valid leftmost derivation of b?',
  ['S⇒AB⇒B⇒b', 'S⇒AB⇒Ab⇒b', 'S⇒A⇒b', 'S⇒bB'], 'S⇒AB⇒B⇒b',
  'The leftmost variable A uses A→ε, leaving B, which then uses B→b.');
mcq(3, 'A parse tree’s yield is obtained by:',
  ['Reading its terminal leaves from left to right', 'Reading nonterminals from right to left', 'Listing productions alphabetically', 'Reading only the root label'], 'Reading its terminal leaves from left to right',
  'The ordered terminal leaves of a parse tree form the string generated by that tree.');
mcq(3, 'If a string has two different leftmost derivations in a CFG, what does that establish?',
  ['The grammar is ambiguous', 'The language is not context-free', 'The string is not generated', 'The grammar is in CNF'], 'The grammar is ambiguous',
  'Distinct leftmost derivations correspond to different parse trees for the same string, which is precisely grammar ambiguity.');
mcq(3, 'For S→aSbS|bSaS|ε, what is true of every generated string?',
  ['It has the same number of a and b symbols', 'It is a palindrome', 'It has even length and begins with a', 'It contains no adjacent equal symbols'], 'It has the same number of a and b symbols',
  'Each recursive production contributes one a and one b, and ε contributes neither. Therefore the counts remain equal in every generated word.');
mcq(3, 'Which string is generated by S→aSbS|bSaS|ε?',
  ['abba', 'aaab', 'aab', 'bbb'], 'abba',
  'Choose S→aSbS, then expand both inner S symbols to ε, yielding ab. To obtain abba, use the rule recursively on the second S to add bSaS⇒ba, giving abba.');
mcq(3, 'For S→aSbS|bSaS|ε, is the string ab generated?',
  ['Yes, by S⇒aSbS⇒ab', 'No; every nonempty word has length at least 4', 'No; the grammar only creates palindromes', 'Yes, but only as a terminal production'], 'Yes, by S⇒aSbS⇒ab',
  'Use S→aSbS at the root and replace both inner S occurrences by ε. The yield is ab.');
mcq(3, 'For S→0S1|1S0|ε, which string is not generated?',
  ['0110', '0011', '0101', '000111'], '0110',
  'Every nonempty derivation wraps the inner string with opposite symbols, so the first and last symbols must differ. 0110 begins and ends in 0, while the other choices can be built by successive opposite-symbol wraps.','CHALLENGING');
mcq(3, 'To convert A→BCD into CNF, which pair of productions is a valid replacement using a new nonterminal X?',
  ['A→BX and X→CD', 'A→B|C|D', 'A→BCD and X→ε', 'A→BC and D→X'], 'A→BX and X→CD',
  'The replacement preserves the ordered sequence BCD while splitting it into binary rules, each with exactly two nonterminals on its right-hand side.');
mcq(3, 'In CNF, which right-hand side is not permitted for a non-start variable?',
  ['ε', 'a', 'BC', 'A→a is allowed'], 'ε',
  'CNF permits a variable to produce one terminal or two variables; ε is excluded except possibly for a fresh start symbol when the language contains ε.');
mcq(3, 'A grammar has S→AB|ε, A→a, B→b, and S never appears on any right-hand side. Is it in CNF under the usual start-symbol exception?',
  ['Yes', 'No, because S→ε is never allowed', 'No, because A→a is invalid', 'No, because S→AB is a unit rule'], 'Yes',
  'All nonempty productions are either two variables or one terminal. The start symbol may produce ε when it does not occur on any right-hand side.');
mcq(3, 'If the original start symbol S appears on a right-hand side and the language includes ε, what is a standard CNF preparation step?',
  ['Introduce S0→S|ε as a fresh start symbol', 'Delete every ε-production including S', 'Make S a terminal', 'Replace S on right-hand sides by ε'], 'Introduce S0→S|ε as a fresh start symbol',
  'The fresh start symbol can preserve ε while ensuring the exceptional ε-rule’s left side does not occur on any right-hand side.');
mcq(3, 'For A→Aa|b, what language is generated from A?',
  ['{ba^n:n≥0}', '{a^n b:n≥0}', 'a*b*', '{a^n b^n:n≥0}'], '{ba^n:n≥0}',
  'Each recursive use adds an a to the right of A; terminating with A→b yields b followed by any number of a symbols.');
mcq(3, 'For S→Sa|a, which language is generated?',
  ['a+', 'a*', 'a*b*', '{a,aa}'], 'a+',
  'The base production contributes one a, and each recursive step appends one more a. Thus positive lengths, but not ε, are generated.');
mcq(3, 'For S→aSb|ab, which string is generated after two uses of the recursive production?',
  ['aaabbb', 'aabb', 'abab', 'ab'], 'aaabbb',
  'Starting with the base ab, each recursive application wraps one a on the left and one b on the right. Two wraps yield aaabbb.');
mcq(3, 'For S→aSb|ab, what is the language?',
  ['{a^n b^n:n≥1}', '{a^n b^n:n≥0}', 'a*b*', '{(ab)^n:n≥1}'], '{a^n b^n:n≥1}',
  'The base case gives one a and one b; every recursive step adds one matching pair while preserving all a symbols before all b symbols.');
mcq(3, 'For S→aS|bS|ε, what is the shortest generated string?',
  ['ε', 'a', 'b', 'ab'], 'ε',
  'The production S→ε terminates immediately, so the empty string is generated and is shorter than every nonempty derivation.');
mcq(3, 'For S→AB, A→aA|ε, B→bB|b, which language is generated?',
  ['a*b+', 'a*b*', 'a+b*', '{a^n b^n:n≥1}'], 'a*b+',
  'A produces any number of a symbols, including none; B produces at least one b. Their concatenation is a* followed by a nonempty b-run.');
mcq(3, 'Which production set generates all nonempty strings over {a,b}?',
  ['S→aS|bS|a|b', 'S→aS|ε', 'S→abS|ε', 'S→SS|ε'], 'S→aS|bS|a|b',
  'The recursive rules add any chosen leading symbol and the base rules terminate with either a or b. No empty string is generated.');
mcq(3, 'Which production set generates all strings over {a,b}, including ε?',
  ['S→aS|bS|ε', 'S→aS|b', 'S→abS|ab', 'S→a|b'], 'S→aS|bS|ε',
  'Each recursive rule adds one arbitrary symbol, and ε can terminate at any point, yielding every finite string including the empty one.');
mcq(3, 'For a grammar with productions S→AB, A→a, B→b, what is the yield of the parse tree rooted at S?',
  ['ab', 'ba', 'AB', 'ε'], 'ab',
  'The ordered children of S are A then B; their terminal productions yield a then b, so the left-to-right leaf sequence is ab.');
mcq(3, 'In the grammar S→AB, A→a|ε, B→b, which nonterminal is not nullable?',
  ['B', 'A', 'S', 'All are nullable'], 'B',
  'A derives ε directly and S can derive ε through both nullable children, but B has only the terminal production b.');
mcq(3, 'A CFG has a unit chain S→A, A→B, B→b. After unit-production elimination, which production must be available for S?',
  ['S→b', 'S→A', 'S→B only', 'S→ε'], 'S→b',
  'The unit chain allows S to derive B and then b. Eliminating unit rules copies B’s non-unit production to S, yielding S→b.');
mcq(3, 'A grammar contains A→B, B→C, C→c|D, D→d. Which terminal productions are inherited by A after unit elimination?',
  ['A→c and A→d', 'A→B and A→C', 'A→C only', 'A→ε'], 'A→c and A→d',
  'The unit closure from A reaches B, C, and D. Their non-unit terminal productions are C→c and D→d, which are copied to A.');
mcq(3, 'A nullable variable appears twice in A→BCB, with B nullable and C nonnullable. Which omission variants are generated when eliminating ε-productions?',
  ['A→BCB, A→CB, A→BC, and A→C', 'Only A→BCB and A→C', 'A→B and A→C', 'Only A→ε'], 'A→BCB, A→CB, A→BC, and A→C',
  'Each occurrence of nullable B may independently be kept or omitted. The four subsets of the two B occurrences yield the original, either single-B form, and C.');
mcq(3, 'When removing ε-productions, why can a rule A→ε not simply be deleted without adding alternatives?',
  ['Occurrences of A in other right-hand sides may need to be omitted to preserve strings', 'It would make the grammar ambiguous', 'It would create a unit production', 'It changes terminals into variables'], 'Occurrences of A in other right-hand sides may need to be omitted to preserve strings',
  'If A was nullable, any production containing A could derive a string with that occurrence absent. The corresponding omission variants preserve those derivations.');
mcq(3, 'A CFG’s start variable derives ε, but ε is removed during simplification. Which part of the language is then lost unless specially preserved?',
  ['The empty string', 'Every nonempty string', 'All strings beginning in a terminal', 'All parse trees'], 'The empty string',
  'Removing a start ε-production removes ε from the generated language. A fresh start symbol with an ε alternative preserves it when required.');
mcq(3, 'For S→SS|a, how many parse trees does a string of four a symbols have?',
  ['5', '2', '4', '6'], '5',
  'Each parse tree corresponds to a full binary parenthesization of four leaves. The number is the Catalan number C3=5.','CHALLENGING');
mcq(3, 'For S→SS|a, how many parse trees does aa have?',
  ['1', '2', '0', '3'], '1',
  'The root must split the two terminal leaves as a·a, and each leaf uses S→a. There is only one such binary tree.');
mcq(3, 'For S→SS|a, how many parse trees does aaa have?',
  ['2', '1', '3', '4'], '2',
  'The root split can be a·aa or aa·a. These are the two distinct binary parenthesizations of three leaves.');
mcq(3, 'For S→SS|a, what language is generated?',
  ['a+', 'a*', '{a,aa}', 'The empty language'], 'a+',
  'The base case contributes one a and each S→SS combines two nonempty generated strings. Thus every positive length is generated, but ε is not.');
mcq(3, 'For S→SS|a, what is the leftmost derivation pattern for aaaa?',
  ['S⇒SS⇒aS⇒aSS⇒aaS⇒aaSS⇒aaaS⇒aaaa', 'S⇒ε⇒aaaa', 'S⇒a⇒aaaa', 'S⇒SS⇒SSSS⇒aaaa'], 'S⇒SS⇒aS⇒aSS⇒aaS⇒aaSS⇒aaaS⇒aaaa',
  'The derivation repeatedly expands the leftmost S into SS and terminates each leftmost leaf with a. This yields four terminal leaves.');
mcq(3, 'For S→aS|Sb|ab, which derivation yields a^2b^3?',
  ['S⇒Sb⇒Sbb⇒aSbb⇒aabbb', 'S⇒aS⇒aaS⇒aab', 'S⇒ab⇒aabbb', 'S⇒bS⇒aabbb'], 'S⇒Sb⇒Sbb⇒aSbb⇒aabbb',
  'Two applications of S→Sb add two trailing b symbols, then S→aS adds an a and the base S→ab supplies the remaining a and b.');
mcq(3, 'For S→aS|Sb|ab, how many distinct derivation choices can produce a^2b^3?',
  ['More than one ordering of the a- and b-adding rules', 'Exactly one, because the grammar is unambiguous', 'Zero', 'Five terminal alternatives'], 'More than one ordering of the a- and b-adding rules',
  'The rules aS and Sb may be applied in different orders while producing the same counts and terminal order. For instance, an a can be added before or after adding a trailing b.');
mcq(3, 'For S→(S)S|ε, what language is generated over parentheses?',
  ['Balanced-parenthesis strings', 'All strings over {(,)}', 'Strings with equal numbers of parentheses in any order', 'Only the empty string'], 'Balanced-parenthesis strings',
  'The production wraps a balanced string in a matched pair and then concatenates another balanced string. The ε rule supplies the empty balanced string.');
mcq(3, 'Which string is generated by S→(S)S|ε?',
  ['(()())', '())(', '((()', ')(()'], '(()())',
  'The string (()()) is balanced: the outer pair contains ()() as balanced content. Each matched pair and concatenation is generated by the grammar.');
mcq(3, 'In the balanced-parentheses grammar S→(S)S|ε, what is the derivation of the empty string?',
  ['S⇒ε', 'S⇒(S)S⇒ε', 'It cannot be derived', 'S⇒SS⇒ε'], 'S⇒ε',
  'The production S→ε directly derives the empty string, which is the base case for balanced sequences.');
mcq(3, 'For S→0S0|1S1|ε, which language subset is certainly generated?',
  ['All even-length binary palindromes', 'All binary strings of even length', 'All strings with equal counts of 0 and 1', 'All strings ending in 0'], 'All even-length binary palindromes',
  'Starting from ε and repeatedly adding matching endpoint symbols yields every even-length palindrome. Odd-length palindromes also arise only if one-symbol base rules are included.');
mcq(3, 'For S→0S0|1S1|0|1|ε, what is the shortest nonempty generated string?',
  ['0 or 1', '00 only', '01', 'No nonempty string'], '0 or 1',
  'The grammar includes the base productions S→0 and S→1, so either one-symbol string is a shortest nonempty yield.');
mcq(3, 'A grammar has S→aS|ε. How many parse trees does a^n have?',
  ['Exactly one for each n≥0', 'Two for every n≥1', 'n! for each n', 'No parse tree for ε'], 'Exactly one for each n≥0',
  'For n>0, the first n−1 steps must use S→aS and the last uses S→ε. For n=0, the start uses S→ε immediately; each yield has one tree.');
mcq(3, 'A sentential form contains both terminals and nonterminals. Which statement is correct?',
  ['It may occur partway through a derivation and need not belong to L(G)', 'It is necessarily a terminal string in L(G)', 'It is not allowed in a CFG derivation', 'It must be the start symbol'], 'It may occur partway through a derivation and need not belong to L(G)',
  'A sentential form is any intermediate string derived from the start. Only a form consisting entirely of terminals is a generated string in the language.');
mcq(3, 'For CFG S→aS|b, which strings belong to the language?',
  ['b, ab, aab, aaab, …', 'a, aa, aaa, …', 'a*b*', 'All strings ending in b'], 'b, ab, aab, aaab, …',
  'Every derivation uses zero or more aS steps followed by the terminating rule S→b, giving exactly a^n b for n≥0.');
mcq(3, 'Which feature makes a grammar context-free?',
  ['Every production has a single nonterminal on its left-hand side', 'Every right-hand side has length at most one', 'Every nonterminal produces ε', 'Every derivation is leftmost'], 'Every production has a single nonterminal on its left-hand side',
  'A context-free production has the form A→α, where A is one nonterminal and α is any string of terminals and nonterminals, possibly ε.');
mcq(3, 'In a CFG, what does a production A→ε mean?',
  ['A may be replaced by the empty string', 'A is removed from the grammar', 'A becomes a terminal symbol', 'The language is empty'], 'A may be replaced by the empty string',
  'The empty right-hand side permits a derivation step that deletes A without emitting terminals. It does not imply the whole language is empty.');
mcq(3, 'Which strings are included in L(G) for a CFG G?',
  ['Terminal-only strings derivable from the start variable', 'All sentential forms', 'All right-hand sides of productions', 'All strings over the terminal alphabet'], 'Terminal-only strings derivable from the start variable',
  'The language consists precisely of terminal strings derivable from the designated start symbol. Intermediate forms may still contain variables.');
mcq(3, 'In a parse tree for a CFG, what labels the root?',
  ['The start nonterminal', 'The first terminal of the yield', 'The last production used', 'The empty string'], 'The start nonterminal',
  'A derivation begins at the start symbol, so the parse tree root is labeled by that nonterminal.');
mcq(3, 'If a CFG has two different production choices for a nonterminal, is it necessarily ambiguous?',
  ['No; ambiguity requires two parse trees for the same terminal string', 'Yes, every alternative causes ambiguity', 'Yes, if either rule is recursive', 'No, CFGs cannot be ambiguous'], 'No; ambiguity requires two parse trees for the same terminal string',
  'A grammar may have alternatives that generate disjoint sets of strings. Ambiguity occurs only when the same string has multiple parse trees.');
mcq(3, 'Can an ambiguous CFG generate a regular language?',
  ['Yes; for example S→SS|a generates a+', 'No; ambiguity implies nonregularity', 'Only if the language is finite', 'Only if it has no recursion'], 'Yes; for example S→SS|a generates a+',
  'The grammar S→SS|a is ambiguous for sufficiently long strings, yet its language is the regular language of one or more a symbols.');
mcq(3, 'A CFG is left-recursive if:',
  ['A⇒+Aα for some nonempty derivation and string α', 'Every production starts with a terminal', 'Its parse trees are unique', 'It derives only leftmost strings'], 'A⇒+Aα for some nonempty derivation and string α',
  'Left recursion means a nonterminal can derive a sentential form beginning with itself. It may be immediate (A→Aα) or indirect.');
mcq(3, 'Does left recursion by itself prove that a CFG is ambiguous?',
  ['No; left-recursive grammars may be unambiguous', 'Yes, every left-recursive grammar is ambiguous', 'Only if the language is infinite', 'Only for terminal alphabet size two'], 'No; left-recursive grammars may be unambiguous',
  'For example, E→E+id|id is left recursive but generates each sequence of ids separated by plus signs with a unique left-associated parse.');
mcq(3, 'Which grammar is left recursive but unambiguous for one or more id tokens separated by +?',
  ['E→E+id|id', 'E→E+E|id', 'E→idE|ε', 'E→E|id'], 'E→E+id|id',
  'Each recursion appends exactly one +id to a prior expression, fixing the grouping to the left. The alternative E→E+E permits multiple groupings.');
mcq(3, 'For grammar S→a|b, does having two productions make it ambiguous?',
  ['No; the two rules generate different one-symbol strings', 'Yes; any two rules cause ambiguity', 'Yes; because a and b are terminals', 'No; the grammar is not context-free'], 'No; the two rules generate different one-symbol strings',
  'The strings a and b each have one parse tree. No single terminal string has two derivations, so the grammar is unambiguous.');
mcq(3, 'If a terminal string has two distinct parse trees, what must be true of its leftmost derivations?',
  ['There are at least two distinct leftmost derivations', 'There is exactly one leftmost derivation', 'There are no leftmost derivations', 'Leftmost derivations are undefined'], 'There are at least two distinct leftmost derivations',
  'Each parse tree determines a unique leftmost derivation. Distinct trees for the same yield therefore provide distinct leftmost derivations.');
mcq(3, 'Which string is a sentential form but not a terminal string for S→aS|b?',
  ['aaS', 'aab', 'b', 'ab'], 'aaS',
  'The derivation S⇒aS⇒aaS reaches aaS, which still contains the nonterminal S. A terminal string contains no variables.');
mcq(3, 'In a CFG derivation, terminals can be rewritten by productions?',
  ['No; only nonterminals are replaced', 'Yes, if they occur on the left side', 'Only after the start symbol is removed', 'Only in Chomsky normal form'], 'No; only nonterminals are replaced',
  'A production’s left-hand side is a nonterminal. Terminals appear in sentential forms as fixed symbols and are never rewritten.');
mcq(3, 'A grammar production A→BC contains which number of symbols on its left-hand side?',
  ['One nonterminal', 'Two nonterminals', 'One terminal', 'No symbols'], 'One nonterminal',
  'Context-free grammars require exactly one nonterminal on the left-hand side, regardless of the right-hand side length.');
mcq(3, 'A context-free grammar may have a right-hand side that is:',
  ['Any finite string of terminals and nonterminals, including ε', 'Only one terminal', 'Only two nonterminals', 'A string containing no terminals'], 'Any finite string of terminals and nonterminals, including ε',
  'Unlike CNF, a general CFG imposes no length restriction on the right-hand side and permits ε-productions.');

// Topic 5: pushdown automata, stack traces, and grammar equivalence.
mcq(4, 'What memory structure distinguishes a pushdown automaton from a finite automaton?',
  ['An unbounded stack with access to its top', 'A second input tape', 'A queue with random access', 'A finite counter only'], 'An unbounded stack with access to its top',
  'A PDA has finite control plus a last-in, first-out stack. The stack can grow without a fixed bound, but only its top is directly accessed.');
mcq(4, 'A PDA transition δ(q,a,X) contains (p,γ). Under the replace-top convention, what happens?',
  ['Consume a, pop X, push γ, and enter p', 'Consume X from the input and push a', 'Read a without examining the stack', 'Replace the entire stack by γ'], 'Consume a, pop X, push γ, and enter p',
  'A transition reads one input symbol (or ε), examines and removes the top symbol X, pushes the replacement string γ, and changes control state to p.');
mcq(4, 'What does an ε-transition in a PDA do?',
  ['Changes state and/or stack without consuming input', 'Consumes the next input symbol ε', 'Clears the whole stack', 'Accepts immediately'], 'Changes state and/or stack without consuming input',
  'The transition may be taken without advancing the input head; it can still inspect and update the stack according to its rule.');
mcq(4, 'A PDA is in state q with stack top X and next input symbol a. A transition requires input b instead. What happens on this branch?',
  ['The branch cannot take that transition', 'It consumes a and pretends it was b', 'It skips both symbols', 'It accepts by default'], 'The branch cannot take that transition',
  'A transition is enabled only when its input label matches the next input symbol (or is ε) and its stack-top requirement matches.');
mcq(4, 'Which language is a standard example recognized by a PDA but not by any finite automaton?',
  ['{a^n b^n:n≥0}', '{a,b}*', 'a*b*', 'Strings ending in a'], '{a^n b^n:n≥0}',
  'A PDA pushes one marker per a and pops one per b, checking equality of the two unbounded block lengths. This language is nonregular.');
mcq(4, 'How can a PDA recognize {a^n b^n:n≥0} by stack behavior?',
  ['Push one marker for each a, then pop one for each b and accept when input and markers finish together', 'Push for every symbol and never pop', 'Count a and b in finite control only', 'Pop a marker for each a and push for each b'], 'Push one marker for each a, then pop one for each b and accept when input and markers finish together',
  'The stack stores the number of a symbols. The machine switches to a b-reading phase and removes one marker per b; mismatched counts or order leave input or stack unmatched.');
mcq(4, 'For the language {a^n b^n:n≥0}, what should a PDA do when it reads an a after it has entered the b-reading phase?',
  ['Reject that computation branch', 'Push another marker', 'Return to the a-reading phase', 'Ignore the symbol'], 'Reject that computation branch',
  'The language requires all a symbols before all b symbols. An a after the phase switch violates the required order and cannot be repaired by later input.');
mcq(4, 'A PDA pushes X for each a, then reads b symbols by popping X. If the stack reaches its bottom marker before the input ends, what does this indicate for {a^n b^n}?',
  ['There are more b symbols than a symbols', 'There are more a symbols than b symbols', 'The input is balanced', 'The string is necessarily ε'], 'There are more b symbols than a symbols',
  'Each b consumes one stored a. Running out of X markers while b input remains means the b-block is longer than the a-block.');
mcq(4, 'If input ends while X markers remain above the stack-bottom marker in the a^n b^n PDA, what does this indicate?',
  ['There are more a symbols than b symbols', 'There are more b symbols than a symbols', 'The counts are equal', 'The input had no a symbols'], 'There are more a symbols than b symbols',
  'Every b should remove one X. Remaining X markers mean some pushed a markers were never matched by b symbols.');
mcq(4, 'A nondeterministic PDA accepts by final state. What is the acceptance condition?',
  ['At least one computation consumes all input and ends in a final state', 'Every computation must end in a final state', 'The stack must be empty before input is read', 'Any computation reaching a final state accepts even with unread input'], 'At least one computation consumes all input and ends in a final state',
  'Nondeterministic acceptance is existential, but the complete input must be consumed and the ending control state must be final.');
mcq(4, 'A PDA accepts by empty stack. What must be true at acceptance?',
  ['All input has been consumed and the stack is empty', 'The control state is final regardless of unread input', 'The stack contains its bottom symbol', 'At least one input symbol remains'], 'All input has been consumed and the stack is empty',
  'Acceptance by empty stack requires the computation to finish reading the input with no stack symbols remaining (subject to the chosen bottom-marker convention).');
mcq(4, 'For nondeterministic PDAs, acceptance by final state and acceptance by empty stack have what relationship?',
  ['They define the same class of languages after suitable machine conversions', 'Empty-stack acceptance is strictly more powerful', 'Final-state acceptance is strictly more powerful', 'They are equivalent only for deterministic PDAs'], 'They define the same class of languages after suitable machine conversions',
  'A nondeterministic PDA can be augmented with states and stack markers to convert between the two acceptance conventions without changing its language class.');
mcq(4, 'In the standard CFG-to-PDA construction, what is initially placed on the stack?',
  ['The grammar start variable (above a bottom marker if used)', 'The entire input string', 'Every terminal symbol', 'An accepting state'], 'The grammar start variable (above a bottom marker if used)',
  'The PDA begins by simulating a derivation from the grammar start symbol. It nondeterministically expands variables and matches terminals against input.');
mcq(4, 'In the standard PDA simulation of a CFG, how is a variable A on top of the stack handled?',
  ['Nondeterministically replace it by the right-hand side of one production for A', 'Read A as an input symbol', 'Pop it permanently without replacement', 'Move to a final state for every A'], 'Nondeterministically replace it by the right-hand side of one production for A',
  'Choosing a production simulates a grammar derivation step. The pushed symbols are later expanded or matched against input terminals.');
mcq(4, 'In a CFG-simulating PDA, when a terminal t is on top of the stack, what is the matching action?',
  ['Consume t from input and pop t from the stack', 'Push another t and consume nothing', 'Pop t without checking input', 'Replace t by the start variable'], 'Consume t from input and pop t from the stack',
  'The simulated derivation’s terminal yield must match the input in order. A terminal stack symbol is removed only when the next input symbol is identical.');
mcq(4, 'Why is the PDA in the standard CFG construction nondeterministic?',
  ['It may need to guess which production will lead to a match with the remaining input', 'A CFG has infinitely many productions', 'The stack has finite size', 'Input symbols cannot be read deterministically'], 'It may need to guess which production will lead to a match with the remaining input',
  'When a variable has multiple productions, the machine explores alternatives. An accepting branch corresponds to a successful derivation whose yield matches the input.');
mcq(4, 'What does an accepting computation of the CFG-simulating PDA correspond to?',
  ['A derivation of the input string from the grammar start symbol', 'A derivation of ε only', 'A path through every production exactly once', 'A parse tree with no terminals'], 'A derivation of the input string from the grammar start symbol',
  'Variable expansions simulate grammar productions, and terminal matches ensure the resulting yield equals the full input.');
mcq(4, 'Which statement about the language classes of CFGs and nondeterministic PDAs is correct?',
  ['They characterize exactly the context-free languages', 'Every PDA language is regular', 'Every CFG language is finite', 'PDAs recognize all decidable languages'], 'They characterize exactly the context-free languages',
  'A language is context-free exactly when some nondeterministic pushdown automaton recognizes it; standard constructions convert between CFGs and NPDAs.');
mcq(4, 'Why can a PDA recognize balanced parentheses using its stack?',
  ['It pushes an opening marker and pops it when a matching closing parenthesis is read', 'It stores the entire input in finite control', 'It ignores nesting depth', 'It pushes on both opening and closing symbols'], 'It pushes an opening marker and pops it when a matching closing parenthesis is read',
  'The stack records unmatched opening parentheses. A closing parenthesis must match the most recent unmatched opening one, enforcing nested balance.');
mcq(4, 'For balanced parentheses, what should a PDA do if it reads ) while the stack has no unmatched opening-parenthesis marker?',
  ['Reject that branch', 'Push an opening marker', 'Ignore the symbol', 'Accept immediately'], 'Reject that branch',
  'A closing parenthesis without a corresponding earlier unmatched opening parenthesis violates prefix balance and cannot be repaired by later input.');
mcq(4, 'For balanced parentheses, why must a PDA reject if input ends while opening markers remain on the stack?',
  ['Some opening parentheses have no matching closing parenthesis', 'The input contains too many closing parentheses', 'The string is empty', 'A PDA cannot accept with a nonempty stack'], 'Some opening parentheses have no matching closing parenthesis',
  'Each unmatched opening marker represents a parenthesis still awaiting a close. A balanced string must finish with no such markers remaining.');
mcq(4, 'A PDA recognizes palindromes over {a,b} by pushing symbols, then nondeterministically guessing the midpoint. What must it do after the guess?',
  ['Pop and compare one stack symbol for each remaining input symbol', 'Clear the stack without reading input', 'Push the suffix onto a second stack', 'Enter a final state immediately'], 'Pop and compare one stack symbol for each remaining input symbol',
  'After guessing the center, the remaining suffix must match the reverse of the stored prefix. Pairwise comparison by popping enforces this condition.');
mcq(4, 'Why is nondeterministic midpoint guessing useful for an even-length palindrome?',
  ['The PDA can choose the split between the two equal-length halves without a marker in the input', 'The midpoint is always the first symbol', 'The stack can look below its top', 'The PDA can reread the input'], 'The PDA can choose the split between the two equal-length halves without a marker in the input',
  'There is no explicit separator identifying the center. Nondeterminism lets one computation branch guess it; an incorrect guess fails comparison or full-input acceptance.');
mcq(4, 'Which language can a one-stack PDA recognize by pushing a’s and popping them on b’s?',
  ['{a^n b^n:n≥0}', '{a^n b^n c^n:n≥0}', '{ww:w∈{a,b}*}', '{a^n b^n c^n:n≥1}'], '{a^n b^n:n≥0}',
  'The stack stores an unbounded count of a symbols and matches it against the following b block. Matching three independent blocks or copying arbitrary w exceeds this simple one-stack strategy.');
mcq(4, 'A PDA reads a^i b^j c^k and pushes one marker per b, then pops one per c. Which condition can it test directly?',
  ['j=k, while ignoring the initial a-block', 'i=j=k', 'i=k and j arbitrary', 'i+j=k for all orders'], 'j=k, while ignoring the initial a-block',
  'The stack count is determined by b symbols and consumed by c symbols. The initial a symbols can be read without affecting that count.');
mcq(4, 'Which language is naturally recognized by a PDA that pushes for each 0 and pops for each later 1?',
  ['{0^n1^n:n≥0}', '{0^n1^m:n,m≥0}', '{0^n1^n2^n:n≥0}', '{ww:w∈{0,1}*}'], '{0^n1^n:n≥0}',
  'One stack marker per 0 allows the machine to match each with one 1, while a state change enforces that all zeroes precede all ones.');
mcq(4, 'A PDA nondeterministically chooses between a branch for L1 and one for L2. Which language can it recognize if the branches accept those languages?',
  ['L1∪L2', 'L1∩L2 only', 'L1−L2 only', 'L1L2 only'], 'L1∪L2',
  'An input is accepted if at least one computation branch accepts. Choosing one of the two machines at the start therefore recognizes their union.');
mcq(4, 'Why can an NPDA recognize the union of two context-free languages?',
  ['It can nondeterministically choose which language’s PDA to simulate', 'It needs two stacks simultaneously', 'The union of CFLs is not context-free', 'It must accept only if both machines accept'], 'It can nondeterministically choose which language’s PDA to simulate',
  'The initial nondeterministic choice starts one of the two PDA computations. Existential acceptance matches membership in either language.');
mcq(4, 'Which statement compares deterministic and nondeterministic PDAs?',
  ['NPDAs recognize all CFLs, while DPDAs recognize a proper subclass', 'DPDAs recognize all CFLs, NPDAs only regular languages', 'They recognize exactly the same languages', 'NPDAs recognize all recursive languages'], 'NPDAs recognize all CFLs, while DPDAs recognize a proper subclass',
  'Nondeterministic stack choices are essential for some context-free languages, such as palindromes without a center marker. Deterministic context-free languages form a proper subset of CFLs.');
mcq(4, 'Which example is context-free but not deterministic context-free under the usual endmarker-free formulation?',
  ['Palindromes over {a,b} with no middle marker', '{a^n b^n:n≥0}', 'a*b*', 'Strings ending in 1'], 'Palindromes over {a,b} with no middle marker',
  'A PDA must guess the midpoint of an unmarked palindrome. A deterministic machine cannot know when to switch from pushing to comparing; an NPDA can guess.','CHALLENGING');
mcq(4, 'Every DFA language can be recognized by a PDA. What can the PDA do with its stack?',
  ['Leave the stack unchanged and simulate the DFA in finite control', 'Push one symbol for every input and never pop', 'Use the stack to read input backward', 'Replace its states by terminals'], 'Leave the stack unchanged and simulate the DFA in finite control',
  'A PDA can ignore its extra memory and use its finite control and transitions exactly as a DFA does, so all regular languages are context-free.');
mcq(4, 'A PDA has stack top X and transition that replaces X by YZ, with Y at the top under the stated convention. After the move, which symbol is inspected next?',
  ['Y', 'Z', 'X', 'The bottom marker'], 'Y',
  'The replacement string is pushed so that its first symbol Y is the new top. The next transition therefore examines Y.');
mcq(4, 'A PDA’s stack is LIFO. Which access is permitted in a standard PDA transition?',
  ['Inspect and replace only the top stack symbol', 'Inspect any stack position by index', 'Read the bottom symbol without popping', 'Swap arbitrary internal stack symbols'], 'Inspect and replace only the top stack symbol',
  'The stack provides last-in, first-out access. A transition depends on the top symbol and cannot inspect arbitrary deeper positions.');
mcq(4, 'What does an undefined transition in one NPDA branch imply?',
  ['That branch halts and rejects; other branches may still accept', 'The whole machine accepts', 'The stack is reset', 'All other branches are erased'], 'That branch halts and rejects; other branches may still accept',
  'A branch with no applicable move cannot continue. Nondeterministic acceptance remains existential, so a different accepting branch can still accept the input.');
mcq(4, 'A PDA accepts by final state. Does it have to empty its stack?',
  ['No; acceptance is determined by consuming input and ending in a final state', 'Yes, the stack must be empty', 'Only for nonempty inputs', 'Only if it is deterministic'], 'No; acceptance is determined by consuming input and ending in a final state',
  'Under final-state acceptance, the stack may contain symbols at the end. The acceptance convention checks input exhaustion and final control state.');
mcq(4, 'A PDA accepts by empty stack. Does its control state have to be final?',
  ['No; empty-stack acceptance does not require a final control state', 'Yes, always', 'Only if the input is ε', 'Only for nondeterministic machines'], 'No; empty-stack acceptance does not require a final control state',
  'The criterion is that the full input is consumed and the stack is empty. The current state’s final/nonfinal label is irrelevant under this convention.');
mcq(4, 'A CFG G generates L. What does CFG–PDA equivalence guarantee?',
  ['There exists an NPDA recognizing exactly L', 'There exists a DFA recognizing L', 'Every grammar derivation has a deterministic stack trace', 'L must be regular'], 'There exists an NPDA recognizing exactly L',
  'Every context-free language generated by a CFG can be recognized by an NPDA, and every NPDA language has an equivalent CFG.');
mcq(4, 'Why does a PDA for {a^n b^n c^n:n≥0} not follow from the usual one-stack matching strategy?',
  ['One stack cannot independently retain and compare all three unbounded counts in the required order', 'The language contains no terminal symbols', 'PDA transitions cannot read a symbol', 'The language is finite'], 'One stack cannot independently retain and compare all three unbounded counts in the required order',
  'A single stack can match one unbounded block against a later block, but after popping to compare the second block it has lost the count needed for the third. The language is not context-free.','CHALLENGING');
mcq(4, 'A PDA is designed for L={wcw^R:w∈{a,b}*}. What should it do before reading the separator c?',
  ['Push each symbol of w onto the stack', 'Pop one symbol for each input symbol', 'Ignore all input symbols', 'Push the separator c'], 'Push each symbol of w onto the stack',
  'The stack stores the first half in reverse order of access. After the separator, the machine can compare the remaining input against the popped symbols.');
mcq(4, 'After the separator c in the PDA for {wcw^R}, what must each suffix symbol do?',
  ['Match and pop the current stack-top symbol', 'Push a copy of itself', 'Be ignored', 'Match the bottom marker only'], 'Match and pop the current stack-top symbol',
  'The suffix must be the reverse of the stored prefix. Matching the top symbol and popping it enforces the reverse order.');
mcq(4, 'For the language {wcw^R:w∈{a,b}*}, what string corresponds to w=ab?',
  ['abcba', 'ab c ab', 'abccba', 'bacab'], 'abcba',
  'The separator form is w c w^R. For w=ab, its reversal is ba, giving ab·c·ba=abcba.');
mcq(4, 'Why can an NPDA recognize even-length palindromes without a separator?',
  ['It nondeterministically guesses the midpoint and then compares the second half with the stack', 'It scans the input twice', 'It stores the whole input in finite control', 'It uses a queue'], 'It nondeterministically guesses the midpoint and then compares the second half with the stack',
  'Before the guess it pushes symbols; after the guess it pops and compares. A correct guess yields an accepting branch exactly for palindromes.');
mcq(4, 'For a PDA matching a^n b^n, what stack action handles the n=0 case when acceptance is by final state?',
  ['Allow the start configuration to accept ε', 'Push one marker even though no a is read', 'Require one b', 'Reject ε'], 'Allow the start configuration to accept ε',
  'The language includes ε for n=0. The machine must accept without reading input, for example by making its initial state final with the bottom marker unchanged.');
mcq(4, 'A PDA for {a^n b^n:n≥1} differs from one for n≥0 in what way?',
  ['It must reject ε and require at least one matched pair', 'It must accept every string', 'It no longer needs a stack', 'It accepts only when the stack is nonempty'], 'It must reject ε and require at least one matched pair',
  'The positive-index language excludes the empty input. Control states can ensure at least one a was pushed and one corresponding b was read.');
mcq(4, 'Which language can be checked by pushing one marker per a and allowing extra b symbols after the stack returns to bottom?',
  ['{a^n b^m:n≤m}', '{a^n b^m:n>m}', '{a^n b^n c^n}', '{a^n b^m:m=2n and b precedes a}'], '{a^n b^m:n≤m}',
  'The first n b symbols pop the n markers. Once the stack reaches bottom, additional b symbols are allowed, so m may exceed n but cannot be smaller.');
mcq(4, 'For {a^n b^m:n≥m}, what happens to stack markers after all b symbols have been read?',
  ['Zero or more unmatched a-markers may remain', 'The stack must be empty', 'The stack must contain more markers than the input length', 'The PDA must read a c'], 'Zero or more unmatched a-markers may remain',
  'Each b removes one a-marker. If n≥m, all b symbols can be matched and any excess a-markers remain; acceptance can test that no underflow occurred.');
mcq(4, 'A PDA recognizes {a^i b^j c^k:i=j or j=k}. How can nondeterminism help?',
  ['Choose at the start whether to match a with b or b with c', 'It stores all three counts simultaneously in finite control', 'It reverses the input', 'It uses two stacks'], 'Choose at the start whether to match a with b or b with c',
  'The language is a union of two context-free conditions. One branch pushes for a and pops for b; the other ignores a and matches b against c.');
mcq(4, 'Which language is recognized by a PDA that pushes for each b and pops for each following c, while allowing any initial a-prefix?',
  ['{a^i b^n c^n:i,n≥0}', '{a^n b^n c^n:n≥0}', '{a^i b^j c^k:i=j}', '{b^n c^m:n≠m}'], '{a^i b^n c^n:i,n≥0}',
  'The initial a symbols do not affect the stack count. Each b contributes a marker and each c removes one, enforcing equal b and c block lengths.');
mcq(4, 'A PDA reads strings of the form b^n a^n. Which phase order is appropriate?',
  ['Push on b symbols, then pop on a symbols', 'Push on a symbols, then pop on b symbols', 'Pop on both blocks', 'Use no phase change'], 'Push on b symbols, then pop on a symbols',
  'The first block is b, so its count must be stored before the later a block is matched by popping. A state change enforces the block order.');
mcq(4, 'What is the purpose of a stack-bottom marker in many PDA constructions?',
  ['To detect when all pushed symbols have been removed without confusing an empty stack with a missing top', 'To store the entire input', 'To mark the midpoint automatically', 'To create an additional input symbol'], 'To detect when all pushed symbols have been removed without confusing an empty stack with a missing top',
  'A distinguished bottom marker remains beneath pushed symbols. Its exposure signals that the auxiliary stack content has been exhausted.');
mcq(4, 'A transition δ(q,ε,X)=(p,YX) is taken. What happens to the unread input?',
  ['It remains unchanged', 'One input symbol is consumed', 'The entire input is consumed', 'The first X is consumed from input'], 'It remains unchanged',
  'The input label ε means no input symbol is read. The stack top X is replaced by YX and the control changes to p.');
mcq(4, 'A PDA transition uses an input label a and stack-top label X. If the next input symbol is a but the stack top is Y≠X, is the move enabled?',
  ['No; both the input label and stack-top condition must match', 'Yes; matching input is enough', 'Yes; stack symbols are ignored', 'Only if Y is the bottom marker'], 'No; both the input label and stack-top condition must match',
  'A transition is enabled only when the current state, next input symbol (or ε), and required stack-top symbol all agree.');
mcq(4, 'A PDA with a finite stack alphabet can still use unbounded memory because:',
  ['The stack can contain arbitrarily many copies of its finite set of symbols', 'The stack alphabet grows with the input', 'Finite control has infinitely many states', 'Input symbols are stored permanently'], 'The stack can contain arbitrarily many copies of its finite set of symbols',
  'The number of distinct stack symbols is finite, but stack height has no fixed bound. Repeated symbols encode unbounded counts and nested structure.');
mcq(4, 'Why can a PDA recognize nested but not arbitrary cross-serial matching patterns with one stack?',
  ['LIFO access naturally matches the most recently opened item first', 'A PDA cannot store symbols', 'A PDA reads only the final input symbol', 'The stack is finite'], 'LIFO access naturally matches the most recently opened item first',
  'Nested structures such as parentheses close in reverse opening order, matching a stack. Arbitrary crossing dependencies need access beyond the top.');
mcq(4, 'When does an NPDA accept a string if multiple branches are explored?',
  ['If at least one branch is accepting', 'Only if every branch is accepting', 'Only if exactly two branches accept', 'If no branch reaches a final state'], 'If at least one branch is accepting',
  'Nondeterministic acceptance uses an existential path: a single complete accepting computation suffices, regardless of other branches.');
mcq(4, 'Can an NPDA reject a string even though one branch reaches a final state before consuming all input?',
  ['Yes; that branch has not consumed the full string', 'No; reaching final always accepts', 'Only if the stack is empty', 'No; all inputs end at final states'], 'Yes; that branch has not consumed the full string',
  'Acceptance requires a computation that consumes the entire input. A final state reached with unread symbols is not by itself an accepting computation.');
mcq(4, 'A CFG has a production A→ε. How does its standard PDA simulation realize that production?',
  ['Replace A on the stack by ε using an input-free move', 'Consume an input ε symbol', 'Push A again', 'Pop one terminal from input'], 'Replace A on the stack by ε using an input-free move',
  'The grammar step deletes A without emitting input, so the PDA uses an ε-transition that pops A and pushes no replacement symbols.');
mcq(4, 'A PDA can recognize a language by final state while leaving stack symbols behind. What is a standard way to convert this to empty-stack acceptance?',
  ['Add a new drain mode that pops the remaining stack after entering an accepting state', 'Delete all final states', 'Reverse every transition', 'Require the input to be read twice'], 'Add a new drain mode that pops the remaining stack after entering an accepting state',
  'On reaching an old final state after consuming input, the machine can switch to a new state that repeatedly pops symbols until the stack is empty.');
mcq(4, 'A CFG-to-PDA construction places the grammar start symbol on the stack. What must the PDA ensure before accepting input w?',
  ['The stack’s terminal sequence is matched exactly against all of w', 'The stack contains every grammar variable', 'The input is a prefix of the stack alphabet', 'At least one production remains unused'], 'The stack’s terminal sequence is matched exactly against all of w',
  'The PDA nondeterministically expands variables, then matches terminal stack symbols to input symbols in order. Acceptance requires consuming the full input.');
mcq(4, 'In the standard PDA-to-CFG construction, a variable commonly written [pAq] represents:',
  ['Strings that take the PDA from state p with A on top to state q after removing A', 'The input symbol read in state A', 'All strings accepted from state q', 'The stack bottom marker'], 'Strings that take the PDA from state p with A on top to state q after removing A',
  'The variable summarizes a computation segment that starts with stack top A in state p and ends in q after A and all symbols pushed above it have been removed.','CHALLENGING');
mcq(4, 'Why does the PDA-to-CFG construction need variables indexed by states and stack symbols?',
  ['They summarize how a stack symbol is removed while tracking entry and exit control states', 'They encode the entire input in a finite grammar', 'They make the PDA deterministic', 'They replace terminals by states'], 'They summarize how a stack symbol is removed while tracking entry and exit control states',
  'A single stack symbol may be expanded into several pushed symbols. The construction records the states where the computation begins and finishes removing that symbol.','CHALLENGING');
mcq(4, 'What language does the grammar S→aSb|ε make easy for a PDA to recognize?',
  ['Equal-length a-block followed by b-block', 'All palindromes', 'Strings with more a than b in arbitrary order', 'All strings over {a,b}'], 'Equal-length a-block followed by b-block',
  'The grammar generates exactly a^n b^n. A PDA simulation follows its productions, or a direct machine can push a markers and pop them on b symbols.');
mcq(4, 'A PDA transition replaces top symbol X by YZ, with Y at the top. Which stack is produced from αX?',
  ['αYZ with Y on top', 'αZY with Z on top', 'YZα', 'αX unchanged'], 'αYZ with Y on top',
  'Under the stated convention, the replacement string is placed where X was and its leftmost symbol becomes the new top.');
mcq(4, 'A PDA pushes a symbol A for each input 0 and pops one A for each input 1. Which string causes an underflow if no bottom-pop transition exists?',
  ['011', '0011', '001', '000111'], '011',
  'The first 0 pushes one A. The first 1 pops it; the second 1 has no A available to pop, so this computation cannot continue.');
mcq(4, 'For the same push-on-0, pop-on-1 behavior, which listed input leaves one A marker after all input is read?',
  ['001', '011', '0011', '000111'], '001',
  'Two zeroes push two markers and the single 1 removes one, leaving one A. The other strings either balance or attempt to pop too many markers.');
mcq(4, 'A PDA for a^n b^n uses a bottom marker Z and pushes A above it for each a. After reading aabb, what stack content remains after processing the two b symbols?',
  ['Z', 'ZAA', 'ZA', 'Empty before end marker'], 'Z',
  'The two a symbols push two A markers. Each b pops one, so after both b symbols only the bottom marker Z remains.');
mcq(4, 'For a PDA recognizing a^n b^n by final state, after input aabb and stack Z, what must the control state verify?',
  ['The machine is in the b-reading phase and all input is consumed', 'There is another a to push', 'The stack contains two A symbols', 'The input begins with b'], 'The machine is in the b-reading phase and all input is consumed',
  'The empty auxiliary stack confirms equal counts, while the control state confirms valid block order and the acceptance condition requires full input consumption.');
mcq(4, 'A PDA for balanced parentheses reads prefix (()(. How many unmatched opening parentheses should its stack represent?',
  ['2', '3', '1', '4'], '2',
  'The prefix has three opening parentheses and one closing parenthesis. The close pops one marker, leaving two unmatched openings.');
mcq(4, 'A PDA for balanced parentheses reads prefix ((()))(. How many unmatched opening markers remain?',
  ['1', '0', '2', '3'], '1',
  'The prefix has four openings and three closings; each closing pops one marker, leaving one unmatched opening parenthesis.');
mcq(4, 'A stack used for nested parentheses has top marker for the most recently opened parenthesis. Which close operation is valid next?',
  ['Match and pop the most recent unmatched opening', 'Pop the oldest opening marker', 'Pop every opening marker', 'Push another opening marker'], 'Match and pop the most recent unmatched opening',
  'Nested parentheses close in last-in, first-out order. The most recently opened unmatched parenthesis must be matched first.');
mcq(4, 'Which statement about a PDA’s finite control is correct?',
  ['It has finitely many states, while the stack provides unbounded auxiliary storage', 'It has one state per possible stack string', 'It can directly inspect every stack position', 'It stores the whole input permanently'], 'It has finitely many states, while the stack provides unbounded auxiliary storage',
  'The control component is finite-state. The stack height is unbounded, but transitions can inspect only its top symbol.');
mcq(4, 'If a language has a CFG, what does CFG–PDA equivalence guarantee about it?',
  ['It is recognized by some nondeterministic PDA', 'It is recognized by a DFA', 'It is finite', 'It is deterministic context-free'], 'It is recognized by some nondeterministic PDA',
  'The equivalence theorem identifies context-free languages exactly with languages recognized by nondeterministic pushdown automata.');
mcq(4, 'If an NPDA accepts by empty stack, can it leave input unread and still accept?',
  ['No; the entire input must be consumed', 'Yes, if the stack is empty', 'Yes, if the current state is final', 'Only when the input is ε'], 'No; the entire input must be consumed',
  'Empty-stack acceptance is checked at the end of a complete computation on the input. An empty stack with remaining input is not acceptance.');
mcq(4, 'An NPDA branch reaches a final state, then has an available ε-loop. Must the machine take the loop to accept?',
  ['No; a finite accepting computation can stop after consuming all input in the final state', 'Yes, every ε-transition is mandatory', 'Yes, until the stack is empty', 'No branch can stop in a final state'], 'No; a finite accepting computation can stop after consuming all input in the final state',
  'Transitions are choices, not mandatory actions. A branch accepts when it has consumed the input and is in a final state; it need not continue along optional loops.');
mcq(4, 'A PDA’s input alphabet and stack alphabet are distinct. What is true?',
  ['A stack symbol need not be an input symbol', 'Every stack symbol must appear in the input', 'The stack alphabet must be a subset of input strings', 'The alphabets must be identical'], 'A stack symbol need not be an input symbol',
  'The stack alphabet Γ is an auxiliary set used for memory and may contain markers not present in the input alphabet Σ.');
mcq(4, 'Can a PDA use ε-transitions to change stack contents while keeping the control state unchanged?',
  ['Yes, if the transition definition permits that move', 'No; every transition must change state', 'Only when the stack is empty', 'Only for deterministic PDAs'], 'Yes, if the transition definition permits that move',
  'A transition may keep the same state while replacing the stack top and consuming no input. The transition function allows state and stack updates to be specified independently.');
mcq(4, 'A DPDA has an ε-transition available from (q,X). Under the standard determinism restriction, when may it also have an input-consuming transition from (q,X)?',
  ['It may not have a competing input transition for the same state and stack top', 'Always; determinism concerns only states', 'Only if every input symbol is consumed', 'Only when the ε-transition pushes X'], 'It may not have a competing input transition for the same state and stack top',
  'If both an ε-move and an input-consuming move were possible from the same configuration, the machine would have a choice and would not be deterministic.');
mcq(4, 'Why is {a^n b^n:n≥0} recognizable by a deterministic PDA?',
  ['The a/b boundary is visible, so the machine can push during a’s and pop during b’s without guessing', 'It must guess the midpoint', 'The language is regular', 'It needs two stacks'], 'The a/b boundary is visible, so the machine can push during a’s and pop during b’s without guessing',
  'Once the first b appears, the deterministic machine switches to popping mode. Block order gives an unambiguous point at which to change stack behavior.');
mcq(4, 'Why is the palindrome language over {a,b} more difficult for a deterministic PDA than {a^n b^n}?',
  ['Without a separator, the midpoint is not visibly marked and must be guessed', 'A palindrome has no stack-friendly symmetry', 'The alphabet is too large', 'A PDA cannot read from left to right'], 'Without a separator, the midpoint is not visibly marked and must be guessed',
  'For a^n b^n the change from a to b reveals the matching phase. In an unmarked palindrome, the machine cannot know when to stop pushing and begin comparing without nondeterminism.');
mcq(4, 'A PDA recognizes a language using at most one stack symbol above a bottom marker at all times. What kind of memory does this restrict it to?',
  ['Finite-state-like memory with only finitely many stack configurations', 'An unbounded counter', 'Two independent counters', 'A queue'], 'Finite-state-like memory with only finitely many stack configurations',
  'With a fixed bound on stack height and a finite stack alphabet, only finitely many stack contents exist. Combined with finite control, the machine can be simulated by a finite automaton.');
mcq(4, 'If the stack height of a PDA is bounded by a constant independent of input length, what language class does the machine recognize?',
  ['Regular languages', 'All context-sensitive languages', 'All context-free languages', 'Undecidable languages'], 'Regular languages',
  'A finite stack alphabet and constant height yield only finitely many configurations, so the PDA’s behavior can be represented by a finite-state machine.');
mcq(4, 'Which statement about the stack alphabet Γ is correct?',
  ['It is finite even though stack strings can have unbounded length', 'It must contain every possible stack string', 'It is the same as the input alphabet Σ', 'It can grow dynamically with each transition'], 'It is finite even though stack strings can have unbounded length',
  'The PDA chooses stack symbols from a fixed finite Γ. Unbounded storage comes from arbitrary-length sequences of those symbols.');
mcq(4, 'A PDA uses a bottom marker Z0 that is never removed. What is a common acceptance convention with this marker?',
  ['Accept when input is consumed and only Z0 remains, or enter a final state', 'Accept whenever Z0 is pushed', 'Accept only if the stack is physically empty before input ends', 'Reject every ε input'], 'Accept when input is consumed and only Z0 remains, or enter a final state',
  'The bottom marker distinguishes the base of the stack from an empty auxiliary portion. The machine may test that all pushed markers have been removed when Z0 is exposed.');
mcq(4, 'An NPDA has two possible transitions on the same input and stack top. What is its acceptance rule?',
  ['Accept if some resulting branch eventually accepts', 'Accept only if both resulting branches accept', 'Reject if the branches differ', 'Choose the branch with the shorter stack'], 'Accept if some resulting branch eventually accepts',
  'Nondeterminism represents a set of possible computations. A single accepting computation is enough; the machine does not need to resolve choices deterministically.');
mcq(4, 'A PDA for {a^n b^n} begins with bottom symbol Z0. After reading n a symbols, what stack string is present under a push-one-marker-per-a design?',
  ['A^n Z0', 'Z0 A^n', 'A^n only with no bottom marker', 'Z0 only'], 'A^n Z0',
  'Each a pushes one A above the bottom marker. With the convention that the leftmost symbol is top, the stack is A repeated n times followed by Z0.');
mcq(4, 'A PDA pushes one marker per a and pops one per b. Which control-state information is needed to enforce a^n b^n order?',
  ['Whether it is still reading a’s or has switched to the b phase', 'The exact number n in finite control', 'The last three stack symbols', 'Whether the input length is prime'], 'Whether it is still reading a’s or has switched to the b phase',
  'The stack handles the unbounded count, while finite control enforces the block order and prevents a from appearing after the first b.');
mcq(4, 'A PDA for {a^n b^n} reads a string with a b followed by an a. What should happen?',
  ['Reject, because the input violates the required block order', 'Return to pushing mode', 'Ignore the later a', 'Accept if counts are equal'], 'Reject, because the input violates the required block order',
  'The machine switches permanently from its push phase to its pop phase at the first b. A later a has no valid transition and the string is rejected.');
mcq(4, 'For {a^n b^n}, what does a PDA do if it reaches the bottom marker while there are still b symbols unread?',
  ['Reject because there are more b’s than a’s', 'Push a new A and continue', 'Accept by empty stack', 'Switch back to the a phase'], 'Reject because there are more b’s than a’s',
  'All stored a markers have already been matched, so any further b has no marker to pop and makes the counts unequal.');
mcq(4, 'A PDA is given a grammar production A→BC. In a stack simulation, how can the PDA nondeterministically realize it?',
  ['Pop A and push B and C in an order consistent with the stack’s top convention', 'Consume B and C from the input', 'Push only A again', 'Enter a final state without changing the stack'], 'Pop A and push B and C in an order consistent with the stack’s top convention',
  'The production replaces A by the two-symbol string BC. The PDA updates the top accordingly, pushing in reverse order if needed by its stack convention.');
mcq(4, 'For CFG-to-PDA simulation, why may the PDA need ε-transitions when expanding variables?',
  ['Grammar production applications do not consume input', 'Variables are input symbols', 'The input alphabet contains ε', 'ε-transitions pop the whole stack'], 'Grammar production applications do not consume input',
  'A derivation can expand a variable without emitting a terminal yet, so the PDA must update its stack while leaving the input head in place.');
mcq(4, 'A PDA transition reads input a but replaces the stack top with ε. What stack effect occurs?',
  ['The top symbol is popped after consuming a', 'The input is not consumed', 'The entire stack is cleared', 'The symbol a is pushed'], 'The top symbol is popped after consuming a',
  'The transition consumes the input symbol a and replaces the top symbol with the empty string, which removes that one top symbol.');
mcq(4, 'A PDA has a transition δ(q,a,X)={(p,Y),(r,Z)}. What does this indicate?',
  ['The PDA is nondeterministic at that configuration', 'The PDA has two stacks', 'The transition is invalid for every PDA', 'Both moves occur simultaneously'], 'The PDA is nondeterministic at that configuration',
  'From the same state, input symbol, and stack top, two successor configurations are possible. The machine branches into alternatives rather than executing both at once.');
mcq(4, 'Which relationship holds between deterministic context-free languages and context-free languages?',
  ['Every deterministic CFL is context-free, but some CFLs are not deterministic CFLs', 'Every CFL is deterministic', 'No deterministic CFL is context-free', 'The two classes are disjoint'], 'Every deterministic CFL is context-free, but some CFLs are not deterministic CFLs',
  'A DPDA is a special case of an NPDA, so its language is context-free. Nondeterministic midpoint guessing gives CFLs beyond deterministic recognition.');
mcq(4, 'A PDA for a language is converted to a CFG. What is guaranteed about the resulting grammar?',
  ['It generates exactly the PDA’s accepted language', 'It has the same number of states as the PDA', 'It is always unambiguous', 'It is automatically in CNF'], 'It generates exactly the PDA’s accepted language',
  'The conversion preserves the language, but it does not generally preserve machine size, grammar ambiguity, or a particular normal form.');
mcq(4, 'A CFG is converted to an NPDA by simulating derivations. Does this imply the resulting NPDA is deterministic?',
  ['No; production choices may require nondeterministic branching', 'Yes, every grammar has one production per variable', 'Yes, because the stack is LIFO', 'Only if the grammar is ambiguous'], 'No; production choices may require nondeterministic branching',
  'A variable may have several productions, and the machine can guess which one leads to the remaining input. The standard equivalence is with NPDAs.');
mcq(4, 'A PDA transition function returns a set of next configurations. What is the largest source of nondeterminism?',
  ['Several moves may be enabled for the same state, input symbol, and stack top', 'The stack alphabet has several symbols', 'The input contains repeated symbols', 'The machine has more than one final state'], 'Several moves may be enabled for the same state, input symbol, and stack top',
  'Nondeterminism concerns multiple possible moves from one current configuration. Merely having many stack symbols or final states does not force a choice.');
mcq(4, 'A PDA has finite control and one unbounded stack. Which operation can it not perform in a single transition?',
  ['Inspect an arbitrary symbol deep below the stack top', 'Read the next input symbol', 'Replace the stack top', 'Change control state'], 'Inspect an arbitrary symbol deep below the stack top',
  'A standard PDA transition can inspect only the current stack top. Access to a deeper symbol would require popping the symbols above it.');
mcq(4, 'A PDA reads a^n b^n and accepts by empty stack using bottom marker Z0. What final stack condition should hold?',
  ['Only Z0 remains, then it may be removed by a final ε-move', 'n A markers remain', 'The stack contains one marker per b', 'The stack is full of b symbols'], 'Only Z0 remains, then it may be removed by a final ε-move',
  'Each b removes one A pushed for an a. Equal counts expose Z0 exactly after the input is consumed; a final ε-move can remove the marker if strict emptiness is required.');
mcq(4, 'For a PDA with a bottom marker, what does seeing Z0 on top during the b-phase of the a^n b^n machine indicate?',
  ['All a markers have been matched', 'No a symbol was ever read', 'The input contains an extra a', 'The stack is unbounded'], 'All a markers have been matched',
  'The auxiliary A symbols sit above Z0 and are popped by b symbols. Exposing Z0 means the stored a count has been exhausted.');
mcq(4, 'In a PDA transition δ(q,a,X)={(p,Y),(r,Z)}, what are the two possible successors?',
  ['One moves to p and replaces X by Y; the other moves to r and replaces X by Z', 'Both Y and Z are pushed simultaneously', 'The input a is read twice', 'The machine enters both states in one configuration'], 'One moves to p and replaces X by Y; the other moves to r and replaces X by Z',
  'The set contains alternative transitions. An NPDA branches into separate computations; it does not combine the stack updates or occupy two states at once.');
mcq(4, 'Which condition distinguishes a PDA acceptance by final state from acceptance by empty stack?',
  ['Final-state acceptance tests control state; empty-stack acceptance tests stack emptiness', 'Final-state acceptance requires ε input', 'Empty-stack acceptance requires a final state', 'There is no difference in the acceptance condition'], 'Final-state acceptance tests control state; empty-stack acceptance tests stack emptiness',
  'Both require full input consumption, but one checks whether the ending state is final and the other checks whether the stack has been emptied.');
mcq(4, 'Can every regular language be recognized by a PDA whose stack is never used?',
  ['Yes; simulate its DFA in the PDA’s finite control', 'No; a PDA must push on every input', 'Only finite regular languages', 'Only languages containing ε'], 'Yes; simulate its DFA in the PDA’s finite control',
  'The PDA can leave a bottom marker unchanged and use the same states and transitions as a DFA. Its stack capability is optional.');
mcq(4, 'A PDA can count arbitrarily many opening parentheses by pushing one marker per symbol. What prevents it from accepting an invalid close order?',
  ['Each closing parenthesis must match and pop the current top marker', 'The machine counts parentheses in finite control', 'It ignores the stack after the first close', 'The input must be reversed'], 'Each closing parenthesis must match and pop the current top marker',
  'The top marker represents the most recently unmatched opening. Matching only that marker enforces properly nested order and rejects premature closes.');
mcq(4, 'A PDA is restricted to a stack of height at most 2 over a finite stack alphabet. Why can its language be recognized by a DFA?',
  ['Only finitely many stack configurations can occur, so they can be included in DFA states', 'The PDA then recognizes only ε', 'A height bound makes the input alphabet finite', 'The stack becomes a queue'], 'Only finitely many stack configurations can occur, so they can be included in DFA states',
  'With a finite alphabet and fixed maximum height, there are finitely many stack contents. Pairing each with a control state yields a finite configuration graph.');

// Topic 6: context-free-language closure, pumping lemma, and non-CFL proofs.
mcq(5, 'If L1 and L2 are context-free, which language is guaranteed context-free?',
  ['L1∪L2', 'L1∩L2 in all cases', 'complement(L1)', 'L1−L2 in all cases'], 'L1∪L2',
  'Context-free languages are closed under union: a new start variable can choose a grammar for L1 or one for L2.');
mcq(5, 'Are context-free languages closed under concatenation?',
  ['Yes; combine their grammars with a new start production S→S1S2', 'No; only regular languages are closed under it', 'Only when the languages are finite', 'Only over disjoint alphabets'], 'Yes; combine their grammars with a new start production S→S1S2',
  'If S1 and S2 generate the two CFLs, a fresh start variable producing S1S2 generates their concatenation.');
mcq(5, 'If L is context-free, is L* context-free?',
  ['Yes; add a new start that generates ε or concatenates another L string', 'No; star destroys context-freeness', 'Only if L is regular', 'Only if ε∉L'], 'Yes; add a new start that generates ε or concatenates another L string',
  'A grammar can use S→SS1|ε (with suitable fresh start and original start S1) to generate zero or more strings from L.');
mcq(5, 'Are context-free languages closed under reversal?',
  ['Yes; reverse the right-hand side of every production in a CFG', 'No; reversal requires a second stack', 'Only if the language is finite', 'Only for regular CFLs'], 'Yes; reverse the right-hand side of every production in a CFG',
  'Reversing each production’s symbol order yields a grammar for reversed terminal yields; structural induction on derivation trees establishes the result.');
mcq(5, 'If L is context-free and h is a homomorphism, what is true of h(L)?',
  ['It is context-free', 'It is always regular', 'It is necessarily finite', 'It is context-free only when h is injective'], 'It is context-free',
  'Replace each terminal in the grammar by its homomorphic image, using ε when a symbol is erased. The resulting grammar generates h(L).');
mcq(5, 'Are context-free languages closed under intersection with regular languages?',
  ['Yes', 'No; CFLs are not closed under any intersection', 'Only when the regular language is finite', 'Only when the CFL is deterministic'], 'Yes',
  'A PDA for the CFL can be paired with a DFA for the regular language. The product control tracks the DFA state while the PDA uses its stack.');
mcq(5, 'Which statement about intersection of two context-free languages is correct?',
  ['It need not be context-free', 'It is always context-free', 'It is always regular', 'It is empty unless one language is regular'], 'It need not be context-free',
  'CFLs are not closed under intersection. Their intersection can enforce simultaneous unbounded count constraints that a single stack cannot handle.');
mcq(5, 'Which pair of context-free languages has a non-context-free intersection?',
  ['{a^n b^n c^m} and {a^m b^n c^n}', '{a*} and {b*}', '{a^n b^n} and {c*}', '{a,b}* and {a^n b^n}'], '{a^n b^n c^m} and {a^m b^n c^n}',
  'The first language compares a and b counts; the second compares b and c counts. Their intersection is {a^n b^n c^n}, which is not context-free.');
mcq(5, 'Why does the pair {a^n b^n c^m} and {a^m b^n c^n} demonstrate non-closure under intersection?',
  ['Their intersection requires all three block counts to be equal, yielding a non-CFL', 'Each input language is non-context-free', 'Their intersection is regular', 'The alphabets are disjoint'], 'Their intersection requires all three block counts to be equal, yielding a non-CFL',
  'Membership in the first equates the a and b exponents; membership in the second equates b and c. Together they force n=m for all three blocks.');
mcq(5, 'Are context-free languages closed under complement?',
  ['No', 'Yes, because CFG productions can be complemented', 'Only deterministic CFLs are closed under complement and therefore all CFLs are', 'Only finite CFLs'], 'No',
  'If CFLs were closed under complement, De Morgan’s law and union closure would make them closed under intersection, contradicting the known intersection counterexample.');
mcq(5, 'Are context-free languages closed under set difference?',
  ['No, in general', 'Yes, because they are closed under complement', 'Only if both languages are finite', 'Only over unary alphabets'], 'No, in general',
  'If CFLs were closed under difference, then L1∩L2=L1−(L1−L2) would also be context-free. This contradicts the known failure of closure under intersection.');
mcq(5, 'Which language is a context-free language that is not regular?',
  ['{a^n b^n:n≥0}', 'The set of strings ending in a', 'a*b*', 'All finite strings over {a,b}'], '{a^n b^n:n≥0}',
  'A CFG S→aSb|ε generates it, and a PDA can match the counts with a stack. The regular pumping lemma shows it is not regular.');
mcq(5, 'Which statement about context-free languages is true?',
  ['Every regular language is context-free', 'Every context-free language is regular', 'Every CFL is finite', 'Every nonregular language is context-free'], 'Every regular language is context-free',
  'A finite automaton can be simulated by a PDA that ignores its stack, and regular grammars are a special case of CFGs.');
mcq(5, 'What is the pumping-lemma decomposition for a context-free language?',
  ['z=uvwxy with |vwx|≤p, |vx|≥1, and uv^i wx^i y∈L for every i≥0', 'z=xyz with |xy|≤p and |y|≥1', 'z=uvwxy with v and x empty', 'Every decomposition of z must pump'], 'z=uvwxy with |vwx|≤p, |vx|≥1, and uv^i wx^i y∈L for every i≥0',
  'The CFL pumping lemma identifies two possibly separated nonempty pieces v and x within a bounded window; both are repeated the same number of times.');
mcq(5, 'In the CFL pumping lemma, which parts are pumped?',
  ['v and x simultaneously', 'Only v', 'The entire substring vwx as one block', 'u and y'], 'v and x simultaneously',
  'The pumped string has form uv^i wx^i y. Both v and x are repeated with the same exponent i, while u,w,y remain fixed.');
mcq(5, 'What does |vx|≥1 guarantee in the CFL pumping lemma?',
  ['At least one of v or x is nonempty', 'Both v and x are nonempty', 'The middle substring w is nonempty', 'The full string has length at least p'], 'At least one of v or x is nonempty',
  'The sum of their lengths is positive, so pumping changes the string. One of the two pieces may still be empty.');
mcq(5, 'In the CFL pumping lemma, what does |vwx|≤p constrain?',
  ['The two pumpable parts and the middle between them fit in a bounded window', 'The whole string has length at most p', 'The prefix u is empty', 'The suffix y is shorter than p'], 'The two pumpable parts and the middle between them fit in a bounded window',
  'The contiguous substring vwx has bounded length. This limits how many adjacent symbol blocks the pumping region can span in standard proofs.');
mcq(5, 'Which statement correctly contrasts the regular and context-free pumping lemmas?',
  ['The regular lemma pumps one segment; the CFL lemma pumps two segments in synchrony', 'The regular lemma pumps two segments; the CFL lemma pumps one', 'Both require every decomposition to pump', 'Only the CFL lemma has a length bound'], 'The regular lemma pumps one segment; the CFL lemma pumps two segments in synchrony',
  'For regular languages the split is xyz and y is repeated. For CFLs the split is uvwxy and v and x are repeated together.');
mcq(5, 'What quantifier pattern is guaranteed by the CFL pumping lemma for a CFL?',
  ['For every sufficiently long z∈L, there exists a split uvwxy that pumps for all i≥0', 'There exists one z and every split pumps', 'Every split of every string pumps', 'For every split, some i keeps the string in L'], 'For every sufficiently long z∈L, there exists a split uvwxy that pumps for all i≥0',
  'The lemma is universal over long strings, existential over the decomposition, and universal over the pumping exponent once the valid split is chosen.');
mcq(5, 'To prove a language is not context-free with the pumping lemma, what must be shown?',
  ['For every proposed p, choose z∈L and show every legal split fails for some i', 'Find one split that fails', 'Show one short string cannot be split', 'Show the language is infinite'], 'For every proposed p, choose z∈L and show every legal split fails for some i',
  'The lemma promises one successful split for each sufficiently long string. A contradiction must defeat every valid decomposition of a witness chosen after p.');
mcq(5, 'Which witness is standard for proving {a^n b^n c^n:n≥0} is not context-free?',
  ['a^p b^p c^p', 'a^p b^(p+1)c^p', 'a^p b^p', 'c^p'], 'a^p b^p c^p',
  'The witness belongs to the language and is long enough. The bounded pumping region cannot include symbols from all three length-p blocks, so pumping changes some counts but leaves another unchanged.');
mcq(5, 'For z=a^p b^p c^p and a CFL pumping split with |vwx|≤p, how many of the three symbol blocks can vwx intersect?',
  ['At most two adjacent blocks', 'All three blocks', 'Exactly three blocks', 'None'], 'At most two adjacent blocks',
  'Each block has length p. A contiguous substring of length at most p cannot include at least one symbol from the first and third blocks while also crossing the full middle block.');
mcq(5, 'In the pumping-lemma proof for {a^n b^n c^n}, why is pumping down with i=0 useful?',
  ['It deletes v and x, changing at least one block count while a third block remains unchanged', 'It changes all three counts equally', 'It turns the string into ε', 'It ensures v and x are both nonempty'], 'It deletes v and x, changing at least one block count while a third block remains unchanged',
  'The condition |vx|≥1 means at least one symbol is removed. Since the bounded region misses at least one of the three blocks, the equal-count condition fails.');
mcq(5, 'For z=a^p b^p c^p, why can vwx not contain both an a and a c when |vwx|≤p?',
  ['The entire b-block of length p lies between them, making the span longer than p', 'The alphabet has only three symbols', 'The pumping lemma forbids endpoints in different blocks', 'The string length is exactly p'], 'The entire b-block of length p lies between them, making the span longer than p',
  'Any contiguous substring touching both the a-block and c-block must include all p intervening b symbols plus at least one endpoint symbol, exceeding the allowed length p.');
mcq(5, 'Which statement about v and x in the CFL pumping lemma is correct?',
  ['They may be separated by w, but both are pumped with the same exponent', 'They must be adjacent', 'They must have equal lengths', 'Exactly one of them must be nonempty'], 'They may be separated by w, but both are pumped with the same exponent',
  'The decomposition is u v w x y. The bounded substring vwx contains both pieces, which need not touch; the same i is used for v and x.');
mcq(5, 'Which three factors remain when both pumped factors are removed from z=uvwxy?',
  ['uwy', 'uvwy', 'uvwxxy', 'vwx'], 'uwy',
  'Both v and x are removed when their repetition count is zero, leaving u, w, and y in their original order.');
mcq(5, 'What does pumping with i=2 produce from z=uvwxy?',
  ['uvv w xx y', 'uvwx y', 'uwy', 'u v^2 w x y'], 'u v^2 w x y',
  'The pieces v and x each appear twice, with w between them unchanged: u·vv·w·xx·y.');
mcq(5, 'Why must a CFL nonmembership proof account for splits where v=ε or x=ε?',
  ['The lemma requires only |vx|≥1, so either individual piece may be empty', 'The lemma requires both to be empty', 'Such splits are not legal', 'They always pump successfully'], 'The lemma requires only |vx|≥1, so either individual piece may be empty',
  'The total pumped length is positive, but the condition does not require each of v and x to be nonempty. A proof must cover all legal cases.');
mcq(5, 'Which is the correct quantifier order when disproving the CFL pumping lemma?',
  ['For every p choose z; for every legal split choose some i that leaves L', 'Choose a split first, then choose p', 'Find one z and one failed split', 'For every i choose a new language'], 'For every p choose z; for every legal split choose some i that leaves L',
  'The negation of the lemma’s guarantee requires defeating every possible pumping length and every permitted decomposition of the selected witness.');
mcq(5, 'For a regular language, does the CFL pumping lemma also hold?',
  ['Yes; regular languages are context-free, so they satisfy the CFL pumping lemma', 'No; it applies only to nonregular CFLs', 'Only if the DFA has one state', 'Only for finite languages'], 'Yes; regular languages are context-free, so they satisfy the CFL pumping lemma',
  'Every regular language is context-free. Therefore it satisfies the pumping lemma for CFLs as well as the stronger regular-language pumping lemma.');
mcq(5, 'If a language satisfies the CFL pumping condition for some p, what can be concluded?',
  ['Not necessarily that it is context-free', 'It must be regular', 'It must be finite', 'It is decidable only by a PDA with two stacks'], 'Not necessarily that it is context-free',
  'The pumping lemma is necessary but not sufficient. Satisfying the stated condition alone does not establish that a CFG or PDA exists.');
mcq(5, 'Can the CFL pumping lemma prove that a language is context-free?',
  ['No; construct a CFG or PDA, or use closure constructions', 'Yes, if one decomposition pumps', 'Yes, if the language is infinite', 'Only when p=1'], 'No; construct a CFG or PDA, or use closure constructions',
  'A pumping property is only a necessary condition. An explicit grammar, PDA, or valid closure argument establishes context-freeness.');
mcq(5, 'Which language is context-free but not regular and can be pumped by the CFL lemma?',
  ['{a^n b^n:n≥0}', 'The set of all palindromes is regular', 'Strings ending in b', 'a*b*'], '{a^n b^n:n≥0}',
  'The grammar S→aSb|ε proves context-freeness. The language is nonregular, but the stronger stack-aware CFL pumping lemma applies to it.');
mcq(5, 'A proposed witness z for a CFL pumping proof is not in L. Why is this invalid?',
  ['The lemma only constrains sufficiently long strings that belong to L', 'The witness must be shorter than p', 'Nonmembers are always pumpable', 'The split must be unique'], 'The lemma only constrains sufficiently long strings that belong to L',
  'To contradict the lemma, the chosen string must satisfy z∈L and |z|≥p. An outside string is not covered by its guarantee.');
mcq(5, 'In the CFL pumping lemma, what must be true of the chosen witness length?',
  ['|z|≥p', '|z|≤p', '|z|=p−1', 'It must be even'], '|z|≥p',
  'The lemma applies only to strings at least as long as its pumping length. Shorter strings impose no pumping requirement.');
mcq(5, 'Suppose a pumping split for z has v=a and x=b. What is the pumped string for i=3?',
  ['u aa w bbb y', 'u a w b y', 'u www y', 'u aabbb w y'], 'u aa w bbb y',
  'The exponent repeats v and x three times, yielding u·aaa·w·bbb·y. The original one copy of each is already included in the exponent.');
mcq(5, 'Which condition in the CFL pumping lemma prevents both v and x from being empty?',
  ['|vx|≥1', '|vwx|≤p', '|z|≥p', 'i≥0'], '|vx|≥1',
  'The combined length of v and x must be positive. This ensures that changing the exponent can change the string.');
mcq(5, 'Which condition bounds the region from which the two pumped pieces are selected?',
  ['|vwx|≤p', '|vx|=p', '|uv|≤p', '|y|≤p'], '|vwx|≤p',
  'The substring containing v, the intervening w, and x has length at most p. The prefix u and suffix y are outside this bounded window.');
mcq(5, 'For a CFL pumping proof, why is it not enough to choose an arbitrary decomposition of z?',
  ['The lemma promises the existence of some valid decomposition, so every legal one must be shown to fail', 'Decompositions are not allowed', 'The split always has v=x', 'The language must be finite'], 'The lemma promises the existence of some valid decomposition, so every legal one must be shown to fail',
  'A regularity contradiction must refute the existential split guaranteed for a CFL. A single failed split does not rule out another split that pumps successfully.');

const topicFiles = ['00-regular-expressions','01-finite-automata','02-regular-properties','03-context-free-grammars',
  '04-pushdown-automata','05-context-free-languages','06-turing-machines','07-decidability'];
mcq(0, 'Which expression denotes binary strings with at most one occurrence of 1?',
  ['0* + 0*10*', '0*10*10*', '(0+1)*', '1*0*'], '0* + 0*10*',
  'The first branch has no 1; the second has exactly one 1 with only zeroes around it. Together they describe zero or one occurrence.');

// Topic 7: Turing-machine configurations, computation, and language recognition.
mcq(6, 'A deterministic Turing machine has tape alphabet Γ and state set Q. What does a configuration specify?',
  ['The current state, tape contents, and head position', 'Only the input string and accepting state', 'The transition table and language', 'The number of steps remaining'], 'The current state, tape contents, and head position',
  'A configuration records all information needed to determine the next move: machine state, complete tape labeling (usually finitely many nonblank cells), and head location.');
mcq(6, 'In a standard single-tape TM configuration, which pair of strings can encode tape around the head?',
  ['The tape prefix left of the head and the suffix beginning at the head cell', 'The input and output strings', 'The states visited and symbols read', 'The accepting and rejecting histories'], 'The tape prefix left of the head and the suffix beginning at the head cell',
  'A common notation separates the finite tape portion left of the head from the portion at and right of it, often marking the state at the head boundary.');
mcq(6, 'A TM transition writes a symbol and moves left when its head scans the leftmost represented cell. What is the usual interpretation?',
  ['The tape extends with a blank cell to the left, and the head moves there', 'The machine must reject', 'The head remains stationary in every TM model', 'The input is shifted right'], 'The tape extends with a blank cell to the left, and the head moves there',
  'The standard tape is unbounded in both directions or has a left-end convention specified by the model. A finite representation can be extended with a blank when the head crosses its represented boundary.');
mcq(6, 'For a deterministic TM, what follows if its transition function is defined at the current state-symbol pair?',
  ['Exactly one next move is prescribed', 'The machine must halt', 'Two successor configurations are possible', 'The scanned symbol is unchanged'], 'Exactly one next move is prescribed',
  'Determinism means at most one transition is available for a state and scanned symbol. A defined transition gives a unique successor configuration, but does not imply eventual halting.');
mcq(6, 'A TM enters an accepting state after finitely many steps on input w. Which statement is necessarily true?',
  ['It accepts w', 'It decides its language', 'It halts on every input', 'Its language is finite'], 'It accepts w',
  'Acceptance is a finite computation ending in an accepting state. This single accepting run says nothing about termination on other inputs.');
mcq(6, 'A TM rejects an input by entering a designated rejecting state. How does this differ from looping?',
  ['Rejection halts; looping has no finite halting configuration', 'Both are acceptance', 'A loop is a rejecting state', 'Rejection requires an infinite tape'], 'Rejection halts; looping has no finite halting configuration',
  'A rejecting computation terminates in a rejecting state. A looping computation continues forever, so it does not provide a finite reject outcome.');
mcq(6, 'A recognizer for L accepts every member and may loop on nonmembers. What is guaranteed for w∉L?',
  ['It is never accepted; it may reject or loop', 'It always rejects within polynomial time', 'It always loops', 'It accepts after infinitely many steps'], 'It is never accepted; it may reject or loop',
  'Recognition requires acceptance exactly for members. On a nonmember the machine must not accept, but either halting rejection or nontermination is permitted.');
mcq(6, 'Which property distinguishes a decider from a recognizer?',
  ['A decider halts on every input', 'A decider has a larger tape alphabet', 'A decider accepts only finite languages', 'A decider is nondeterministic'], 'A decider halts on every input',
  'Both machine types classify members by acceptance. A decider additionally terminates on every input, rejecting nonmembers rather than possibly looping.');
mcq(6, 'A machine recognizes L and also halts on every input. What can be concluded?',
  ['It decides L', 'L must be regular', 'L must be finite', 'The machine cannot reject'], 'It decides L',
  'The halting guarantee converts recognition into decision: members are accepted and nonmembers halt without accepting, hence are rejected.');
mcq(6, 'A TM has a transition that writes the same symbol it reads and moves right. What is the effect on that tape cell?',
  ['Its symbol is unchanged', 'It becomes blank', 'The input is erased', 'The machine halts'], 'Its symbol is unchanged',
  'Writing the scanned symbol preserves that cell. The head moves one position right; no halting follows unless the destination configuration dictates it.');
mcq(6, 'Why can a one-tape TM simulate a fixed finite number of work tapes?',
  ['It can encode the tapes and head markers in tracks or delimiters on one tape', 'It cannot simulate them', 'It stores only the final answer', 'It changes the input alphabet'], 'It can encode the tapes and head markers in tracks or delimiters on one tape',
  'A single tape can encode several virtual tapes, their head positions, and contents. Sweeps update the representation, possibly with extra time but preserving computability.');
mcq(6, 'If a TM computation on w takes t steps, how many transitions occur before its configuration at time t?',
  ['t', 't+1', '2t', 'It depends on the tape alphabet'], 't',
  'The initial configuration is time zero. Each transition advances time by one, so the configuration after t steps is reached through exactly t transitions.');
mcq(6, 'In a nondeterministic TM, what is the acceptance condition for an input?',
  ['At least one computation branch accepts', 'Every branch must accept', 'The shortest branch rejects', 'All branches must halt'], 'At least one computation branch accepts',
  'Nondeterministic acceptance is existential over branches. A single finite accepting branch suffices; other branches may reject or run indefinitely.');
mcq(6, 'A nondeterministic TM has no accepting branch on w, but one branch loops. Does it accept w?',
  ['No', 'Yes, because a branch loops', 'Only if another branch rejects', 'It is undefined for all inputs'], 'No',
  'Acceptance requires an accepting branch. A looping branch contributes no accepting computation, and without any accepting branch the input is not accepted.');
mcq(6, 'A TM starts on input 101 with the head at the first symbol. After two right moves, which cell is scanned?',
  ['The third input symbol', 'The second input symbol', 'The blank after the input', 'The first input symbol'], 'The third input symbol',
  'The initial head position is cell one. Two moves to the right place the head on cell three, which contains 1 in the input 101.');
mcq(6, 'A machine enters an accepting state but its transition table also defines outgoing moves from that state. What determines whether it halts?',
  ['The formal model’s halting-state convention', 'The input length alone', 'The number of tape symbols', 'It necessarily continues forever'], 'The formal model’s halting-state convention',
  'Many definitions make accepting and rejecting states halting; other equivalent conventions specify transitions separately. One must follow the stated model, not infer halting merely from a label if states are not designated halting.');
mcq(6, 'Which change preserves the language recognized by a TM if made consistently?',
  ['Renaming its states bijectively', 'Changing one transition direction arbitrarily', 'Removing the blank symbol', 'Making every nonmember accept'], 'Renaming its states bijectively',
  'State names carry no computational meaning. A bijective renaming with all transition references updated preserves every computation and therefore the recognized language.');
mcq(6, 'A TM writes 0 over a scanned 1, moves left, and enters q. Which information changes immediately?',
  ['The scanned cell, head position, and current state', 'Only the input string', 'Only the number of states', 'The tape alphabet itself'], 'The scanned cell, head position, and current state',
  'A transition updates the tape symbol under the head, the head location according to its movement, and the control state. The tape alphabet and input are fixed.');
mcq(6, 'What is a configuration that has no legal next transition called in a model without implicit halting states?',
  ['A halting configuration', 'A pumping configuration', 'A regular configuration', 'A reduction'], 'A halting configuration',
  'If the transition relation supplies no successor, the computation halts. Whether that halt accepts or rejects depends on the state and the machine’s convention.');
mcq(6, 'Suppose a deterministic TM accepts w after 7 moves. Could it have another computation on the same input that rejects?',
  ['No; its computation is unique', 'Yes, deterministic machines branch', 'Only if the tape is two-way infinite', 'Only when w is empty'], 'No; its computation is unique',
  'For a fixed input and deterministic transition function, each configuration has at most one successor. Thus there is a unique computation, although it may halt or run forever.');
mcq(6, 'A recognizer accepts exactly the strings in L. Is its complement necessarily recognized by simply swapping accept and reject states?',
  ['No; nonmembers may cause the original machine to loop', 'Yes, for every recognizer', 'Yes, if L is infinite', 'No; TMs cannot reject'], 'No; nonmembers may cause the original machine to loop',
  'Swapping outcomes only handles computations that halt. A recognizer may loop on nonmembers, so the swapped machine would also loop there rather than accept the complement.');
mcq(6, 'If both L and its complement are recognizable, what follows?',
  ['L is decidable', 'L is finite', 'L is regular', 'L is not context-free'], 'L is decidable',
  'Run the two recognizers in dovetailing fashion. For every input exactly one of L or its complement contains it, so one recognizer eventually accepts and the procedure decides membership.');
mcq(6, 'Why does dovetailing two recognizers avoid waiting forever on the wrong one?',
  ['It alternates finite simulation steps of both machines', 'It chooses the faster machine in advance', 'It forces both machines to halt', 'It removes nonmembers'], 'It alternates finite simulation steps of both machines',
  'Dovetailing gives each computation increasing simulation time. Whichever recognizer corresponds to the input eventually reaches acceptance, even if the other loops.');
mcq(6, 'A TM’s tape alphabet contains a blank symbol not allowed in the input alphabet. Why is this useful?',
  ['It distinguishes unused tape cells from input symbols', 'It guarantees termination', 'It marks every accepting state', 'It makes the language finite'], 'It distinguishes unused tape cells from input symbols',
  'The blank represents initially empty tape locations and cells erased or never written. Separating it from input symbols makes tape initialization and extension well-defined.');
mcq(6, 'Which statement about the language of a TM that halts on every input is correct?',
  ['It is decidable by that machine', 'It must be regular', 'It must have a finite complement', 'It cannot contain ε'], 'It is decidable by that machine',
  'A total halting TM can accept members and reject nonmembers, deciding its language. Decidability does not imply regularity, finiteness, or any restriction on ε.');
mcq(6, 'A one-tape TM simulates a two-tape TM by storing paired symbols in each virtual cell. What extra information must be encoded?',
  ['The head position on each virtual tape', 'The number of accepting states only', 'The input length in unary only', 'The transition table as tape data'], 'The head position on each virtual tape',
  'To reproduce a multi-tape step, the simulator must locate each virtual head and update the symbols and positions. Track encodings or markers provide these locations.');
mcq(6, 'A TM accepts ε after reaching an accepting state in zero moves. Is this possible?',
  ['Yes, if the initial configuration is accepting', 'No, at least one move is required', 'Only for nondeterministic machines', 'Only if the tape alphabet is unary'], 'Yes, if the initial configuration is accepting',
  'The initial configuration is the time-zero configuration. A machine whose start state is accepting accepts immediately, so no transition is necessary.');
mcq(6, 'What does it mean for a TM to recognize a language?',
  ['It accepts precisely the members; on nonmembers it may reject or loop', 'It halts and accepts every input', 'It accepts only finite strings', 'It has one transition per state'], 'It accepts precisely the members; on nonmembers it may reject or loop',
  'Recognition specifies the accept set. Nonmembers must never be accepted, but the computation can either halt rejecting or fail to halt.');
mcq(6, 'A TM is a decider for L. Which behavior on a nonmember is allowed?',
  ['It halts and rejects', 'It loops forever', 'It accepts on one branch', 'It erases the input and continues forever'], 'It halts and rejects',
  'A decider halts on all inputs. Since a nonmember is not accepted, its terminating outcome is rejection.');
mcq(6, 'Why does adding a stationary head move to a TM model not change computability?',
  ['A stationary move can be simulated by a short sequence of ordinary moves with control states', 'It increases the tape alphabet to infinity', 'It enables infinite computation in one step', 'No simulation exists'], 'A stationary move can be simulated by a short sequence of ordinary moves with control states',
  'A finite control can remember the intended write and return direction while moving away and back. This constant-size simulation preserves which inputs halt and accept.');
mcq(6, 'A TM transition is written δ(q,a)=(r,b,L). What is the symbol under the head immediately after this move?',
  ['The cell to the left of the cell just written', 'The newly written b', 'The original a', 'A blank regardless of tape contents'], 'The cell to the left of the cell just written',
  'The transition writes b in the current cell and then moves left. The head therefore scans the neighboring cell, whose symbol may be any tape symbol.');
mcq(6, 'A computation has configurations C0,C1,…,Ck and then halts. How many transitions does this computation contain?',
  ['k', 'k+1', '2k', 'k−1'], 'k',
  'There is one transition between each adjacent pair. The indices from 0 through k provide k transitions in total.');
mcq(6, 'If a nondeterministic TM has two accepting branches and one rejecting branch, what is its acceptance result?',
  ['Accept', 'Reject', 'Undefined', 'Accept only if all branches halt'], 'Accept',
  'Nondeterministic acceptance is existential: any accepting branch suffices, regardless of the outcomes of other branches.');
mcq(6, 'Which feature of a TM configuration makes its future computation determined for a deterministic machine?',
  ['The complete state, tape, and head position', 'The state alone', 'The input length alone', 'The set of accepting inputs'], 'The complete state, tape, and head position',
  'The transition depends on the current state and scanned symbol, while the tape and head location determine that symbol and the location to update. The full configuration therefore determines the successor.');
mcq(6, 'A TM repeatedly moves right while leaving every scanned symbol unchanged. What is true if no stopping condition is reached?',
  ['It runs forever', 'It has accepted', 'It has rejected', 'It has decided the empty language'], 'It runs forever',
  'Each step produces another configuration and no halting condition occurs. On a one-way-infinite tape it continues through successive cells indefinitely.');
mcq(6, 'Can a TM recognize a language without deciding it?',
  ['Yes; it may loop on some nonmembers', 'No; recognition requires total halting', 'Only if the language is regular', 'Only if the alphabet is infinite'], 'Yes; it may loop on some nonmembers',
  'Recognition permits nontermination for nonmembers. A decider is the stricter model that halts for every input.');
mcq(6, 'A machine accepts every string in Σ*. What is its recognized language?',
  ['Σ*', '∅', 'Only ε', 'A finite subset of Σ*'], 'Σ*',
  'The recognized language consists exactly of accepted inputs. If every input over Σ is accepted, that set is the full universe Σ*.');
mcq(6, 'A machine rejects every input and halts. What language does it decide?',
  ['∅', 'Σ*', '{ε}', 'The set of strings on which it loops'], '∅',
  'No string is accepted, so its language is empty. Halting rejection on every input makes it a decider for ∅.');
mcq(6, 'Why is a TM’s input typically considered initially written on the tape followed by blanks?',
  ['It gives a finite input representation with an unbounded work area', 'It restricts the machine to regular languages', 'It guarantees an accepting computation', 'It removes the need for a head'], 'It gives a finite input representation with an unbounded work area',
  'The finite input occupies an initial segment; the blank suffix provides unused cells that can be read or written as computation proceeds.');
mcq(6, 'Suppose two configurations of a deterministic TM are identical. What follows about their future computations?',
  ['Their future configuration sequences are identical', 'They must both accept immediately', 'They must have different next moves', 'One must reject and one accept'], 'Their future configuration sequences are identical',
  'The transition rule depends only on the current configuration. Identical configurations therefore have identical successors and, by induction, identical future behavior.');
mcq(6, 'If a deterministic TM revisits an identical configuration during a run, what follows?',
  ['It will repeat the intervening behavior forever and not halt', 'It accepts immediately', 'It must erase the tape', 'It decides its language'], 'It will repeat the intervening behavior forever and not halt',
  'From the repeated configuration, determinism reproduces the same successor sequence. The segment between repetitions recurs indefinitely, so the computation cannot newly halt.');
mcq(6, 'A TM’s head marker is omitted from an alleged configuration description. Why is the description insufficient?',
  ['The scanned symbol and next update location cannot be determined', 'The state becomes unknown', 'The input alphabet changes', 'Acceptance becomes automatic'], 'The scanned symbol and next update location cannot be determined',
  'Even with state and tape contents known, the head location identifies which symbol the transition reads and where it writes. Omitting it loses information needed to determine a step.');
mcq(6, 'A multi-tape TM accepts in t steps. What is the central purpose of the standard one-tape simulation?',
  ['To show both models recognize the same class of languages', 'To guarantee the same running time', 'To make every language regular', 'To eliminate all blank cells'], 'To show both models recognize the same class of languages',
  'The simulation establishes computational equivalence of the models. The one-tape machine may use more steps; exact time preservation is not required.');
mcq(6, 'If a TM does not halt on input w, is w necessarily outside its recognized language?',
  ['Not necessarily; a different nondeterministic branch may accept', 'Yes, in every model', 'No, it must be accepted', 'Only if w is empty'], 'Not necessarily; a different nondeterministic branch may accept',
  'For nondeterministic recognition, one branch may loop while another accepts. For deterministic machines there is only one run, but the question’s general claim fails for nondeterminism.');
mcq(6, 'When a deterministic TM is described as accepting by entering q_accept, what assumption is normally made?',
  ['q_accept is a halting state', 'q_accept has a transition for every symbol', 'q_accept is the start state', 'q_accept is not part of Q'], 'q_accept is a halting state',
  'Standard descriptions treat designated accepting and rejecting states as terminal. This convention makes acceptance a finite halting event.');
mcq(6, 'Can a TM erase a tape cell?',
  ['Yes, by writing the blank symbol there', 'No, tape symbols are immutable', 'Only the input cells can be erased by moving left', 'Only nondeterministic TMs can erase'], 'Yes, by writing the blank symbol there',
  'The blank is part of the tape alphabet and can be written by a transition. Writing blank erases the prior symbol at that cell.');
mcq(6, 'What is the role of the transition function in an ordinary deterministic TM?',
  ['It maps a state and scanned symbol to a new state, written symbol, and head move', 'It maps each input string directly to its answer', 'It lists all accepted strings', 'It decides whether the machine halts'], 'It maps a state and scanned symbol to a new state, written symbol, and head move',
  'A local transition updates control, tape, and head position by one step. Global acceptance is determined by the resulting computation, not by a direct table lookup on the whole input.');
mcq(6, 'A machine’s computation on an input is finite and ends in a nonaccepting halting state. What is the outcome?',
  ['Reject', 'Accept', 'Loop', 'Undecidable'], 'Reject',
  'A finite computation ending outside the accepting states is a rejecting computation under the usual accept/reject convention.');
mcq(6, 'Why can a machine that loops on a nonmember still be a valid recognizer?',
  ['Recognition constrains acceptance, not termination on nonmembers', 'A loop is equivalent to rejection in every operational sense', 'It accepts the nonmember eventually', 'All languages are recognizable'], 'Recognition constrains acceptance, not termination on nonmembers',
  'A recognizer must accept every member and must not accept any nonmember. It need not produce a finite response on a nonmember.');
mcq(6, 'A TM begins with the head at the leftmost input cell and reads ε. What symbol is scanned initially?',
  ['Blank', 'A special ε tape symbol', 'The first symbol of the alphabet', 'The accepting marker'], 'Blank',
  'The empty input occupies no input cells, so the initial scanned tape cell is blank under the standard input convention. ε is a string, not a tape symbol.');
mcq(6, 'Which statement is true about the set of tape cells visited in a finite TM computation?',
  ['It is finite', 'It is always exactly the input length', 'It is infinite if the tape is unbounded', 'It contains only nonblank cells'], 'It is finite',
  'A computation of t steps can visit only finitely many cells, at most the starting cell plus the cells reached in those moves. An unbounded tape does not imply infinitely many visited cells in finite time.');
mcq(6, 'What does a transition that moves right without changing state or symbol accomplish?',
  ['Advances the head one cell while preserving control and tape contents', 'Halts the machine', 'Moves the tape left', 'Accepts the current input'], 'Advances the head one cell while preserving control and tape contents',
  'The transition’s only effective change is the head position. It does not imply halting or acceptance.');
mcq(6, 'A TM enters q_accept after scanning a blank beyond the input. What can be concluded about the input?',
  ['It is accepted, regardless of how much tape was scanned', 'It must be empty', 'It is rejected because the cell was blank', 'The machine did not read the input'], 'It is accepted, regardless of how much tape was scanned',
  'Acceptance is defined by the machine reaching its accepting condition. Reading a blank cell is an ordinary computation event and does not negate prior input processing.');
mcq(6, 'Why is the transition relation sometimes partial?',
  ['An undefined state-symbol pair can represent halting', 'Every machine must have infinitely many rules', 'It forces nondeterminism', 'It prevents machines from accepting'], 'An undefined state-symbol pair can represent halting',
  'A partial transition function leaves some configurations without a successor. Under the model’s convention, such a configuration halts, with outcome determined by its state.');
mcq(6, 'A deterministic TM has a total transition function on all nonhalting states and symbols. Does this imply it halts on every input?',
  ['No; it may continue forever', 'Yes, every total function terminates', 'Yes, if the tape is unbounded', 'No; it cannot accept'], 'No; it may continue forever',
  'A total transition rule ensures a next move whenever the machine is in a nonhalting state. It does not ensure that a halting state is ever reached.');
mcq(6, 'What is the meaning of an accepting computation branch in a nondeterministic TM?',
  ['A finite sequence of legal choices ending in an accepting state', 'Any infinite branch', 'A branch that visits every state', 'A branch whose first move accepts'], 'A finite sequence of legal choices ending in an accepting state',
  'Nondeterministic acceptance is witnessed by one finite legal path from the initial configuration to an accepting configuration.');
mcq(6, 'A nondeterministic machine has finitely branching computation and accepts iff some branch accepts. What if all branches reject or loop?',
  ['The input is not accepted', 'The input is accepted because a loop exists', 'It depends on branch order', 'The input is necessarily undecidable'], 'The input is not accepted',
  'No accepting branch exists in that case. Rejection of the input does not require all branches to halt unless the machine is a decider.');
mcq(6, 'How can a TM mark a tape symbol while retaining its original value?',
  ['Use a distinct marked version in the tape alphabet', 'Use a new state for each tape cell', 'Move the head twice', 'Write the blank symbol'], 'Use a distinct marked version in the tape alphabet',
  'A finite tape alphabet can contain marked variants such as 0 and 0-marked. This allows a later scan to recognize a symbol while preserving its underlying value.');
mcq(6, 'A TM has a left-end marker that transitions are forbidden to cross. What does this model choice affect?',
  ['The tape convention, but not the usual computability power', 'It makes all languages regular', 'It permits only finite computations', 'It eliminates the need for states'], 'The tape convention, but not the usual computability power',
  'A left-bounded tape with a protected end marker is a common equivalent TM convention. It changes representation details, not the class of computable languages.');
mcq(6, 'Why does a TM transition inspect only one tape symbol at a time?',
  ['Its local rule is based on the symbol under the head; longer patterns can be found by sequential scans', 'It cannot store information in its state', 'The tape alphabet has one symbol', 'It is restricted to finite languages'], 'Its local rule is based on the symbol under the head; longer patterns can be found by sequential scans',
  'A TM’s primitive step is local. Finite-control states and repeated movement let it examine and process arbitrarily long finite patterns over multiple steps.');
mcq(6, 'If a deterministic TM halts on every input, can its running time still be unbounded across all inputs?',
  ['Yes; each input halts, but there need not be one uniform constant bound', 'No; halting implies a fixed number of steps', 'Only for nondeterministic machines', 'No; the input domain is finite'], 'Yes; each input halts, but there need not be one uniform constant bound',
  'Totality means every individual input has finite runtime. Runtime can grow with input length without a global constant bound.');
mcq(6, 'A configuration sequence repeats for a deterministic TM. Why can its computation not later enter a new accepting state?',
  ['The repeated segment forces the same future sequence indefinitely', 'The tape alphabet is exhausted', 'The machine has no accepting state', 'A repeated configuration erases the input'], 'The repeated segment forces the same future sequence indefinitely',
  'Determinism makes the future from an identical configuration unique. Repeating the earlier segment prevents progress to a new configuration or halt.');
mcq(6, 'Which item is not part of a standard instantaneous description of a TM?',
  ['A predicted final answer', 'The current control state', 'The tape contents', 'The head location'], 'A predicted final answer',
  'An instantaneous description captures the current machine situation only. It includes state, tape, and head position, but not a prediction of the eventual outcome.');
mcq(6, 'A transition reads 0, writes 1, and moves left. Is the original input string thereby changed?',
  ['The tape content at that cell changes; the input as an external string remains the original input', 'No tape content changes', 'The input string is replaced globally', 'The machine must reject'], 'The tape content at that cell changes; the input as an external string remains the original input',
  'The machine may overwrite its working tape, including cells that initially held input. The external input used to define the computation remains the same string.');
mcq(6, 'A TM accepts L and another TM accepts its complement. How can one decide an input without knowing which machine will finish first?',
  ['Simulate both alternately until one accepts', 'Run the first to completion before starting the second', 'Reject immediately', 'Use the longer input’s machine'], 'Simulate both alternately until one accepts',
  'Alternating bounded numbers of steps ensures neither simulation starves. Exactly one language contains the input, so its recognizer eventually accepts.');
mcq(6, 'A finite-control state can remember which of two tape symbols was seen earlier. Why is this possible?',
  ['The state set can encode finitely many remembered cases', 'The machine has infinite control', 'The tape becomes read-only', 'Each input has its own state'], 'The state set can encode finitely many remembered cases',
  'A finite number of possibilities can be represented by distinct states. This is the TM’s finite memory, while the tape stores unbounded work data.');
mcq(6, 'If a TM moves left from the first cell on a one-way tape, what must be specified?',
  ['The model’s boundary behavior', 'That it accepts', 'That it has no transition', 'That the tape alphabet changes'], 'The model’s boundary behavior',
  'One-way tape models commonly forbid crossing the end marker or define a special behavior there. The transition’s effect depends on this formal convention.');
mcq(6, 'Which assertion about equivalent TM models is correct?',
  ['Different standard tape conventions can simulate one another and recognize the same languages', 'A two-tape TM recognizes strictly more languages than a one-tape TM', 'A stationary move makes undecidable languages decidable', 'A finite tape is equivalent to an unbounded tape'], 'Different standard tape conventions can simulate one another and recognize the same languages',
  'Standard variants such as one versus multiple tapes or stationary versus directional moves can be simulated with finite encodings. They may differ in efficiency but not computability power.');
mcq(6, 'A TM has an infinite computation on w but visits only finitely many configurations. What must happen?',
  ['Some configuration repeats', 'It must accept', 'It must reject', 'The tape alphabet is infinite'], 'Some configuration repeats',
  'By the pigeonhole principle, an infinite sequence drawn from a finite set of configurations repeats. In a deterministic machine that repetition then yields a loop.');
mcq(6, 'Why is the set of all configurations generally infinite even for a fixed TM?',
  ['Tape contents can vary over arbitrarily many cells', 'The machine has infinitely many states', 'The input alphabet is always infinite', 'Every step creates a new state'], 'Tape contents can vary over arbitrarily many cells',
  'The state set and tape alphabet are finite, but configurations can contain arbitrarily long finite tape regions and varied contents, producing infinitely many possibilities.');
mcq(6, 'A TM reads a symbol and moves right but does not write explicitly in an informal description. What is the usual implied write?',
  ['The same symbol', 'Blank', 'The next input symbol', 'An arbitrary symbol'], 'The same symbol',
  'Informal algorithms often omit a write when the symbol should remain unchanged. The corresponding formal transition writes back the scanned symbol.');
mcq(6, 'Which computation outcome is not possible for a deterministic TM on a fixed input?',
  ['Two distinct next configurations from the same configuration', 'Halting acceptance', 'Halting rejection', 'Infinite looping'], 'Two distinct next configurations from the same configuration',
  'A deterministic transition rule gives at most one successor. The computation can accept, reject, or continue forever, but it cannot branch into two next configurations.');
mcq(6, 'A TM is guaranteed to halt on members of L but may loop on nonmembers. What class does this characterize?',
  ['Turing-recognizable languages', 'Decidable languages only', 'Regular languages', 'Finite languages'], 'Turing-recognizable languages',
  'This is the defining semidecision behavior: members eventually receive acceptance, while nonmembers need not receive a terminating answer.');
mcq(6, 'A machine accepts L and always halts on inputs in L, but may loop otherwise. Is L necessarily decidable?',
  ['No; it is only guaranteed recognizable', 'Yes; members halt', 'Yes, because every nonmember rejects', 'Only if L is finite'], 'No; it is only guaranteed recognizable',
  'Decidability requires halting on nonmembers as well. The stated machine may run forever on some nonmembers, which does not decide membership.');
mcq(6, 'What is the significance of a finite description for a Turing machine?',
  ['Its states, alphabet, and transition rules can be encoded as a finite string', 'It can use only finite tape', 'It must halt in finite time', 'It accepts a finite language'], 'Its states, alphabet, and transition rules can be encoded as a finite string',
  'A TM has finitely many states and transitions over a finite alphabet, so its full specification has a finite encoding. This enables machines to be treated as data.');
mcq(6, 'A universal TM receives an encoding of M and input w. What is its central task?',
  ['Simulate M on w', 'Decide whether M halts on every input', 'Convert every language to a regular language', 'Find the shortest accepting run for all machines'], 'Simulate M on w',
  'A universal machine interprets the encoded transition rules and carries out the corresponding computation on the supplied input. It need not decide whether that computation halts.');
mcq(6, 'If the simulated machine M loops on w, what does a faithful universal simulation do?',
  ['It also continues forever simulating M', 'It must reject after one step', 'It determines the loop is infinite and halts', 'It accepts the encoding'], 'It also continues forever simulating M',
  'A universal TM reproduces M’s computation step by step. Without a separate decision procedure for halting, it cannot stop just because the simulated run is infinite.');
mcq(6, 'Why can encodings of TMs be supplied as inputs to other TMs?',
  ['Each TM has a finite description over a finite encoding alphabet', 'A TM is itself an infinite tape', 'Every machine has one state', 'Only deterministic machines can be encoded'], 'Each TM has a finite description over a finite encoding alphabet',
  'Finite transition tables and state names can be serialized as strings. A machine can then parse and process such descriptions as ordinary input data.');
mcq(6, 'What does a “move” count in the standard TM running time?',
  ['One application of the transition rule', 'One symbol in the input', 'One visited state', 'One complete tape sweep'], 'One application of the transition rule',
  'A single computational step applies one transition, updating control, tape, and head position. A tape sweep may involve many such steps.');
mcq(6, 'A TM writes a symbol on a previously blank cell. Does the represented finite nonblank region necessarily stay the same size?',
  ['No; the represented used portion may expand', 'Yes, the tape is fixed to input length', 'No; the machine halts', 'Yes, blank cells cannot be written'], 'No; the represented used portion may expand',
  'The machine can write on cells beyond the original input, extending the finite portion needed to describe the configuration. The actual tape remains unbounded.');
mcq(6, 'Which pair of facts is sufficient to show a language L is decidable?',
  ['L and its complement are both recognizable', 'L is infinite and recognizable', 'L has a TM that accepts members', 'Every string in L has even length'], 'L and its complement are both recognizable',
  'Dovetail their recognizers on any input. The recognizer for the correct side eventually accepts, yielding a halting yes/no procedure.');
mcq(6, 'A TM description uses a finite alphabet but the tape is unbounded. What is unbounded?',
  ['The number of tape cells available', 'The number of distinct tape symbols', 'The number of states in its finite control', 'The size of one transition'], 'The number of tape cells available',
  'The tape has unbounded spatial capacity, while its alphabet and the machine’s state set remain finite.');
mcq(6, 'A deterministic TM’s transition is undefined in a nonhalting state on the scanned symbol. Under the partial-function convention, what happens?',
  ['The computation halts there', 'It chooses a symbol nondeterministically', 'It moves right by default', 'It accepts automatically'], 'The computation halts there',
  'A partial transition function provides no successor for that state-symbol pair. This is treated as a halting configuration, not an implicit move or acceptance.');
mcq(6, 'A TM can simulate a finite automaton by storing its current DFA state in finite control. What does this show?',
  ['Every regular language is decidable', 'Every TM language is regular', 'A DFA needs an unbounded tape', 'Finite automata can decide the halting problem'], 'Every regular language is decidable',
  'The TM can update the encoded DFA state while scanning the input and halt with the DFA’s outcome. This gives a decider for each regular language.');
mcq(6, 'Why does a TM’s head move only one cell per primitive transition in the standard model?',
  ['Longer movements can be implemented as multiple local steps', 'The tape has only one cell', 'It prevents writing symbols', 'It ensures polynomial runtime'], 'Longer movements can be implemented as multiple local steps',
  'Unit head movement is a convenient primitive. A finite displacement can be realized by a sequence of unit moves using intermediate states.');
mcq(6, 'Suppose an accepting state is reached after reading the entire input. Must the head be at the first blank?',
  ['No; acceptance depends on state, not a prescribed head location', 'Yes, by definition', 'Only when the input is nonempty', 'The machine cannot move past input'], 'No; acceptance depends on state, not a prescribed head location',
  'A TM may accept from any tape position unless a particular construction imposes a location condition. The accepting state determines acceptance.');
mcq(6, 'A machine accepts input w if at least one branch accepts. What is the status if one branch accepts and infinitely many others loop?',
  ['Accepted', 'Rejected', 'Undecided by definition', 'Accepted only if all loops stop'], 'Accepted',
  'The existential acceptance criterion needs only one finite accepting branch. Other branches’ nontermination does not invalidate that witness.');
mcq(6, 'Can an infinite computation use only finitely many different configurations?',
  ['Yes; it then repeats a configuration', 'No; each step changes the state', 'Only on an empty input', 'Only for a nondeterministic TM'], 'Yes; it then repeats a configuration',
  'A machine can revisit a configuration. If only finitely many distinct configurations occur over an infinite run, some configuration occurs infinitely often.');
mcq(6, 'What does it mean for a TM to halt?',
  ['Its computation reaches a configuration with no further step under the model', 'It has scanned every tape cell', 'It has erased all symbols', 'It has repeated a configuration once'], 'Its computation reaches a configuration with no further step under the model',
  'Halting is termination of the transition sequence, commonly by entering a designated terminal state or encountering an undefined transition.');
mcq(6, 'A machine that accepts all strings over Σ is a decider for which language?',
  ['Σ*', '∅', '{ε}', 'Σ'], 'Σ*',
  'The language of a machine is the set of strings it accepts. Accepting every possible input means its language is Σ*.');
mcq(6, 'A recognizer for L accepts every member but may loop on nonmembers. Which procedure recognizes the complement by direct simulation?',
  ['There is no general direct swap procedure for a recognizer', 'Swap accept and reject states and leave loops unchanged', 'Run the recognizer twice', 'Reverse the input string'], 'There is no general direct swap procedure for a recognizer',
  'A loop on an original nonmember remains a loop after swapping terminal labels, so it does not accept the complement. Complementation is guaranteed for deciders, not arbitrary recognizers.');
mcq(6, 'What makes a transition step “local” in a TM?',
  ['It changes only the control state, scanned cell, and head position', 'It rewrites the entire tape in one step', 'It reads the whole input simultaneously', 'It creates a new tape'], 'It changes only the control state, scanned cell, and head position',
  'The transition uses the current state and scanned symbol and performs a bounded local update. More extensive changes require repeated steps.');
mcq(6, 'If two TMs recognize the same language but have different runtimes, what is equal?',
  ['Their set of accepted inputs', 'Their transition tables', 'Their number of states', 'Their configuration sequences'], 'Their set of accepted inputs',
  'Language equivalence means exactly the same strings are accepted. The machines can have entirely different encodings and computation costs.');
mcq(6, 'A deterministic machine loops on w. Can another run of the same deterministic machine on w take a different path?',
  ['No; the run is unique', 'Yes, by choosing another transition', 'Only if the input has repeated symbols', 'Only after a blank is read'], 'No; the run is unique',
  'The initial configuration is fixed by w, and each deterministic step has at most one successor. Hence there is only one computation path.');
mcq(6, 'Why can tape markers help a TM perform a multi-pass algorithm?',
  ['They preserve finite annotations that later scans can detect', 'They add infinitely many states', 'They force the input to be regular', 'They make the tape read-only'], 'They preserve finite annotations that later scans can detect',
  'Marked variants of symbols encode progress or selected positions on the tape. Subsequent sweeps can locate and interpret these annotations.');
mcq(6, 'A TM has finitely many states but can process arbitrarily long inputs. Where can it store input-dependent unbounded information?',
  ['On its tape', 'In a new state for every input', 'In the transition function during execution', 'Only in the head direction'], 'On its tape',
  'The finite control cannot grow with the input, but the unbounded tape can hold arbitrarily long finite work data.');
mcq(6, 'What is the relationship between a TM’s finite transition table and an individual computation?',
  ['The table is fixed; the computation is a sequence of configurations generated from input', 'The table changes after every step', 'The computation is stored in the input alphabet', 'Each input creates a new transition table'], 'The table is fixed; the computation is a sequence of configurations generated from input',
  'A machine description remains constant during execution. Its transition rules generate a run whose configurations depend on the particular input.');
// Topic 8: decidability, recognizability, reductions, and classic undecidable problems.
mcq(7, 'A language L is decidable if and only if what condition holds?',
  ['Some TM halts on every input and accepts exactly L', 'Some TM accepts L, possibly looping on nonmembers', 'L is finite', 'L has a regular expression'], 'Some TM halts on every input and accepts exactly L',
  'Decidability requires a total membership algorithm: members accept and nonmembers reject, with termination on every input.');
mcq(7, 'Which description defines a Turing-recognizable language?',
  ['A TM accepts every member and does not accept any nonmember; it may loop on nonmembers', 'A TM halts and rejects every member', 'A DFA accepts the language', 'A TM halts on all inputs'], 'A TM accepts every member and does not accept any nonmember; it may loop on nonmembers',
  'Recognition guarantees eventual acceptance for members. For nonmembers, rejection or divergence is allowed.');
mcq(7, 'If L and its complement are both Turing-recognizable, which conclusion follows?',
  ['L is decidable', 'L is undecidable', 'L is regular', 'L is finite'], 'L is decidable',
  'Dovetail the recognizers. Exactly one accepts each input, so the combined procedure eventually halts with the correct answer.');
mcq(7, 'Why is the halting problem undecidable?',
  ['A hypothetical decider leads to a diagonal machine that contradicts its own prediction', 'No TM can simulate another TM', 'Every TM halts', 'The set of machine encodings is finite'], 'A hypothetical decider leads to a diagonal machine that contradicts its own prediction',
  'Assuming a halting decider, construct a machine that on its own encoding halts exactly when the decider says it does not halt. Either prediction contradicts the constructed behavior.');
mcq(7, 'What is the halting problem language K?',
  ['Encodings ⟨M,w⟩ for which M eventually halts on w', 'Inputs accepted by every TM', 'Encodings of TMs that halt on all strings', 'Pairs for which M rejects w'], 'Encodings ⟨M,w⟩ for which M eventually halts on w',
  'K asks about one machine-input pair and includes it exactly when that computation terminates, whether by acceptance or rejection.');
mcq(7, 'The language K of halting machine-input pairs is which kind of language?',
  ['Recognizable but undecidable', 'Decidable but not recognizable', 'Regular', 'Not recognizable'], 'Recognizable but undecidable',
  'Simulating M on w recognizes K because halting can be witnessed. A decider for K is ruled out by the halting problem diagonal argument.');
mcq(7, 'What does a many-one reduction A≤mB require?',
  ['A computable mapping f with x∈A iff f(x)∈B', 'A bijection between A and B', 'A finite automaton for each language', 'B must be a subset of A'], 'A computable mapping f with x∈A iff f(x)∈B',
  'The mapping transforms instances effectively and preserves yes/no membership in both directions. It transfers decision procedures and hardness.');
mcq(7, 'If A≤mB and B is decidable, what follows?',
  ['A is decidable', 'A is undecidable', 'B is recognizable only', 'A must equal B'], 'A is decidable',
  'Compute f(x), then run the decider for B. The equivalence x∈A iff f(x)∈B yields a halting correct decision for A.');
mcq(7, 'If A is known undecidable and A≤mB, what follows?',
  ['B is undecidable', 'B is decidable', 'A is regular', 'No relation can be inferred'], 'B is undecidable',
  'If B were decidable, the reduction would decide A. That contradicts A’s undecidability, so B cannot be decidable.');
mcq(7, 'To prove B undecidable by reduction, which direction should the reduction go?',
  ['A known undecidable language A reduces to B', 'B reduces to an easy decidable language', 'A known decidable language reduces to B', 'Any direction works'], 'A known undecidable language A reduces to B',
  'A≤mB transfers a hypothetical B decider to A. Thus undecidability of A forces undecidability of B.');
mcq(7, 'If A≤mB and A is undecidable, does it follow that B is recognizable?',
  ['No; the reduction only implies B is undecidable', 'Yes, every undecidable language is recognizable', 'Yes, by definition of reduction', 'Only if A is finite'], 'No; the reduction only implies B is undecidable',
  'The reduction transfers decision power, not recognizability automatically in this direction. Some undecidable languages are not recognizable.');
mcq(7, 'What is the key distinction between a mapping reduction and an oracle/Turing reduction?',
  ['A mapping reduction computes one transformed instance; an oracle reduction may make multiple queries', 'Mapping reductions need not be computable', 'Oracle reductions preserve no answers', 'They are identical by definition'], 'A mapping reduction computes one transformed instance; an oracle reduction may make multiple queries',
  'Many-one reductions use a computable function and a single membership test in the target. Turing reductions allow a more general algorithm with oracle access.');
mcq(7, 'The acceptance problem A_TM contains which encodings?',
  ['⟨M,w⟩ where M accepts w', '⟨M,w⟩ where M halts on every input', 'All strings rejected by M', 'Encodings of finite automata only'], '⟨M,w⟩ where M accepts w',
  'A_TM is the set of machine-input pairs whose specified computation eventually enters an accepting state.');
mcq(7, 'Is A_TM Turing-recognizable?',
  ['Yes, by simulating M on w and accepting if it accepts', 'No, because it is undecidable', 'Yes, because it is regular', 'No, because encodings are infinite'], 'Yes, by simulating M on w and accepting if it accepts',
  'On a yes-instance the simulated machine eventually accepts, so the recognizer accepts. On a no-instance it may reject or loop.');
mcq(7, 'Which is true of A_TM?',
  ['It is recognizable but undecidable', 'It is decidable', 'It is not recognizable', 'It is finite'], 'It is recognizable but undecidable',
  'Simulation recognizes acceptance, while a reduction from the halting problem or diagonalization shows no algorithm decides all instances.');
mcq(7, 'If a language L is decidable, what can be said about its complement?',
  ['The complement is decidable', 'The complement is never recognizable', 'The complement is finite', 'No conclusion follows'], 'The complement is decidable',
  'A decider for L can have its accept and reject outcomes swapped. It still halts on every input and decides the complement.');
mcq(7, 'If L is recognizable, is its complement necessarily recognizable?',
  ['No', 'Yes, by swapping accepting and rejecting states', 'Only if L is infinite', 'Only if L is regular'], 'No',
  'A recognizer may loop on nonmembers, so swapping halting labels does not ensure acceptance of complement members. Both-sided recognizability is equivalent to decidability.');
mcq(7, 'A proof that A_TM is undecidable often reduces which problem to it?',
  ['The halting problem', 'DFA equivalence', 'Regular-expression membership', 'CFG derivability'], 'The halting problem',
  'Given ⟨M,w⟩ for halting, effectively construct a machine that accepts a fixed input exactly when M halts on w. A decider for A_TM would decide halting.');
mcq(7, 'Why does a reduction need to be computable?',
  ['The transformed instance must be constructible by an effective algorithm', 'Otherwise it is automatically a DFA', 'To force the target language finite', 'To guarantee the answer is yes'], 'The transformed instance must be constructible by an effective algorithm',
  'A reduction is an algorithmic transformation. Without computability, composing it with a target decider would not yield an effective procedure for the source.');
mcq(7, 'If A≤mB and B is recognizable, what follows about A?',
  ['A is recognizable', 'A is decidable', 'A is finite', 'B is undecidable'], 'A is recognizable',
  'Compute f(x) and run the recognizer for B. If x∈A, f(x)∈B and it eventually accepts; for nonmembers it does not accept.');
mcq(7, 'If A≤mB and B is co-recognizable, what follows about A?',
  ['A is co-recognizable', 'A is necessarily decidable', 'A is regular', 'A is not recognizable'], 'A is co-recognizable',
  'The same computable mapping reduces complement membership: x∉A iff f(x)∉B. A recognizer for the complement of B therefore recognizes the complement of A.');
mcq(7, 'What is Rice’s theorem about?',
  ['Every nontrivial semantic property of TM-recognized languages is undecidable', 'Every syntactic property of TM descriptions is undecidable', 'Every regular language is undecidable', 'All properties of finite automata are undecidable'], 'Every nontrivial semantic property of TM-recognized languages is undecidable',
  'Rice’s theorem applies to nontrivial properties depending only on the language recognized by a TM, not arbitrary syntactic properties of machine descriptions.');
mcq(7, 'Which property is semantic in the sense relevant to Rice’s theorem?',
  ['The language recognized by M is empty', 'M has exactly five states', 'M’s first state is named q0', 'The transition table has 12 rows'], 'The language recognized by M is empty',
  'Emptiness depends only on the set of strings accepted. State counts and naming are syntactic details that can change without changing the language.');
mcq(7, 'Why is the property “M has an even number of states” outside Rice’s theorem?',
  ['It is syntactic and may vary across equivalent descriptions of the same language', 'It is undecidable by Rice automatically', 'It is a language property', 'It is nontrivial and semantic'], 'It is syntactic and may vary across equivalent descriptions of the same language',
  'Rice’s theorem concerns properties of the recognized language. Equivalent machines can have different numbers of states, so state-count parity is not semantic.');
mcq(7, 'A semantic property P is trivial if what condition holds?',
  ['It holds for all recognizable languages or for none', 'It holds for exactly one machine encoding', 'It is undecidable', 'It refers to the number of states'], 'It holds for all recognizable languages or for none',
  'Rice’s theorem requires nontriviality: at least one recognizable language has P and at least one does not. Universal and empty properties are trivial.');
mcq(7, 'Is the property “L(M) is finite” covered by Rice’s theorem?',
  ['Yes; it is a nontrivial property of the recognized language', 'No; finiteness is syntactic', 'No; all recognized languages are finite', 'Yes, but it is decidable'], 'Yes; it is a nontrivial property of the recognized language',
  'Finiteness depends only on L(M), and some recognizable languages are finite while others are infinite. Rice’s theorem makes deciding it from M impossible.');
mcq(7, 'Is the property “M accepts the string 101” covered by Rice’s theorem?',
  ['Yes; it is a nontrivial semantic property', 'No; it concerns one computation, not a language', 'No; it is a syntactic property', 'Yes, and it is decidable'], 'Yes; it is a nontrivial semantic property',
  'The property is equivalent to 101∈L(M), depends only on the recognized language, and is nontrivial. Rice’s theorem implies undecidability.');
mcq(7, 'Is the property “M halts on input ε” directly an instance of Rice’s theorem?',
  ['No; it is a property of a computation and may differ for equivalent-language machines', 'Yes; every property of a machine qualifies', 'Yes; it is a language property', 'No; halting is decidable'], 'No; it is a property of a computation and may differ for equivalent-language machines',
  'Rice’s theorem concerns semantic properties of L(M). Whether a particular machine halts on ε is not determined solely by the language it recognizes.');
mcq(7, 'Which proposition follows immediately from Rice’s theorem?',
  ['There is no algorithm deciding whether an arbitrary TM recognizes ∅', 'Every TM has an undecidable language', 'No TM recognizes a finite language', 'Emptiness is undecidable for DFAs'], 'There is no algorithm deciding whether an arbitrary TM recognizes ∅',
  'Recognized-language emptiness is nontrivial and semantic, so Rice’s theorem applies to arbitrary TM descriptions. DFA emptiness is decidable by graph reachability.');
mcq(7, 'Why does Rice’s theorem not imply DFA emptiness is undecidable?',
  ['Its premise concerns properties of languages recognized by arbitrary TMs given as input', 'DFA languages are not languages', 'DFA encodings are infinite', 'Rice applies only to finite languages'], 'Its premise concerns properties of languages recognized by arbitrary TMs given as input',
  'The theorem applies to a decision problem over TM descriptions. A restricted representation such as DFA has an effective graph algorithm for emptiness.');
mcq(7, 'Which language is an example of a decidable problem about finite automata?',
  ['Whether a DFA accepts at least one string', 'Whether an arbitrary TM accepts any string', 'Whether an arbitrary TM halts on ε', 'Whether two arbitrary TMs recognize equal languages'], 'Whether a DFA accepts at least one string',
  'DFA nonemptiness is decided by checking whether any accepting state is reachable from the start state. The TM questions listed are classic undecidable problems.');
mcq(7, 'Given a DFA D, how can emptiness of L(D) be decided?',
  ['Search the finite transition graph for a reachable accepting state', 'Simulate D on every string in order until one is accepted', 'Apply the CFL pumping lemma', 'Construct a universal TM'], 'Search the finite transition graph for a reachable accepting state',
  'A finite graph traversal determines whether any final state is reachable. If none is reachable, no input can lead D to acceptance.');
mcq(7, 'Given two DFAs A and B, why is language equivalence decidable?',
  ['Construct a product automaton for their symmetric difference and test emptiness', 'Compare their state counts', 'Use Rice’s theorem', 'Enumerate strings forever'], 'Construct a product automaton for their symmetric difference and test emptiness',
  'The symmetric difference is regular and its DFA is effectively constructible. The languages are equal exactly when that difference is empty, a decidable DFA property.');
mcq(7, 'Given two arbitrary TMs, is equivalence of their recognized languages decidable?',
  ['No; it is a nontrivial semantic property and follows from Rice-style undecidability', 'Yes, compare their state names', 'Yes, simulate both for the same number of steps', 'Only if both are deterministic'], 'No; it is a nontrivial semantic property and follows from Rice-style undecidability',
  'Language equivalence for arbitrary TM descriptions is undecidable. Finite simulations cannot rule out later disagreement, and Rice’s theorem gives a standard route to the result.');
mcq(7, 'What does diagonalization exploit in the proof that no TM decides A_TM?',
  ['A machine can be run on its own encoding and made to oppose the supposed decider', 'Every input has a unique factorization', 'DFA states can be minimized', 'The tape alphabet is finite'], 'A machine can be run on its own encoding and made to oppose the supposed decider',
  'Self-reference lets the constructed machine query the hypothetical decider about its own behavior and then do the opposite, creating a contradiction.');
mcq(7, 'In a standard reduction from A_TM to HALT_TM, what should the constructed machine do?',
  ['On a fixed input, simulate M on w and halt exactly if M accepts w', 'Accept every input immediately', 'Loop exactly when M accepts w', 'Decide whether M halts on all strings'], 'On a fixed input, simulate M on w and halt exactly if M accepts w',
  'This maps ⟨M,w⟩ to a machine whose halting behavior encodes acceptance. A halting decider would then decide A_TM.');
mcq(7, 'For a reduction f from A to B, which equivalence is essential?',
  ['x∈A iff f(x)∈B', 'x∈A iff x∈B', 'f(x)=x for all x', 'x∉A iff f(x)∈B'], 'x∈A iff f(x)∈B',
  'Both yes-instances and no-instances must be preserved. This biconditional makes a B decision procedure yield the correct answer for A.');
mcq(7, 'Suppose A≤mB and B is undecidable. Can A still be decidable?',
  ['Yes; a harder target may contain more difficult instances than the source', 'No; every source of an undecidable target is undecidable', 'Only if B is recognizable', 'No, because reductions are bijections'], 'Yes; a harder target may contain more difficult instances than the source',
  'The implication is one-way: if B were decidable then A would be decidable. An undecidable B does not prevent an easy A from reducing to it.');
mcq(7, 'Suppose A≤mB and A is decidable. Does that imply B is decidable?',
  ['No', 'Yes, by running the A decider', 'Yes, if f is computable', 'Only if A is infinite'], 'No',
  'A reduction gives a way to decide A using B, not a way to decide arbitrary B instances using A. Decidability does not transfer upward from A to B.');
mcq(7, 'If A≤mB and B is not recognizable, can A be recognizable?',
  ['Yes; the reduction gives no such prohibition', 'No; nonrecognizability transfers backward', 'No, unless A is empty', 'Only if B is decidable'], 'Yes; the reduction gives no such prohibition',
  'A reduction from A to B would let B-recognizability imply A-recognizability, but the converse is not guaranteed. A may be simple even when B is not recognizable.');
mcq(7, 'Which statement about decidable languages is correct?',
  ['Every decidable language is recognizable', 'Every recognizable language is decidable', 'Every undecidable language is unrecognizable', 'Every co-recognizable language is decidable'], 'Every decidable language is recognizable',
  'A decider is also a recognizer because it accepts members and halts. The converses fail in general; recognizable languages may loop on nonmembers.');
mcq(7, 'Which statement about co-recognizable languages is correct?',
  ['L is co-recognizable when its complement is recognizable', 'It means both L and its complement are undecidable', 'It means L is recognized by a co-NFA', 'It means L is finite'], 'L is co-recognizable when its complement is recognizable',
  'Co-recognizability is defined through recognition of the complement. A language is decidable exactly when it is both recognizable and co-recognizable.');
mcq(7, 'If L is recognizable but not decidable, what is true about its complement?',
  ['Its complement is not recognizable', 'Its complement is decidable', 'Its complement is regular', 'It is necessarily finite'], 'Its complement is not recognizable',
  'If both L and its complement were recognizable, dovetailing would decide L. Since L is not decidable, its complement cannot also be recognizable.');
mcq(7, 'Which task is a decision problem?',
  ['Given ⟨M,w⟩, determine whether M accepts w', 'Print all strings accepted by M', 'Construct a shortest accepting computation for every TM', 'List infinitely many members of an arbitrary language'], 'Given ⟨M,w⟩, determine whether M accepts w',
  'A decision problem asks for a yes/no answer on each encoded instance. The other tasks request potentially unbounded output or construction.');
mcq(7, 'A property is nontrivial for Rice’s theorem when it holds for what collection?',
  ['Some recognizable languages but not all', 'Exactly all finite languages', 'No TM descriptions', 'Only machines with one state'], 'Some recognizable languages but not all',
  'Nontriviality means there is at least one recognizable language satisfying the property and at least one not satisfying it.');
mcq(7, 'Is “L(M) contains ε” a nontrivial semantic property?',
  ['Yes', 'No; ε is not a string', 'No; it depends on state names', 'Yes, and Rice makes it decidable'], 'Yes',
  'Whether ε belongs to L(M) depends only on the language, and the property is true for some recognizable languages and false for others. Rice implies undecidability.');
mcq(7, 'Is “M has an accepting state” a semantic property of L(M)?',
  ['No; machine syntax may include an unreachable accepting state', 'Yes, every property of a TM is semantic', 'Yes; it means L(M) is nonempty', 'No; accepting states are forbidden'], 'No; machine syntax may include an unreachable accepting state',
  'A machine may have an accepting state that is unreachable, or equivalent machines can use different state structures. The property is not determined by the recognized language.');
mcq(7, 'Why does Rice’s theorem require the property to be nontrivial?',
  ['Trivial always-true or always-false properties have immediate deciders', 'Because every language has infinitely many members', 'To ensure the machine halts', 'To exclude finite encodings'], 'Trivial always-true or always-false properties have immediate deciders',
  'If every recognized language has the property or none does, the answer is constant. Only nontrivial semantic properties yield the undecidability conclusion.');
mcq(7, 'A language is recursively enumerable under the classical terminology. What is the equivalent modern term?',
  ['Turing-recognizable', 'Turing-decidable', 'Regular', 'Context-free'], 'Turing-recognizable',
  'Recursively enumerable (RE) is the traditional name for languages recognized by a Turing machine, which may fail to halt on nonmembers.');
mcq(7, 'What is a recursive language in classical terminology?',
  ['A decidable language', 'Any recognizable language', 'A non-context-free language', 'A language enumerated in reverse order'], 'A decidable language',
  'Recursive languages have total membership algorithms. This is synonymous with Turing-decidable, unlike recursively enumerable languages, which may only be recognized.');
mcq(7, 'If a language is finite, is it decidable?',
  ['Yes; a machine can compare the input with its finite list of members', 'No; finite languages cannot be encoded', 'Only if it is regular', 'Only if it is empty'], 'Yes; a machine can compare the input with its finite list of members',
  'A finite list can be hardwired into a machine that halts after checking the input against each listed string. Thus every finite language is decidable.');
mcq(7, 'Are all finite languages regular?',
  ['Yes', 'No; some finite languages are undecidable', 'Only over a unary alphabet', 'Only when they contain ε'], 'Yes',
  'For any finite set of strings, a regular expression can be formed as the union of the literal strings, with ∅ for the empty set.');
mcq(7, 'Which implication between language classes is valid?',
  ['Regular ⊆ decidable ⊆ recognizable', 'Recognizable ⊆ decidable ⊆ regular', 'Decidable ⊆ regular ⊆ recognizable', 'These classes are disjoint'], 'Regular ⊆ decidable ⊆ recognizable',
  'Finite automata can be simulated by deciders, and every decider is a recognizer. Each inclusion is strict in the general theory.');
mcq(7, 'Why can no algorithm list all nonmembers of an arbitrary recognizable language and know when the list is complete?',
  ['Nonmembership may not have a finite certificate or halting recognition procedure', 'Recognizable languages are always finite', 'TMs cannot output strings', 'Every nonmember eventually enters an accepting state'], 'Nonmembership may not have a finite certificate or halting recognition procedure',
  'A recognizer provides positive evidence for membership but may run forever on nonmembers. Without complement recognizability, completeness of a nonmember enumeration is unavailable.');
mcq(7, 'A computable function f satisfies x∈A iff f(x)∈B. If B has a decider, what algorithm decides A?',
  ['Compute f(x), then run B’s decider on f(x)', 'Run A’s recognizer and wait', 'Enumerate B and compare once', 'Invert f without computation'], 'Compute f(x), then run B’s decider on f(x)',
  'The function is effective, and B’s decider terminates. Membership equivalence gives the correct answer for A, establishing closure of decidability downward under many-one reductions.');
mcq(7, 'Can a many-one reduction be used to prove that a target B is undecidable from a known undecidable A?',
  ['Yes, if A≤mB', 'Yes, only if B≤mA', 'No, reductions prove decidability only', 'Only when A and B are equal'], 'Yes, if A≤mB',
  'If B were decidable, composition with the computable reduction would decide A. The contradiction proves B undecidable.');
mcq(7, 'Why is reducing an undecidable B to a known undecidable A insufficient to prove B undecidable?',
  ['A might be harder than B; the direction does not transfer a B decider into an A decider', 'Because reductions cannot involve TMs', 'Because A is undecidable', 'It always proves B decidable'], 'A might be harder than B; the direction does not transfer a B decider into an A decider',
  'To derive a contradiction from a hypothetical B decider, one needs to decide the known-hard source A using B. Thus the useful direction is A≤mB.');
mcq(7, 'Suppose an alleged decider for HALT_TM is used to decide A_TM via a computable mapping. What is the contradiction?',
  ['A_TM is undecidable', 'HALT_TM is finite', 'A_TM is not recognizable', 'All TMs reject'], 'A_TM is undecidable',
  'The reduction would turn the alleged halting decider into a decider for acceptance, contradicting the established undecidability of A_TM.');
mcq(7, 'A_TM is recognizable. What kind of finite evidence verifies a yes-instance?',
  ['A finite accepting computation of M on w', 'A proof that M never halts', 'An infinite rejecting run', 'The number of states in M'], 'A finite accepting computation of M on w',
  'A simulator can check each transition of a proposed finite run and verify that its last configuration is accepting. This certificate allows a recognizer to accept.');
mcq(7, 'Why is a finite accepting computation not enough to decide a no-instance of A_TM?',
  ['A nonaccepting machine may run forever, so absence of a certificate cannot be confirmed by finite simulation', 'Because accepting computations are not checkable', 'Because all no-instances reject in one step', 'Because A_TM has finite inputs only'], 'A nonaccepting machine may run forever, so absence of a certificate cannot be confirmed by finite simulation',
  'Simulation can discover acceptance if it occurs, but waiting does not reveal that acceptance will never happen. This is why A_TM is recognizable but undecidable.');
mcq(7, 'Which problem asks whether a TM accepts at least one input?',
  ['TM language nonemptiness', 'The fixed-input halting problem', 'DFA equivalence', 'The Post correspondence problem'], 'TM language nonemptiness',
  'Nonemptiness asks whether L(M)≠∅, equivalently whether some string is accepted. It is a semantic TM property and is undecidable by Rice’s theorem.');
mcq(7, 'Is deciding whether L(M)=∅ for an arbitrary TM possible?',
  ['No; it is a nontrivial semantic property', 'Yes; simulate M on ε', 'Yes; inspect its accepting states', 'Only when M is deterministic'], 'No; it is a nontrivial semantic property',
  'A machine’s language emptiness depends on its accepted set, and some TMs have empty language while others do not. Rice’s theorem makes the problem undecidable.');
mcq(7, 'Which TM property is decidable by simply inspecting the finite encoding?',
  ['Whether the description contains a state named q7', 'Whether its language is empty', 'Whether it accepts ε', 'Whether it halts on all inputs'], 'Whether the description contains a state named q7',
  'A syntactic property can be checked from the finite description. The other options depend on the machine’s behavior or recognized language and are undecidable in general.');
mcq(7, 'Why is the problem “does M accept ε?” undecidable for arbitrary M?',
  ['It is a nontrivial property of L(M), covered by Rice’s theorem', 'ε cannot be input to a TM', 'It is equivalent to DFA emptiness', 'Every TM accepts ε'], 'It is a nontrivial property of L(M), covered by Rice’s theorem',
  'The property is exactly ε∈L(M), a nontrivial semantic property. Rice’s theorem applies to the machine description as input.');
mcq(7, 'If B is undecidable and A≤mB, which conclusion is not justified?',
  ['A must be undecidable', 'A may be decidable', 'B is undecidable', 'A’s decidability cannot be inferred from B alone'], 'A must be undecidable',
  'An easy language can reduce to a difficult one. The reduction direction only states that B decidability would imply A decidability; it does not say an undecidable B forces A hard.');
mcq(7, 'Which class is closed under complement?',
  ['Decidable languages', 'Recognizable languages in general', 'Undecidable languages only', 'Non-recognizable languages'], 'Decidable languages',
  'A decider always halts, so swapping its outcomes decides the complement. Recognizable languages are not closed under complement in general.');
mcq(7, 'If a language is both recognizable and co-recognizable, why does dovetailing halt?',
  ['On each input one of the two recognizers has that input as a member and eventually accepts', 'Both recognizers always accept together', 'Every branch is finite', 'The input is eventually erased'], 'On each input one of the two recognizers has that input as a member and eventually accepts',
  'For an input in L, the L recognizer accepts; otherwise the complement recognizer accepts. Alternating simulation eventually observes that acceptance and returns the corresponding answer.');
mcq(7, 'What is the complement of A_TM not being recognizable equivalent to?',
  ['A_TM is recognizable but its complement is not', 'A_TM is decidable', 'A_TM is regular', 'HALT_TM is finite'], 'A_TM is recognizable but its complement is not',
  'A_TM has a direct simulator recognizer. If its complement were also recognizable, the dovetailing theorem would make A_TM decidable, contradicting undecidability.');
mcq(7, 'An enumerator for L prints every member, possibly with repetitions. What is the relationship to recognizability?',
  ['L is recognizable iff some enumerator prints exactly its members', 'Every enumerator decides L', 'Enumeration is possible only for finite L', 'An enumerator must print nonmembers too'], 'L is recognizable iff some enumerator prints exactly its members',
  'A recognizer can be converted to an enumerator by dovetailing over inputs and computation times; an enumerator yields a recognizer by waiting for the queried string to appear.');
mcq(7, 'Why does an enumerator for an infinite language need not halt?',
  ['It must keep producing members and cannot signal that no further member exists', 'It has an infinite transition table', 'It must repeat every member infinitely often', 'Infinite languages are undecidable'], 'It must keep producing members and cannot signal that no further member exists',
  'An enumeration may run forever while outputting all members. This does not decide membership because a string absent from the output may never be conclusively identified.');
mcq(7, 'If a language is decidable, can an enumerator for it be made to halt after printing all members?',
  ['Not necessarily; the language may be infinite', 'Yes, every decidable language is finite', 'Only if it is unrecognizable', 'No, decidable languages cannot be enumerated'], 'Not necessarily; the language may be infinite',
  'A decidable infinite language can be enumerated, but no finite stopping point signals completion of an infinite list. For finite languages, a hardwired finite list can halt.');
mcq(7, 'What does the Post Correspondence Problem ask?',
  ['Whether some nonempty sequence of tiles yields equal top and bottom concatenations', 'Whether a TM halts on every input', 'Whether two DFAs have equal states', 'Whether a CFG is in CNF'], 'Whether some nonempty sequence of tiles yields equal top and bottom concatenations',
  'Each tile contributes a top and bottom string. The decision question is whether a finite sequence, with repetition allowed, makes the concatenated strings identical; PCP is undecidable.');
mcq(7, 'Why can PCP be recognizable despite being undecidable?',
  ['Sequences of tiles can be enumerated and checked until a match is found', 'No candidate sequence can be checked', 'Every instance has no solution', 'It is finite-state'], 'Sequences of tiles can be enumerated and checked until a match is found',
  'A solution is a finite sequence and can be verified by comparing concatenations. If no solution exists, exhaustive search may run forever.');
mcq(7, 'A reduction maps every source instance to a target instance in finite time. What happens to no-instances?',
  ['They map to target no-instances by the membership biconditional', 'They may map arbitrarily', 'They must map to empty strings', 'They become undecidable'], 'They map to target no-instances by the membership biconditional',
  'The equivalence x∈A iff f(x)∈B means x∉A iff f(x)∉B. Correct reductions preserve both yes and no answers.');
mcq(7, 'Which is a valid way to prove a language C undecidable using Rice’s theorem?',
  ['Show C asks whether L(M) has a nontrivial semantic property', 'Show C concerns a finite automaton', 'Show C has infinitely many strings', 'Show every machine description is unique'], 'Show C asks whether L(M) has a nontrivial semantic property',
  'Rice’s theorem directly applies when the input is a TM description and the question depends only on its recognized language, with both property outcomes possible.');
mcq(7, 'Does Rice’s theorem decide whether an arbitrary TM’s transition table is syntactically well formed?',
  ['No; syntactic validity is decidable by parsing and is outside Rice’s semantic premise', 'Yes; all TM questions are undecidable', 'No; malformed strings are not inputs', 'Yes, because validity is nontrivial'], 'No; syntactic validity is decidable by parsing and is outside Rice’s semantic premise',
  'A finite encoding can be checked for syntax effectively. Rice’s theorem does not apply to properties that depend on representation rather than recognized language.');
mcq(7, 'What does “nontrivial semantic property” mean in Rice’s theorem?',
  ['A property of the accepted language true for at least one TM language and false for another', 'A property of state names that is hard to inspect', 'Any property that mentions a TM', 'A property true of all finite languages'], 'A property of the accepted language true for at least one TM language and false for another',
  'Semantic means invariant under replacing a machine with another recognizing the same language. Nontrivial means it does not have a constant answer over all recognizable languages.');
mcq(7, 'Is “L(M) is exactly {0,1}*” covered by Rice’s theorem?',
  ['Yes; equality to a fixed language is nontrivial and semantic', 'No; it names symbols', 'No; the property is trivial', 'Yes, but the answer is always yes'], 'Yes; equality to a fixed language is nontrivial and semantic',
  'The property depends only on L(M), holds for a machine accepting the universe, and fails for one accepting the empty language. It is therefore undecidable by Rice.');
mcq(7, 'Which machine-language question can be decided by finite graph search rather than Rice’s theorem?',
  ['Whether a DFA accepts some string', 'Whether a TM accepts some string', 'Whether a TM language equals Σ*', 'Whether a TM language is finite'], 'Whether a DFA accepts some string',
  'For a DFA, reachability of a final state in its finite transition graph settles nonemptiness. TM language properties generally require reasoning about unbounded computations.');
mcq(7, 'A language A reduces to B and B reduces to C. What follows?',
  ['A reduces to C by composing the computable mappings', 'C reduces to A automatically', 'A equals C', 'B must be decidable'], 'A reduces to C by composing the computable mappings',
  'If f witnesses A≤mB and g witnesses B≤mC, then g∘f is computable and preserves membership, witnessing A≤mC.');
mcq(7, 'Suppose A≤mB, B≤mC, and C is decidable. What follows?',
  ['A and B are decidable', 'Only C is decidable', 'A is undecidable', 'B is recognizable but not decidable'], 'A and B are decidable',
  'Decidability transfers from a target to each source under a computable many-one reduction. Apply the decider for C through the reduction for B, then similarly for A.');
mcq(7, 'If A is undecidable and A≤mB≤mC, which language must be undecidable?',
  ['Both B and C', 'Only A', 'Neither B nor C', 'Only C may be decidable'], 'Both B and C',
  'If either B or C were decidable, reductions would decide A (using composition for C). Thus both targets must be undecidable.');
mcq(7, 'Is the set of all valid TM encodings decidable?',
  ['Yes; validity is a finite syntactic property', 'No; Rice’s theorem applies', 'No; it contains all machines', 'Only if all machines halt'], 'Yes; validity is a finite syntactic property',
  'A parser can verify that a finite string encodes states, symbols, and well-formed transitions. This says nothing about the behavior of the encoded machine.');
mcq(7, 'What does undecidable mean for a language?',
  ['No TM halts on every input and decides membership correctly', 'No TM can ever accept its members', 'It is not recognizable', 'It is infinite'], 'No TM halts on every input and decides membership correctly',
  'Undecidability rules out a total correct algorithm. An undecidable language may still be recognizable, as A_TM is.');
mcq(7, 'Does undecidability imply unrecognizability?',
  ['No; some undecidable languages are recognizable', 'Yes, by definition', 'Only for infinite languages', 'Yes, unless the language is regular'], 'No; some undecidable languages are recognizable',
  'A_TM and HALT_TM are recognizable but undecidable. Recognition gives a one-sided procedure without guaranteeing termination on no-instances.');
mcq(7, 'What is a decision procedure required to output on every input?',
  ['A correct yes or no answer after finite time', 'A proof of the answer', 'An accepting computation only', 'A list of all strings'], 'A correct yes or no answer after finite time',
  'A decider is an algorithm that halts on every instance and correctly classifies it as a member or nonmember.');
mcq(7, 'A recognizer for L is run on a member x. What must happen?',
  ['It eventually accepts', 'It may loop forever', 'It must reject', 'It must accept in one step'], 'It eventually accepts',
  'Eventual acceptance on every member is required for recognition. The runtime can vary and need not be bounded by one step.');
mcq(7, 'A recognizer for L is run on a nonmember y. Which outcomes are consistent with recognition?',
  ['Halting rejection or looping', 'Acceptance or rejection only', 'Acceptance only', 'It must halt and reject'], 'Halting rejection or looping',
  'A nonmember must never be accepted. Recognition does not require termination on it, so either rejection or divergence is allowed.');
mcq(7, 'Why does a decider for L also decide its complement after swapping outcomes?',
  ['It halts on all inputs, so the reversed answer is always available', 'A complement has the same members', 'Swapping outcomes removes all transitions', 'The machine becomes nondeterministic'], 'It halts on all inputs, so the reversed answer is always available',
  'Because the original computation terminates on every input, exchanging accept and reject yields a terminating correct answer for the opposite membership condition.');
mcq(7, 'Suppose a proposed reduction f is not total: it fails to produce an output for some x. What is wrong?',
  ['It is not a valid many-one reduction on all instances', 'It proves both languages undecidable', 'It is valid if x is a no-instance', 'It can be replaced by an oracle automatically'], 'It is not a valid many-one reduction on all instances',
  'A computable mapping reduction must produce a target instance for every source input and preserve membership. A partial transformation does not define the required reduction.');
mcq(7, 'A reduction computes f(x) but the proof establishes only x∈A implies f(x)∈B. Why is this insufficient?',
  ['No-instances might also map to yes-instances, breaking the decision equivalence', 'It makes f noncomputable', 'It proves B regular', 'It means A is finite'], 'No-instances might also map to yes-instances, breaking the decision equivalence',
  'A target decider would not distinguish source no-instances if the mapping can send them into B. The reverse implication is required as well.');
mcq(7, 'Can a decidable language have an undecidable complement?',
  ['No; complements of decidable languages are decidable', 'Yes, if it is infinite', 'Yes, if it is recognizable', 'Only when the alphabet is binary'], 'No; complements of decidable languages are decidable',
  'Swapping the outcomes of a total decider decides the complement, so decidability is closed under complement.');
mcq(7, 'Which statement about recognizable languages and union is correct?',
  ['Recognizable languages are closed under union', 'They are never closed under union', 'Union closure implies every language decidable', 'Only finite recognizable languages can be unioned'], 'Recognizable languages are closed under union',
  'Simulate the two recognizers in parallel and accept if either accepts. A member of the union eventually triggers acceptance, while a nonmember never does.');
mcq(7, 'Are recognizable languages closed under intersection?',
  ['Yes; dovetail both recognizers and accept when both have accepted', 'No; intersection is always undecidable', 'Only for regular languages', 'Yes, by complementing one recognizer'], 'Yes; dovetail both recognizers and accept when both have accepted',
  'For a string in both languages, each recognizer eventually accepts, so parallel simulation eventually observes both events. If either does not accept, the combined machine does not falsely accept.');
mcq(7, 'Are recognizable languages closed under complement?',
  ['No, not in general', 'Yes, always', 'Only when infinite', 'Only for deterministic recognizers'], 'No, not in general',
  'If recognition were closed under complement, every recognizable language and its complement would be recognizable, making every recognizable language decidable, contrary to A_TM.');
mcq(7, 'If a language is decidable, is it closed under union with another decidable language?',
  ['Yes; decide both and accept if either accepts', 'No; union may be undecidable', 'Only if the languages are disjoint', 'Only if both are finite'], 'Yes; decide both and accept if either accepts',
  'Run both total deciders and combine their Boolean answers. This halts and decides the union.');
mcq(7, 'If L1 and L2 are recognizable, why can their intersection recognizer avoid false acceptance?',
  ['It accepts only after both simulations accept', 'It accepts after either one loops', 'It complements both answers', 'It checks only the first machine'], 'It accepts only after both simulations accept',
  'If x is outside either language, that recognizer never accepts, so the condition “both accepted” is never reached.');
mcq(7, 'What is the principal limitation of enumerating candidate proofs of nonmembership for A_TM?',
  ['There is no general finite certificate that an arbitrary machine never accepts', 'All machines accept eventually', 'Candidate proofs are not strings', 'A_TM has no nonmembers'], 'There is no general finite certificate that an arbitrary machine never accepts',
  'Nonacceptance can result from rejection or infinite looping. In general, finite simulation cannot certify that acceptance will never occur.');
mcq(7, 'Which claim about HALT_TM follows from its recognizer?',
  ['Halting instances can be confirmed by finite simulation', 'Nonhalting instances can always be confirmed by finite simulation', 'It is decidable', 'Every machine halts'], 'Halting instances can be confirmed by finite simulation',
  'If M halts on w, simulation eventually reaches a halting state. If it never halts, the simulation provides no finite point at which to safely conclude that fact.');
mcq(7, 'Which is the correct conclusion from A≤mB and A undecidable?',
  ['B cannot be decidable', 'B cannot be recognizable', 'A must be regular', 'B must reduce to A'], 'B cannot be decidable',
  'A B decider composed with the reduction would decide A. Therefore B is undecidable, but it may still be recognizable.');
mcq(7, 'A nontrivial semantic property P holds for some TM languages but not others. What does Rice’s theorem say about its index set?',
  ['Undecidable', 'Finite', 'Regular', 'Always recognizable and decidable'], 'Undecidable',
  'The set of descriptions of TMs whose recognized language has P is undecidable whenever P is nontrivial and semantic. Recognizability may vary by property.');
mcq(7, 'What is meant by the index set of a language property P?',
  ['Encodings of machines whose recognized languages satisfy P', 'Strings that are indices in binary numerals', 'The set of machine states', 'All members of the language itself'], 'Encodings of machines whose recognized languages satisfy P',
  'An index set groups descriptions by a property of the language each machine recognizes. Rice’s theorem states nontrivial such sets are undecidable.');
mcq(7, 'Does Rice’s theorem say every undecidable problem involving TMs is recognizable?',
  ['No; it concludes undecidability only', 'Yes, all are recognizable', 'Yes, if semantic', 'No; it concludes regularity'], 'No; it concludes undecidability only',
  'Rice’s theorem rules out a decider for the specified semantic property. It does not in general settle whether the property’s yes-instances can be recognized.');
// Additional Topic 6: closure, pumping-lemma reasoning, and CFL distinctions.
mcq(5, 'Which closure property is shared by regular and context-free languages?',
  ['Closure under union', 'Closure under arbitrary intersection', 'Closure under complement', 'Closure under difference'], 'Closure under union',
  'Both classes are closed under union. CFLs fail closure under arbitrary intersection, complement, and difference, while regular languages have all three closures.');
mcq(5, 'If L is context-free and R is regular, which statement is guaranteed?',
  ['L∩R is context-free', 'L∩R is regular', 'L−R is always non-context-free', 'L∪R is not context-free'], 'L∩R is context-free',
  'CFLs are closed under intersection with regular languages. A product construction with a DFA can be incorporated into a PDA or CFG.');
mcq(5, 'Why does intersecting a CFL with a regular language preserve context-freeness?',
  ['A PDA can track the DFA state in its finite control while using its stack', 'The regular language supplies an additional stack', 'Every CFL is regular', 'Intersection is always closed for CFLs'], 'A PDA can track the DFA state in its finite control while using its stack',
  'The PDA simulates its original stack behavior and updates a finite DFA state on each input symbol, accepting only when both conditions hold.');
mcq(5, 'If L is context-free, is Σ*−L necessarily context-free?',
  ['No; CFLs are not closed under complement', 'Yes, by the pumping lemma', 'Only if L is deterministic', 'No, because Σ* is not regular'], 'No; CFLs are not closed under complement',
  'General context-free languages are not closed under complement. If they were, closure under intersection would follow by De Morgan’s law, contradicting known counterexamples.');
mcq(5, 'If L is context-free and R regular, is L−R context-free?',
  ['Yes, because L−R=L∩complement(R)', 'No, difference is never context-free', 'Only if L is regular', 'Only if R is finite'], 'Yes, because L−R=L∩complement(R)',
  'Regular languages are closed under complement, and CFLs are closed under intersection with a regular language. Their intersection is therefore context-free.');
mcq(5, 'If R is regular and L is context-free, is R−L guaranteed context-free?',
  ['No; this would require complementing a CFL in general', 'Yes, both classes are closed under difference', 'Yes, because R is finite', 'No, unless L is empty'], 'No; this would require complementing a CFL in general',
  'R−L=R∩complement(L). The complement of an arbitrary CFL need not be context-free, so the regular-intersection closure theorem does not guarantee this result.');
mcq(5, 'Which operation on CFLs is guaranteed to preserve context-freeness?',
  ['Concatenation', 'Arbitrary intersection', 'Complement', 'Set difference'], 'Concatenation',
  'CFLs are closed under concatenation, as a grammar can choose a derivation from each language in sequence. The other listed operations fail in general.');
mcq(5, 'Are CFLs closed under reversal?',
  ['Yes', 'No; reversal requires a two-stack PDA', 'Only regular CFLs', 'Only finite CFLs'], 'Yes',
  'Reverse each production derivation structure (or reverse a PDA computation suitably) to obtain a CFG for the reversed language. CFLs are closed under reversal.');
mcq(5, 'If L is context-free over Σ, what is the status of L∩{a^i b^j:i,j≥0}?',
  ['Context-free, since the second language is regular', 'Always regular', 'Not context-free', 'Undecidable'], 'Context-free, since the second language is regular',
  'The constraint a* b* defines a regular language. Intersecting any CFL with a regular language preserves context-freeness.');
mcq(5, 'A language is shown not context-free using a closure argument. What must be true of the operations used?',
  ['The assumed CFL status must imply a known non-CFL after valid CFL-preserving operations', 'Any operation on languages is acceptable', 'The resulting language must be regular', 'No witness string is needed'], 'The assumed CFL status must imply a known non-CFL after valid CFL-preserving operations',
  'A contradiction proof must use closure properties that actually hold for CFLs. Starting from a hypothetical CFL and applying such operations should yield a language already proved non-CFL.');
mcq(5, 'Why can the CFL pumping lemma not establish that a language is context-free?',
  ['Its pumping condition is necessary but not sufficient', 'CFLs do not have pumping lengths', 'The lemma applies only to regular languages', 'It proves only finiteness'], 'Its pumping condition is necessary but not sufficient',
  'Every CFL satisfies the lemma, but some non-CFLs can satisfy a pumping-style condition. The lemma is chiefly useful for disproving context-freeness.');
mcq(5, 'A candidate string for the CFL pumping lemma has length less than p. What does the lemma guarantee for it?',
  ['Nothing; the guarantee starts at length at least p', 'A valid split always exists', 'It must be pumpable for every i', 'It must be outside the language'], 'Nothing; the guarantee starts at length at least p',
  'The CFL pumping lemma quantifies only over strings z in L with |z|≥p. Shorter strings are not constrained by the statement.');
mcq(5, 'For z=uvwxy, what is the string after pumping with exponent i=0?',
  ['uwy', 'uvwx y', 'uvvwxxy', 'ε'], 'uwy',
  'The factors v and x occur zero times, while u, w, and y remain. Concatenation yields uwy.');
mcq(5, 'How is the pumped form written when each of v and x is duplicated once in z=uvwxy?',
  ['uvvwxxy', 'uwy', 'uvwx y', 'uvvvwxxxy'], 'uvvwxxy',
  'Each of v and x appears twice, with the fixed middle w retained once, giving u·vv·w·xx·y.');
mcq(5, 'Why are v and x separated by w in the CFL pumping decomposition?',
  ['The grammar derivation can repeat two linked regions around a fixed middle substring', 'Every CFL has two stacks', 'It ensures v and x have equal lengths', 'It makes the whole string regular'], 'The grammar derivation can repeat two linked regions around a fixed middle substring',
  'The two pumped pieces arise from repeated nonterminal structure in a parse tree, with w lying between them. They need not have equal lengths or be adjacent.');
mcq(5, 'Which is guaranteed about the pumping pieces v and x individually?',
  ['Either may be empty, but they cannot both be empty', 'Both must be nonempty', 'They have equal length', 'They contain different terminals'], 'Either may be empty, but they cannot both be empty',
  'The lemma requires |vx|≥1, so at least one pumped part contributes a symbol. It does not require each part to be nonempty.');
mcq(5, 'In a pumping proof for {a^n b^n}, why is the region bound useful for z=a^p b^p?',
  ['It can prevent the window from reaching both symbol blocks when p is chosen suitably', 'It guarantees v and x have equal counts', 'It forces the string to become regular', 'It means |z|≤p'], 'It can prevent the window from reaching both symbol blocks when p is chosen suitably',
  'The a-block and b-block each have length p. A substring of length at most p cannot include symbols from both blocks with a nonempty span crossing the entire boundary in a way that pumps balanced counts; the case split exposes imbalance or order violation.');
mcq(5, 'What is the usual contradiction goal when pumping a^p b^p in a CFL proof?',
  ['Find an exponent such as 0 or 2 that changes one side’s count or breaks the block order', 'Make the string shorter than p only', 'Show every split gives a regular language', 'Prove the grammar ambiguous'], 'Find an exponent such as 0 or 2 that changes one side’s count or breaks the block order',
  'A valid decomposition cannot preserve equal numbers of a and b for every exponent unless the pumped portions contribute appropriately. The pumping argument selects an exponent that leaves the language.');
mcq(5, 'A proposed CFL pumping proof picks p before choosing a witness. What is the required relation?',
  ['Choose z∈L with |z|≥p after fixing the lemma’s pumping length', 'Choose z∉L of length p−1', 'Set p=|z| for every split', 'The witness must be empty'], 'Choose z∈L with |z|≥p after fixing the lemma’s pumping length',
  'The adversarial quantifier order fixes a pumping length first. The prover then chooses a sufficiently long member and must handle every decomposition promised by the lemma.');
mcq(5, 'For the language {a^n b^n c^n}, why does pumping a substring confined to the b-block cause trouble?',
  ['It changes the b-count without changing the equal a- and c-counts', 'It changes all three counts equally', 'It reverses the block order', 'It leaves the string length unchanged'], 'It changes the b-count without changing the equal a- and c-counts',
  'The defining condition requires all three block lengths to match. If pumped material changes only the middle block, pumping down or up breaks that equality.');
mcq(5, 'In the CFL pumping lemma, is the fixed middle factor w pumped?',
  ['No; w remains exactly once for every exponent', 'Yes, w is repeated i times', 'Only when v is empty', 'Only for i=0'], 'No; w remains exactly once for every exponent',
  'The pumping expression is u v^i w x^i y. Only v and x vary with i; w is fixed.');
mcq(5, 'If a CFL pumping split has v=ε and x≠ε, what changes when i varies?',
  ['Only the number of copies of x changes', 'Nothing changes', 'Only u and y change', 'The fixed w is removed'], 'Only the number of copies of x changes',
  'The empty v contributes no symbols at any exponent. The nonempty x is repeated i times while u, w, and y remain fixed.');
mcq(5, 'What does the CFL pumping lemma say about the number of parse-tree levels for sufficiently long strings?',
  ['Some root-to-leaf path repeats a variable in a sufficiently large parse tree', 'Every variable occurs exactly twice', 'The grammar has no ambiguity', 'The string has equal symbol counts'], 'Some root-to-leaf path repeats a variable in a sufficiently large parse tree',
  'With finitely many variables, a sufficiently tall parse tree repeats a nonterminal along a path. The repeated derivation segment yields two pumpable substrings.');
mcq(5, 'If a language is regular, does it satisfy the CFL pumping lemma?',
  ['Yes; regular languages are context-free', 'No; it satisfies only the regular pumping lemma', 'Only finite regular languages do', 'Only unary regular languages do'], 'Yes; regular languages are context-free',
  'Every regular language is context-free, so it satisfies the CFL pumping lemma as well as the stronger regular pumping property.');
mcq(5, 'Which closure fact can turn a hypothetical CFL into a contradiction involving a known non-CFL?',
  ['Intersect with a regular language to isolate the non-CFL structure', 'Complement the CFL without conditions', 'Intersect with any CFL', 'Apply arbitrary set difference'], 'Intersect with a regular language to isolate the non-CFL structure',
  'CFLs are closed under intersection with regular languages. This often filters strings to a useful form while preserving the assumed CFL status.');
mcq(5, 'Suppose L is context-free. What is the status of h(L) for a homomorphism h?',
  ['Context-free', 'Always regular', 'Not context-free unless h is injective', 'Undecidable'], 'Context-free',
  'CFLs are closed under homomorphism: replace each terminal in grammar productions by its image and concatenate the resulting strings.');
mcq(5, 'Suppose L is context-free. What is the status of h⁻¹(L) for a homomorphism h?',
  ['Context-free', 'Always finite', 'Not context-free', 'Regular only'], 'Context-free',
  'CFLs are closed under inverse homomorphism. A PDA can simulate the image of each input symbol, or a grammar construction can account for the mapping.');
mcq(5, 'Are CFLs closed under arbitrary substitution by CFLs?',
  ['Yes', 'No; only regular substitutions', 'Only deterministic CFLs', 'Only finite substitutions'], 'Yes',
  'The class of context-free languages is closed under substitution by context-free languages. A grammar can replace terminals with nonterminals generating the substituted languages.');
mcq(5, 'If L is a CFL and R is regular, what can be said about L∪R?',
  ['It is context-free', 'It need not be context-free', 'It is always regular', 'It is finite'], 'It is context-free',
  'Every regular language is context-free, and CFLs are closed under union. Thus their union is context-free, though not necessarily regular.');
mcq(5, 'Are deterministic context-free languages closed under complement?',
  ['Yes, under the standard complete-machine formulation', 'No, exactly like all CFLs', 'Only if they are regular', 'They are not a subset of CFLs'], 'Yes, under the standard complete-machine formulation',
  'Deterministic CFLs have stronger closure properties than general CFLs; a DPDA can be arranged to halt and swap accepting and rejecting outcomes. General CFLs are not closed under complement.');
mcq(5, 'Why must a pumping-lemma disproof consider every valid split rather than one selected split?',
  ['The lemma asserts that at least one split pumps for every exponent', 'The split is selected by the prover', 'Every split is identical', 'The witness may be outside L'], 'The lemma asserts that at least one split pumps for every exponent',
  'To refute the lemma, show that no decomposition meeting the structural constraints succeeds. Demonstrating failure of a single split does not defeat the existential guarantee.');
mcq(5, 'In a contradiction proof, who effectively chooses the decomposition in the pumping lemma?',
  ['The lemma’s existential guarantee; the proof must handle any valid choice', 'The prover may choose the easiest one only', 'The alphabet chooses it', 'A DFA chooses it'], 'The lemma’s existential guarantee; the proof must handle any valid choice',
  'After the pumping length and witness are fixed, the lemma promises some valid split. A non-CFL proof must show all splits fail, often by classifying their possible locations.');
mcq(5, 'Which condition in the CFL pumping lemma constrains only the local window?',
  ['|vwx|≤p', '|uv|≤p', '|u|≤p', '|xy|≥p'], '|vwx|≤p',
  'The bounded substring consists of v, the fixed intervening w, and x. The prefix u and suffix y are not included in this length bound.');
mcq(5, 'The regular pumping lemma uses a decomposition xyz, while the CFL lemma uses uvwxy. What key structural difference is captured?',
  ['The CFL lemma pumps two possibly separated substrings', 'The CFL lemma pumps only the prefix', 'Regular languages require a stack', 'Both pump exactly one symbol'], 'The CFL lemma pumps two possibly separated substrings',
  'The repeated variable in a parse tree yields v and x on either side of a fixed w. For regular languages, a repeated automaton state gives one contiguous loop y.');
mcq(5, 'For a CFL pumping decomposition, which factors remain unchanged under every exponent?',
  ['u, w, and y', 'v and x', 'Only w', 'Only u and y'], 'u, w, and y',
  'The pumped strings have form u v^i w x^i y. The outer context u,y and middle piece w stay fixed while v and x are repeated together.');
mcq(5, 'A language fails the CFL pumping lemma for one pumping length p. What conclusion is justified?',
  ['It is not context-free', 'It is context-free', 'It is regular', 'It is undecidable'], 'It is not context-free',
  'Every CFL must satisfy the lemma for some pumping length. If the proof correctly shows failure for the length guaranteed by the assumed CFL, the assumption is contradicted.');
mcq(5, 'Why is choosing a convenient pumping length in a non-CFL proof delicate?',
  ['A CFL assumption supplies some p, so the witness argument must work for arbitrary sufficiently large p', 'The pumping length must equal alphabet size', 'The prover chooses p after seeing the split', 'There is one universal p for all languages'], 'A CFL assumption supplies some p, so the witness argument must work for arbitrary sufficiently large p',
  'The proof assumes a language is CFL and lets its pumping length be p. It may choose a witness depending on p, but it cannot assume a specific numerical p in advance.');
mcq(5, 'If z=a^p b^p c^p and vwx lies entirely in the a-block, what does pumping i=0 do?',
  ['Reduces the number of a symbols while b and c counts stay p', 'Reduces all block counts equally', 'Moves a symbols after c symbols', 'Leaves z unchanged'], 'Reduces the number of a symbols while b and c counts stay p',
  'Only v and x are removed, and both lie among the a symbols. The other blocks remain untouched, so the three counts cease to be equal.');
mcq(5, 'If vwx crosses the a/b boundary in a^p b^p c^p, which unwanted form may pumping create?',
  ['A symbol-order violation or unequal block counts', 'A string with all counts still necessarily equal', 'A string in a regular language only', 'An empty alphabet'], 'A symbol-order violation or unequal block counts',
  'Pumped pieces crossing the boundary can alter adjacent block lengths unevenly or create repeated a/b material in an order inconsistent with the required single blocks.');
mcq(5, 'Why does the language {a^n b^n c^n} serve as a standard non-CFL example?',
  ['A single stack cannot enforce equality among all three separated counts', 'It is finite', 'It has no pumping length because it is regular', 'It is accepted by every PDA'], 'A single stack cannot enforce equality among all three separated counts',
  'A PDA can match one pair of counts using its stack, but after the stack is consumed it cannot retain enough information to check a third independent block.');
mcq(5, 'Is the set {a^i b^j c^k : i=j or j=k} context-free?',
  ['Yes; it is the union of two CFLs', 'No; it requires three equal counts', 'It is regular', 'It is finite'], 'Yes; it is the union of two CFLs',
  'The sublanguage i=j with arbitrary c suffix is context-free, and arbitrary a prefix followed by j=k is context-free. CFLs are closed under union.');
mcq(5, 'What is the intersection of {a^i b^i c^j} and {a^i b^j c^j} when exponents range over nonnegative integers?',
  ['{a^n b^n c^n:n≥0}', '{a* b* c*}', '{a^n b^n:n≥0}', '∅'], '{a^n b^n c^n:n≥0}',
  'The first language enforces equal a and b counts; the second enforces equal b and c counts. Both constraints together require all three exponents equal.');
mcq(5, 'How does the previous intersection witness failure of CFL intersection closure?',
  ['Both component languages are CFLs but their intersection is a known non-CFL', 'One component is not context-free', 'The intersection is regular', 'CFLs are closed under union'], 'Both component languages are CFLs but their intersection is a known non-CFL',
  'If CFLs were closed under intersection, the intersection would be context-free. Since {a^n b^n c^n} is not, this pair disproves the closure claim.');
mcq(5, 'Why are {a^n b^n c^m} and {a^m b^n c^n} context-free?',
  ['Each language equates two adjacent blocks and leaves the third unconstrained', 'They are finite unions of regular languages', 'They require all three counts equal', 'They are regular'], 'Each language equates two adjacent blocks and leaves the third unconstrained',
  'A PDA can push while reading the first constrained block and pop against the matching second block; the independent third block is then read freely.');
mcq(5, 'Is {ww : w∈{0,1}*} context-free?',
  ['No', 'Yes, by concatenation closure', 'Yes, every duplication language is regular', 'Only for |w|≤1'], 'No',
  'The language of exact duplicated strings over a binary alphabet is not context-free. A one-stack PDA cannot in general compare an arbitrary first half with the second half in the same order.');
mcq(5, 'Is the palindrome language over a finite alphabet context-free?',
  ['Yes; a PDA can guess the midpoint and compare mirrored symbols', 'No; palindromes are not decidable', 'It is regular for every alphabet', 'Only even-length palindromes are CFL'], 'Yes; a PDA can guess the midpoint and compare mirrored symbols',
  'A nondeterministic PDA pushes the first half, guesses the midpoint, then pops and checks matching symbols. This gives a CFG and a PDA for palindromes.');
mcq(5, 'Is the language of even-length palindromes over {0,1} context-free?',
  ['Yes; a PDA can nondeterministically select the midpoint and match the halves', 'No; even length cannot be counted by a PDA', 'It is not decidable', 'It is regular'], 'Yes; a PDA can nondeterministically select the midpoint and match the halves',
  'The PDA pushes the first half, guesses the boundary between the halves, then matches each remaining symbol while popping. Evenness is implicit in paired matching.');
mcq(5, 'Is {a^n b^n:n≥0} regular?',
  ['No, though it is context-free', 'Yes, because it is context-free', 'No, and it is not context-free', 'It is undecidable'], 'No, though it is context-free',
  'A PDA or grammar can match equal block lengths, so it is context-free. A finite automaton cannot remember an unbounded count of a symbols to compare with b symbols.');
mcq(5, 'Which language is a familiar example that is context-free but not regular?',
  ['{a^n b^n:n≥0}', '{a,b}*', '{a^n:n≥0}', '∅'], '{a^n b^n:n≥0}',
  'A CFG such as S→aSb|ε generates equal a and b counts, while the regular pumping lemma shows no finite automaton can recognize it.');
mcq(5, 'What does closure under inverse homomorphism mean for CFL L?',
  ['For any homomorphism h, {x:h(x)∈L} is context-free', 'Every inverse image is regular', 'Only injective maps are allowed', 'The language complement is context-free'], 'For any homomorphism h, {x:h(x)∈L} is context-free',
  'Inverse homomorphism takes strings whose mapped image lies in L. CFLs remain context-free under this operation, independent of injectivity.');
mcq(5, 'If a CFL is intersected with a finite language, what is the result?',
  ['Finite and context-free', 'Always infinite', 'Not context-free', 'Undecidable'], 'Finite and context-free',
  'A finite language is regular. Intersection with a regular language preserves CFL status, and the result is a subset of a finite set, hence finite.');
mcq(5, 'If L1 and L2 are CFLs, which expression is guaranteed to be a CFL?',
  ['L1∪L2', 'L1∩L2', 'complement(L1)', 'L1−L2'], 'L1∪L2',
  'The union construction adds a fresh start variable choosing between grammars for L1 and L2. The other listed operations fail in general for CFLs.');
mcq(5, 'Are CFLs closed under Kleene star?',
  ['Yes', 'No; only regular languages are', 'Only deterministic CFLs', 'Only if ε is excluded'], 'Yes',
  'A new start variable can generate zero repetitions or concatenate one word from the original CFL with another star word. This gives a CFG for L*.');
mcq(5, 'Why does the CFL pumping lemma require |vx|≥1 rather than |v|+|x|=p?',
  ['At least one symbol must change under pumping, but the amount can be smaller than p', 'The pumped pieces have fixed length p', 'The lemma pumps only the whole string', 'The bound applies to u and y'], 'At least one symbol must change under pumping, but the amount can be smaller than p',
  'Positive total pumped length prevents a vacuous decomposition where every exponent gives the same string. No requirement says the pumped pieces have length p.');
mcq(5, 'For a language known to be regular, which pumping guarantee is stronger?',
  ['The regular pumping lemma’s single contiguous loop decomposition', 'The CFL pumping lemma’s two-piece decomposition', 'Neither applies', 'The CFL lemma requires equal block counts'], 'The regular pumping lemma’s single contiguous loop decomposition',
  'The regular lemma gives z=xyz with nonempty y and |xy| bounded, pumping y. Regular languages also satisfy the CFL lemma, whose form is less restrictive.');
mcq(5, 'A CFL pumping argument yields a pumped string that is not in L for every possible valid split. What follows?',
  ['L is not context-free', 'L is context-free', 'L is regular', 'The pumping length was invalid'], 'L is not context-free',
  'This contradicts the existential decomposition guaranteed for every sufficiently long member of a CFL. The crucial universal coverage of all valid splits makes the proof sound.');
mcq(5, 'Why is the language {a^n b^n c^n} not regular as well as not context-free?',
  ['Every regular language is context-free, so non-context-freeness already excludes regularity', 'Regular languages are not CFLs', 'It is finite', 'Its alphabet has three symbols'], 'Every regular language is context-free, so non-context-freeness already excludes regularity',
  'Regular languages form a subclass of CFLs. Since the language is not context-free, it cannot be regular either.');
mcq(5, 'Is the set of strings with an equal number of 0s and 1s in arbitrary order context-free?',
  ['Yes; a CFG can generate balanced counts recursively', 'No; only one stack cannot count', 'It is regular', 'It is finite'], 'Yes; a CFG can generate balanced counts recursively',
  'A grammar such as S→0S1S|1S0S|ε generates strings with equal numbers of each symbol, allowing either symbol order.');
mcq(5, 'Does the language {a^i b^j : i≠j} have to be context-free?',
  ['Yes; it is the union of i<j and i>j cases, each CFL', 'No; inequality cannot be checked by a PDA', 'It is regular', 'It is finite'], 'Yes; it is the union of i<j and i>j cases, each CFL',
  'A PDA can recognize each strict inequality by matching symbols and ensuring a leftover on the larger side; CFLs are closed under union.');
mcq(5, 'If L is context-free, is its reversal L^R context-free even when L is ambiguous?',
  ['Yes; closure does not require an unambiguous grammar', 'No; reversal removes ambiguity', 'Only if L is regular', 'Only if the grammar is in CNF'], 'Yes; closure does not require an unambiguous grammar',
  'CFL closure under reversal is a language-level property. Ambiguity of a particular grammar has no bearing on whether the reversed language is context-free.');
mcq(5, 'A grammar for L is context-free, and h maps each terminal to a string (possibly ε). What can be said about h(L)?',
  ['It is context-free', 'It must be regular', 'It is not context-free if h erases symbols', 'It is finite'], 'It is context-free',
  'CFLs are closed under arbitrary homomorphism, including erasing homomorphisms that map terminals to ε.');
mcq(6, 'A TM’s finite transition table can be encoded as a string. Which undecidability tool does this enable?',
  ['Self-reference and a universal simulation', 'The CFL pumping lemma', 'DFA minimization', 'The regular expression theorem'], 'Self-reference and a universal simulation',
  'Encoding machines as data permits a universal TM to simulate them and allows diagonal constructions to feed a machine its own description.');
mcq(6, 'If a TM halts on every input but its language is not regular, what remains true?',
  ['Its language is decidable and recognizable', 'Its language is not recognizable', 'Its complement is undecidable', 'It cannot be represented by a TM'], 'Its language is decidable and recognizable',
  'Decidability imposes no regularity requirement. Every decidable language is recognizable, even when no finite automaton recognizes it.');
mcq(6, 'A tape cell is rewritten with its existing symbol and the head moves left. Which part of the configuration necessarily changes?',
  ['Head position', 'Tape contents', 'State, in every model', 'Input string'], 'Head position',
  'The write preserves the tape cell, while the movement changes the head location. The next state depends on the transition and may or may not differ.');

for (let i = 0; i < banks.length; i++) {
  if (!banks[i].length) continue;
  const file = path.join(packageDir, 'authored-topics', `${topicFiles[i]}.json`);
  fs.writeFileSync(file, JSON.stringify({topicIndex: i, questions: banks[i]}, null, 2) + '\n', 'utf8');
  console.log(`Wrote ${banks[i].length} questions for topic ${i + 1}.`);
}
