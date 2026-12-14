const fs = require('node:fs');
const path = require('node:path');
const outDir = path.resolve(__dirname, '..', 'subjects', 'compiler-design', 'authored-topics');
const names = ['00-lexical-analysis','01-parsing','02-syntax-directed-translation','03-runtime-environments',
  '04-intermediate-code','05-local-optimization','06-data-flow-analysis'];
const banks = Array.from({length: names.length}, () => []);
function q(topic, prompt, options, answer, explanation, difficulty = 'MODERATE') {
  banks[topic].push({id:`compiler-${['lex','parse','sdt','runtime','ir','local','dataflow'][topic]}-${String(banks[topic].length+1).padStart(3,'0')}`,
    topicIndex:topic, type:'MCQ', difficulty, prompt, options, answer:[answer], explanation});
}

// Topic 1: token specification, automata, maximal munch, and scanner behavior.
q(0, 'For the token rules if = if, id = [A-Za-z][A-Za-z0-9]*, and <= before <, what token sequence is produced by `ifx<=y` under maximal munch?',
  ['id(ifx), <=, id(y)', 'if, id(x), <, =, id(y)', 'id(if), id(x), <, =, id(y)', 'ifx, <, =, y'], 'id(ifx), <=, id(y)',
  'At the first position the identifier pattern matches `ifx`, which is longer than the keyword `if`; maximal munch selects it. The two-character relational operator is then selected before the one-character `<` rule.');
q(0, 'A scanner has rules for keyword `while` and identifier `[A-Za-z]+`, with equal-length ties resolved in favor of the earlier rule. What token is returned for `while`?',
  ['WHILE keyword', 'IDENTIFIER', 'Two tokens: WHILE and IDENTIFIER', 'Lexical error'], 'WHILE keyword',
  'Both patterns match five characters. Under the stated equal-length priority rule, the earlier keyword rule wins. A longer identifier such as `whilex` would instead win by maximal munch.');
q(0, 'Which language is matched by the regular expression `(a|b)*abb`?',
  ['Strings over {a,b} ending in abb', 'Strings containing exactly one abb', 'Strings beginning with abb', 'Strings with exactly two b symbols'], 'Strings over {a,b} ending in abb',
  'The starred prefix is arbitrary and the suffix is fixed as `abb`; therefore every generated string ends in that suffix, and every string with that suffix is generated.');
q(0, 'A rule for unsigned integers is `[0-9]+`. With maximal munch, how is `0042` tokenized?',
  ['One integer token with lexeme 0042', 'Four one-digit tokens', 'Integer 0 followed by integer 042', 'A lexical error because of the leading zero'], 'One integer token with lexeme 0042',
  'The plus quantifier matches a nonempty sequence of digits, and maximal munch consumes the entire contiguous run. Whether leading zeros are semantically allowed is a separate language-design rule.');
q(0, 'A scanner recognizes `=` and `==` as separate tokens. Why must the `==` rule be selected for input `==` under maximal munch?',
  ['It matches a longer lexeme than `=`', 'It has higher precedence in the grammar', 'It is always listed first regardless of length', 'The scanner combines any adjacent operators'], 'It matches a longer lexeme than `=`',
  'Maximal munch selects the longest prefix matching any token pattern. Rule ordering generally resolves equal-length ties, not a shorter match against a longer one.');
q(0, 'Let A be the set of identifiers and K the finite set of reserved words. How is a common scanner design for keywords expressed?',
  ['Recognize an identifier, then consult a reserved-word table', 'Give each keyword a character-level priority over every identifier prefix', 'Recognize each keyword as a single character', 'Use the parser stack to split identifiers'], 'Recognize an identifier, then consult a reserved-word table',
  'A scanner first consumes the maximal identifier lexeme, then checks whether the complete lexeme belongs to K. This prevents a keyword prefix from splitting a longer identifier.');
q(0, 'For token patterns `a` and `ab`, what token is selected on input `ab` if maximal munch is used?',
  ['The token matching ab', 'The token matching a, leaving b', 'Both tokens simultaneously', 'Neither, due to ambiguity'], 'The token matching ab',
  'The pattern `ab` matches a longer prefix than `a`, so it is chosen regardless of their order in the rule list.');
q(0, 'A regular expression for a nonempty binary string with an even number of 1s is which option?',
  ['0*(10*10*)* with the all-zero strings included', '0*10*', '(0+1)*1', '1(0+1)*1'], '0*(10*10*)* with the all-zero strings included',
  'Each repeated block contributes two 1s, with any number of 0s around them; the leading zero run and zero repetitions also include all-zero strings. The language contains ε as well, so this expression covers it.');
q(0, 'Which regular expression denotes identifiers that start with a letter and continue with letters or digits?',
  ['[A-Za-z][A-Za-z0-9]*', '[A-Za-z0-9]+', '[0-9][A-Za-z]*', '[A-Za-z]*[0-9]*'], '[A-Za-z][A-Za-z0-9]*',
  'The first character is constrained to a letter, while the Kleene-star suffix permits any sequence of letters or digits, including the empty sequence.');
q(0, 'A scanner uses a DFA with accepting states for `<` and `<=`. While scanning `<=x`, what must it remember after reading the first character?',
  ['The last accepting position and token associated with it', 'Only the current state, never the input offset', 'The parse tree for the relation', 'The value of x'], 'The last accepting position and token associated with it',
  'If later input extends the match, the scanner must continue; if no extension accepts, it backs up to the most recent accepting position and returns that token. This is the standard maximal-munch strategy.');
q(0, 'Why can a deterministic finite automaton implement a scanner for a finite collection of regular token patterns?',
  ['Regular languages are closed under union, so the patterns can be combined in one DFA', 'Every token language is finite', 'A DFA can use an unbounded stack', 'The parser converts all tokens to characters'], 'Regular languages are closed under union, so the patterns can be combined in one DFA',
  'Each token pattern denotes a regular language. Their finite union is regular, and subset construction or direct combination yields a DFA whose accepting states identify possible token classes.');
q(0, 'When several token patterns accept the same longest lexeme, what resolves the scanner choice in a conventional lexer?',
  ['Specified rule priority', 'The shortest token name', 'The parser’s final derivation count', 'Random selection'], 'Specified rule priority',
  'Maximal munch determines the longest match. If multiple rules match that same length, a defined priority convention, often rule order, selects the token class.');
q(0, 'Which string is matched by the regular expression `ab*`?',
  ['a', 'ba', 'ε', 'b'], 'a',
  'The expression requires one `a` followed by zero or more `b` symbols. Zero repetitions are allowed, so the one-character string `a` is included.');
q(0, 'Which expression matches one or more occurrences of the two-character block `01`?',
  ['(01)(01)*', '(0+1)+', '0*1*', '(01)*'], '(01)(01)*',
  'The initial `(01)` enforces at least one block, and the starred suffix adds any number of further blocks. `(01)*` would also include ε.');
q(0, 'For rules `NUM = [0-9]+` and `DOT = .`, what does a conventional maximal-munch scanner do on `37.5`?',
  ['NUM(37), DOT(.), NUM(5)', 'NUM(37.5)', 'NUM(3), NUM(7), DOT(.), NUM(5)', 'One DOT token'], 'NUM(37), DOT(.), NUM(5)',
  'The NUM pattern accepts a digit run but not the decimal point. Thus the first maximal token is `37`, the next character is `.`, and the final digit forms another number token unless a decimal-number rule is added.');
q(0, 'A language of identifiers is `[A-Za-z][A-Za-z0-9]*`. Which candidate is not an identifier?',
  ['9abc', 'a9', 'Z', 'compiler7'], '9abc',
  'An identifier must begin with a letter. The other strings start with letters and have only letters or digits thereafter.');
q(0, 'Why is a separate `<=` token usually preferable to tokenizing `<` followed by `=`?',
  ['The grammar and parser can treat the compound operator as one terminal', 'It makes the token language nonregular', 'It avoids scanning the second character', 'It makes all operators have equal precedence'], 'The grammar and parser can treat the compound operator as one terminal',
  'Compound operators are lexical units with their own terminal symbols. Maximal munch recognizes the intended operator and avoids requiring grammar productions to reconstruct character sequences.');
q(0, 'Suppose comments begin with `/*` and end with the next `*/`, without nesting. Which scanner state is needed after reading `/*`?',
  ['A comment state that consumes input until the closing delimiter', 'An accepting identifier state', 'A parser reduction state', 'A state that immediately returns `/` and `*`'], 'A comment state that consumes input until the closing delimiter',
  'The scanner must remember that it is inside a comment and search for the terminating delimiter. Since comments are nonnested, a finite-state mechanism suffices.');
q(0, 'What does a sentinel accomplish in the two-buffer input scheme?',
  ['It marks buffer boundaries so ordinary scanning can avoid a bounds check per character', 'It represents the end of every token', 'It stores the symbol table', 'It distinguishes keywords from identifiers'], 'It marks buffer boundaries so ordinary scanning can avoid a bounds check per character',
  'A sentinel at the end of each half-buffer lets the scanner detect refill points through an input character check, simplifying the inner scanning loop.');
q(0, 'A lexical analyzer sees an illegal character `@` where no token rule matches. Which response is a lexical error-recovery action?',
  ['Report and skip the character, then resume scanning', 'Change the parse tree silently', 'Treat the whole remaining file as one identifier', 'Backtrack to the start of the program'], 'Report and skip the character, then resume scanning',
  'A local recovery can report the offending position, discard a character or small region, and continue. The exact strategy depends on the language, but silently reclassifying unrelated input is unsafe.');
q(0, 'A token attribute is most useful for which token?',
  ['An identifier token carrying a pointer to its symbol-table entry', 'A fixed semicolon token with no associated value', 'Whitespace discarded by the scanner', 'An end-of-file marker'], 'An identifier token carrying a pointer to its symbol-table entry',
  'Identifier occurrences refer to names whose attributes, such as type or scope information, are stored in a symbol table. Passing a table reference avoids copying the full name through every compiler phase.');
q(0, 'If `letter = [A-Z]` and `digit = [0-9]`, which regular definition gives a letter followed by any number of letters or digits?',
  ['letter(letter|digit)*', '(letter|digit)*letter', 'letter+digit+', 'digit(letter|digit)*'], 'letter(letter|digit)*',
  'The initial `letter` enforces the first-character requirement. The starred union then allows an arbitrary suffix of letters and digits, including no suffix.');
q(0, 'Which claim about regular expressions and finite automata is correct?',
  ['They describe exactly the regular languages', 'A regular expression is strictly more powerful than a DFA', 'A DFA recognizes only finite languages', 'Every CFG can be converted to a regular expression'], 'They describe exactly the regular languages',
  'Kleene’s theorem establishes equivalence between regular expressions and finite automata. Context-free languages are more general, so not every CFG language has a regular expression.');
q(0, 'A scanner uses longest match and then earliest rule for ties. Rule 1 is `ab`, rule 2 is `a`, rule 3 is `abc`. What token is selected on input `abc`?',
  ['Rule 3', 'Rule 1', 'Rule 2', 'Rule 1 and rule 3 both'], 'Rule 3',
  'Rule 3 matches three characters, longer than Rule 1’s two and Rule 2’s one. Tie priority is irrelevant because there is a unique longest match.');
q(0, 'Why does maximal munch not by itself determine the meaning of an expression such as `x+++y`?',
  ['Token boundaries are decided lexically, but the language’s grammar and operator rules determine its syntactic grouping', 'The scanner cannot read plus signs', 'Maximal munch applies only to identifiers', 'The expression is necessarily a lexical error'], 'Token boundaries are decided lexically, but the language’s grammar and operator rules determine its syntactic grouping',
  'A lexer may produce tokens such as `x`, `++`, `+`, `y` depending on available patterns. Parsing then determines whether that token sequence is syntactically valid and how it groups.');
q(0, 'How many accepting states are needed in a combined DFA to distinguish n token classes in the simplest tagged construction?',
  ['At least one accepting tag or state per distinguishable token class', 'Exactly one accepting state for every token class', 'No accepting states', 'One state per input character'], 'At least one accepting tag or state per distinguishable token class',
  'A combined automaton can tag accepting states with the token rule or rules that accept there. Distinct token classes must remain distinguishable where the same prefix may end as different tokens.');
q(0, 'Which regular expression denotes strings over {0,1} that contain no two consecutive 1s?',
  ['(0+10)*(ε+1)', '(0+1)*11(0+1)*', '1*0*', '(01)*'], '(0+10)*(ε+1)',
  'Each repeated block is either `0` or `10`, so any 1 in the repeated portion is followed by 0. An optional final 1 is allowed, preventing adjacent 1s.');
q(0, 'A DFA for token recognition reaches an accepting state, then reads one more character and reaches a dead state. What should the scanner return?',
  ['The token from the last accepting position and back up the extra character', 'A token including the dead-state character', 'No token, because dead states erase earlier acceptance', 'The shortest token seen'], 'The token from the last accepting position and back up the extra character',
  'Maximal munch tracks the most recent accepting state and input position. A later dead state cannot invalidate a shorter accepted prefix; the scanner returns that prefix and reprocesses the lookahead.');
q(0, 'Why must a lexer’s maximal-munch implementation sometimes use input backup?',
  ['It may read beyond the last accepting state before learning no longer token matches', 'It must reverse every identifier', 'DFA transitions are nondeterministic', 'The parser requires the source characters again'], 'It may read beyond the last accepting state before learning no longer token matches',
  'The scanner continues beyond an accepting prefix to see whether a longer token exists. If the path later fails, it restores the input position to the last accepted boundary.');
q(0, 'What is the tokenization of `a==b` if identifier, `=`, and `==` rules are present?',
  ['id(a), ==, id(b)', 'id(a), =, =, id(b)', 'id(a==b)', 'Lexical error'], 'id(a), ==, id(b)',
  'The lexer recognizes `a` as an identifier, then chooses the longest operator `==`, and finally recognizes `b` as an identifier.');
q(0, 'A language allows identifiers to contain underscores after the first character. Which pattern matches that convention?',
  ['[A-Za-z][A-Za-z0-9_]*', '[A-Za-z0-9_]+', '[_A-Za-z][0-9]*', '[A-Za-z_]*[0-9]*'], '[A-Za-z][A-Za-z0-9_]*',
  'The first character is a letter; all later characters may be letters, digits, or underscores. The other patterns either permit invalid starts or omit valid continuations.');
q(0, 'Which lexical rule best captures a nonempty sequence of whitespace characters?',
  ['[ \t\n]+', '[ \t\n]*', '[A-Za-z]+', '[0-9]*'], '[ \t\n]+',
  'The plus quantifier requires at least one whitespace character, while star would also match the empty string and could cause a scanner to make no progress.');
q(0, 'Why must token patterns avoid matching ε in an ordinary progress-making scanner?',
  ['An empty token consumes no input and can cause an infinite scanning loop', 'ε is never a regular expression', 'Empty tokens are always syntax errors', 'A DFA cannot accept ε'], 'An empty token consumes no input and can cause an infinite scanning loop',
  'If a token rule returns without advancing the input position, the scanner may repeatedly emit the same token at the same location. Lexical specifications normally prevent this or handle it specially.');
q(0, 'A pattern for signed integers is `-?[0-9]+`. What does it match?',
  ['An optional minus sign followed by at least one digit', 'A minus sign followed by zero or more digits', 'Only negative integers', 'A digit sequence optionally ending in minus'], 'An optional minus sign followed by at least one digit',
  'The question mark makes the preceding minus optional; the plus requires one or more digits. Thus both positive digit strings and negative forms match, but a lone minus does not.');
q(0, 'If signed numbers are lexed as one token, what potential ambiguity arises for `x-5`?',
  ['The minus may be part of a signed-number token or a binary subtraction token', 'The identifier x becomes a keyword', 'The digit 5 cannot be recognized', 'Maximal munch always resolves unary versus binary meaning'], 'The minus may be part of a signed-number token or a binary subtraction token',
  'Treating sign as part of a numeric token can make tokenization context-dependent around subtraction. Many language designs lex `-` separately and let the parser distinguish unary negation from binary subtraction.');
q(0, 'Which stage should normally decide whether `-` is unary negation or binary subtraction?',
  ['Parsing or semantic analysis after tokenization', 'Character buffering', 'The DFA minimizer', 'The symbol-table hash function'], 'Parsing or semantic analysis after tokenization',
  'A lexer typically emits a minus token independent of context. The parser uses surrounding syntax to determine whether it is unary or binary.');
q(0, 'A scanner emits the same identifier token kind for `count` and `total`. How are the distinct names preserved?',
  ['As lexemes or symbol-table entries carried in token attributes', 'By making a new token kind for every name', 'By changing the DFA for each source file', 'They are intentionally discarded'], 'As lexemes or symbol-table entries carried in token attributes',
  'The token category is shared, while its lexeme or symbol-table pointer identifies the particular spelling and associated declaration.');
q(0, 'What does the union of token regular expressions represent in a combined lexical automaton?',
  ['All prefixes that may form one of the token classes', 'The sequence of all tokens in a program', 'The grammar’s derivation language', 'The set of parse stacks'], 'All prefixes that may form one of the token classes',
  'The combined recognizer recognizes strings belonging to any token language. Actual source programs are scanned by repeatedly applying this recognizer at successive input positions.');
q(0, 'A scanner needs two characters of lookahead for a token rule. What is the role of lookahead?',
  ['To decide a token boundary based on upcoming input without necessarily consuming it', 'To build a parse tree', 'To store all previous tokens', 'To determine variable scope'], 'To decide a token boundary based on upcoming input without necessarily consuming it',
  'Lookahead inspects upcoming characters to choose among token possibilities. The scanner may need to preserve or back up input so characters beyond the chosen token are processed later.');
q(0, 'Which option correctly describes token, lexeme, and pattern?',
  ['Token is a category, lexeme is the matched text, pattern specifies the allowed texts', 'Token is the text, lexeme is a DFA, pattern is a parse tree', 'They are interchangeable names for a state', 'Pattern is the input position'], 'Token is a category, lexeme is the matched text, pattern specifies the allowed texts',
  'For example, IDENTIFIER is a token category, `total7` is its lexeme, and a regular expression defines valid identifier spellings.');
q(0, 'What is a lexical analyzer’s usual output for a source program?',
  ['A stream of tokens, often with associated attributes', 'A complete machine-code program', 'A parse tree with type annotations', 'A set of grammar productions'], 'A stream of tokens, often with associated attributes',
  'The scanner groups characters into tokens and supplies attributes such as lexemes, numeric values, or symbol-table references to the parser.');
q(0, 'Which operation is not generally performed by the lexical analyzer?',
  ['Checking whether an expression obeys operator precedence', 'Skipping whitespace', 'Recognizing identifiers', 'Reporting an illegal character'], 'Checking whether an expression obeys operator precedence',
  'Operator precedence is syntactic structure handled by the parser. The lexer identifies character-level token categories and may discard separators such as whitespace.');
q(0, 'A line comment begins with `//` and ends at newline. Which property makes its recognition regular?',
  ['Only a finite state is needed to remember whether scanning is inside the comment', 'The comment can contain nested arbitrary structure', 'Its length is bounded by the compiler', 'It requires matching balanced delimiters'], 'Only a finite state is needed to remember whether scanning is inside the comment',
  'The scanner enters a comment state after `//` and consumes characters until newline or EOF. No unbounded nesting or matching count is required.');
q(0, 'Which statement about lexical error recovery is sound?',
  ['Recovery should make progress and preserve enough input to continue meaningfully', 'Recovery must always delete the whole file', 'A lexer should never report an error', 'Recovery can change a token into any type silently'], 'Recovery should make progress and preserve enough input to continue meaningfully',
  'A useful recovery strategy reports location and advances past a small offending region or synchronizes at a delimiter. Progress prevents repeated errors at the same character.');
q(0, 'A fixed keyword has length 4 and an identifier pattern matches a longer string beginning with that keyword. Which token wins under maximal munch?',
  ['The longer identifier', 'The keyword prefix', 'Both tokens', 'The lexer must reject the input'], 'The longer identifier',
  'Longest match takes precedence over rule priority. Keyword priority only resolves a tie when the entire matching lexeme has the same length.');
q(0, 'What is the standard consequence of converting a token NFA to a DFA before scanning?',
  ['Each input character drives one deterministic state transition', 'The token patterns cease to be regular', 'The DFA stores an unbounded stack', 'The scanner becomes a parser'], 'Each input character drives one deterministic state transition',
  'Subset construction creates deterministic transitions that can be table-driven efficiently. The recognized token languages are unchanged.');
q(0, 'If two token rules accept the same longest lexeme and have no specified priority, what is the lexical specification missing?',
  ['A tie-breaking rule for token-class selection', 'A context-free grammar', 'A heap allocation strategy', 'A Turing-machine encoding'], 'A tie-breaking rule for token-class selection',
  'The maximal length is known, but the token type remains ambiguous. A lexer specification must define a priority convention or otherwise ensure the rules do not overlap.');
q(0, 'Which string does `0(0+1)*1` fail to match?',
  ['01', '001', '011', '101'], '101',
  'The expression requires the first symbol to be 0 and the last to be 1, with any binary middle. `101` begins with 1 and so cannot match.');
q(0, 'A scanner skips whitespace rather than returning whitespace tokens. What should happen to line and column positions?',
  ['They should still be updated while skipped characters are consumed', 'They should remain at zero', 'They are computed by the parser only', 'They are irrelevant to lexical errors'], 'They should still be updated while skipped characters are consumed',
  'Whitespace may be omitted from the token stream, but consuming newlines and characters must update source positions so later diagnostics identify correct locations.');
q(0, 'Which regular expression matches binary strings whose final two bits are equal?',
  ['(0+1)*(00+11)', '(00+11)*', '0*1*', '(0+1)*01'], '(0+1)*(00+11)',
  'An arbitrary binary prefix is followed by either `00` or `11`, exactly capturing strings whose last two bits agree. The expression requires length at least two.');
q(0, 'For regular definitions, what does `a?` conventionally denote?',
  ['ε or a', 'One or more a symbols', 'Zero or more a symbols', 'The literal question mark followed by a'], 'ε or a',
  'The optional operator denotes zero or one occurrence of its operand. It is equivalent to ε+a in common regex notation.');
q(0, 'A scanner recognizes floating constants with `[0-9]+\.[0-9]+`. Which input is not matched?',
  ['12.', '12.0', '0.25', '987.654'], '12.',
  'The pattern requires at least one digit after the decimal point as well as before it. `12.` lacks the required fractional digit.');
q(0, 'How can the regular expression for decimal numbers be changed to allow an optional fractional part?',
  ['[0-9]+(\.[0-9]+)?', '[0-9]+\.[0-9]+', '([0-9]+)?\.', '\.[0-9]*'], '[0-9]+(\.[0-9]+)?',
  'The integer digits are required, and the parenthesized dot-plus-digits group is optional. Escaping the dot makes it literal rather than a wildcard.');
q(0, 'In a token regex, what does an unescaped dot usually mean?',
  ['Any single character', 'A literal period', 'The empty string', 'End of input'], 'Any single character',
  'In common lexical regex syntax, dot is a wildcard matching one character; a literal period must be escaped or otherwise quoted.');
q(0, 'Why can a scanner recognize a string literal with escapes using finite-state control?',
  ['It needs only finitely many modes such as ordinary, after-backslash, and closed', 'It must count arbitrarily many escapes', 'Strings are never regular', 'It uses the parser’s call stack'], 'It needs only finitely many modes such as ordinary, after-backslash, and closed',
  'A finite automaton can track whether the previous character introduced an escape and whether the closing quote has appeared. Arbitrarily nested delimiters would require more, but ordinary escapes do not.');
q(0, 'A pattern for identifiers is case-sensitive. What lexical change recognizes both uppercase and lowercase letters?',
  ['Use a character class containing both cases', 'Add a stack to the DFA', 'Make every identifier a keyword', 'Use maximal munch twice'], 'Use a character class containing both cases',
  'The regular expression’s letter class can include A–Z and a–z. Case folding may also be done before matching if the language defines case-insensitive identifiers.');
q(0, 'A DFA scanner has states q0, q1, and qdead. What is the role of qdead?',
  ['It represents that the consumed prefix cannot extend to a token match along that path', 'It is always an accepting state', 'It stores the last token value', 'It signals end of file unconditionally'], 'It represents that the consumed prefix cannot extend to a token match along that path',
  'A dead or trap state has no path back to acceptance. In a maximal-munch scanner, reaching it causes the scanner to return the last earlier accepting prefix, if one exists.');
q(0, 'Which regular expression matches a nonempty sequence of lowercase letters followed by exactly two digits?',
  ['[a-z]+[0-9][0-9]', '[a-z]*[0-9]+', '[a-z]+[0-9]*', '[a-z][0-9][0-9]+'], '[a-z]+[0-9][0-9]',
  'The plus requires at least one lowercase letter, and the two explicit digit classes require exactly two trailing digits.');
q(0, 'What is the effect of the Kleene star on a language L?',
  ['It forms zero or more concatenated strings from L', 'It forms exactly one string from L', 'It complements L', 'It reverses every string in L'], 'It forms zero or more concatenated strings from L',
  'L* includes ε from zero repetitions and any finite concatenation of members of L. It is not complement or reversal.');
q(0, 'If R denotes a language, which identity for regular expressions is valid?',
  ['R* = ε + RR*', 'R* = R + ε only', 'R* = complement(R)', 'R* = RR without ε'], 'R* = ε + RR*',
  'A string in R* is either the empty concatenation or one R-string followed by another string in R*. This recursive identity is useful in automata-to-regex reasoning.');
q(0, 'For language L={ab}, what is L*?',
  ['{ε, ab, abab, ababab, …}', '{a,b}*', '{ab}', '{ε,a,b,ab}'], '{ε, ab, abab, ababab, …}',
  'Kleene star concatenates zero or more copies of the sole word `ab`. It includes ε and strings made of repeated `ab` blocks only.');
q(0, 'A source contains `/* ... */` and an unterminated comment reaches EOF. What should the lexer typically report?',
  ['An unterminated-comment lexical error at the opening or EOF location', 'A valid comment token', 'A syntax error in every preceding token', 'A parser shift-reduce conflict'], 'An unterminated-comment lexical error at the opening or EOF location',
  'The comment state expects a closing delimiter. EOF before that delimiter is a lexical error, and diagnostics can point to the opening delimiter or end position.');
q(0, 'Why are comments often removed by the lexical analyzer rather than the parser?',
  ['They usually do not affect program syntax and can be skipped as character-level separators', 'Comments define operator precedence', 'A parser cannot read tokens', 'Comments are not strings'], 'They usually do not affect program syntax and can be skipped as character-level separators',
  'If comments have no syntactic role, the lexer can discard them while preserving line locations. This keeps comment delimiters out of the grammar.');
q(0, 'Which regular expression represents identifiers that may include a single underscore between letter groups but not at either end?',
  ['[A-Za-z]+(_[A-Za-z]+)*', '_?[A-Za-z]+_?', '[A-Za-z]*_[A-Za-z]*', '[A-Za-z]+_*'], '[A-Za-z]+(_[A-Za-z]+)*',
  'The first letter group is nonempty, and every additional group is preceded by exactly one underscore and contains at least one letter. Thus no leading, trailing, or repeated underscore occurs.');
q(0, 'What is the main reason for using input buffering in lexical analysis?',
  ['Reduce costly character-by-character input operations', 'Avoid constructing tokens', 'Make token languages context-free', 'Eliminate finite automata'], 'Reduce costly character-by-character input operations',
  'Reading blocks of characters amortizes I/O overhead. A two-buffer scheme with sentinels supports efficient scanning across boundaries.');
q(0, 'In a two-buffer scheme, why are two pointers commonly used?',
  ['One marks the beginning of the current lexeme and one advances during recognition', 'One stores keywords and one stores identifiers', 'They track parser and code generator states', 'They count nesting depth'], 'One marks the beginning of the current lexeme and one advances during recognition',
  'The lexeme-start pointer remains at the token’s beginning while the forward pointer scans for its end. After recognition, the start pointer advances to the next token.');
q(0, 'If a lexical rule for `>` and another for `>=` are present, which implementation issue must be handled?',
  ['After reading `>`, inspect whether `=` extends the match before returning the token', 'Always return `>` immediately', 'Always combine the next character with every operator', 'Ask the symbol table'], 'After reading `>`, inspect whether `=` extends the match before returning the token',
  'The scanner must defer returning the shorter token while a longer candidate may match. Maximal munch chooses `>=` when the second character is `=`.');
q(0, 'Which option is true of lexical analyzers generated from regular-expression specifications?',
  ['The generated scanner can use finite automata to recognize token patterns', 'The generated scanner needs a PDA for every token', 'It can only recognize fixed-length tokens', 'It performs global type checking'], 'The generated scanner can use finite automata to recognize token patterns',
  'Regular expressions can be converted to NFAs and then DFAs. The scanner executes the resulting automaton while applying priority and longest-match policies.');
q(0, 'A pattern uses `[A-Z]` and the language is ASCII-only. How many characters does this class contain?',
  ['26', '10', '52', '128'], '26',
  'The uppercase English alphabet contains 26 letters. The class excludes lowercase letters and digits.');
q(0, 'A token regex `0|1*` matches which set?',
  ['The single string 0 and every string of zero or more 1s', 'All binary strings', 'Strings ending in 0 or 1', 'Only 0 and 1'], 'The single string 0 and every string of zero or more 1s',
  'Alternation has lower precedence than Kleene star in the usual notation, so this denotes `0` union `1*`, including ε.');
q(0, 'What does the regular expression `(0|1)1` denote?',
  ['01 and 11', 'All strings ending in 1', '01 only', '0 or 11'], '01 and 11',
  'The first position is either 0 or 1, and the second position is fixed as 1. Hence the two possible strings are 01 and 11.');
q(0, 'If a token language has a finite set of reserved words, why can each reserved word be represented by a literal pattern?',
  ['A finite union of singleton strings is regular', 'Literal strings require a stack', 'Keywords are not tokens', 'Finite languages cannot be regular'], 'A finite union of singleton strings is regular',
  'Each fixed word is a regular singleton language, and regular languages are closed under finite union. In practice, a keyword table often reduces repetitive rules.');
q(0, 'A numeric token pattern accepts both `0` and nonzero-leading digit strings, but forbids leading zeros otherwise. Which pattern is appropriate?',
  ['0|[1-9][0-9]*', '[0-9]+', '[1-9]*0', '0*[1-9]*'], '0|[1-9][0-9]*',
  'The first alternative accepts exactly zero. The second begins with a nonzero digit and permits any further digits, excluding strings such as 00 and 012.');
q(0, 'Why may a lexer need a special end-of-file token?',
  ['It gives the parser an explicit marker that the token stream has ended', 'EOF is a regular character in every input', 'It is required to make identifiers regular', 'It closes every comment automatically'], 'It gives the parser an explicit marker that the token stream has ended',
  'An explicit EOF token lets parser tables define accept or error behavior when no source tokens remain. It is a sentinel in the token stream, not an ordinary source lexeme.');
q(0, 'Which pattern matches exactly one lowercase vowel?',
  ['[aeiou]', '[aeiou]+', '[a-z]', '(a|e|i|o|u)*'], '[aeiou]',
  'A character class without a repetition operator matches exactly one character from the listed set. The plus and star alternatives allow multiple or zero occurrences.');
q(0, 'What is the token boundary behavior for input `123abc` with NUM=`[0-9]+` and ID=`[A-Za-z][A-Za-z0-9]*`?',
  ['NUM(123), ID(abc)', 'One identifier token', 'NUM(1), NUM(2), NUM(3), ID(abc)', 'Lexical error at 1'], 'NUM(123), ID(abc)',
  'At the first character only NUM can begin and it consumes the maximal digit run `123`. The following `abc` begins an identifier and is consumed as its own token.');
q(0, 'Suppose a language permits identifiers that start with `_` or a letter and continue with letters, digits, or `_`. Which pattern is correct?',
  ['[A-Za-z_][A-Za-z0-9_]*', '[A-Za-z][0-9_]*', '[A-Za-z0-9_]+', '[_][A-Za-z]*'], '[A-Za-z_][A-Za-z0-9_]*',
  'The first character class includes underscore and letters; the suffix class includes all allowed continuation characters and may repeat zero or more times.');
q(0, 'Why does a lexer normally return a token kind plus an attribute instead of a unique token kind for every integer value?',
  ['The grammar needs a finite terminal alphabet while the attribute carries the particular value', 'Integers are never tokens', 'The parser cannot store values', 'Attributes are used only for whitespace'], 'The grammar needs a finite terminal alphabet while the attribute carries the particular value',
  'The token category NUM is one terminal symbol in the grammar. Its attribute can hold the parsed numeric value, keeping the grammar finite and independent of literal values.');
q(0, 'A regex `[^\n]*` is used for line contents. What does the negated character class exclude?',
  ['The newline character', 'All whitespace', 'All digits', 'The empty string'], 'The newline character',
  'The negated class matches any character except newline, and star allows any number of such characters, including none.');
q(0, 'Which string is generated by `(ab|ba)*`?',
  ['abba', 'aabb', 'aba', 'baa'], 'abba',
  '`abba` is the concatenation `ab` followed by `ba`, both permitted two-character blocks. The other options cannot be partitioned into only those blocks.');
q(0, 'A language has nested comments of arbitrary depth. Why is a plain finite-state lexer insufficient in general?',
  ['It must count unmatched opening delimiters to know when the outer comment ends', 'It needs a longer input buffer', 'The comment symbols are not characters', 'Maximal munch cannot recognize delimiters'], 'It must count unmatched opening delimiters to know when the outer comment ends',
  'Arbitrary nesting requires unbounded depth tracking. A finite automaton has only finite control, whereas a stack or another unbounded mechanism can count nesting.');
q(0, 'A generated DFA has two accepting token tags for the same input prefix. What should the scanner use to choose?',
  ['The lexical specification’s tie priority', 'The longest parse tree', 'The most recently declared variable', 'The smaller DFA state number'], 'The lexical specification’s tie priority',
  'When multiple token patterns accept the same longest lexeme, their priority must be specified, commonly by rule order. State numbering has no semantic meaning.');
q(0, 'What does escaping `+` accomplish in a regex where `+` normally means one-or-more?',
  ['Matches a literal plus character', 'Matches ε', 'Matches any character', 'Repeats the preceding expression zero times'], 'Matches a literal plus character',
  'Escaping a metacharacter removes its operator meaning and matches that character itself, subject to the regex notation being used.');
q(0, 'Which item is a lexical rather than syntactic error?',
  ['An unrecognized character in the source alphabet', 'A missing right parenthesis in an expression', 'An operator between two operands where none is permitted', 'A statement in the wrong grammatical order'], 'An unrecognized character in the source alphabet',
  'The lexer fails to classify an illegal character as any token. Parenthesis balance and token ordering are grammatical issues handled by parsing.');
q(0, 'If identifiers are case-insensitive, what should happen to `Count` and `count`?',
  ['They should be normalized or compared case-insensitively in name lookup', 'They must receive different token kinds', 'One is always a keyword', 'The scanner must reject uppercase letters'], 'They should be normalized or compared case-insensitively in name lookup',
  'The language’s case-insensitivity rule applies to identifier spelling and symbol-table comparison. The scanner may normalize lexemes or preserve spelling while using case-folded keys.');
q(0, 'Why is recognizing numeric literal syntax different from checking that its value fits a target integer type?',
  ['Syntax identifies the digit pattern; range checking interprets its value and target representation', 'Both are always done by the DFA', 'A numeric token has no value', 'Range checking is parsing only'], 'Syntax identifies the digit pattern; range checking interprets its value and target representation',
  'The lexer can recognize a sequence as an integer literal and convert it to a value. Whether that value overflows a chosen type is a semantic or representation check beyond regular token shape.');
q(0, 'What is the empty string ε in lexical regular-expression notation?',
  ['A string of length zero', 'A blank character', 'End of file', 'A wildcard'], 'A string of length zero',
  'ε contains no characters. It differs from a space character and from EOF, which is a scanner condition rather than a member character.');
q(0, 'A token specification uses `A|B*`. Under standard precedence, how is it grouped?',
  ['A|(B*)', '(A|B)*', '(A|B)*B', 'A|(B)*A'], 'A|(B*)',
  'Kleene star has higher precedence than alternation, so the expression means either one A-string or any number of B-strings. Parentheses can remove ambiguity.');
q(0, 'Which regular expression denotes one or more repetitions of either `xy` or `z`?',
  ['(xy|z)+', 'xy|z+', '(xy|z)*', 'x(y|z)+'], '(xy|z)+',
  'The grouped alternatives form one block choice, and plus repeats that choice at least once. Star would also permit zero repetitions.');
q(0, 'What should a lexer do after skipping a comment that contains several newlines?',
  ['Advance its source line counter for each newline', 'Reset the line counter', 'Emit one newline token per comment character', 'Ignore position tracking until parsing'], 'Advance its source line counter for each newline',
  'Even discarded comments affect source coordinates. Correct line tracking is necessary for diagnostics on tokens that follow the comment.');
q(0, 'Why are token patterns commonly specified with regular expressions instead of enumerating all lexemes?',
  ['Patterns compactly describe potentially infinite regular sets such as identifiers and integers', 'Enumerating lexemes makes them context-free', 'Regular expressions guarantee semantic correctness', 'A lexer cannot store finite lists'], 'Patterns compactly describe potentially infinite regular sets such as identifiers and integers',
  'Identifier and numeric token languages are infinite, but their structural patterns are concise and regular. A regex plus finite automaton recognizes all valid instances.');
q(0, 'A scanner sees a Unicode letter but the identifier rule is `[A-Za-z]+`. What follows under that exact specification?',
  ['The character does not match the stated identifier class', 'All Unicode letters match automatically', 'The lexer must convert it to ASCII', 'It is an identifier because it is alphabetic'], 'The character does not match the stated identifier class',
  'The class explicitly includes only ASCII uppercase and lowercase letters. Supporting Unicode requires a broader specified character class or preprocessing policy.');
q(0, 'What does a lexer typically do with a source-language separator such as whitespace?',
  ['Consume it and omit it from the parser token stream unless significant', 'Treat it as a parser state', 'Convert every space to an identifier', 'Stop scanning'], 'Consume it and omit it from the parser token stream unless significant',
  'In many languages whitespace separates tokens but is not itself syntactically meaningful. The lexer consumes it while maintaining position information.');
q(0, 'The regex `(0|1)*` denotes which language?',
  ['All finite binary strings, including ε', 'Only nonempty binary strings', 'Only strings with equal zeros and ones', 'The two strings 0 and 1'], 'All finite binary strings, including ε',
  'The union chooses either bit at each repetition, and star permits any finite number of repetitions, including zero.');
q(0, 'Why are comments and whitespace often treated as separate lexer rules with no returned token?',
  ['They affect source scanning but are intentionally ignored by the grammar', 'They are not part of the source text', 'They cannot be regular', 'They must be parsed before tokens'], 'They affect source scanning but are intentionally ignored by the grammar',
  'Dedicated skip rules consume these character sequences and continue scanning. This keeps the parser interface focused on syntactically meaningful terminals.');
q(0, 'A token pattern accepts a prefix of the input but cannot extend; a different pattern accepts a longer prefix. Which rule decides the winner?',
  ['Longest-match policy chooses the longer prefix', 'Earliest declaration always wins', 'The shorter pattern always wins', 'The symbol table chooses'], 'Longest-match policy chooses the longer prefix',
  'Maximal munch compares match lengths first. Rule order is consulted only among patterns tied for the same maximum length.');
q(0, 'What is a token boundary?',
  ['A position separating one recognized lexeme from the next', 'A DFA accepting state name', 'The end of the source file only', 'A parser reduction'], 'A position separating one recognized lexeme from the next',
  'The scanner identifies a start and end position for each lexeme; successive boundaries partition the source into tokens and ignored separators.');
q(0, 'Which regular expression matches exactly the two strings `cat` and `car`?',
  ['ca(t|r)', 'c(a|t)r', '(cat)*', 'ca.*'], 'ca(t|r)',
  'The shared prefix `ca` is followed by either t or r. The other patterns generate different or larger sets.');

// Topic 2: grammar transformations, predictive parsing, and LR parsing.
q(1, 'For grammar S→aSb | ε, which string is generated?',
  ['aabb', 'abab', 'aaab', 'bbaa'], 'aabb',
  'Each recursive step adds one a at the front and one b at the end, so two recursive steps followed by ε give `aabb`. The grammar generates a^n b^n.');
q(1, 'Which grammar is directly left recursive?',
  ['E→E+T | T', 'E→T+E | T', 'E→(E) | id', 'E→T'], 'E→E+T | T',
  'A production is immediately left recursive when its right-hand side begins with the same nonterminal. Here E appears as the leftmost symbol in E’s own production.');
q(1, 'After eliminating immediate left recursion from A→Aα | β, with β not beginning in A, which standard form results?',
  ['A→βA′; A′→αA′ | ε', 'A→A′β; A′→Aα | ε', 'A→βα; A′→ε', 'A→αA′ | β'], 'A→βA′; A′→αA′ | ε',
  'The nonrecursive alternative starts a derivation, then A′ generates zero or more α suffixes. This preserves β(α)* while removing immediate left recursion.');
q(1, 'For E→E+T | T, T→id, what is the result after eliminating immediate left recursion?',
  ['E→TE′, E′→+TE′|ε', 'E→E′T, E′→T+E′|ε', 'E→T+E|T', 'E→TE′, E′→T+E′'], 'E→TE′, E′→+TE′|ε',
  'This is the standard transformation with β=T and α=+T. The helper E′ appends zero or more `+T` groups after an initial T.');
q(1, 'What does left factoring accomplish for A→αβ1 | αβ2?',
  ['Extracts the common prefix: A→αA′, A′→β1|β2', 'Removes all recursion', 'Makes every grammar unambiguous', 'Converts the grammar to CNF'], 'Extracts the common prefix: A→αA′, A′→β1|β2',
  'Left factoring delays the choice until after the shared prefix has been recognized. It can enable predictive parsing but does not by itself guarantee an LL(1) grammar or remove ambiguity.');
q(1, 'For grammar S→aA | aB, A→c, B→d, what is the left-factored start production?',
  ['S→aS′, S′→A|B', 'S→S′a, S′→A|B', 'S→a(A|B)', 'S→A′|B′'], 'S→aS′, S′→A|B',
  'Both alternatives share prefix a. Factoring emits a once and leaves the choice between A and B in a new nonterminal.');
q(1, 'For a grammar G, FIRST(X) contains terminals that can appear where?',
  ['At the beginning of strings derivable from X, plus ε if X can derive ε', 'At the end of every derivation', 'Only after a nonterminal', 'In FOLLOW(X) by definition'], 'At the beginning of strings derivable from X, plus ε if X can derive ε',
  'FIRST captures possible leading terminals for a grammar symbol or sequence. The empty string is included precisely when that symbol or sequence is nullable.');
q(1, 'For grammar A→aB | ε, what is FIRST(A)?',
  ['{a, ε}', '{a}', '{B, ε}', '{ε}'], '{a, ε}',
  'The production aB contributes terminal a, and the epsilon production contributes ε. Nonterminal B itself is not included as a terminal in FIRST(A).');
q(1, 'For a sequence X1X2…Xn, how is FIRST computed when X1 is nullable?',
  ['Include FIRST(X1)−{ε} and continue to X2; include ε only if every Xi is nullable', 'Use only FIRST(X1)', 'Use FOLLOW(Xn)', 'Always include ε'], 'Include FIRST(X1)−{ε} and continue to X2; include ε only if every Xi is nullable',
  'A leading nullable symbol may disappear, exposing the next symbol. Continue until a nonnullable symbol is reached; the full sequence is nullable only if all components are.');
q(1, 'FOLLOW(A) contains which terminals?',
  ['Terminals that can appear immediately to the right of A in some sentential form', 'Terminals that begin strings derived from A', 'All terminals in productions of A', 'Only end marker $'], 'Terminals that can appear immediately to the right of A in some sentential form',
  'FOLLOW captures the possible next input symbols after a nonterminal occurrence. For the start symbol, the end marker is included.');
q(1, 'Which symbol must be in FOLLOW(S) when S is the start symbol?',
  ['$', 'ε', 'Every terminal', 'The first terminal of every production'], '$',
  'The end marker denotes completion of the input and is included in FOLLOW of the start symbol, allowing the parser to recognize a complete derivation.');
q(1, 'For S→AB, A→a|ε, B→b, what is FIRST(S)?',
  ['{a,b}', '{a,ε}', '{b}', '{a,b,ε}'], '{a,b}',
  'A can begin with a, or disappear and expose B’s leading b. Since B is not nullable, the whole sequence cannot derive ε.');
q(1, 'For S→AB and A nullable, which contribution is added to FOLLOW(A) from this production?',
  ['FIRST(B)−{ε}', 'FIRST(A)', 'FOLLOW(B)−{ε}', 'Only ε'], 'FIRST(B)−{ε}',
  'Symbols that can begin strings derived from B may immediately follow A. If B is nullable, FOLLOW(S) is also propagated to FOLLOW(A).');
q(1, 'When is a context-free grammar LL(1)?',
  ['Its predictive parsing table has at most one production in each cell', 'It has no terminals', 'Every production has one symbol', 'It is necessarily right-linear'], 'Its predictive parsing table has at most one production in each cell',
  'LL(1) parsing uses one lookahead symbol and a deterministic table choice. Conflicting entries indicate the grammar is not LL(1) in that form.');
q(1, 'For A→aB | bC, what is the table-entry condition for choosing the first production in an LL(1) parser?',
  ['Place it in M[A,a]', 'Place it in M[A,$]', 'Place both productions in M[A,a]', 'Place it in FOLLOW(B)'], 'Place it in M[A,a]',
  'The production begins with terminal a, so a is in FIRST(aB). The predictive table places A→aB in the row A, column a.');
q(1, 'For A→ε, where is the production entered in an LL(1) table?',
  ['In M[A,t] for every t in FOLLOW(A)', 'In every column of row A', 'Only in M[A,ε]', 'In the start-symbol row under $ only'], 'In M[A,t] for every t in FOLLOW(A)',
  'An epsilon production is selected when the lookahead can legally follow A. Thus it is entered for each terminal in FOLLOW(A), including $ where applicable.');
q(1, 'An LL(1) parsing table has two different productions in cell M[A,a]. What does this indicate?',
  ['The grammar is not LL(1)', 'The grammar is ambiguous in every case', 'The input must contain an error', 'A is unreachable'], 'The grammar is not LL(1)',
  'A predictive parser cannot uniquely choose a production from nonterminal A and lookahead a. The grammar may need transformation or more lookahead; the conflict alone does not prove ambiguity.');
q(1, 'What is the leftmost derivation policy used by a predictive top-down parser?',
  ['Expand the leftmost unexpanded nonterminal at each step', 'Expand the rightmost terminal', 'Reduce the most recent handle', 'Choose any nonterminal arbitrarily'], 'Expand the leftmost unexpanded nonterminal at each step',
  'LL parsing constructs a leftmost derivation using the lookahead token to choose each production. This is the first L in LL.');
q(1, 'Why is immediate left recursion problematic for a naive recursive-descent parser?',
  ['It can recurse indefinitely before consuming input', 'It prevents any rightmost derivation', 'It requires an LR stack', 'It makes FIRST sets undefined'], 'It can recurse indefinitely before consuming input',
  'For A→Aα, a procedure for A may call itself again without advancing the input, causing infinite recursion. Transforming or using a suitable parsing method avoids this.');
q(1, 'For grammar E→E+T|T, which associativity is represented by the usual left-recursive form?',
  ['Left associativity for +', 'Right associativity for +', 'No associativity', 'Associativity depends only on the lexer'], 'Left associativity for +',
  'The derivation for a+b+c groups as (a+b)+c under the left-recursive expression grammar. The transformed grammar can preserve this with appropriate semantic actions.');
q(1, 'In bottom-up parsing, a handle is best described as what?',
  ['A substring matching the right side of a production that is the next reduction in the reverse of a rightmost derivation', 'Any terminal prefix', 'The entire parse stack', 'A nullable nonterminal'], 'A substring matching the right side of a production that is the next reduction in the reverse of a rightmost derivation',
  'Shift-reduce parsing repeatedly identifies handles and reduces them to their production left sides, constructing a rightmost derivation in reverse.');
q(1, 'Which operation is a reduce action in a shift-reduce parser?',
  ['Replace a handle on top of the stack by its production’s left-hand nonterminal', 'Read the next input token and push it', 'Discard the entire input', 'Compute FIRST of the grammar'], 'Replace a handle on top of the stack by its production’s left-hand nonterminal',
  'A reduction recognizes that the stack suffix matches a production right-hand side and replaces that suffix with the corresponding left-hand side.');
q(1, 'What does a shift action do?',
  ['Consumes the next input token and pushes it onto the parser stack', 'Replaces a handle by a nonterminal', 'Accepts without reading input', 'Computes a FOLLOW set'], 'Consumes the next input token and pushes it onto the parser stack',
  'Shifting advances the input pointer and records the token on the stack, delaying reduction until a handle is recognized.');
q(1, 'What is a shift-reduce conflict?',
  ['A parsing-table situation in which both shifting and reducing are possible', 'Two grammar symbols share a terminal name', 'A conflict between FIRST and FOLLOW definitions', 'An error caused only by left recursion'], 'A parsing-table situation in which both shifting and reducing are possible',
  'The parser cannot decide whether to consume another token or reduce the current handle. Such conflicts may signal ambiguity or insufficient parser power for that grammar.');
q(1, 'What is a reduce-reduce conflict?',
  ['Two distinct productions could be reduced at the same parser configuration', 'A token can be shifted twice', 'The start symbol has two names', 'A DFA has two outgoing edges'], 'Two distinct productions could be reduced at the same parser configuration',
  'The parser has two possible reductions for the same state and lookahead. This typically indicates a grammar conflict requiring restructuring or stronger context.');
q(1, 'An LR(0) item A→α·β indicates what?',
  ['α has been recognized and β is expected next', 'β has already been reduced', 'The parser has read αβ completely', 'A is nullable'], 'α has been recognized and β is expected next',
  'The dot marks the parser’s position within a production. Symbols left of the dot have been seen; those right of it remain to be recognized.');
q(1, 'What is the closure of an LR item set used for?',
  ['Add items for productions of a nonterminal immediately after a dot', 'Remove all completed items', 'Compute the FOLLOW set', 'Minimize the grammar'], 'Add items for productions of a nonterminal immediately after a dot',
  'If an item expects nonterminal B next, closure adds B productions with the dot at the start, representing possible parser expansions.');
q(1, 'What does GOTO(I,X) represent in LR item construction?',
  ['The closure of items reached by advancing the dot over grammar symbol X', 'The set of terminals following X in all derivations', 'The reduction table for state I', 'The grammar after removing X'], 'The closure of items reached by advancing the dot over grammar symbol X',
  'GOTO moves the dot past X in all items where X follows it, then takes closure. The resulting item set forms a DFA transition from state I on X.');
q(1, 'An LR item A→α· is complete. What parser action may it support?',
  ['Reduce by A→α, subject to the parser’s lookahead rules', 'Shift α again', 'Expand A recursively', 'Accept on every lookahead'], 'Reduce by A→α, subject to the parser’s lookahead rules',
  'A completed item has no expected grammar symbols remaining. It supports reduction; LR(0), SLR, and LR(1) differ in which lookaheads permit that reduction.');
q(1, 'What additional information does an LR(1) item carry compared with an LR(0) item?',
  ['A one-token lookahead terminal', 'The entire remaining input', 'A parse tree', 'The token’s numeric value'], 'A one-token lookahead terminal',
  'An LR(1) item is commonly written [A→α·β, a], where a constrains when a completed production may reduce.');
q(1, 'How does SLR(1) decide lookaheads for a completed item A→α·?',
  ['Use FOLLOW(A)', 'Use FIRST(α)', 'Use every possible token unconditionally', 'Use the state number'], 'Use FOLLOW(A)',
  'SLR places the reduction by A→α on terminals in FOLLOW(A). This global approximation can cause conflicts that canonical LR(1) avoids.');
q(1, 'What distinguishes canonical LR(1) from SLR(1) in reduction placement?',
  ['Canonical LR(1) uses item-specific lookaheads rather than the entire FOLLOW set', 'Canonical LR(1) has no states', 'SLR uses more lookahead context', 'Canonical LR(1) uses only FIRST of the start symbol'], 'Canonical LR(1) uses item-specific lookaheads rather than the entire FOLLOW set',
  'LR(1) items propagate context-specific terminals through closure. SLR’s FOLLOW sets can be broader, potentially introducing spurious reduce conflicts.');
q(1, 'What is LALR(1) state merging based on?',
  ['Merge canonical LR(1) states with the same LR(0) core and combine lookaheads', 'Merge every pair of states with the same number', 'Merge all completed items', 'Merge the grammar’s nonterminals'], 'Merge canonical LR(1) states with the same LR(0) core and combine lookaheads',
  'States sharing the same productions and dot positions form an LR(0) core. LALR combines their lookahead sets to obtain a smaller table, sometimes introducing conflicts.');
q(1, 'Which parser class generally has the greatest grammar-recognition power among SLR(1), LALR(1), and canonical LR(1)?',
  ['Canonical LR(1)', 'SLR(1)', 'LALR(1)', 'They recognize exactly the same grammars'], 'Canonical LR(1)',
  'Canonical LR(1) keeps the most precise lookahead context. The standard inclusion is SLR(1) ⊆ LALR(1) ⊆ LR(1), with canonical LR tables often largest.');
q(1, 'What is the purpose of augmenting a grammar with S′→S before LR construction?',
  ['Provide a unique start production whose completion signals acceptance', 'Remove terminals from productions', 'Eliminate ambiguity', 'Make every grammar LR(1)'], 'Provide a unique start production whose completion signals acceptance',
  'The augmented start item S′→·S represents beginning the parse. Completion of S′→S· with end marker establishes that the entire input has been parsed.');
q(1, 'In an LR parsing table, what does an `accept` action mean?',
  ['The augmented start production is complete and the lookahead is end of input', 'A terminal should be pushed', 'A reduction conflict occurred', 'The parser should restart'], 'The augmented start production is complete and the lookahead is end of input',
  'Acceptance occurs after recognizing the start symbol and seeing the end marker, confirming that no input remains outside the parse.');
q(1, 'How is a CFG ambiguity demonstrated?',
  ['Exhibit one string with two distinct parse trees or leftmost derivations', 'Show one string has two tokenizations', 'Show two grammars generate the same language', 'Find a nullable production'], 'Exhibit one string with two distinct parse trees or leftmost derivations',
  'Ambiguity is a property of a grammar: one generated string has multiple distinct structural derivations. Equivalent unambiguous grammars may still generate the same language.');
q(1, 'For E→E+E | E*E | id, why can `id+id*id` be ambiguous?',
  ['The grammar does not enforce precedence between + and *', 'The lexer cannot recognize id', 'The grammar has no terminals', 'All left-recursive grammars are ambiguous'], 'The grammar does not enforce precedence between + and *',
  'The expression can be grouped as (id+id)*id or id+(id*id), yielding distinct parse trees because no production hierarchy specifies precedence.');
q(1, 'How does a layered expression grammar encode multiplication precedence over addition?',
  ['Use separate nonterminals, with expressions built from terms and terms from factors', 'Put + and * in one undifferentiated production', 'Use only right recursion', 'Remove all parentheses'], 'Use separate nonterminals, with expressions built from terms and terms from factors',
  'An E→E+T|T layer combines terms, while T→T*F|F combines factors. This structural hierarchy makes multiplication bind more tightly than addition.');
q(1, 'Why is left factoring not a general ambiguity-removal algorithm?',
  ['It only restructures common prefixes; ambiguity can remain in other derivation choices', 'It always increases ambiguity', 'It removes every terminal', 'Ambiguity is only caused by common prefixes'], 'It only restructures common prefixes; ambiguity can remain in other derivation choices',
  'Factoring postpones a production choice when alternatives share a prefix. Ambiguity can arise from multiple parse structures that are not fixed by prefix factoring.');
q(1, 'What is a viable prefix in LR parsing?',
  ['A prefix of a right-sentential form that does not extend beyond the handle', 'Any prefix of the input alphabet', 'A string generated only by the start symbol', 'The suffix after a reduction'], 'A prefix of a right-sentential form that does not extend beyond the handle',
  'LR parser states recognize viable prefixes: stack contents that can occur during a shift-reduce parse without having passed the right end of the next handle.');
q(1, 'What information does an LR parser stack commonly contain?',
  ['Grammar symbols interleaved with parser states', 'Only source characters', 'Only semantic values', 'The entire parse table copied at each step'], 'Grammar symbols interleaved with parser states',
  'A common representation alternates symbols and states, with the top state guiding shift, reduce, or accept actions. Some implementations store states only with equivalent behavior.');
q(1, 'After reducing A→β in an LR parser, how is the next state selected?',
  ['Use GOTO on the state now on top of stack and nonterminal A', 'Use SHIFT on the first symbol of β', 'Return to state 0 unconditionally', 'Use FOLLOW(β)'], 'Use GOTO on the state now on top of stack and nonterminal A',
  'The parser pops the symbols and states corresponding to β, then consults GOTO(current-top-state,A) and pushes that destination state.');
q(1, 'Why does a grammar with no LL(1) table conflict still require checking for ε productions carefully?',
  ['Nullable alternatives populate table cells using FOLLOW sets and can create conflicts', 'ε cannot appear in a CFG', 'FOLLOW is irrelevant to LL parsing', 'A nullable production always makes the grammar ambiguous'], 'Nullable alternatives populate table cells using FOLLOW sets and can create conflicts',
  'For A→ε, table entries are placed for every terminal in FOLLOW(A). These can overlap with entries from other alternatives even when their FIRST sets look disjoint.');
q(1, 'For an LL(1) grammar, what condition prevents a conflict between alternatives A→α and A→β when both may derive ε?',
  ['Their relevant FIRST sets are disjoint, and nullable alternatives’ FOLLOW interactions do not collide', 'The right sides have equal length', 'A is the start symbol', 'Neither production has terminals'], 'Their relevant FIRST sets are disjoint, and nullable alternatives’ FOLLOW interactions do not collide',
  'LL(1) conditions require disjoint FIRST choices and, when an alternative is nullable, no overlap between the other alternatives’ FIRST terminals and FOLLOW(A).');
q(1, 'What does a parser error entry in an LL(1) table represent?',
  ['No production is valid for that nonterminal and lookahead pair', 'The grammar has accepted', 'A reduction is required', 'The token should be reclassified'], 'No production is valid for that nonterminal and lookahead pair',
  'An empty table cell means the current nonterminal cannot derive a string beginning with that lookahead in the current context, indicating invalid syntax or a need for recovery.');
q(1, 'For grammar S→aS | b, which strings are generated?',
  ['a^n b for n≥0', 'ab^n for n≥0', 'a* b*', 'Only b'], 'a^n b for n≥0',
  'Each recursive use adds one a before S, and the base production contributes b. Thus zero or more a symbols precede exactly one b.');
q(1, 'Which production set is left recursive but not immediately left recursive?',
  ['A→Ba, B→A|b', 'A→Aa|b', 'A→aA|b', 'A→b'], 'A→Ba, B→A|b',
  'A can derive B a, then A a, so recursion returns to A indirectly through B. No A production begins directly with A, making it indirect rather than immediate left recursion.');
q(1, 'What should be done before eliminating left recursion from a grammar with indirect recursion?',
  ['Order nonterminals and substitute earlier productions to expose immediate recursion', 'Compute a DFA for each production', 'Remove all terminals', 'Add ε to every nonterminal'], 'Order nonterminals and substitute earlier productions to expose immediate recursion',
  'The standard algorithm processes nonterminals in order, replacing leading earlier nonterminals by their alternatives, then removes any immediate recursion that results.');
q(1, 'Can a grammar be unambiguous but fail to be LL(1)?',
  ['Yes; LL(1) is a stricter deterministic parsing condition', 'No; every unambiguous grammar is LL(1)', 'Only if it contains ε', 'Only if it is regular'], 'Yes; LL(1) is a stricter deterministic parsing condition',
  'Some unambiguous grammars require more lookahead or a different parsing strategy. LL(1) is sufficient for unambiguous deterministic parsing, but not necessary.');
q(1, 'Can an ambiguous grammar generate a language that also has an unambiguous grammar?',
  ['Yes; ambiguity may belong to a particular grammar, not necessarily the language', 'No; every grammar for that language is ambiguous', 'Only if the language is finite', 'No CFG can be ambiguous'], 'Yes; ambiguity may belong to a particular grammar, not necessarily the language',
  'A language is inherently ambiguous only when every grammar for it is ambiguous. Many languages have both ambiguous and unambiguous grammars.');
q(1, 'What does the dot position in LR item A→α·Bβ require the closure operation to add?',
  ['Items for each production of B with the dot at its beginning', 'Items for α productions only', 'A reduction by A→αBβ', 'FOLLOW(B) to every state'], 'Items for each production of B with the dot at its beginning',
  'Since B is the next expected nonterminal, the parser may begin recognizing any B production. Closure adds those possibilities before advancing the automaton.');
q(1, 'In LR(1) closure, if [A→α·Bβ, a] is present, which lookaheads accompany B productions?',
  ['Terminals in FIRST(βa)', 'FOLLOW(A) only', 'FIRST(α)', 'The symbol B'], 'Terminals in FIRST(βa)',
  'A production B→·γ is added with lookaheads from FIRST(βa). If β derives ε, the original lookahead a can follow B.');
q(1, 'Why can SLR(1) have a reduce conflict that canonical LR(1) avoids?',
  ['FOLLOW(A) may include terminals that are not valid lookaheads for a particular LR state item', 'Canonical LR has no reductions', 'SLR ignores all terminals', 'SLR has more lookahead than LR(1)'], 'FOLLOW(A) may include terminals that are not valid lookaheads for a particular LR state item',
  'SLR uses a global FOLLOW set for each completed A production. Canonical LR retains state-specific lookahead contexts, preventing some spurious reductions.');
q(1, 'What does a transition on a terminal in the LR automaton correspond to in the parser table?',
  ['A shift action', 'A reduce action', 'An accept action', 'A grammar transformation'], 'A shift action',
  'The automaton transition advances the parser state after consuming a terminal. In the ACTION table, this is represented as shift to the destination state.');
q(1, 'What does a transition on a nonterminal in the LR automaton correspond to?',
  ['A GOTO table entry after reduction', 'A shift on input', 'An error recovery rule', 'An accept action'], 'A GOTO table entry after reduction',
  'After reducing to a nonterminal, the parser consults GOTO using the current state and that nonterminal to select the next state.');
q(1, 'In canonical LR(1), which item signals acceptance in the augmented grammar?',
  ['[S′→S·, $]', '[S→·S, $]', '[S′→·S, $]', '[S→S·$, ε]'], '[S′→S·, $]',
  'The augmented start production is complete and the lookahead is end marker. This state/action combination means the complete input has been recognized.');
q(1, 'Why can a grammar’s LR(0) item automaton have a state with a completed item and an outgoing terminal transition?',
  ['Different viable prefixes can require both reduction and shift, creating a conflict in LR(0)', 'Completed items cannot coexist with any other item', 'The grammar is automatically accepted', 'The transition is always removed'], 'Different viable prefixes can require both reduction and shift, creating a conflict in LR(0)',
  'A state may contain both a completed item and an item expecting a terminal. LR(0) would reduce on all lookaheads and also shift that terminal, producing a shift-reduce conflict.');
q(1, 'What is a canonical collection of LR(0) items?',
  ['The DFA state set obtained by repeatedly applying closure and GOTO from the augmented start item', 'The set of all grammar derivations', 'The FOLLOW set of every nonterminal', 'A list of terminal strings accepted by the grammar'], 'The DFA state set obtained by repeatedly applying closure and GOTO from the augmented start item',
  'Start with closure of S′→·S and repeatedly compute transitions on grammar symbols until no new item sets appear. These sets form the LR automaton.');
q(1, 'What is the main tradeoff of LALR(1) relative to canonical LR(1)?',
  ['Smaller parser tables but possible conflicts introduced by merging states', 'Larger tables and strictly more lookahead', 'No ability to parse any CFG', 'It removes all grammar ambiguity'], 'Smaller parser tables but possible conflicts introduced by merging states',
  'Merging states with identical LR(0) cores reduces table size. Combining lookaheads can sometimes create a conflict absent in the canonical collection.');
q(1, 'Which grammar is a typical example of an ambiguous dangling-else structure?',
  ['if E then if E then S else S', 'id+id', 'S→aS|ε', 'A→a'], 'if E then if E then S else S',
  'Without a rule assigning `else` to the nearest unmatched `if`, the sample can attach else to either conditional, producing distinct parse trees.');
q(1, 'How do precedence declarations in parser generators commonly resolve expression conflicts?',
  ['They choose shift or reduce according to declared operator precedence and associativity', 'They change tokens into identifiers', 'They remove all parse states', 'They guarantee every grammar is LR(1)'], 'They choose shift or reduce according to declared operator precedence and associativity',
  'A shift-reduce conflict at an operator boundary can be resolved by comparing operator precedence; associativity settles equal-precedence cases. This is a policy, not a proof the grammar is unambiguous.');
q(1, 'For left-associative subtraction, what grouping should `a-b-c` have?',
  ['(a-b)-c', 'a-(b-c)', 'a-b-c has no parse', 'Either grouping equally'], '(a-b)-c',
  'Left associativity groups a sequence from the left. A grammar such as E→E-E|id yields the left grouping under its intended parse.');
q(1, 'For right-associative exponentiation, what grouping should `a^b^c` have?',
  ['a^(b^c)', '(a^b)^c', 'Neither grouping', 'The lexer decides'], 'a^(b^c)',
  'Right associativity groups operators from the right. A right-recursive grammar such as E→F^E|F captures this convention.');
q(1, 'Why is a parse table conflict not necessarily proof that the language itself is ambiguous?',
  ['A grammar may fail the parser class while another grammar for the same language succeeds', 'Conflicts are always ignored', 'Every parser accepts every string', 'A language has no grammar'], 'A grammar may fail the parser class while another grammar for the same language succeeds',
  'A conflict demonstrates that a particular grammar cannot be handled by that table construction as-is. It may be ambiguous, or it may need transformation or a stronger parser.');
q(1, 'Which parsing method constructs a leftmost derivation?',
  ['LL parsing', 'LR parsing', 'Shift-reduce parsing only', 'DFA minimization'], 'LL parsing',
  'LL parsers scan input left to right and construct a leftmost derivation. LR parsers scan left to right while constructing a rightmost derivation in reverse.');
q(1, 'Which parsing method constructs a rightmost derivation in reverse?',
  ['LR parsing', 'LL parsing', 'Lexical analysis', 'Recursive descent with FIRST sets'], 'LR parsing',
  'Bottom-up LR parsing reduces handles, reversing the steps of a rightmost derivation. This is the meaning of the R in LR.');
q(1, 'A grammar contains A→ε. What is the length of the right-hand side for this production?',
  ['Zero', 'One', 'The length of A', 'Undefined'], 'Zero',
  'ε denotes the empty string, which has length zero. It is a production that derives no terminal symbols.');
q(1, 'How does a parser distinguish a terminal from a nonterminal in a grammar?',
  ['Terminals are input token kinds; nonterminals are syntactic variables expanded or reduced', 'Terminals are always uppercase', 'Nonterminals are characters only', 'There is no distinction in parsing'], 'Terminals are input token kinds; nonterminals are syntactic variables expanded or reduced',
  'Terminals form the parser’s input alphabet, while nonterminals represent grammatical structures and appear in derivations and reductions. Naming conventions are only notation.');
q(1, 'Which fact about grammar ambiguity is correct?',
  ['An unambiguous grammar gives at most one parse tree per generated string', 'An ambiguous grammar generates no strings', 'Ambiguity means two grammars have different languages', 'Every CFG is ambiguous'], 'An unambiguous grammar gives at most one parse tree per generated string',
  'Unambiguity means each sentence has a unique parse tree (equivalently unique leftmost/rightmost derivation). It says nothing about how many grammars generate the language.');
q(1, 'A CFG is transformed by eliminating left recursion. What must be preserved?',
  ['The generated language', 'The number of productions', 'The exact parse trees', 'The terminal alphabet order'], 'The generated language',
  'Grammar transformations for parsing should preserve the language, although they can alter parse-tree shape and semantic-action placement.');
q(1, 'When computing FOLLOW(A) for a production B→αAβ, which set is added to FOLLOW(A)?',
  ['FIRST(β)−{ε}', 'FIRST(A)', 'FOLLOW(β)', 'All terminals'], 'FIRST(β)−{ε}',
  'Any terminal that can begin a string derived from β may immediately follow A. If β is nullable, FOLLOW(B) is also added.');
q(1, 'When computing FOLLOW(A) for B→αA and A is at the end, what is added?',
  ['FOLLOW(B)', 'FIRST(B)', 'FIRST(α)', 'ε'], 'FOLLOW(B)',
  'Since nothing follows A in that production, whatever can follow B can also follow A. This dependency is propagated until the FOLLOW sets reach a fixed point.');
q(1, 'Why are FIRST and FOLLOW sets often computed iteratively?',
  ['Their definitions depend recursively on other nonterminals and require propagation to a fixed point', 'They are infinite sets', 'The grammar changes each iteration', 'They depend on runtime values'], 'Their definitions depend recursively on other nonterminals and require propagation to a fixed point',
  'A terminal may flow through chains of productions and nullable symbols. Repeatedly applying the set rules until no set changes computes the least fixed point.');
q(1, 'Can a grammar be both left recursive and unambiguous?',
  ['Yes; left recursion alone does not imply ambiguity', 'No; all left recursion creates two trees', 'Only for regular languages', 'No CFG with recursion is unambiguous'], 'Yes; left recursion alone does not imply ambiguity',
  'For example, E→E+T|T is left recursive and can be unambiguous when the expression hierarchy is well designed. Left recursion is a parsing-method concern, not a synonym for ambiguity.');
q(1, 'What does the `goto` function in LR parser construction consume as its second argument?',
  ['A grammar symbol, terminal or nonterminal', 'A whole input string', 'A parse tree', 'A semantic attribute'], 'A grammar symbol, terminal or nonterminal',
  'GOTO(I,X) advances dots over grammar symbol X and closes the resulting set. The resulting automaton has transitions for both terminals and nonterminals.');
q(1, 'Which parser family is typically used by table-driven bottom-up parsers?',
  ['LR', 'LL', 'Finite-state lexical scanner', 'Regular-expression engine'], 'LR',
  'LR parsing uses ACTION and GOTO tables with a state stack and shift/reduce actions, providing a general bottom-up parsing framework.');
q(1, 'What is the role of the end marker `$` in a parsing table?',
  ['It indicates that no input tokens remain and helps trigger accept or end-of-input actions', 'It is an ordinary identifier', 'It represents ε in every production', 'It marks the beginning of each token'], 'It indicates that no input tokens remain and helps trigger accept or end-of-input actions',
  'The end marker is appended to the token stream as a special boundary symbol. Parsers use it to determine whether the start derivation has consumed the full input.');
q(1, 'A predictive parser stack has top nonterminal A and lookahead a; table entry is empty. What is the immediate diagnosis?',
  ['Syntax error at this parser configuration', 'Accept', 'Reduce by the start production', 'The lexer must merge two tokens'], 'Syntax error at this parser configuration',
  'No production allows A to expand consistently with lookahead a in the table. The parser can report an error or invoke a recovery strategy.');
q(1, 'Which statement about parser error recovery is most appropriate?',
  ['It may synchronize at tokens such as semicolon or a token in FOLLOW(A)', 'It should always delete the entire file', 'It changes the language definition', 'It is performed by DFA minimization'], 'It may synchronize at tokens such as semicolon or a token in FOLLOW(A)',
  'Panic-mode recovery often discards input until a synchronization token is found, sometimes using FOLLOW sets. The goal is to resume parsing with a useful diagnostic.');
q(1, 'If a grammar has a production A→αB and B derives ε, what can be concluded about FIRST(A)?',
  ['FIRST(αB) may include FIRST symbols from B only if α is nullable', 'FIRST(A) always contains ε', 'FOLLOW(B) is FIRST(A)', 'A is necessarily ambiguous'], 'FIRST(αB) may include FIRST symbols from B only if α is nullable',
  'FIRST is computed left to right: terminals from later symbols contribute only when all preceding symbols can derive ε. B being nullable alone does not make the full right side nullable.');
q(1, 'What is the central constraint of one-symbol lookahead in LL(1) parsing?',
  ['The next production choice must be determined from the current nonterminal and one next token', 'The parser may inspect the whole remaining input', 'The parser only works on one-character tokens', 'The input must be palindromic'], 'The next production choice must be determined from the current nonterminal and one next token',
  'LL(1) tables index by a nonterminal on the stack and one lookahead terminal. Token kinds can represent multi-character lexemes; the “1” is lookahead count.');
q(1, 'For grammar S→aS | ε, what is FOLLOW(S) when S is the start symbol?',
  ['{$}', '{a}', '{a,$}', '{ε}'], '{$}',
  'S occurs at the end of its own recursive production, so FOLLOW(S) includes itself recursively but adds no new terminal there. The start-symbol rule contributes only end marker $.');
q(1, 'For S→AB, A→a|ε, B→b|ε, what is FIRST(S)?',
  ['{a,b,ε}', '{a,b}', '{a,ε}', '{b,ε}'], '{a,b,ε}',
  'A contributes a; because A is nullable, B contributes b; and since both A and B can derive ε, the entire sequence can derive ε.');
q(1, 'Which property does a grammar need for a predictive parser to avoid backtracking with one token?',
  ['A unique table production for every reachable nonterminal/lookahead pair', 'No nonterminals', 'Every production must be left recursive', 'Every token must be unique in the input'], 'A unique table production for every reachable nonterminal/lookahead pair',
  'A conflict-free LL(1) table lets the parser make each production choice directly from one lookahead token without trying alternatives and backtracking.');

// Topic 3: attributes, evaluation order, and semantic translation.
q(2, 'In a syntax-directed definition, what is a synthesized attribute?',
  ['An attribute computed from attributes of a node’s children', 'An attribute passed only from parent to child', 'A lexer token kind', 'A parser stack state'], 'An attribute computed from attributes of a node’s children',
  'Synthesized information flows upward in the parse tree from children to their parent. Expression values and types are common synthesized attributes.');
q(2, 'What is an inherited attribute?',
  ['An attribute obtained from a parent or siblings in the parse tree', 'An attribute computed only from a node’s children', 'A terminal symbol', 'A machine-code instruction'], 'An attribute obtained from a parent or siblings in the parse tree',
  'Inherited information flows downward or sideways, carrying context such as an enclosing type, environment, or parameter declaration.');
q(2, 'Which attribute direction is used by an S-attributed definition?',
  ['Synthesized attributes only', 'Inherited attributes only', 'Both directions necessarily', 'No attributes'], 'Synthesized attributes only',
  'An S-attributed definition restricts semantic information to synthesized attributes, allowing evaluation naturally in a bottom-up traversal.');
q(2, 'An L-attributed definition permits an inherited attribute of a symbol in a production to depend on what?',
  ['The head’s inherited attributes and attributes of symbols to its left', 'Attributes of symbols to its right only', 'Any future sibling regardless of order', 'Only synthesized attributes of the head'], 'The head’s inherited attributes and attributes of symbols to its left',
  'The left-to-right restriction supports depth-first, left-to-right evaluation: a child can receive context from the parent and already processed left siblings.');
q(2, 'For production E→E1+T, how is a synthesized value attribute commonly defined?',
  ['E.val = E1.val + T.val', 'E1.val = E.val + T.val', 'T.val = E.val', 'E.val = +'], 'E.val = E1.val + T.val',
  'The parent expression’s value is computed from the values synthesized by its left expression and right term. This is a bottom-up semantic rule.');
q(2, 'A dependency graph for attributes contains an edge X→Y. What does it mean?',
  ['Y’s value depends on X’s value', 'X is a terminal before Y', 'X and Y are equivalent nonterminals', 'Y is a lexer rule'], 'Y’s value depends on X’s value',
  'Dependency edges point from an attribute needed as input to the attribute that uses it. A topological order gives a valid evaluation order if the graph is acyclic.');
q(2, 'What does a cycle in an attribute dependency graph imply?',
  ['The attributes cannot be evaluated by a simple topological order', 'The grammar is necessarily ambiguous', 'The language is not context-free', 'All attributes are synthesized'], 'The attributes cannot be evaluated by a simple topological order',
  'A cyclic dependency has no topological ordering. Some systems may use more sophisticated fixed-point evaluation, but ordinary one-pass evaluation is not available.');
q(2, 'Which traversal naturally evaluates a purely synthesized attribute definition?',
  ['Postorder traversal of the parse tree', 'Preorder only', 'Breadth-first traversal only', 'Lexical scan before parsing'], 'Postorder traversal of the parse tree',
  'Children are visited before their parent, so their synthesized values are available when computing the parent attribute.');
q(2, 'In a declaration production D→T L, how might the type of each identifier in L be conveyed?',
  ['Pass T.type as an inherited attribute to L', 'Synthesize the type from the identifier spelling alone', 'Use FOLLOW(L)', 'Use the parser state number as the type'], 'Pass T.type as an inherited attribute to L',
  'The declared type comes from the sibling T and must be propagated to the list of identifiers. An inherited attribute carries this context into L.');
q(2, 'What is the main semantic purpose of a symbol table during compilation?',
  ['Associate identifiers with properties such as type, scope, and storage location', 'Store every parser state', 'Replace the source program with tokens', 'Compute FIRST sets'], 'Associate identifiers with properties such as type, scope, and storage location',
  'Semantic analysis and later phases query symbol-table entries to resolve names and retrieve declaration attributes. Lexical analysis may create or reference entries.');
q(2, 'An assignment `x = e` is type-correct under a simple type system when what condition holds?',
  ['The type of e is compatible with the declared type of x', 'x and e have identical token lengths', 'x appears in FOLLOW(e)', 'The grammar has no recursion'], 'The type of e is compatible with the declared type of x',
  'Type checking compares the expression type against the target variable type using the language’s compatibility and conversion rules.');
q(2, 'For expression `3 + 4.5` in a language that promotes integers to real, what conversion is typically inserted?',
  ['Convert 3 to real before addition', 'Convert 4.5 to integer without a rule', 'Convert both operands to strings', 'No conversion is needed because tokens are numeric'], 'Convert 3 to real before addition',
  'The common arithmetic type is real. An implicit widening conversion on the integer operand makes both inputs compatible for the real addition.');
q(2, 'Why are type attributes useful during syntax-directed translation?',
  ['They guide type checking and selection of conversions or operation forms', 'They determine maximal munch', 'They eliminate the need for a parser', 'They store source line numbers only'], 'They guide type checking and selection of conversions or operation forms',
  'Types determine whether operations are legal and whether conversions or specialized intermediate instructions are required.');
q(2, 'A syntax-directed translation scheme places semantic actions within production right sides. When are these actions executed?',
  ['At the position they appear during parsing', 'Only after machine code is emitted', 'Before lexical analysis', 'In alphabetical order by action name'], 'At the position they appear during parsing',
  'The action position relative to grammar symbols determines when the action runs, allowing values to be passed or code to be emitted at specific points.');
q(2, 'Which form of syntax-directed definition is especially convenient for bottom-up parsing?',
  ['S-attributed', 'L-attributed only', 'Inherited-only', 'Cyclic'], 'S-attributed',
  'Bottom-up reductions naturally combine child values to compute a parent’s synthesized attributes when a production is reduced.');
q(2, 'Which form can be evaluated in a left-to-right depth-first traversal under its defining restriction?',
  ['L-attributed', 'Only circular definitions', 'Any unrestricted inherited definition', 'Lexer-attributed'], 'L-attributed',
  'L-attributed definitions constrain inherited dependencies to information available from the parent and left siblings, supporting left-to-right evaluation.');
q(2, 'For a production A→X1X2…Xn, what kind of dependency is disallowed for an L-attributed inherited attribute of Xi?',
  ['Dependence on attributes of a right sibling Xj where j>i', 'Dependence on A’s inherited attributes', 'Dependence on a left sibling', 'Dependence on Xi’s own local input'], 'Dependence on attributes of a right sibling Xj where j>i',
  'A right sibling has not yet been processed in a left-to-right evaluation. L-attributed restrictions prevent such forward dependencies.');
q(2, 'In a declaration list, a type inherited from the declaration head is passed through comma-separated identifiers. What category of attribute is that type at each list node?',
  ['Inherited', 'Synthesized', 'Lexical', 'Control-flow'], 'Inherited',
  'The type originates in the surrounding declaration and flows down or across the list to each identifier. This is inherited context.');
q(2, 'What is an annotated parse tree?',
  ['A parse tree with attribute values attached to its nodes', 'A parse table with comments', 'A DFA state diagram', 'A tree containing only terminals'], 'A parse tree with attribute values attached to its nodes',
  'Attribute evaluation decorates grammar-symbol nodes with semantic information such as type, value, or generated code.');
q(2, 'For production F→(E), what is a natural synthesized type rule?',
  ['F.type = E.type', 'E.type = F.type + 1', 'F.type = (', 'F.type is always integer'], 'F.type = E.type',
  'Parentheses alter grouping but do not change the expression’s type, so the synthesized type is inherited from the enclosed expression as a semantic equation.');
q(2, 'What is the purpose of a type checker’s environment Γ?',
  ['Map identifiers to declared types and related context', 'Store the input buffer', 'Represent only parser states', 'List all machine instructions'], 'Map identifiers to declared types and related context',
  'Typing judgments consult Γ to determine the type of identifiers and verify that expression and statement rules are satisfied.');
q(2, 'If Γ(x)=int and Γ(y)=real, what additional rule is needed to type `x+y`?',
  ['A numeric promotion or common-type rule', 'A lexical longest-match rule', 'A FOLLOW-set rule', 'A stack-frame link'], 'A numeric promotion or common-type rule',
  'The operands have different types. The language must define whether mixed arithmetic is permitted and, if so, which conversion produces a common operand type.');
q(2, 'Which semantic error is detected by name resolution rather than lexical recognition?',
  ['Use of an undeclared identifier', 'An illegal character `@`', 'An unterminated string literal', 'A missing digit in a numeric token'], 'Use of an undeclared identifier',
  'The identifier is lexically valid, but semantic analysis cannot find a declaration in the active environment. Lexical analysis only classifies its spelling.');
q(2, 'A function call f(a) has one actual argument but f is declared with two required parameters. Which phase typically reports the mismatch?',
  ['Semantic analysis', 'Character buffering', 'DFA construction', 'Peephole optimization'], 'Semantic analysis',
  'The parser may accept the call’s syntactic form, but semantic checking compares actual argument count and types with the function declaration.');
q(2, 'For a syntax-directed definition of binary arithmetic, where should the generated temporary name usually be stored?',
  ['As a synthesized attribute of the expression node', 'As an inherited attribute of the source file', 'In FOLLOW of the operator', 'In the lexer DFA state'], 'As a synthesized attribute of the expression node',
  'The expression’s generated code and result location can be synthesized from its operands, so the temporary name is naturally returned upward.');
q(2, 'A production action emits `t = x + y` after recognizing x, +, and y. What does t represent?',
  ['A temporary holding the computed expression value', 'A terminal token', 'A nonterminal in the source grammar', 'The parser’s lookahead'], 'A temporary holding the computed expression value',
  'Three-address translation assigns the operation result to a temporary. Later enclosing expressions can use that temporary as an operand.');
q(2, 'Why must a syntax-directed definition’s dependency graph be acyclic for ordinary attribute evaluation?',
  ['A topological order is needed to compute each attribute after its dependencies', 'Cycles make the grammar non-context-free', 'Acyclicity ensures the lexer is deterministic', 'Attributes are always constants'], 'A topological order is needed to compute each attribute after its dependencies',
  'Each attribute equation requires its inputs first. An acyclic graph admits a topological evaluation order; cycles require a special fixed-point approach or indicate an invalid definition.');
q(2, 'In a boolean expression translation, why might an inherited attribute `next` be passed to a subexpression?',
  ['It supplies the target label for control flow after that subexpression', 'It stores the expression’s numeric type', 'It counts identifier characters', 'It specifies the DFA start state'], 'It supplies the target label for control flow after that subexpression',
  'Control-flow translation often passes labels for true, false, or next destinations into child expressions, allowing short-circuit code to branch without materializing a Boolean value.');
q(2, 'What is short-circuit evaluation of `A && B`?',
  ['Evaluate B only if A is true', 'Always evaluate B before A', 'Evaluate both in parallel', 'Skip A when B is true'], 'Evaluate B only if A is true',
  'Conjunction needs B only when A succeeds. The translation branches to false immediately when A is false, preserving short-circuit semantics and avoiding unnecessary side effects.');
q(2, 'For short-circuit `A || B`, under what condition is B evaluated?',
  ['Only if A is false', 'Only if A is true', 'Always after A', 'Never'], 'Only if A is false',
  'If A is true, the whole disjunction is already true. The generated control flow evaluates B only along the false path from A.');
q(2, 'Why can a compiler not freely reorder two expression evaluations that have side effects?',
  ['Reordering may change observable program behavior', 'Attributes cannot be synthesized', 'The parser is LL(1)', 'Temporary names are finite'], 'Reordering may change observable program behavior',
  'A call or assignment may modify state, so execution order can affect results. Optimization and translation must preserve the source language’s sequencing rules.');
q(2, 'A type rule assigns `int` to an integer literal. Which attribute is most directly attached to that terminal?',
  ['A synthesized type attribute', 'A FOLLOW attribute', 'A runtime return address', 'A control-flow predecessor'], 'A synthesized type attribute',
  'The literal’s lexical value and type are known at the leaf. That information is synthesized upward to participate in expression type checking.');
q(2, 'What is the purpose of inserting an explicit coercion node in an abstract syntax tree?',
  ['Represent a required type conversion in the translated computation', 'Record a lexer backup position', 'Encode a parse-table conflict', 'Mark an unreachable basic block'], 'Represent a required type conversion in the translated computation',
  'An explicit conversion node makes implicit promotion visible to later code generation and optimization, preserving the semantics of the type rule.');
q(2, 'In an attribute grammar for declarations, a scope environment is commonly passed to nested declarations as which kind of attribute?',
  ['Inherited', 'Synthesized only', 'Lexical', 'A terminal'], 'Inherited',
  'The enclosing scope supplies the context in which nested names are resolved. The environment flows downward to the declaration subtree.');
q(2, 'When a nested block declares a new variable x that shadows an outer x, what should name lookup return inside the block?',
  ['The nearest visible declaration in the nested scope', 'The outer declaration always', 'Both declarations as one variable', 'A lexical error'], 'The nearest visible declaration in the nested scope',
  'Typical lexical scoping searches the current scope first and then enclosing scopes. The inner declaration hides the outer one within its scope.');
q(2, 'Why are semantic actions often attached to productions rather than performed in a separate source scan?',
  ['They use the syntactic structure and attributes established by parsing', 'They must run before tokenization', 'They replace all grammar productions', 'They only count characters'], 'They use the syntactic structure and attributes established by parsing',
  'Parsing identifies constructs such as expressions, declarations, and statements. Semantic actions can then compute types, environments, or code from that structure.');
q(2, 'Which condition makes a type rule for `E→E1*E2` reject the expression?',
  ['One operand has a type not permitted for multiplication', 'The parse tree has two children', 'The operator is a terminal', 'E1 appears before E2'], 'One operand has a type not permitted for multiplication',
  'Type checking applies the language’s operator rules to operand types. Structural properties such as child count or symbol order do not determine type validity.');
q(2, 'A function’s return expression has type real while the declared result type is int. What must semantic analysis determine?',
  ['Whether a permitted conversion exists or the return is a type error', 'Whether the lexer can recognize real', 'Whether the function is left recursive', 'Whether FOLLOW(int) contains real'], 'Whether a permitted conversion exists or the return is a type error',
  'Return checking compares expression type with the declared function result type. The language may allow narrowing conversion, reject it, or require an explicit cast.');
q(2, 'What is a syntax-directed translation scheme’s action for a production A→BC likely to access?',
  ['Attributes associated with A, B, and C', 'Only the source file name', 'The complete runtime stack', 'The DFA transition matrix'], 'Attributes associated with A, B, and C',
  'An action can read or assign attributes on symbols in the production, subject to the scheme’s evaluation order and attribute dependencies.');
q(2, 'A declaration `int a,b;` is parsed as a type followed by a list. What inherited value should the list receive?',
  ['The type int', 'The identifier count only', 'The current lookahead `$`', 'The code address of main'], 'The type int',
  'The list’s identifiers inherit the declared type from the leading type nonterminal, allowing each declaration to enter the symbol table with type int.');
q(2, 'If an expression’s type is synthesized from its children, when can its parent use that type?',
  ['After the child attributes have been evaluated', 'Before the expression is parsed', 'Only after runtime execution', 'Never'], 'After the child attributes have been evaluated',
  'Synthesized attributes flow upward. A parent rule can compute using child types only once those child values are available.');
q(2, 'What does a type judgment Γ ⊢ e : τ state?',
  ['Under environment Γ, expression e has type τ', 'Γ is a grammar and e is a token', 'The parser accepts τ after e', 'e is stored at address Γ'], 'Under environment Γ, expression e has type τ',
  'The typing judgment formalizes static type checking: assuming the declarations in Γ, expression e is assigned type τ.');
q(2, 'If Γ(x)=int and Γ(y)=int, what is the usual type of `x+y` in a basic arithmetic type system?',
  ['int', 'real', 'boolean', 'undefined'], 'int',
  'With both operands integer and integer addition defined, the result is typically integer. A language’s detailed promotion rules may extend this case.');
q(2, 'What is the main difference between a concrete parse tree and an abstract syntax tree?',
  ['An AST omits grammar-only punctuation and intermediate nonterminals', 'A parse tree contains no terminals', 'An AST stores machine code only', 'They are always identical'], 'An AST omits grammar-only punctuation and intermediate nonterminals',
  'A parse tree reflects every grammar production, while an AST keeps the essential program structure, often dropping parentheses and helper grammar nodes.');
q(2, 'Why may an AST node for parentheses omit the parentheses themselves?',
  ['Parentheses determine grouping during parsing but do not need a separate operation in the AST', 'Parentheses are not tokens', 'They are always runtime values', 'The lexer deletes all operators too'], 'Parentheses determine grouping during parsing but do not need a separate operation in the AST',
  'The parse tree already encodes the grouping. Once the tree structure is established, parentheses usually have no separate semantic operation and can be omitted.');
q(2, 'Which attribute is appropriate for carrying generated intermediate code upward from an expression?',
  ['A synthesized code sequence attribute', 'A FOLLOW set', 'A lexical state', 'An activation-record control link'], 'A synthesized code sequence attribute',
  'Each expression subtree can synthesize the code that computes it, along with a place holding its result. Parent expressions concatenate child code and add an operation.');
q(2, 'What is the purpose of a `place` attribute in expression translation?',
  ['Name the variable or temporary that holds the expression’s computed value', 'Store the source line number only', 'Record the next token', 'Choose a parsing method'], 'Name the variable or temporary that holds the expression’s computed value',
  'A place attribute identifies where the expression result resides in intermediate code, such as a source variable or compiler-generated temporary.');
q(2, 'An S-attributed definition is evaluated during bottom-up parsing. At what point is a parent’s synthesized value computed?',
  ['When the production for that parent is reduced', 'Before its children are shifted', 'At end of file only', 'During lexical analysis'], 'When the production for that parent is reduced',
  'A reduction makes the right-side child values available, so the semantic action can compute the left-side nonterminal’s synthesized attributes.');
q(2, 'A translation uses inherited attributes that depend on a right sibling. What difficulty does this introduce?',
  ['A left-to-right one-pass evaluation may need information not yet computed', 'It becomes automatically S-attributed', 'The lexer cannot return tokens', 'The parse tree becomes regular'], 'A left-to-right one-pass evaluation may need information not yet computed',
  'Right-sibling information is unavailable when a left child is visited in a left-to-right traversal. The definition may need a different evaluation order or additional passes.');
q(2, 'Why can a cyclic attribute grammar sometimes still be meaningful?',
  ['A well-defined fixed point may exist even though simple topological evaluation fails', 'Cycles always mean the grammar is ambiguous', 'Attribute values are ignored', 'The cycle makes all attributes inherited'], 'A well-defined fixed point may exist even though simple topological evaluation fails',
  'Some attribute systems define monotone equations whose least fixed point can be found iteratively. A cycle blocks ordinary one-pass order but does not alone prove inconsistency.');
q(2, 'What is the usual type of a relational comparison such as `x < y`?',
  ['Boolean', 'The type of x', 'The type of y', 'A function type'], 'Boolean',
  'A comparison evaluates to a truth value, even though its operands may be numeric or another comparable type.');
q(2, 'For a Boolean operator `&&`, what static check is normally applied?',
  ['Both operands must be Boolean or convertible to Boolean', 'Both operands must be identifiers', 'The result must be integer', 'The operands must have equal lexemes'], 'Both operands must be Boolean or convertible to Boolean',
  'The operator’s typing rule constrains its operands to Boolean-compatible types and produces a Boolean result.');
q(2, 'What should semantic analysis do when an identifier is declared twice in the same scope, if redeclaration is forbidden?',
  ['Report a duplicate-declaration error', 'Silently replace the first declaration', 'Treat the second as a keyword', 'Defer the issue to code generation'], 'Report a duplicate-declaration error',
  'The symbol table detects that the name already exists in the current scope. This is a semantic error, distinct from legal shadowing in a nested scope.');
q(2, 'How does a compiler typically represent the type of an array with element type τ and length n?',
  ['As a constructed type containing τ and n or its bounds', 'As a token name only', 'As a parser state', 'As a single character'], 'As a constructed type containing τ and n or its bounds',
  'Array types carry element-type and bound information needed for type checking, layout, and address calculation.');
q(2, 'For an array reference A[i], which semantic checks may be performed at compile time?',
  ['Index type compatibility and, when statically known, bounds', 'Whether the runtime heap is empty', 'The exact input buffer position', 'The CPU cache tag'], 'Index type compatibility and, when statically known, bounds',
  'The compiler can verify that the index has an allowed type and may check constant bounds. Dynamic indices generally require runtime checks if the language requires them.');
q(2, 'What does overloading resolution use to select among functions with the same name?',
  ['The argument types and applicable conversion rules', 'The source line number alone', 'The DFA state', 'The length of the function name'], 'The argument types and applicable conversion rules',
  'Overload resolution compares actual argument types with candidate parameter lists and selects the best valid match under the language’s conversion ranking.');
q(2, 'Why are source locations attached to tokens and syntax-tree nodes?',
  ['To report semantic and syntax diagnostics at useful source positions', 'To change operator precedence', 'To replace type attributes', 'To compute liveness'], 'To report semantic and syntax diagnostics at useful source positions',
  'Location metadata follows program constructs through parsing so later phases can point to the relevant line and column when reporting errors.');
q(2, 'A semantic action inserts an identifier into the symbol table before its initializer is checked. What language rule might this support?',
  ['The variable is in scope within its own initializer', 'All identifiers become keywords', 'The initializer is lexed twice', 'The variable has no type'], 'The variable is in scope within its own initializer',
  'Whether insertion precedes or follows initializer checking encodes the language’s scope rule. Languages differ on self-reference, so action order must reflect the specification.');
q(2, 'What is a side effect of executing a semantic action during parsing?',
  ['It may update tables or emit code as a consequence of recognizing syntax', 'It changes the input token sequence', 'It necessarily executes the source program', 'It eliminates the parse stack'], 'It may update tables or emit code as a consequence of recognizing syntax',
  'Semantic actions can update symbol environments, construct AST nodes, perform type checks, or emit intermediate instructions; they do not run the source program itself.');
q(2, 'How should an implementation handle a type error in one subtree when continuing to check the rest of the program?',
  ['Use an error or unknown type to suppress cascaded diagnostics while continuing', 'Abort all parsing without a message', 'Assign an arbitrary machine address', 'Rewrite the grammar'], 'Use an error or unknown type to suppress cascaded diagnostics while continuing',
  'A distinguished error type allows later checks to proceed without generating many secondary errors caused solely by the original mismatch.');
q(2, 'A function’s parameter type list is needed when checking a call. Where is it commonly stored?',
  ['In the function’s symbol-table entry or associated type descriptor', 'In the lexical DFA accepting state', 'In the token’s line number', 'In FOLLOW of the call production'], 'In the function’s symbol-table entry or associated type descriptor',
  'The function declaration records parameter and result types in a symbol table or type structure. Call checking consults this descriptor.');
q(2, 'What is the semantic effect of a cast `(real)x` in a typed language?',
  ['Request a conversion of x to real, subject to the language’s rules', 'Change x’s declared type globally', 'Reclassify x as a token', 'Create a new scope'], 'Request a conversion of x to real, subject to the language’s rules',
  'A cast applies a conversion to the value of the expression at that point. It does not normally change the declared type of the variable x.');
q(2, 'Which attribute can carry the declared type from a type-specifier subtree into a declarator subtree?',
  ['An inherited type attribute', 'A synthesized line number', 'A lexical token ID', 'A reduce action count'], 'An inherited type attribute',
  'The declarator’s interpretation depends on the type specifier in its surrounding declaration. Passing that information down is an inherited-attribute use.');
q(2, 'If a production’s semantic action uses an attribute before its defining action has assigned it, what is wrong?',
  ['The action ordering violates the attribute dependency order', 'The grammar is necessarily regular', 'The scanner has maximal munch', 'The attribute is synthesized'], 'The action ordering violates the attribute dependency order',
  'A valid evaluation must compute dependencies before consumers. An action schedule that reads an uninitialized attribute is not a correct evaluation order.');
q(2, 'What is a translation scheme for `E→E1+T` likely to do after translating both operands?',
  ['Emit an addition instruction into a fresh temporary and synthesize that temporary as E.place', 'Remove the plus token from the source', 'Create an activation record immediately', 'Compute the final numeric result at compile time always'], 'Emit an addition instruction into a fresh temporary and synthesize that temporary as E.place',
  'The compiler emits `t = E1.place + T.place` and returns t as the location holding the expression value. Constant folding may later compute it if both operands are constants.');
q(2, 'What does a declaration’s environment attribute often synthesize after inserting its names?',
  ['An updated symbol environment or declaration information', 'A DFA transition', 'A parser lookahead token', 'An instruction cache line'], 'An updated symbol environment or declaration information',
  'A declaration can extend the current environment with new bindings. The resulting environment may be returned to enclosing constructs or used for subsequent declarations.');
q(2, 'Why is type checking called a static semantic analysis?',
  ['It checks program meaning constraints before execution', 'It checks only character encodings', 'It occurs during runtime exclusively', 'It optimizes cache accesses'], 'It checks program meaning constraints before execution',
  'Type rules and declaration constraints are generally verified at compile time, beyond the context-free syntax recognized by the parser.');
q(2, 'Which statement about the parser and type checker is correct?',
  ['A syntactically valid program can still fail type checking', 'Parsing guarantees type correctness', 'The lexer checks assignment compatibility', 'Type checking is part of DFA minimization'], 'A syntactically valid program can still fail type checking',
  'The grammar may accept an assignment such as an integer variable receiving a function value, while semantic type rules reject it. Syntax and static semantics are separate checks.');
q(2, 'A node’s synthesized `code` attribute concatenates child code in evaluation order. What must be considered when choosing that order?',
  ['Side effects and language sequencing semantics', 'The order of alphabet characters', 'The number of DFA states', 'Whether the grammar is finite'], 'Side effects and language sequencing semantics',
  'Reordering child computations is safe only when it preserves observable behavior. Calls and assignments can make evaluation order significant.');
q(2, 'How can a compiler represent a compile-time constant’s value in syntax-directed translation?',
  ['As a synthesized value attribute on the expression node', 'As the node’s FOLLOW set', 'As an inherited stack pointer', 'As a lexer rule priority'], 'As a synthesized value attribute on the expression node',
  'A literal can synthesize its numeric value, and constant expression rules can compute parent values when their operands are known constants.');
q(2, 'For an expression grammar with left-associative `-`, why may a synthesized AST node be preferable to directly evaluating during parsing?',
  ['It preserves structure for later type checking, optimization, and code generation', 'ASTs remove all semantic information', 'Evaluation during parsing is always incorrect', 'It avoids tokenization'], 'It preserves structure for later type checking, optimization, and code generation',
  'An AST separates recognition from later semantic and translation passes. Direct evaluation would not preserve enough structure for compilation of general variables and control flow.');
q(2, 'What is the semantic role of an l-value attribute for an expression?',
  ['Identify a storage location that can be assigned to', 'Store the expression’s final machine code', 'Record its FIRST set', 'Indicate that the expression is a keyword'], 'Identify a storage location that can be assigned to',
  'An l-value denotes an assignable location, such as a variable or array element. An r-value denotes a computed value; not every expression is assignable.');
q(2, 'For assignment `A[i] = v`, what should semantic analysis verify about A and i?',
  ['A is indexable and i has an allowed index type', 'A and i have identical names', 'i is a nonterminal', 'v is a parser state'], 'A is indexable and i has an allowed index type',
  'The base expression must have an array or pointer-like type, and the index must satisfy the language’s index-type rules. Assignment compatibility of v is checked separately.');
q(2, 'What does a translation attribute `truelist` commonly contain?',
  ['Unresolved jump instructions to be patched when the true target becomes known', 'All identifiers that are true', 'The parser’s accepted tokens', 'A list of type errors only'], 'Unresolved jump instructions to be patched when the true target becomes known',
  'Backpatching records branch sites whose destination label is not yet available. The truelist is later patched with the true branch target.');
q(2, 'In a Boolean translation, what does `falselist` represent?',
  ['Branches that should jump to the false destination once it is known', 'The list of false constants in the source', 'All unreachable basic blocks', 'A type environment'], 'Branches that should jump to the false destination once it is known',
  'False-list entries are pending conditional or unconditional jumps taken when the expression evaluates false. Backpatching assigns their final target label.');
q(2, 'Why do syntax-directed definitions for short-circuit Boolean operators often use inherited labels?',
  ['The destination of one operand depends on the enclosing control-flow context', 'Labels are always synthesized from the lexer', 'Boolean values cannot be synthesized', 'Inherited attributes represent only types'], 'The destination of one operand depends on the enclosing control-flow context',
  'For `A && B`, A’s true branch leads to B while its false branch exits; these destinations come from the surrounding expression or statement context.');
q(2, 'In an if-then-else translation, what does the condition’s true target point to?',
  ['The beginning of the then-branch code', 'The end of the entire program', 'The lexer’s accepting state', 'The else-branch exit unconditionally'], 'The beginning of the then-branch code',
  'The generated conditional branch transfers to the then block when the condition is true; the false path transfers to else or the continuation.');
q(2, 'What is the purpose of a `next` attribute on a statement in syntax-directed translation?',
  ['Specify the label of the code that executes after the statement', 'Store the next input character', 'Define the statement’s type', 'Name the function’s parameter'], 'Specify the label of the code that executes after the statement',
  'A next label supports control-flow translation by providing the continuation target for branches, loops, and sequential statements.');
q(2, 'A variable is declared in an inner block and then the block ends. What should happen to its scope binding?',
  ['It is removed or hidden when leaving the block', 'It replaces all outer bindings permanently', 'It remains globally visible', 'It becomes a terminal'], 'It is removed or hidden when leaving the block',
  'Block scope limits visibility to the block. The compiler’s environment must restore the enclosing scope when leaving it.');
q(2, 'What is the key semantic difference between static and dynamic scoping?',
  ['Static scope resolves names by lexical program nesting; dynamic scope follows the active call chain', 'Static scope uses the heap; dynamic uses the stack', 'Static scope is compile-time parsing only', 'They always resolve names identically'], 'Static scope resolves names by lexical program nesting; dynamic scope follows the active call chain',
  'Lexical scoping determines visibility from source structure. Dynamic scoping searches callers at runtime, so the same name can resolve differently depending on the call sequence.');
q(2, 'In a statically scoped language, what information is needed to resolve a nonlocal variable at runtime in a nested function?',
  ['A static link or equivalent lexical-environment access path', 'The lexer’s last accepting state', 'The function’s FOLLOW set', 'The source file hash'], 'A static link or equivalent lexical-environment access path',
  'A static link points toward the activation record of the lexically enclosing scope. Following the appropriate number of links locates a nonlocal binding.');
q(2, 'What can be computed from a parse tree using syntax-directed translation?',
  ['Types, values, AST nodes, or intermediate code', 'Only lexical token lengths', 'Only hardware cache addresses', 'Only the source alphabet'], 'Types, values, AST nodes, or intermediate code',
  'Attributes and semantic actions can compute a range of compile-time information and translation outputs from syntactic structure.');
q(2, 'A type conversion is widening from a smaller integer range to a larger integer range. Why is it often implicit?',
  ['It can preserve every source value without loss under the type model', 'It changes the variable declaration', 'It always reduces precision', 'It is a syntax error'], 'It can preserve every source value without loss under the type model',
  'Widening conversions are commonly safe because all source values fit in the target representation. Language rules still specify exactly which conversions are implicit.');
q(2, 'Why might narrowing conversion require an explicit cast?',
  ['It can lose information or overflow the target representation', 'It always preserves all values', 'It changes the grammar to ambiguous', 'It is a lexical operation'], 'It can lose information or overflow the target representation',
  'Converting a wider or real-valued type to a narrower type may truncate or overflow. Requiring a cast makes this potential loss explicit.');
q(2, 'What is the purpose of semantic checks on `break` statements?',
  ['Verify that break occurs within an enclosing loop or switch-like construct', 'Check whether `break` is an identifier', 'Compute a variable’s type', 'Determine maximal token length'], 'Verify that break occurs within an enclosing loop or switch-like construct',
  'The token is syntactically recognizable, but its use is only valid in an appropriate control context. Semantic analysis can track nesting context and reject invalid use.');
q(2, 'Which attribute can track whether a return statement occurs inside a function?',
  ['An inherited function-context attribute', 'A synthesized token length', 'A parse-table state only', 'A lexical regular expression'], 'An inherited function-context attribute',
  'The enclosing function context flows down the syntax tree, allowing a return statement to verify that it is nested within a function and to check the expected result type.');
q(2, 'What does a synthesized `width` attribute for a type commonly represent?',
  ['The number of storage units needed for values of that type', 'The number of tokens in its name', 'Its operator precedence', 'The number of parse states'], 'The number of storage units needed for values of that type',
  'Type widths support storage layout and address calculations. Composite types can synthesize width from component widths and alignment rules.');
q(2, 'For a record type with fields f1 and f2, what information may be synthesized for each field?',
  ['Its offset within the record', 'The parser’s next token', 'Its FIRST set only', 'The number of calls at runtime'], 'Its offset within the record',
  'Layout computation assigns field offsets based on preceding field sizes and alignment. These offsets later support member access code generation.');
q(2, 'Why can an attribute grammar detect use-before-declaration in a language that requires declarations first?',
  ['Name lookup consults the environment built from declarations visible at that point', 'The lexer sees future declarations automatically', 'The parser stack stores all variable values', 'FIRST sets encode declaration order'], 'Name lookup consults the environment built from declarations visible at that point',
  'The semantic environment is updated as declarations are processed. A use whose name is absent from the current environment is reported as undeclared.');
q(2, 'What is the role of a synthesized `type` attribute on an expression subtree with a function call?',
  ['Use the callee’s declared return type after checking its arguments', 'Use the token length of the function name', 'Always assign void', 'Look up the current parser state'], 'Use the callee’s declared return type after checking its arguments',
  'Call checking resolves the function symbol, validates argument count and types, and synthesizes the function result type for the enclosing expression.');
q(2, 'A grammar production represents a loop statement. Which semantic action is likely needed beyond type checking?',
  ['Generate labels and branches for the loop test and exit', 'Add a lexical rule for every iteration', 'Compute a regular expression', 'Remove the loop from the AST unconditionally'], 'Generate labels and branches for the loop test and exit',
  'Intermediate translation represents looping with a test label, conditional branch, body, back edge, and exit label. Syntax-directed actions can connect these targets.');
q(2, 'Why does a compiler often separate AST construction from later type checking?',
  ['It allows syntax structure to be built first and analyzed in dedicated passes', 'ASTs cannot contain types', 'Type checking must happen at runtime', 'Parsing cannot create nodes'], 'It allows syntax structure to be built first and analyzed in dedicated passes',
  'A multi-pass design can build a clean tree during parsing, then perform name resolution and type analysis with the full structure. Integrated semantic actions are also possible.');
q(2, 'In an attribute grammar, what is the significance of a well-defined evaluation order?',
  ['It ensures each semantic value is computed after all values it depends on', 'It sets machine instruction latency', 'It makes all productions right recursive', 'It decides the input alphabet'], 'It ensures each semantic value is computed after all values it depends on',
  'An evaluation order respecting dependency edges prevents reading undefined attributes and yields a consistent semantic result.');
q(2, 'Which statement about synthesized and inherited attributes is correct?',
  ['A definition may use both, unless restricted to a class such as S-attributed', 'Every attribute is both at once', 'Inherited attributes only occur on terminals', 'Synthesized attributes flow from parent to child'], 'A definition may use both, unless restricted to a class such as S-attributed',
  'General syntax-directed definitions may include both directions. S-attributed and L-attributed are important subclasses with useful evaluation properties.');
q(2, 'What can a compiler do when a type rule allows implicit integer-to-real conversion?',
  ['Insert a conversion operation in the AST or intermediate code', 'Change the integer literal’s source spelling', 'Change the parser lookahead', 'Delete the real operand'], 'Insert a conversion operation in the AST or intermediate code',
  'An explicit internal conversion node or instruction ensures generated code implements the type rule even though the source omitted a cast.');
q(2, 'Why are semantic actions that emit code before all type checks complete potentially risky?',
  ['Later errors may invalidate emitted instructions or require rollback', 'Code generation makes types irrelevant', 'The lexer cannot continue', 'It guarantees incorrect output'], 'Later errors may invalidate emitted instructions or require rollback',
  'A compiler may buffer or discard generated code when errors occur. Separating analysis from code emission can simplify recovery and ensure only valid constructs reach later stages.');
q(2, 'Which situation is a semantic constraint rather than a CFG production constraint?',
  ['A variable must be declared before use', 'An expression contains an operator between operands', 'A parenthesized expression has matching delimiters', 'A statement ends with a semicolon'], 'A variable must be declared before use',
  'Declaration-before-use depends on symbol-table context across the program, not just local context-free shape. The other examples are naturally expressed in grammar syntax.');
q(2, 'How can a compiler represent an overloaded operator after semantic resolution?',
  ['Annotate the AST with the selected operation/type or lower it to a specific operation', 'Keep all possible overloads until runtime in every language', 'Change the operator token’s spelling', 'Remove operand types'], 'Annotate the AST with the selected operation/type or lower it to a specific operation',
  'Once operand types select a candidate, the compiler records that choice so intermediate code uses the correct typed operation or function.');
q(2, 'What does a semantic attribute `env.in` commonly denote?',
  ['The environment available before processing a construct', 'The output machine code', 'A lexer buffer position', 'A parser conflict count'], 'The environment available before processing a construct',
  'The input environment contains bindings visible when the construct begins. The construct may use it for lookup and synthesize an updated output environment.');
q(2, 'Why does a language’s operator typing rule need to specify result type as well as operand constraints?',
  ['Enclosing expressions and assignments depend on the operation’s result type', 'The lexer needs to identify the result token', 'The grammar cannot contain operators', 'It determines token priority'], 'Enclosing expressions and assignments depend on the operation’s result type',
  'Type checking propagates the result type upward. An enclosing operation or assignment uses that type to decide compatibility and any required conversion.');
q(2, 'What is a static semantic rule for an array index expression likely to require?',
  ['The index expression has an integer-like type', 'The index token is the longest token', 'The array is in FOLLOW(index)', 'The index is a nonterminal'], 'The index expression has an integer-like type',
  'Many languages require an integer or integral index. The rule is checked from the index expression’s synthesized type.');
q(2, 'A compiler’s type checker encounters an undeclared function call. Which information is missing?',
  ['A symbol-table entry containing the function signature', 'A lexical DFA for parentheses', 'A runtime stack frame already allocated', 'A reduction in the optimizer'], 'A symbol-table entry containing the function signature',
  'Without a declaration, the compiler cannot resolve the callee or check its parameter and return types. This is a name-resolution error.');
q(2, 'What does a production’s semantic rule `A.type = B.type` express?',
  ['A’s synthesized type is copied from child B', 'B inherits A’s type', 'A and B are terminals', 'A is a parser state'], 'A’s synthesized type is copied from child B',
  'The equation defines A’s type attribute using B’s type. Since B is on the right-hand side and A is the head, this is a synthesized computation.');
q(2, 'Why should a compiler preserve source-level type information into intermediate representation when useful?',
  ['Later checks and instruction selection may depend on operation widths and signedness', 'Types are required for tokenization only', 'It makes every program regular', 'It eliminates runtime values'], 'Later checks and instruction selection may depend on operation widths and signedness',
  'Typed IR can guide correct arithmetic operations, conversions, memory widths, and optimizations while maintaining source-language semantics.');
q(2, 'For a conditional expression `c ? e1 : e2`, what type rule is commonly required?',
  ['The branch expressions must have compatible types, and the result has their common type', 'The condition must be an identifier', 'Both branches must be parsed as statements', 'The result is always Boolean'], 'The branch expressions must have compatible types, and the result has their common type',
  'The condition is checked as Boolean; the two value branches must agree or be convertible to a common type. The conditional expression then has that type.');
q(2, 'What is a semantic attribute associated with an identifier occurrence often used to store?',
  ['A pointer or index to its resolved symbol-table entry', 'The entire source program', 'The LR item set', 'The token regex itself'], 'A pointer or index to its resolved symbol-table entry',
  'Resolution connects a use occurrence to its declaration. Later phases can retrieve type, scope, and storage information through the symbol-table reference.');
q(2, 'How can syntax-directed translation preserve left associativity when a grammar was transformed to remove left recursion?',
  ['Use inherited or synthesized accumulators in semantic actions to build the left-associated structure', 'Reverse every token', 'Ignore the helper nonterminal', 'Use the rightmost derivation only'], 'Use inherited or synthesized accumulators in semantic actions to build the left-associated structure',
  'The transformed grammar’s parse tree may be right recursive, but semantic actions can carry an accumulated expression node so each new operator combines with the prior result on the left.');
q(2, 'What is the safest interpretation of a type conversion inserted by the compiler?',
  ['It is an explicit IR operation implementing the language’s specified conversion semantics', 'It is merely a parser annotation with no runtime effect', 'It changes the source variable declaration', 'It always has zero cost'], 'It is an explicit IR operation implementing the language’s specified conversion semantics',
  'Conversions may require instructions and can affect precision or overflow. Representing them explicitly makes semantics clear to later optimization and code generation.');

// Topic 4: storage layout, activation records, scope, and parameter passing.
q(3, 'Which region typically stores procedure activation records for nested calls and recursion?',
  ['The runtime stack', 'The lexical input buffer', 'The parser table', 'The read-only token alphabet'], 'The runtime stack',
  'Each active procedure call needs its own local state. A stack naturally allocates a new activation record on call and releases it on return.');
q(3, 'What does an activation record usually contain?',
  ['Parameters, return address, saved state, and local data', 'Only the source tokens', 'The entire executable file', 'Only global variables'], 'Parameters, return address, saved state, and local data',
  'An activation record holds information needed for one invocation, with exact fields depending on calling convention and optimization.');
q(3, 'Why are activation records for recursive invocations separate?',
  ['Each invocation needs distinct locals and return information', 'Recursion shares one set of locals by definition', 'The parser creates one frame per grammar rule', 'The heap cannot store variables'], 'Each invocation needs distinct locals and return information',
  'Recursive calls overlap in lifetime. Separate frames preserve each call’s parameters, local values, and return location until that call completes.');
q(3, 'What does a control link (dynamic link) in an activation record point to?',
  ['The caller’s activation record', 'The lexically enclosing function’s record in all cases', 'The first token of the function', 'The next instruction in the callee'], 'The caller’s activation record',
  'The dynamic link records the activation record of the procedure that made the call. It supports restoring the caller’s frame on return.');
q(3, 'What does a static link (access link) point toward in a statically scoped language?',
  ['The activation record of the lexically enclosing scope', 'The most recent caller regardless of lexical nesting', 'The end of the heap', 'The return address'], 'The activation record of the lexically enclosing scope',
  'A static link follows lexical nesting rather than call history, enabling access to nonlocal variables declared in enclosing procedures.');
q(3, 'A nested function is called by a function that is not its lexical parent. Which link helps access its enclosing variables under static scoping?',
  ['Static link', 'Dynamic link only', 'Return address', 'Stack limit'], 'Static link',
  'The static link is established to the record corresponding to the callee’s lexical parent, independent of which procedure happened to call it.');
q(3, 'What is the return address in a procedure activation record?',
  ['The instruction location to resume after the call returns', 'The address of the function’s first parameter', 'The static scope depth', 'The heap’s initial address'], 'The instruction location to resume after the call returns',
  'A call saves the continuation point so control can resume in the caller after the callee completes.');
q(3, 'Which variables are commonly stored in static storage rather than a per-call stack frame?',
  ['Global variables with program-wide lifetime', 'Every recursive local variable', 'Temporary parser lookahead tokens', 'All dynamically allocated objects'], 'Global variables with program-wide lifetime',
  'Globals and statically allocated objects have lifetimes spanning much or all of program execution and do not need a separate instance per call.');
q(3, 'What is a typical use of the heap?',
  ['Objects whose lifetimes or sizes are not tied to a single procedure call', 'Return addresses only', 'The parser’s FIRST sets', 'Only fixed-size globals'], 'Objects whose lifetimes or sizes are not tied to a single procedure call',
  'Dynamic allocation supports data that can outlive the creating call or whose size is determined at runtime. Heap management reclaims such storage.');
q(3, 'What is the main property of stack allocation?',
  ['Allocation and deallocation follow last-in, first-out call lifetimes', 'Objects can be freed in arbitrary order automatically', 'It supports only global variables', 'It requires garbage collection'], 'Allocation and deallocation follow last-in, first-out call lifetimes',
  'Procedure calls nest, so the most recent activation typically returns first. A stack pointer can allocate and reclaim frames efficiently.');
q(3, 'A local variable whose address escapes its procedure may need special treatment because what assumption fails?',
  ['Its lifetime is not necessarily limited to the activation record', 'It has no type', 'It cannot be referenced by name', 'It is always constant'], 'Its lifetime is not necessarily limited to the activation record',
  'If another object retains a pointer to a local after the procedure returns, placing it only in a reclaimed stack frame would leave a dangling reference.');
q(3, 'Under call-by-value, what does a function receive for a scalar actual argument?',
  ['A copy of the argument value', 'The caller variable’s storage address necessarily', 'The entire caller activation record', 'A reference to the source token'], 'A copy of the argument value',
  'The callee’s parameter is initialized from the actual value. Assigning to the parameter does not normally change the caller’s variable.');
q(3, 'Under call-by-reference, what does a parameter typically denote?',
  ['An alias for the caller’s argument location', 'A copied value independent of the caller', 'A return address', 'A global constant'], 'An alias for the caller’s argument location',
  'The callee accesses the same storage location supplied by the caller. Assignments through the parameter can therefore update the actual argument.');
q(3, 'What is the effect of call-by-value-result (copy-in/copy-out)?',
  ['Copy the actual value in at call and copy the final parameter value back at return', 'Pass only an address with no copy', 'Pass a function’s code address', 'Copy the value only when the function is entered and never back'], 'Copy the actual value in at call and copy the final parameter value back at return',
  'The parameter behaves locally during execution, then its final value is assigned back to the actual argument upon return.');
q(3, 'What is a consequence of call-by-name in Algol-like semantics?',
  ['The actual expression is conceptually reevaluated when the formal parameter is used', 'The actual value is copied exactly once', 'The caller’s storage address is always passed', 'The expression is evaluated after return'], 'The actual expression is conceptually reevaluated when the formal parameter is used',
  'Call-by-name behaves like textual substitution with delayed evaluation, often implemented using thunks. Repeated parameter use may reevaluate the actual expression.');
q(3, 'A compiler uses a frame pointer. What is its typical role?',
  ['Provide a stable base for accessing parameters and locals in the current frame', 'Point to the next lexical token', 'Identify the top of the heap only', 'Replace all return addresses'], 'Provide a stable base for accessing parameters and locals in the current frame',
  'The stack pointer can move during temporary pushes, while a frame pointer offers fixed offsets for locals and parameters during a procedure activation.');
q(3, 'Why may a stack pointer differ from a frame pointer during a procedure?',
  ['Temporary pushes and variable-sized allocations can move the stack top while the frame base stays fixed', 'They always point to different processes', 'The frame pointer stores source code', 'The stack pointer points to global storage'], 'Temporary pushes and variable-sized allocations can move the stack top while the frame base stays fixed',
  'The frame pointer anchors a frame; the stack pointer tracks current stack extent. Their relative positions can change as temporaries or dynamic objects are pushed.');
q(3, 'What does a calling convention specify?',
  ['How arguments, return values, registers, and saved state are passed between caller and callee', 'How FIRST sets are computed', 'How identifiers are tokenized', 'How comments are nested'], 'How arguments, return values, registers, and saved state are passed between caller and callee',
  'Caller and callee must agree on parameter locations, return-value mechanism, register preservation, stack cleanup, and related interface details.');
q(3, 'Which component usually saves a return address during a call?',
  ['The call mechanism or caller’s activation record', 'The lexer buffer sentinel', 'The data-flow GEN set', 'The grammar start symbol'], 'The call mechanism or caller’s activation record',
  'The call instruction or calling sequence records where execution should continue after the callee returns, often in a stack slot or link register.');
q(3, 'What does a heap allocator need to track?',
  ['Available and allocated dynamic memory blocks', 'Only the call stack depth', 'The grammar’s nullable symbols', 'The current parse table state'], 'Available and allocated dynamic memory blocks',
  'Dynamic allocation must locate free space, record allocation metadata, and later reclaim blocks through explicit deallocation or garbage collection.');
q(3, 'What is fragmentation in dynamic memory management?',
  ['Free memory split into pieces that may not satisfy a large allocation request', 'A parse tree with repeated nodes', 'The separation of tokens by whitespace', 'An activation record’s return address'], 'Free memory split into pieces that may not satisfy a large allocation request',
  'External fragmentation leaves enough total free memory but not in one contiguous region; internal fragmentation is unused space within allocated blocks.');
q(3, 'For a local array with compile-time fixed size, where can its storage commonly be allocated?',
  ['In the activation record of the procedure', 'Only in the global data area', 'Only in the parser stack', 'In the lexer’s input buffer'], 'In the activation record of the procedure',
  'A fixed-size local has a known frame offset and lifetime bounded by the activation, making stack-frame allocation suitable.');
q(3, 'A variable-length local array whose size is known only at runtime is often allocated where?',
  ['In a variable-sized region of the current stack frame or on the heap', 'In the finite automaton state table', 'At a fixed compile-time offset only', 'In the source token stream'], 'In a variable-sized region of the current stack frame or on the heap',
  'Runtime size prevents a fixed offset layout without extra mechanisms. Implementations may adjust the frame dynamically or allocate the object on the heap.');
q(3, 'What is the lifetime of an automatic local variable in a typical stack-based implementation?',
  ['The duration of its activation, subject to language escape rules', 'The whole process lifetime', 'Until the next lexical token', 'Until the compiler exits'], 'The duration of its activation, subject to language escape rules',
  'Automatic locals are allocated on entry and reclaimed on return. Language features such as closures or escaping addresses can require promotion or another representation.');
q(3, 'A function f calls g, and g returns to f. Which frame is on top of the stack immediately before g returns?',
  ['g’s activation record', 'f’s activation record', 'main’s frame always', 'The global data segment'], 'g’s activation record',
  'The most recent call is g, so its record is the active top frame. Returning removes it and restores the caller’s frame.');
q(3, 'Why does recursion require reentrant procedure code?',
  ['Multiple active invocations must execute without overwriting shared per-call state', 'The source must contain no local variables', 'Each recursion level needs a new copy of machine code', 'The heap is disabled'], 'Multiple active invocations must execute without overwriting shared per-call state',
  'The code can be shared if invocation-specific parameters, locals, and return state reside in separate activation records rather than fixed global locations.');
q(3, 'In a statically scoped nested procedure, how is a variable at lexical depth d commonly located?',
  ['Follow a known number of static links, then use its frame offset', 'Follow dynamic links until the same name appears', 'Scan the input token stream', 'Search the heap linearly'], 'Follow a known number of static links, then use its frame offset',
  'The compiler knows lexical nesting depth and assigns offsets. Runtime follows static links to the correct enclosing activation record and indexes the variable.');
q(3, 'What is the difference between a static link and a return address?',
  ['Static link locates lexical environment; return address locates continuation code', 'They both point to the caller’s first parameter', 'A return address identifies lexical parent', 'Static link is used only by the lexer'], 'Static link locates lexical environment; return address locates continuation code',
  'These fields serve different purposes: the static link supports nonlocal variable access under lexical scope, while the return address resumes execution after a call.');
q(3, 'Why can a dynamic link be insufficient for accessing a lexically enclosing variable?',
  ['The caller need not be the lexical parent under static scoping', 'Dynamic links point to the heap', 'The dynamic link stores types only', 'There is no call stack'], 'The caller need not be the lexical parent under static scoping',
  'The call chain reflects runtime callers, not lexical nesting. A nested function may be called from another scope, so static links or displays are needed.');
q(3, 'What is a display in runtime environment implementation?',
  ['An array of pointers to active frames at each lexical nesting level', 'A list of tokens to print', 'A heap free list', 'A parse-table row'], 'An array of pointers to active frames at each lexical nesting level',
  'A display provides direct access to the currently active frame for each lexical depth, reducing repeated static-link traversals for nonlocal references.');
q(3, 'What is a common advantage of passing arguments in registers?',
  ['Avoid some memory traffic and stack accesses for a limited number of arguments', 'It supports an unlimited number of registers', 'It eliminates the need for a calling convention', 'It stores all locals globally'], 'Avoid some memory traffic and stack accesses for a limited number of arguments',
  'Registers provide fast argument transfer, but the convention must specify which registers are used and what happens when arguments exceed available registers.');
q(3, 'What must a caller preserve across a call under a caller-save convention?',
  ['Any caller-owned register values it needs after the call', 'Every callee local variable', 'The callee’s return value before it exists', 'All global variables'], 'Any caller-owned register values it needs after the call',
  'Caller-save registers may be overwritten by the callee. The caller saves live values before calling and restores them afterward if they are needed.');
q(3, 'Under a callee-save convention, who preserves designated registers?',
  ['The callee saves and restores them if it uses them', 'The caller always saves every register', 'The lexer saves them', 'The operating system only'], 'The callee saves and restores them if it uses them',
  'Callee-save registers must retain their incoming values across the call. A callee that modifies one saves its old value and restores it before returning.');
q(3, 'What is the purpose of a function’s prologue?',
  ['Establish its activation record and save required state', 'Tokenize its body', 'Compute FOLLOW sets', 'Return the result before execution'], 'Establish its activation record and save required state',
  'The prologue adjusts the stack, saves registers or frame state, and establishes a frame pointer or other access convention.');
q(3, 'What is the purpose of an epilogue?',
  ['Restore saved state and release the current frame before returning', 'Allocate all global variables', 'Build an AST', 'Resolve overloaded operators'], 'Restore saved state and release the current frame before returning',
  'The epilogue undoes the frame setup, restores registers and caller context as required, and transfers control to the saved return address.');
q(3, 'If a function returns a large structure, what is a common calling-convention strategy?',
  ['Caller provides a hidden result address for the callee to fill', 'Return every byte in one register', 'Store the result in the parser stack', 'Return only its type name'], 'Caller provides a hidden result address for the callee to fill',
  'Large aggregate results may not fit in registers. A hidden pointer to caller-allocated storage lets the callee write the result there.');
q(3, 'What is a closure in a language with nested functions?',
  ['A function value paired with its needed lexical environment', 'A function’s return address only', 'A closed file descriptor', 'A DFA that recognizes calls'], 'A function value paired with its needed lexical environment',
  'A closure packages code with captured bindings so a nested function can access variables from its defining scope even when that scope has returned.');
q(3, 'Why may captured local variables need heap allocation?',
  ['Their lifetime can extend beyond the declaring activation', 'They are always global by syntax', 'Static links cannot represent variables', 'They cannot have types'], 'Their lifetime can extend beyond the declaring activation',
  'If a closure outlives its creator, captured values cannot remain only in a reclaimed stack frame. Heap environments can preserve them.');
q(3, 'What does garbage collection reclaim?',
  ['Heap objects no longer reachable by the program', 'Every returned activation record only', 'All static variables at each call', 'Compiler symbol tables during parsing'], 'Heap objects no longer reachable by the program',
  'Tracing collectors identify objects reachable from roots and reclaim unreachable heap storage. Stack frames are usually reclaimed directly on return.');
q(3, 'What is a dangling pointer?',
  ['A pointer referring to storage whose lifetime has ended or been deallocated', 'A pointer to a live heap object', 'A static link to an enclosing frame', 'A return address'], 'A pointer referring to storage whose lifetime has ended or been deallocated',
  'Using a dangling pointer accesses invalid storage, often caused by returning an address to a stack local or freeing an object while references remain.');
q(3, 'Why is passing an array by reference often more efficient than copying it by value?',
  ['It avoids copying all array elements', 'It forces the array onto the parser stack', 'It guarantees immutability', 'It removes bounds checks'], 'It avoids copying all array elements',
  'Passing an address or descriptor is usually constant-size, while copying an n-element array requires work proportional to its size. Semantics still determine whether mutation is visible.');
q(3, 'What information may an array descriptor (dope vector) contain?',
  ['Base address, bounds, and element-size or stride information', 'Only the array’s variable name', 'The parser state and lookahead', 'The caller’s return address'], 'Base address, bounds, and element-size or stride information',
  'A descriptor supports runtime indexing for arrays whose bounds or layout may be dynamic. Its fields allow address calculation and optional bounds checking.');
q(3, 'For a one-dimensional array with lower bound L, element width w, and base address B, what is the address of A[i] in row-major contiguous layout?',
  ['B+(i−L)w', 'B+iw+L', 'B+(L−i)w', 'B+w/L'], 'B+(i−L)w',
  'The zero-based displacement from the declared lower bound is i−L elements. Multiplying by element width gives byte offset from base B.');
q(3, 'For a two-dimensional row-major array A with n columns, element width w, and zero-based indices i,j, what is the offset from the base?',
  ['(i·n+j)w', '(j·n+i)w', '(i+j)nw', '(i·j+n)w'], '(i·n+j)w',
  'Row-major order stores each complete row contiguously. Row i contributes i·n elements before column j, so the linear index is i·n+j.');
q(3, 'What does static allocation mean in a runtime environment?',
  ['Storage locations are fixed before execution and remain for a predetermined lifetime', 'Storage is allocated only when a recursive call occurs', 'Every object is garbage collected', 'Memory is allocated by the parser'], 'Storage locations are fixed before execution and remain for a predetermined lifetime',
  'Static allocation assigns fixed addresses at compile or load time. It is suitable for globals and fixed-lifetime data but not arbitrary recursion with separate locals.');
q(3, 'Why is pure static allocation unsuitable for general recursive procedures with local variables?',
  ['Each active invocation would need distinct storage for its locals', 'Static addresses cannot store integers', 'Recursion uses no variables', 'The heap must be empty'], 'Each active invocation would need distinct storage for its locals',
  'A single fixed location for each local would be overwritten by recursive calls. Stack frames provide a fresh instance per active invocation.');
q(3, 'What is the main advantage of stack allocation for procedure calls?',
  ['It matches nested lifetimes and supports recursion efficiently', 'It allows arbitrary deallocation order', 'It never overflows', 'It requires no return address'], 'It matches nested lifetimes and supports recursion efficiently',
  'Call and return lifetimes are usually nested, exactly matching LIFO allocation. Frame creation and reclamation can be performed by adjusting a stack pointer.');
q(3, 'A procedure allocates a local object and returns its address. Under ordinary stack allocation, what is the risk?',
  ['The returned pointer may refer to a frame that has been reclaimed', 'The object becomes a global automatically', 'The address is always copied to the heap', 'The return address changes type'], 'The returned pointer may refer to a frame that has been reclaimed',
  'After return, the activation record can be reused. A pointer into that storage becomes dangling unless the object is moved or allocated with a longer lifetime.');
q(3, 'What is a reentrant procedure implementation?',
  ['One that can have multiple active invocations without corrupting per-call state', 'One that cannot call itself', 'One that uses only global variables', 'One that returns without a frame'], 'One that can have multiple active invocations without corrupting per-call state',
  'Reentrancy is achieved by keeping mutable invocation data in separate frames or otherwise isolating state, while code can be shared.');
q(3, 'In a stack frame, why are local variables often assigned fixed offsets from a frame pointer?',
  ['The compiler can generate direct address calculations independent of temporary stack movement', 'The variables become global', 'Offsets encode token priorities', 'It eliminates type checking'], 'The compiler can generate direct address calculations independent of temporary stack movement',
  'Known offsets enable efficient load/store instructions. A stable frame base keeps access valid even when the stack pointer changes for temporaries.');
q(3, 'Which component of an activation record points to the saved caller frame for returning through nested calls?',
  ['Dynamic link', 'Static link', 'Array bound', 'Heap descriptor'], 'Dynamic link',
  'The dynamic link records the caller’s frame and supports restoring the previous activation. The static link instead follows lexical scope.');
q(3, 'A language uses dynamic scoping. Which environment determines the binding of a variable reference?',
  ['The active call chain at the point of reference', 'The lexical nesting in source code only', 'The order of grammar productions', 'The symbol’s token length'], 'The active call chain at the point of reference',
  'Dynamic scope searches runtime callers for the most recent binding. This can make results depend on the execution path and calling sequence.');
q(3, 'Under static scoping, can the same nonlocal identifier resolve to different declarations in different calls of the same function?',
  ['Not solely because the caller differs; lexical structure determines it', 'Yes, always by dynamic caller', 'Only if the identifier is a keyword', 'No variable can be nonlocal'], 'Not solely because the caller differs; lexical structure determines it',
  'Static scope fixes the binding based on source nesting. Different dynamic callers do not change which lexical declaration the reference denotes.');
q(3, 'What is the primary purpose of a stack overflow check?',
  ['Detect that activation-record growth exceeds available stack space', 'Check grammar ambiguity', 'Prevent heap fragmentation', 'Validate function argument types'], 'Detect that activation-record growth exceeds available stack space',
  'Deep recursion or large local allocations can exhaust stack capacity. A limit check can detect this before corrupting adjacent memory.');
q(3, 'Which allocation strategy best supports objects that must survive after their creating function returns?',
  ['Heap allocation or another extended-lifetime region', 'Ordinary automatic stack allocation only', 'A temporary register', 'The parser’s lookahead buffer'], 'Heap allocation or another extended-lifetime region',
  'The object’s lifetime exceeds its creator’s activation, so storage must not be reclaimed with that frame. Heap or region allocation can provide a suitable lifetime.');
q(3, 'In call-by-reference, what happens if the callee assigns to its formal parameter?',
  ['The caller’s actual storage can be modified', 'Only a private copy changes', 'The caller’s return address changes', 'The assignment is ignored'], 'The caller’s actual storage can be modified',
  'The formal parameter aliases the actual location. A store through the formal therefore updates the caller-visible object.');
q(3, 'For call-by-value, if a callee assigns a new value to its scalar formal, what happens to the caller’s variable?',
  ['It remains unchanged by that assignment', 'It always receives the final formal value', 'It becomes a reference', 'It is deallocated'], 'It remains unchanged by that assignment',
  'The formal is a local copy. Updating it does not affect the original scalar actual unless the language has additional aliasing semantics.');
q(3, 'What problem can copy-out parameters face when two formals alias the same actual variable?',
  ['The final value may depend on the order in which copy-outs occur', 'The call cannot return', 'The variable becomes a keyword', 'The compiler cannot build an activation record'], 'The final value may depend on the order in which copy-outs occur',
  'If both copy-out formals correspond to one location, sequential copy-back can overwrite a value. The language must specify aliasing and copy-out order semantics.');
q(3, 'A procedure call passes a large array by value. What cost may result?',
  ['Time and space proportional to copying the array contents', 'No cost beyond a register move', 'A change in lexical scope', 'A reduction in stack depth'], 'Time and space proportional to copying the array contents',
  'Copying n elements requires O(n) data movement and temporary storage. Passing a descriptor or reference can avoid that cost but changes aliasing semantics.');
q(3, 'What is a thunk in implementations of call-by-name?',
  ['A delayed computation packaged with its environment', 'A fixed-size stack frame', 'A parser reduction', 'A pointer to the end of the heap'], 'A delayed computation packaged with its environment',
  'A thunk stores code or a closure plus the needed environment so the actual expression can be evaluated whenever the formal is referenced.');
q(3, 'Why does a call-by-name parameter sometimes produce different values on repeated uses?',
  ['Its actual expression may be reevaluated each time in a changing environment', 'It is copied back once', 'Its type changes each use', 'The parser re-tokenizes it'], 'Its actual expression may be reevaluated each time in a changing environment',
  'Unlike call-by-value, call-by-name delays evaluation and can reevaluate after program state changes, so repeated references need not return the same value.');
q(3, 'What is the purpose of a saved-register area in a frame?',
  ['Preserve register values required by the calling convention across calls', 'Store all source tokens', 'Record FIRST and FOLLOW sets', 'Keep every heap object'], 'Preserve register values required by the calling convention across calls',
  'Registers designated as callee-save or otherwise needed across a call are saved so their values can be restored before control returns.');
q(3, 'Why might a compiler omit a frame pointer in an optimized function?',
  ['It can use the register for another purpose when stack accesses remain manageable', 'Frame pointers are illegal', 'The function has no instructions', 'It changes the source language’s scope'], 'It can use the register for another purpose when stack accesses remain manageable',
  'Frame-pointer omission frees a register. The compiler can address locals relative to the stack pointer or use other metadata, though debugging and variable-sized frames may be affected.');
q(3, 'Which storage is usually shared by all calls of a function?',
  ['The function’s executable code', 'Its automatic local variables', 'Its return address', 'Its per-call parameter copies'], 'The function’s executable code',
  'Machine instructions are normally shared, while invocation-specific state resides in separate activation records.');
q(3, 'How is a recursive call’s return address different from its caller’s return address?',
  ['Each activation records its own continuation point', 'They are always identical', 'Only the deepest call has a return address', 'Return addresses are stored in the heap only'], 'Each activation records its own continuation point',
  'Each call may occur at a different call site and has a distinct continuation. Separate frame records preserve these return locations through recursion.');
q(3, 'A nonlocal variable is one declared in an enclosing procedure rather than the current one. Which mechanism can access it?',
  ['Static chain or display', 'Token buffer sentinel', 'DFA accepting tag', 'Liveness GEN set'], 'Static chain or display',
  'Static links or a display locate lexically enclosing activation records where nonlocal variables are stored.');
q(3, 'What is the main difference between a static chain and a display?',
  ['A chain follows links one level at a time; a display indexes a frame by lexical depth', 'A chain stores code; a display stores tokens', 'A display is used only for dynamic scoping', 'They are identical data structures'], 'A chain follows links one level at a time; a display indexes a frame by lexical depth',
  'Static-chain access may require multiple pointer traversals; a display maintains direct pointers by nesting level, with update overhead on calls and returns.');
q(3, 'What is a stack discipline violation?',
  ['Returning from a procedure while a newer activation remains active', 'Allocating a local variable on entry', 'Saving a return address', 'Passing an argument in a register'], 'Returning from a procedure while a newer activation remains active',
  'Ordinary call nesting returns in last-in, first-out order. Nonlocal exits or coroutines may require special mechanisms because they do not follow simple stack order.');
q(3, 'Why might a language runtime use a heap rather than stack for coroutine state?',
  ['Suspended coroutines can outlive and resume independently of normal call-return nesting', 'Coroutines cannot have local variables', 'The stack is always read-only', 'Heap objects have fixed addresses at compile time'], 'Suspended coroutines can outlive and resume independently of normal call-return nesting',
  'Coroutine activations may be suspended while other computations continue, so their state cannot always be reclaimed in strict LIFO order. Heap-allocated frames support this lifetime.');
q(3, 'What is the purpose of a guard or canary in a stack frame?',
  ['Detect some stack corruption such as overwriting past a local buffer', 'Resolve nonlocal names', 'Choose an overloaded function', 'Compute the return type'], 'Detect some stack corruption such as overwriting past a local buffer',
  'A canary value placed near sensitive frame data can be checked before return. If overwritten, the runtime detects likely buffer overrun corruption.');
q(3, 'If a local variable is not live across any call and fits in a register, where might an optimizing compiler place it?',
  ['A machine register instead of a memory slot in the activation record', 'The lexer’s token list', 'The code segment as writable data', 'The parser’s FOLLOW table'], 'A machine register instead of a memory slot in the activation record',
  'Register allocation can keep frequently used locals in registers, avoiding frame loads and stores, provided calling convention and liveness constraints are respected.');
q(3, 'What is an activation record’s saved frame pointer used for?',
  ['Restore the caller’s frame base when the current procedure returns', 'Find the next token', 'Store the callee’s source code', 'Compute array bounds'], 'Restore the caller’s frame base when the current procedure returns',
  'The current procedure saves the caller’s frame pointer in its record, then restores it in the epilogue to reestablish the caller’s frame access base.');
q(3, 'Why can stack allocation be faster than general heap allocation?',
  ['It often requires only a pointer adjustment rather than searching for a suitable free block', 'It never requires memory', 'It avoids all initialization', 'It can allocate objects in arbitrary lifetime order'], 'It often requires only a pointer adjustment rather than searching for a suitable free block',
  'A stack allocator advances or retreats a pointer in constant time for nested lifetimes, while a general heap allocator may manage free lists, metadata, and fragmentation.');
q(3, 'What is internal fragmentation?',
  ['Unused space inside an allocated block due to size rounding or allocation granularity', 'Free space split between separate blocks', 'A missing return address', 'A cyclic attribute dependency'], 'Unused space inside an allocated block due to size rounding or allocation granularity',
  'The allocator may provide more space than requested because of alignment or size classes. The excess within the allocated block is internal fragmentation.');
q(3, 'What is external fragmentation?',
  ['Free memory exists in separated holes that may not fit a contiguous request', 'Unused bytes within an allocated block', 'A corrupted activation record', 'A function with no caller'], 'Free memory exists in separated holes that may not fit a contiguous request',
  'The total free space may be sufficient but split across nonadjacent regions, preventing a large contiguous allocation.');
q(3, 'Which object is most suitable for static allocation?',
  ['A global constant with a lifetime spanning the whole program', 'A recursively invoked local counter', 'A closure capturing a returned local', 'A variable-sized temporary per call'], 'A global constant with a lifetime spanning the whole program',
  'A global constant has a known, program-long lifetime and can be assigned a fixed data-segment location before execution.');
q(3, 'What does stack unwinding do after an exception propagates out of a function?',
  ['Remove activation records until a matching handler is found, running cleanup actions', 'Delete all static data', 'Re-tokenize the source', 'Reverse the call graph'], 'Remove activation records until a matching handler is found, running cleanup actions',
  'Exception propagation abandons nested calls. Runtime unwinding restores frames in reverse call order and performs required destructors or cleanup before entering a handler.');
q(3, 'Why may exception handling require metadata beyond ordinary return addresses?',
  ['The runtime needs to locate handlers and cleanup actions for each program region', 'The lexer needs nested comments', 'The parser needs more lookahead', 'The heap must store all tokens'], 'The runtime needs to locate handlers and cleanup actions for each program region',
  'Unwinding must identify which handler covers the current instruction and which cleanup operations to execute as frames are removed.');
q(3, 'What can happen if a function returns a pointer to a local stack array?',
  ['The pointer becomes invalid after the activation returns', 'The array is automatically promoted in every language', 'The array becomes a global', 'The pointer is converted to a return address'], 'The pointer becomes invalid after the activation returns',
  'The stack storage is reclaimed when the function returns. A language or compiler extension may promote it, but ordinary stack semantics make the pointer dangling.');
q(3, 'What is a runtime environment responsible for?',
  ['Managing storage and mapping program names and calls to runtime locations', 'Recognizing token regular expressions only', 'Generating FIRST sets', 'Proving grammar unambiguity'], 'Managing storage and mapping program names and calls to runtime locations',
  'Runtime organization supplies activation records, storage allocation, parameter access, return behavior, and related mechanisms during execution.');
q(3, 'For a nested procedure call, when is its static link established?',
  ['At call setup to reference the activation of its lexical parent', 'At lexical analysis time as a token', 'After the procedure returns', 'Only during garbage collection'], 'At call setup to reference the activation of its lexical parent',
  'The calling sequence determines the appropriate lexically enclosing frame and places its address in the callee’s static-link field.');
q(3, 'Which variable is most likely to require heap allocation in a closure-based language?',
  ['A captured local used after its defining function returns', 'A loop index used only during one call', 'A global immutable constant', 'A compile-time literal'], 'A captured local used after its defining function returns',
  'The captured binding must outlive the stack frame that originally contained it. Heap environment storage can maintain its value while the closure remains reachable.');
q(3, 'What is the difference between a caller and a callee?',
  ['The caller initiates a procedure call; the callee is the invoked procedure', 'Caller is always the lexical parent', 'Callee always stores globals', 'They refer to the same activation record'], 'The caller initiates a procedure call; the callee is the invoked procedure',
  'Calling conventions divide responsibilities between the invoking procedure and the invoked one, such as who saves registers or cleans stack arguments.');
q(3, 'Why should a caller and callee agree on argument layout?',
  ['They must access the same values at the same locations or registers', 'It determines lexical token priority', 'It makes the grammar LL(1)', 'It removes the need for a return value'], 'They must access the same values at the same locations or registers',
  'The caller places arguments according to a convention; the callee reads them using that convention. A mismatch leads to incorrect values and corrupted execution.');
q(3, 'A function has no local variables and makes no calls. Does its execution necessarily require an activation record?',
  ['Not necessarily; optimization or a leaf-call convention may omit a full frame', 'Yes, every function uses every frame field', 'No function can return', 'It must allocate heap memory'], 'Not necessarily; optimization or a leaf-call convention may omit a full frame',
  'A compiler can omit unused frame fields or even a frame pointer when no local storage or saved state is needed, while still preserving required call semantics.');
q(3, 'What is a leaf procedure?',
  ['A procedure that makes no procedure calls', 'A procedure with no return statement', 'A function with one local variable', 'A grammar production with no children'], 'A procedure that makes no procedure calls',
  'A leaf routine does not call other procedures. Calling conventions may exploit this to avoid saving some state or allocating a full frame.');
q(3, 'Why is a return value often placed in a designated register?',
  ['It provides a standard, efficient location for the caller to retrieve the result', 'It stores all parameters', 'It determines the lexical scope', 'It marks the end of a token'], 'It provides a standard, efficient location for the caller to retrieve the result',
  'A shared calling convention specifies where results appear, reducing memory traffic for common scalar returns. Larger values may use a hidden result pointer.');
q(3, 'How can a runtime support variable-sized stack allocations while retaining fixed local offsets?',
  ['Use a frame pointer as a stable base and adjust the stack pointer separately', 'Move all locals to the heap', 'Recompute every local’s type at each access', 'Use the lexer buffer'], 'Use a frame pointer as a stable base and adjust the stack pointer separately',
  'Fixed-offset locals are addressed from the frame pointer, while dynamic allocations change the stack pointer. This separates stable locals from variable stack extent.');
q(3, 'Which relationship between code and activation records is typical?',
  ['One shared code body can serve many simultaneous activation records', 'Each call requires a distinct copy of machine code', 'Activation records are grammar productions', 'Code is allocated from the stack on every call'], 'One shared code body can serve many simultaneous activation records',
  'Procedure instructions are generally reentrant and shared. Each call creates a separate record for invocation-specific state.');
q(3, 'What does a function’s activation count measure?',
  ['How many invocations are currently active', 'How many tokens it has', 'How many grammar productions it uses', 'Its number of return values'], 'How many invocations are currently active',
  'Recursive execution can have multiple active instances of one function. Each has a separate activation record until its return.');
q(3, 'Why may an implementation put a large local array on the heap even when its scope is one function call?',
  ['The array may be too large for the stack or dynamically sized', 'The heap is always faster', 'Stack frames cannot contain arrays', 'The array must outlive the program'], 'The array may be too large for the stack or dynamically sized',
  'Implementation limits or runtime-sized allocation can motivate heap storage. Scope and storage region are related but not identical concepts.');
q(3, 'What is the principal risk of using a single global location for a recursive function’s local variable?',
  ['Nested invocations overwrite one another’s values', 'The value cannot be read', 'The function becomes statically scoped', 'The variable becomes a parameter'], 'Nested invocations overwrite one another’s values',
  'A recursive call reuses the same global slot while the caller may still need its old value. Per-activation storage prevents this interference.');
q(3, 'Why might a stack frame include space for temporaries?',
  ['Intermediate computation values may need storage across instructions or calls', 'Temporaries determine lexical scope', 'The parser stores its grammar there', 'Every temporary must be global'], 'Intermediate computation values may need storage across instructions or calls',
  'Values not held in registers may be spilled to frame slots. Their liveness and call-crossing behavior determine whether storage is needed.');
q(3, 'What does an escape analysis help a compiler determine?',
  ['Whether an object or reference may outlive its allocating scope', 'Whether a token matches a regex', 'Whether an LR state is complete', 'Whether a grammar is ambiguous'], 'Whether an object or reference may outlive its allocating scope',
  'Escape analysis can justify stack allocation or scalar replacement when references do not escape, and heap allocation when lifetime extends beyond the scope.');
q(3, 'In a language with nested lexical scopes, what is shadowing?',
  ['An inner declaration hides an outer declaration with the same name within its scope', 'A token is hidden from the lexer', 'A return address is overwritten', 'A local variable becomes a constant'], 'An inner declaration hides an outer declaration with the same name within its scope',
  'Name resolution typically selects the nearest visible declaration. Leaving the inner scope restores visibility of the outer binding.');
q(3, 'What is the stack discipline for nested calls?',
  ['The most recently called active procedure returns first', 'The first call returns first', 'Calls return in alphabetical order', 'Return order is random'], 'The most recently called active procedure returns first',
  'Ordinary synchronous calls are properly nested: a callee must finish before its caller resumes, yielding last-in, first-out frame lifetimes.');
q(3, 'A tail call is optimized by reusing the caller’s frame when possible. What property makes this safe?',
  ['The caller has no work remaining after the callee returns', 'The caller is recursive only', 'The callee has no parameters', 'The return value must be void'], 'The caller has no work remaining after the callee returns',
  'In a tail position, the caller simply returns the callee’s result. Reusing or replacing the frame avoids growing the stack while preserving behavior.');
q(3, 'What is the benefit of tail-call optimization for tail recursion?',
  ['It can reduce stack use from proportional to recursion depth to constant space', 'It makes every call constant time', 'It eliminates argument passing', 'It changes static scope to dynamic scope'], 'It can reduce stack use from proportional to recursion depth to constant space',
  'A tail-recursive call can reuse the current activation rather than retaining a frame for a later return, preventing stack growth with recursion depth.');
q(3, 'How does a runtime identify an object’s dynamic type in a common object-oriented implementation?',
  ['A type descriptor or vtable pointer stored with the object', 'The source token’s line number', 'The activation record’s static link', 'The parser’s FOLLOW set'], 'A type descriptor or vtable pointer stored with the object',
  'Runtime type metadata can support virtual dispatch, type tests, and object layout. It is separate from lexical scope links and call return information.');
q(3, 'Which data is most likely stored in a function’s static data area rather than each activation?',
  ['A static local that persists across calls', 'A parameter copy', 'A return address', 'A recursion-depth-specific temporary'], 'A static local that persists across calls',
  'A static local has one persistent storage instance shared across invocations, unlike an automatic local allocated per activation.');
q(3, 'Why does call-by-reference create aliasing concerns for optimization?',
  ['Two names may refer to the same memory location, so a store through one affects the other', 'It makes all variables constant', 'It prevents procedure calls', 'It changes tokenization'], 'Two names may refer to the same memory location, so a store through one affects the other',
  'The compiler must account for possible aliases when reordering loads and stores; a write through one reference may change a value observed through another.');
q(3, 'What does a stack frame’s parameter area provide?',
  ['Locations or references through which the callee accesses actual arguments', 'A list of all grammar terminals', 'Memory for the entire heap', 'The DFA accepting states'], 'Locations or references through which the callee accesses actual arguments',
  'Depending on the calling convention, arguments may be placed in registers, stack slots, or a combination, with the callee using agreed offsets or registers.');
q(3, 'When may the caller allocate space for a return aggregate?',
  ['Before the call and pass its address as a hidden argument', 'After the function has returned', 'Only in the lexer', 'Never; aggregates cannot be returned'], 'Before the call and pass its address as a hidden argument',
  'The caller can reserve destination storage and pass a hidden result pointer; the callee writes the aggregate directly into that location.');
q(3, 'Why is a return address not generally the same as a static link?',
  ['One points to code continuation and the other to a lexical environment frame', 'Both contain the function’s type', 'Static links are used for return only', 'Return addresses identify variables'], 'One points to code continuation and the other to a lexical environment frame',
  'The return address resumes execution, whereas the static link supports nonlocal name access. They can point to unrelated memory locations.');
q(3, 'What is a memory leak?',
  ['Allocated heap storage becomes unreachable without being reclaimed', 'A local variable is copied by value', 'A stack frame has a static link', 'A grammar has an ε-production'], 'Allocated heap storage becomes unreachable without being reclaimed',
  'If a program loses all references to allocated memory without freeing it, the allocator cannot reuse that storage unless a garbage collector reclaims it.');
q(3, 'What is a use-after-free error?',
  ['Accessing an object after its heap storage has been deallocated', 'Reading a local variable during its lifetime', 'Calling a function twice', 'Using an inherited attribute'], 'Accessing an object after its heap storage has been deallocated',
  'After deallocation, the memory may be reused for another object. A stale pointer can then read or corrupt unrelated data.');
q(3, 'What is the relation between lexical scope and activation-record lifetime?',
  ['Lexical scope is determined by source nesting; lifetime is determined by execution and storage management', 'They are always identical', 'Scope depends on the heap allocator only', 'Lifetime is a token property'], 'Lexical scope is determined by source nesting; lifetime is determined by execution and storage management',
  'A name’s visibility region is static, while a particular storage instance exists during runtime. Closures can extend a captured variable’s lifetime beyond its lexical block’s active call.');
q(3, 'If a function has a variable number of arguments, what may the callee need in addition to argument values?',
  ['A count or format/descriptor indicating how many arguments are present', 'The parser’s LR state', 'The first token’s DFA state', 'A static link to every argument'], 'A count or format/descriptor indicating how many arguments are present',
  'The callee must know how to locate and interpret a variable-length argument list, often using a count, sentinel, or format string.');
q(3, 'What is a common reason to store a saved return register in the activation record?',
  ['A nested call may overwrite the register before the current procedure returns', 'It stores all global variables', 'It is the only way to pass a token', 'It records the lexical parent’s name'], 'A nested call may overwrite the register before the current procedure returns',
  'If the return continuation is kept in a link register and another call reuses it, the current procedure must save its return address before making that call.');
q(3, 'Which statement about a runtime stack and heap is correct?',
  ['Stack frames usually follow nested call lifetimes; heap objects can have less structured lifetimes', 'The heap always grows downward', 'The stack stores only global data', 'Heap allocation cannot be dynamic'], 'Stack frames usually follow nested call lifetimes; heap objects can have less structured lifetimes',
  'Stacks naturally model LIFO procedure activations. Heap allocation supports objects that may be created and reclaimed in orders not matching call nesting.');
q(3, 'How does a compiler support local variables declared in a block that reuses storage after the block ends?',
  ['Assign storage whose lifetime ends at block exit and reuse it later when safe', 'Store every local forever in the heap', 'Give each local a unique token kind', 'Use the parser stack at runtime'], 'Assign storage whose lifetime ends at block exit and reuse it later when safe',
  'Lifetime analysis can reuse stack slots for nonoverlapping locals, provided no pointer or closure keeps an earlier object live.');
q(3, 'What is the purpose of stack maps in managed runtimes?',
  ['Identify which stack locations contain live object references at safe points', 'Record parser reductions', 'List all lexical token rules', 'Determine operator precedence'], 'Identify which stack locations contain live object references at safe points',
  'Garbage collectors and debuggers need metadata describing pointer locations in frames. Stack maps support tracing live references accurately.');
q(3, 'Why does a garbage collector need roots?',
  ['Roots identify references from active stacks, registers, and globals that can reach live heap objects', 'Roots are grammar start symbols', 'Roots mark free blocks only', 'Roots hold return addresses exclusively'], 'Roots identify references from active stacks, registers, and globals that can reach live heap objects',
  'Tracing begins from roots and follows object references. Any reachable heap object must be preserved; unreachable objects can be reclaimed.');
q(3, 'What does escape analysis enable for an object proven not to escape its method?',
  ['Potential stack allocation or scalar replacement instead of heap allocation', 'Dynamic scoping', 'Elimination of lexical analysis', 'Guarantee of no exceptions'], 'Potential stack allocation or scalar replacement instead of heap allocation',
  'If no reference survives beyond the method, the compiler may safely keep the object in the frame or replace its fields with scalar values, reducing heap overhead.');
q(3, 'What is the purpose of a scope stack in a symbol-table implementation?',
  ['Support entering and leaving nested lexical scopes with correct name visibility', 'Store all runtime activation records', 'Calculate array row-major offsets', 'Track DFA states'], 'Support entering and leaving nested lexical scopes with correct name visibility',
  'Pushing a scope on block entry and popping it on exit naturally handles shadowing and prevents inner declarations from leaking outward.');
q(3, 'In an implementation with a static chain, what is the cost of accessing a variable k lexical levels outward?',
  ['Typically O(k) link traversals, then a fixed-offset access', 'Always O(1) regardless of k', 'O(number of source tokens)', 'Impossible'], 'Typically O(k) link traversals, then a fixed-offset access',
  'The runtime follows k static links to the target frame, then reads the variable at its compile-time offset. Displays can trade update cost for direct access.');
q(3, 'Which statement about a function’s local variable in a multithreaded program is correct?',
  ['Separate thread activations usually have separate stack instances', 'All threads share one stack frame for the function', 'Locals are necessarily global', 'A local cannot be recursive'], 'Separate thread activations usually have separate stack instances',
  'Each thread generally has its own stack, so calls in different threads have separate activation records and local variables, absent explicit shared storage.');
q(3, 'What is thread-local storage?',
  ['A distinct instance of a variable for each thread', 'A shared global variable protected by a lock', 'A parser stack per token', 'A heap block for each function call'], 'A distinct instance of a variable for each thread',
  'Thread-local variables have static-like lifetime but separate storage per thread, allowing each thread to maintain independent state.');
q(3, 'Why may a compiler save the callee’s old frame pointer in the new frame?',
  ['To restore the caller’s frame base on return', 'To locate the global symbol table', 'To point to the lexical parent always', 'To store the function result'], 'To restore the caller’s frame base on return',
  'The saved frame pointer is part of the caller state. Restoring it reinstates the previous procedure’s stable addressing base.');
q(3, 'What does a procedure’s activation record represent?',
  ['One active invocation of that procedure', 'The procedure’s grammar production', 'The function’s source file', 'All invocations combined'], 'One active invocation of that procedure',
  'A new activation record is created for each call that is active, including recursive invocations of the same source function.');
q(3, 'How can a runtime support nonlocal exits such as `longjmp` that skip normal returns?',
  ['Restore a saved execution context and unwind or invalidate intervening frames', 'Leave all frames active forever', 'Use FIRST sets', 'Convert every local to a token'], 'Restore a saved execution context and unwind or invalidate intervening frames',
  'A nonlocal transfer restores registers and stack position from a saved context. Intervening resources may need cleanup, and skipped frames cease to be active.');
q(3, 'Why can a closure environment use heap storage even when the function code is static?',
  ['The captured variable values are dynamic per environment instance', 'Function code must be copied for each call', 'Static code cannot be called', 'The heap stores only instructions'], 'The captured variable values are dynamic per environment instance',
  'The same function body can be shared, while multiple closure instances retain different captured values in separate heap environment records.');
q(3, 'What is a common representation for a closure?',
  ['Code pointer plus environment pointer', 'Return address plus parser state', 'Token kind plus lexeme only', 'Static link plus FOLLOW set'], 'Code pointer plus environment pointer',
  'Calling a closure requires both the function’s instructions and the environment containing its captured bindings.');
q(3, 'Which storage allocation is most suitable for a temporary that is used only between two instructions in one basic block?',
  ['A register, if one is available and the value remains live', 'Global storage always', 'Heap allocation', 'A separate activation record'], 'A register, if one is available and the value remains live',
  'Short-lived temporaries can often be assigned registers. If register pressure or calls interfere, they may be spilled to frame slots.');
q(3, 'Why does the stack grow on a normal nested procedure call?',
  ['A new activation record is pushed for the callee', 'The caller’s code is copied to the heap', 'The parser adds a production', 'The lexer consumes more input'], 'A new activation record is pushed for the callee',
  'The callee needs a place for arguments, locals, saved state, and return information. The runtime reserves a new frame, increasing stack usage.');
q(3, 'What happens to a callee’s ordinary automatic locals after it returns?',
  ['Their stack storage is reclaimed and may be reused', 'They become global variables', 'They remain addressable forever', 'They are copied to the parser table'], 'Their stack storage is reclaimed and may be reused',
  'The epilogue restores the stack pointer, making the frame region available for later calls. Any retained pointer to that region is invalid unless special lifetime handling applies.');

// Topic 5: three-address code, control flow, and address computations.
q(4, 'Translate `x = a + b * c` to three-address code while respecting multiplication precedence.',
  ['t1 = b * c; x = a + t1', 't1 = a + b; x = t1 * c', 'x = a + b * c as one instruction only', 't1 = a * b; x = t1 + c'], 't1 = b * c; x = a + t1',
  'Multiplication binds more tightly, so compute b*c first into a temporary, then add a and assign the result to x.');
q(4, 'How many three-address instructions are required to compute `x = (a+b)*(c-d)` using binary operations and temporaries?',
  ['3', '2', '4', '5'], '3',
  'Compute t1=a+b, t2=c-d, then x=t1*t2. Each binary operation uses at most two operands and one result.');
q(4, 'Which is a valid three-address instruction?',
  ['t = x + y', 't = x + y + z + w', 'x = y = z', 'if x then y + z'], 't = x + y',
  'A three-address instruction contains at most one operator on the right side, with a result destination. Longer expressions are decomposed into temporaries.');
q(4, 'In quadruple representation, what are the usual fields?',
  ['Operator, arg1, arg2, result', 'State, symbol, stack, input', 'Token, lexeme, line, column', 'GEN, KILL, IN, OUT'], 'Operator, arg1, arg2, result',
  'A quadruple stores an operation and up to two operands plus a result location. Unary operations may leave arg2 unused.');
q(4, 'What is an advantage of quadruples over triples?',
  ['Results have explicit names, so moving instructions does not invalidate references by position', 'Quadruples use no temporaries', 'Triples support more operators', 'Quadruples are source-level grammar rules'], 'Results have explicit names, so moving instructions does not invalidate references by position',
  'Quadruple result fields name temporaries explicitly. In triples, later instructions often refer to earlier instruction positions, making code movement more cumbersome.');
q(4, 'How does a triple identify the result of an earlier operation?',
  ['By the index or position of the triple that computed it', 'By a separate result variable in every triple', 'By the source line number only', 'By its operator precedence'], 'By the index or position of the triple that computed it',
  'A triple omits an explicit result name; a later operand refers to the index of the producing triple. This compactness makes reordering require care.');
q(4, 'What does an indirect triple add to a triple representation?',
  ['A separate list of pointers that can be reordered without moving the triples', 'A second operand to every instruction', 'A parse tree per instruction', 'A heap frame'], 'A separate list of pointers that can be reordered without moving the triples',
  'Indirect triples use an execution-order list of references to triple records. Reordering the pointer list avoids changing position-based references.');
q(4, 'Translate `a = b + c * d` into quadruples. What is the first operation?',
  ['(*, c, d, t1)', '(+, b, c, t1)', '(=, b, t1, a)', '(*, b, c, t1)'], '(*, c, d, t1)',
  'Multiplication has higher precedence, so the first quadruple computes c*d into t1 before the addition and assignment.');
q(4, 'In three-address code, how is unary minus on x commonly represented?',
  ['t = minus x', 't = x - x', 'x = 0', 'if x goto t'], 't = minus x',
  'A unary operation uses one operand. A distinct unary-minus opcode avoids conflating negation with binary subtraction.');
q(4, 'Which representation is most convenient for explicit control flow with labels?',
  ['Three-address jumps such as `if x < y goto L` and `goto L`', 'A single infix source expression only', 'A symbol table alone', 'A regular expression'], 'Three-address jumps such as `if x < y goto L` and `goto L`',
  'Labels and conditional/unconditional jumps make branch destinations explicit and are suitable for building a control-flow graph.');
q(4, 'What is the purpose of backpatching?',
  ['Fill in branch targets that are not known when a jump instruction is first emitted', 'Replace all variables with constants', 'Remove parse-table conflicts', 'Allocate heap objects'], 'Fill in branch targets that are not known when a jump instruction is first emitted',
  'Forward branch destinations may depend on code emitted later. Backpatching records their instruction positions and assigns labels once known.');
q(4, 'What does a `truelist` contain in backpatching-based Boolean translation?',
  ['Unresolved jumps taken when the expression is true', 'All true constants', 'Instruction addresses that must be deleted', 'Variables live on the true branch'], 'Unresolved jumps taken when the expression is true',
  'The list holds branch instruction indices whose target should be patched to the true continuation.');
q(4, 'What is the merge operation used for in backpatching?',
  ['Combine two lists of unresolved jump instructions', 'Merge two symbol tables by name', 'Combine two parse trees', 'Join two activation records'], 'Combine two lists of unresolved jump instructions',
  'When control-flow alternatives share a later destination, their pending branch lists are concatenated so they can be patched together.');
q(4, 'For a Boolean expression `B1 && B2`, which pending branches of B1 should be patched to the start of B2?',
  ['B1.truelist', 'B1.falselist', 'B2.truelist', 'B2.falselist'], 'B1.truelist',
  'Short-circuit conjunction evaluates B2 only when B1 is true. Therefore B1’s true branches target B2’s code; false branches exit the whole conjunction.');
q(4, 'For `B1 || B2`, which branches of B1 should lead to evaluating B2?',
  ['B1.falselist', 'B1.truelist', 'B2.truelist', 'B2.falselist'], 'B1.falselist',
  'Disjunction can skip B2 when B1 is true. Only B1’s false path needs to continue to B2.');
q(4, 'How many branch destinations are needed for a basic if-then statement without else?',
  ['A true target for the body and a false/continuation target after it', 'Only one target, always the body', 'Three stack links', 'No target because it is sequential'], 'A true target for the body and a false/continuation target after it',
  'The condition branches to the then-body when true and skips it when false. After the body, control continues to the statement’s successor.');
q(4, 'In an if-then-else translation, why is an unconditional jump often emitted after the then-part?',
  ['To skip over the else-part after executing the then-part', 'To repeat the condition forever', 'To return from the function', 'To re-enter lexical analysis'], 'To skip over the else-part after executing the then-part',
  'Without the jump, execution would fall through from then code into else code. The branch skips to the common continuation.');
q(4, 'Translate `if B then S1 else S2` conceptually. What does B’s false branch target?',
  ['The beginning of S2', 'The beginning of S1', 'The function entry unconditionally', 'The previous instruction'], 'The beginning of S2',
  'The condition selects S1 on true and S2 on false. Backpatching assigns those branch lists to the respective statement labels.');
q(4, 'For a `while B do S` loop, where does the normal completion of S branch?',
  ['Back to the beginning of B’s test', 'To the beginning of the program', 'To the else-branch', 'To the return address of the caller'], 'Back to the beginning of B’s test',
  'After the body completes, control reevaluates B. The condition’s false branch exits the loop.');
q(4, 'What is the value of `nextinstr` in backpatching algorithms?',
  ['The index of the next instruction to be emitted', 'The last token in the source', 'The number of nonterminals', 'The current heap address'], 'The index of the next instruction to be emitted',
  'The marker captures the instruction position before generating a substatement, allowing labels and pending jumps to refer to the correct code location.');
q(4, 'For a row-major array A with dimensions m×n and element width w, what is the byte offset of A[i][j] from its base using zero-based indices?',
  ['(i·n+j)w', '(j·m+i)w', '(i+j)mnw', 'i+j+w'], '(i·n+j)w',
  'Row-major order stores n elements per row. The linear element index is i*n+j, then multiplying by element width gives the byte offset.');
q(4, 'For a column-major array A with dimensions m×n and zero-based indices i,j, what is the element offset?',
  ['j·m+i', 'i·n+j', 'i·m+j', 'j·n+i'], 'j·m+i',
  'Column-major order stores m elements per column. The first j columns contribute j*m elements, followed by i within the current column.');
q(4, 'What additional information is needed for address calculation of an array with nonzero lower bounds?',
  ['The lower bounds or an adjusted base/offset', 'The grammar’s FOLLOW set', 'The parser’s shift history', 'The number of function calls'], 'The lower bounds or an adjusted base/offset',
  'The element displacement must subtract each dimension’s lower bound before applying strides. Bounds or equivalent offset metadata are required.');
q(4, 'A procedure call in three-address code may be represented by which sequence?',
  ['param arguments; call f, n; result assignment if nonvoid', 'Only a grammar production', 'A DFA transition followed by reduce', 'A single source token'], 'param arguments; call f, n; result assignment if nonvoid',
  'IR commonly emits parameter instructions followed by a call naming the function and argument count. A returned value may be assigned to a temporary.');
q(4, 'What is the purpose of a basic block in intermediate code?',
  ['A maximal sequence with one entry and one exit, with no internal control-flow branches', 'Any sequence of three tokens', 'A group of grammar productions', 'A heap allocation region'], 'A maximal sequence with one entry and one exit, with no internal control-flow branches',
  'Within a basic block, control flows sequentially from its first instruction to its last. Branches occur only at the end, which simplifies local analysis and optimization.');
q(4, 'Which instruction begins a basic block besides the first instruction of a procedure?',
  ['A target of a jump', 'Any arithmetic operation', 'Every variable use', 'A comment'], 'A target of a jump',
  'Leaders include the first instruction, every branch target, and the instruction immediately following a branch. A jump target begins a new block.');
q(4, 'Why is the instruction immediately after a conditional jump a leader?',
  ['Control may fall through to it when the condition is false', 'It is always unreachable', 'It is a procedure call', 'It defines a new variable'], 'Control may fall through to it when the condition is false',
  'A conditional branch has two possible successors: its target and the next sequential instruction. The fall-through instruction starts a separate basic block.');
q(4, 'What does an edge in a control-flow graph represent?',
  ['A possible transfer of control between basic blocks', 'A data type conversion', 'A token boundary', 'A symbol-table lookup'], 'A possible transfer of control between basic blocks',
  'CFG edges encode branch targets and fall-through paths, describing which blocks may execute after another block.');
q(4, 'For `x = y`, what is a simple three-address assignment form?',
  ['x = y', 'x + y = t', 'if x goto y', 'param x, y'], 'x = y',
  'A copy assignment transfers the value in y to x. It can be represented as a single three-address instruction with no operator.');
q(4, 'How is a conditional branch `if a < b goto L` represented in a quadruple?',
  ['(<, a, b, L)', '(goto, a, b, <)', '(=, a, b, L)', '(L, <, a, b)'], '(<, a, b, L)',
  'The relational operator is the operation, a and b are operands, and L is the branch target/result field in a common quadruple convention.');
q(4, 'Why is a Boolean expression sometimes translated directly into branches instead of a temporary Boolean value?',
  ['It supports short-circuit behavior and avoids unnecessary materialization', 'Boolean values cannot be represented', 'Branches are required for every arithmetic operation', 'It removes all control flow'], 'It supports short-circuit behavior and avoids unnecessary materialization',
  'When a Boolean controls a branch, direct true/false jumps can preserve short-circuit semantics and avoid storing a 0/1 value only to test it immediately.');
q(4, 'For `x < y`, which direct-branch translation is semantically appropriate?',
  ['if x < y goto Ltrue; goto Lfalse', 'x = y; goto Ltrue', 'param x; call y', 'Ltrue = x < y < Lfalse'], 'if x < y goto Ltrue; goto Lfalse',
  'The comparison selects one of two destinations. An implementation may use a conditional branch plus fall-through rather than two explicit jumps.');
q(4, 'What does an unconditional `goto L` do in intermediate code?',
  ['Transfers control directly to label L', 'Compares two operands', 'Returns a value to the caller', 'Allocates a temporary'], 'Transfers control directly to label L',
  'An unconditional jump has no condition; execution continues at the instruction associated with L.');
q(4, 'In backpatching, what does `backpatch(L, t)` do?',
  ['Set the target of every unresolved jump in list L to instruction t', 'Delete list L', 'Replace all variables with t', 'Compute the expression in L'], 'Set the target of every unresolved jump in list L to instruction t',
  'The procedure fills in a target that was left blank during earlier code emission, connecting branches to the now-known label.');
q(4, 'For `B1 || B2`, how are the true and false lists combined?',
  ['Truelist is merge(B1.truelist,B2.truelist); falselist is B2.falselist', 'Truelist is B2.truelist only; falselist is B1.falselist', 'Both lists are discarded', 'Truelist is B1.falselist'], 'Truelist is merge(B1.truelist,B2.truelist); falselist is B2.falselist',
  'Either a true B1 or true B2 makes the disjunction true, so their true branches merge. It is false only when B1 and then B2 are both false.');
q(4, 'For `B1 && B2`, how are the true and false lists combined?',
  ['Truelist is B2.truelist; falselist is merge(B1.falselist,B2.falselist)', 'Truelist is B1.truelist; falselist is B2.falselist', 'Both lists are B1.truelist', 'Truelist is merged from both operands'], 'Truelist is B2.truelist; falselist is merge(B1.falselist,B2.falselist)',
  'The conjunction is true only if B1 and B2 are true, so B2’s true outcomes are final. Either operand can make it false, so false lists merge.');
q(4, 'For `!B`, how should the pending branch lists be assigned?',
  ['Swap B.truelist and B.falselist', 'Merge both into truelist', 'Discard B.falselist', 'Invert every machine instruction'], 'Swap B.truelist and B.falselist',
  'Negation exchanges truth outcomes. Any branch that was true for B is false for !B and vice versa.');
q(4, 'How is a `for` loop commonly lowered to three-address control flow?',
  ['Initialization; test label and conditional exit; body; update; jump to test', 'Only a single assignment', 'A return followed by a label', 'A parser reduction sequence'], 'Initialization; test label and conditional exit; body; update; jump to test',
  'The loop’s control structure is represented by explicit labels and branches. The update runs after the body and before the next test.');
q(4, 'What target should a `continue` statement use inside a while loop?',
  ['The loop’s test or iteration-continuation point', 'The loop exit label', 'The function entry', 'The previous statement’s label'], 'The loop’s test or iteration-continuation point',
  'Continue skips the remainder of the current body and proceeds to the next iteration. For a while loop this means reevaluating the condition; for a for loop it may go to the update.');
q(4, 'What target should a `break` statement use inside a loop?',
  ['The loop exit label', 'The loop test label', 'The function’s first instruction', 'The current block entry'], 'The loop exit label',
  'Break terminates the nearest enclosing loop, so it branches to the instruction immediately following that loop.');
q(4, 'Why are temporary names in three-address code usually compiler-generated?',
  ['They provide distinct locations for intermediate results without colliding with source identifiers', 'They are required by the lexer', 'They encode parser states', 'They are always global variables'], 'They provide distinct locations for intermediate results without colliding with source identifiers',
  'Unique temporary names make data dependencies explicit and avoid accidental aliasing with user-declared names. Later register allocation can map them to physical locations.');
q(4, 'What is the distinction between a label and a temporary in IR?',
  ['A label names a control-flow location; a temporary names a data value', 'Both name only variables', 'A temporary marks a jump destination', 'A label stores arithmetic results'], 'A label names a control-flow location; a temporary names a data value',
  'Labels identify instruction positions for branches, while temporaries hold values computed by operations.');
q(4, 'Why is a control-flow graph built from basic blocks rather than individual source statements?',
  ['Blocks compress straight-line execution while preserving branch structure', 'Statements cannot be represented', 'CFGs require one node per token', 'It guarantees optimal code'], 'Blocks compress straight-line execution while preserving branch structure',
  'A block is a unit with a single entry and exit, making analyses and optimization more efficient while edges retain possible control transfers.');
q(4, 'A conditional branch is the final instruction in block B. Which successors may B have?',
  ['The branch target block and the fall-through block', 'Only the target block', 'Only the previous block', 'Every block in the procedure'], 'The branch target block and the fall-through block',
  'Unless the branch is structured as a branch-and-fallthrough instruction with an explicit target, both outcomes are possible successors.');
q(4, 'What does a `param t` instruction represent in a common three-address calling convention?',
  ['Pass temporary t as an argument to a subsequent call', 'Store t in the parser stack', 'Declare t as a nonterminal', 'Jump to label t'], 'Pass temporary t as an argument to a subsequent call',
  'Parameter instructions establish actual arguments for a call instruction. Exact representation depends on the IR and calling convention.');
q(4, 'How can a return statement with value v be represented in three-address code?',
  ['return v', 'goto v unconditionally', 'param return, v', 'v = call return'], 'return v',
  'A return instruction transfers control to the caller and supplies the computed value according to the calling convention.');
q(4, 'What is the purpose of an explicit `label` instruction in IR?',
  ['Mark a target position that branches can reference', 'Compute a Boolean value', 'Allocate a symbol-table entry', 'Reorder parameters'], 'Mark a target position that branches can reference',
  'Labels provide symbolic names for instruction locations, making control transfers independent of final numeric addresses.');
q(4, 'For array A[i] with base B and element width w, how can its address be computed in three-address code?',
  ['t1 = i*w; t2 = B+t1', 't1 = B+i; t2 = t1/w', 't1 = i+B*w; t2 = w', 't1 = B*w; t2 = i'], 't1 = i*w; t2 = B+t1',
  'The index is scaled by element width to get a byte offset, then added to the base address. Lower-bound adjustments can be incorporated if needed.');
q(4, 'For a two-dimensional row-major array with lower bounds L1,L2 and extents n1,n2, what is the element offset of A[i,j]?',
  ['(i−L1)n2+(j−L2)', '(j−L2)n1+(i−L1)', '(i+j)n1n2', 'i−L1+j−L2'], '(i−L1)n2+(j−L2)',
  'Row-major indexing advances across the second dimension fastest. Subtract lower bounds, skip (i−L1) complete rows of n2 elements, then offset by j−L2.');
q(4, 'Why is element width multiplied into a multidimensional array offset?',
  ['The linear index counts elements, while addresses are measured in bytes', 'The index must be converted to a token', 'It computes the array’s number of rows', 'It changes row-major order to column-major'], 'The linear index counts elements, while addresses are measured in bytes',
  'The flattened offset is in element units. Multiplying by the size of each element converts it to a byte displacement from the base address.');
q(4, 'What does a procedure’s `call f, n` instruction commonly indicate?',
  ['Invoke f with n arguments', 'Branch to line n unconditionally', 'Declare n as a function', 'Return n values'], 'Invoke f with n arguments',
  'The call operation identifies the callee and often records the argument count; parameter passing may be represented by preceding param instructions.');
q(4, 'When translating `x = f(a) + g(b)`, why must evaluation order be considered?',
  ['Calls may have side effects, and the source language may specify or leave order constraints', 'The calls are always pure', 'IR cannot represent calls in expressions', 'The parser chooses randomly'], 'Calls may have side effects, and the source language may specify or leave order constraints',
  'The order of f and g can affect state if either call has side effects. The compiler must preserve required sequencing semantics while computing the sum.');
q(4, 'What is the advantage of translating Boolean conditions into control flow for `if (x<y)`?',
  ['The comparison can branch directly without storing a separate Boolean temporary', 'It eliminates both branches', 'It makes the comparison constant', 'It removes the CFG edge'], 'The comparison can branch directly without storing a separate Boolean temporary',
  'A conditional branch consumes the comparison result directly and transfers control. This avoids materializing a Boolean value used only to choose a path.');
q(4, 'What code shape represents short-circuit `A && B` if A is false?',
  ['Branch directly to the false destination without evaluating B', 'Evaluate B and then negate it', 'Call A and B as functions', 'Always set result to true'], 'Branch directly to the false destination without evaluating B',
  'Conjunction short-circuits on false. The false branch of A exits the expression, preserving the fact that B may have side effects and must not run.');
q(4, 'A `switch` statement is translated using a jump table. Which property makes this efficient?',
  ['Case labels form a sufficiently dense range suitable for indexed dispatch', 'All cases are nested loops', 'The expression is a pointer', 'The source grammar is ambiguous'], 'Case labels form a sufficiently dense range suitable for indexed dispatch',
  'A jump table maps a normalized case value directly to a target in near-constant time. Sparse cases may be better implemented as a decision tree or comparisons.');
q(4, 'What is a backpatch list for a statement’s `nextlist`?',
  ['Unresolved jumps that should go to the statement’s continuation', 'All instructions in the statement', 'The statement’s live variables', 'A list of grammar terminals'], 'Unresolved jumps that should go to the statement’s continuation',
  'Nextlist records branch instructions whose destination is the code following the statement. The enclosing construct patches them once that continuation is known.');
q(4, 'When translating a sequence `S1; S2`, where should S1’s nextlist be patched?',
  ['To the beginning of S2', 'To the beginning of S1', 'To the function exit always', 'To the lexer’s end marker'], 'To the beginning of S2',
  'Normal completion of S1 must continue into S2. Therefore pending branches from S1’s continuation list target S2’s first instruction.');
q(4, 'What is the purpose of a marker nonterminal in syntax-directed translation?',
  ['Capture the current instruction index before translating a later construct', 'Represent a machine register', 'Store the source identifier', 'Resolve a shift-reduce conflict'], 'Capture the current instruction index before translating a later construct',
  'A marker production can synthesize `nextinstr`, providing a label for the start of code generated by a following grammar symbol.');
q(4, 'In the usual leader algorithm, why is the instruction following an unconditional jump a leader?',
  ['It begins a new block even if it may be unreachable, preserving the linear instruction partition', 'It is the jump target automatically', 'It is always the procedure entry', 'It must be deleted'], 'It begins a new block even if it may be unreachable, preserving the linear instruction partition',
  'The instruction after a branch is a boundary in the linear code. For an unconditional jump it may be unreachable by fall-through, but it can still be a target from elsewhere.');
q(4, 'What does a basic block’s single-entry property mean?',
  ['Control can enter only at its first instruction', 'Every instruction has one predecessor', 'The block contains one operation', 'No branch can leave it'], 'Control can enter only at its first instruction',
  'Leader boundaries ensure no branch enters the middle of a block. This allows local sequential reasoning from the first instruction.');
q(4, 'Which instruction belongs at the end of a basic block if it transfers control to another block?',
  ['A branch or return', 'A declaration only', 'A type annotation', 'A comment'], 'A branch or return',
  'Basic blocks end at control transfers, after which successors are determined by the branch target, fall-through, return, or termination.');
q(4, 'What can a CFG node represent in compiler intermediate representation?',
  ['A basic block', 'One grammar terminal only', 'A symbol-table scope', 'One heap object'], 'A basic block',
  'Control-flow graphs commonly model basic blocks as nodes and possible transfers between them as directed edges.');
q(4, 'How are conditional expressions such as `c ? x : y` translated when a value is needed?',
  ['Branch on c, assign x or y to a common result temporary, then join', 'Compute x and y unconditionally and add them', 'Return c as the value', 'Use a lexical token priority'], 'Branch on c, assign x or y to a common result temporary, then join',
  'The condition selects one branch, each branch assigns its value to the result location, and control joins after the conditional.');
q(4, 'What is the purpose of a join point in control-flow translation?',
  ['Provide a common continuation where alternative paths meet', 'Merge two identifiers into one token', 'Allocate a stack frame', 'Compute an LR closure'], 'Provide a common continuation where alternative paths meet',
  'Branches from if/else or other alternatives target a shared label after their distinct code paths complete.');
q(4, 'How can a compiler represent an array store `A[i] = v` in low-level three-address form?',
  ['t = base(A)+i*w; *t = v', 'A = i+v; base = w', 'param A; call i', 'if A goto v'], 't = base(A)+i*w; *t = v',
  'Compute the element address by scaling the index and adding the array base, then store v indirectly through the computed address.');
q(4, 'What does `*p = x` denote in three-address code?',
  ['Store x into the memory location addressed by p', 'Set p equal to x’s name only', 'Load from p into x', 'Jump to address p'], 'Store x into the memory location addressed by p',
  'The indirection on the left-hand side means p is an address and the value x is written to the pointed-to memory location.');
q(4, 'What does `x = *p` denote?',
  ['Load the value from the address in p into x', 'Store x into p', 'Call function p', 'Jump if x is zero'], 'Load the value from the address in p into x',
  'The right-side indirection reads memory at address p and assigns the loaded value to x.');
q(4, 'Why may an IR include explicit conversion instructions?',
  ['To preserve type conversion semantics between differently represented values', 'To identify lexical errors', 'To mark comments', 'To eliminate procedure calls'], 'To preserve type conversion semantics between differently represented values',
  'An explicit conversion tells later phases how to translate widening, narrowing, integer-to-real, or other language-defined conversions.');
q(4, 'What does an SSA-like IR use to combine values from predecessor blocks at a join?',
  ['A φ-function', 'A lexical token', 'A reduce action', 'A static link'], 'A φ-function',
  'A phi function selects the value corresponding to the control-flow predecessor that executed. It represents a merge of reaching definitions.');
q(4, 'Why are φ-functions not ordinary arithmetic operations?',
  ['They select a value based on control-flow predecessor rather than compute from runtime operands in sequence', 'They multiply values', 'They are source-level grammar symbols', 'They call a function'], 'They select a value based on control-flow predecessor rather than compute from runtime operands in sequence',
  'A phi node is a control-dependent merge in SSA form. It is typically lowered to copies on incoming edges rather than a normal instruction.');
q(4, 'What is the role of a `switch` default target?',
  ['Handle values that match none of the explicit case labels', 'Repeat the first case', 'Exit the compiler', 'Represent the parser’s EOF token'], 'Handle values that match none of the explicit case labels',
  'The default branch provides the control path when no listed case matches, or may point to the continuation if no default body exists.');
q(4, 'What is an advantage of symbolic labels during IR generation?',
  ['Targets can be referred to before final machine addresses are assigned', 'They prevent all jumps', 'They encode operand types', 'They are faster than machine code at runtime'], 'Targets can be referred to before final machine addresses are assigned',
  'Symbolic labels decouple control-flow construction from final layout. A later assembler or code generator resolves labels to addresses or offsets.');
q(4, 'For a loop with test at Ltest and body B, which edge represents a false test?',
  ['Ltest to loop exit', 'Body end to Ltest', 'Loop exit to Ltest always', 'Entry to function return only'], 'Ltest to loop exit',
  'The condition’s false outcome terminates iteration and transfers to the instruction after the loop. The body-completion edge returns to Ltest.');
q(4, 'What is the effect of a `return` instruction on CFG successors?',
  ['It has no successor within the current procedure’s normal CFG', 'It falls through to the next basic block', 'It targets every caller block', 'It always loops to entry'], 'It has no successor within the current procedure’s normal CFG',
  'A return exits the procedure, so it is a terminal control-flow instruction for that function’s graph. Interprocedural flow is modeled separately if needed.');
q(4, 'What does a `begin` marker commonly record in a syntax-directed translation scheme?',
  ['The current instruction index for a following statement or expression', 'The current heap size', 'The current token’s character class', 'The number of grammar terminals'], 'The current instruction index for a following statement or expression',
  'The marker captures nextinstr at a precise point in production processing, enabling branches to target the start of subsequent generated code.');
q(4, 'What is the purpose of `param` ordering when a function takes multiple arguments?',
  ['Preserve the calling convention’s correspondence between actuals and formal parameters', 'Sort arguments alphabetically', 'Order tokens by length', 'Define grammar precedence'], 'Preserve the calling convention’s correspondence between actuals and formal parameters',
  'The emitted argument sequence or explicit parameter index must match the callee’s expected parameter order and locations.');
q(4, 'Why can three-address code represent a complex expression with a sequence of simple instructions?',
  ['Each operation is isolated and intermediate values are named explicitly', 'Three-address code uses an infinite instruction set', 'It removes operator semantics', 'It is the same as source syntax'], 'Each operation is isolated and intermediate values are named explicitly',
  'Breaking a tree into atomic operations exposes dependencies, supports data-flow analysis, and makes optimization and code generation easier.');
q(4, 'Which code sequence computes `x = (a-b)+(c-d)`?',
  ['t1=a-b; t2=c-d; x=t1+t2', 't1=a+b; t2=c+d; x=t1-t2', 'x=a-b+c; t1=d', 't1=a-c; t2=b-d; x=t1+t2'], 't1=a-b; t2=c-d; x=t1+t2',
  'Compute each parenthesized difference into its own temporary, then add the two results and assign to x.');
q(4, 'What does a relational conditional in IR usually produce when used as an expression value rather than branch condition?',
  ['A Boolean result or equivalent 0/1 value', 'A label only', 'A procedure frame', 'A symbol-table entry'], 'A Boolean result or equivalent 0/1 value',
  'If the context needs a value, control paths can assign true and false constants to a temporary, then join. In branch context, direct jumps are often simpler.');
q(4, 'What is a leader in the basic-block partitioning algorithm?',
  ['An instruction that begins a basic block', 'The last instruction of every procedure', 'Any instruction that assigns a variable', 'A function parameter'], 'An instruction that begins a basic block',
  'Leaders are the first instruction, jump targets, and instructions following branches. Each leader starts a maximal straight-line block.');
q(4, 'Why should branch targets be leaders even when reached only by conditional jumps?',
  ['Control may enter the target directly, so it must begin a block', 'The target is always unreachable', 'Targets cannot have labels', 'The jump is actually a reduction'], 'Control may enter the target directly, so it must begin a block',
  'A block cannot have an entry into its middle. Every possible branch destination therefore starts a separate basic block.');
q(4, 'What is the difference between an instruction index and a label?',
  ['An index is a position in an instruction sequence; a label is a symbolic name for a position', 'They are unrelated to code', 'A label is always a temporary', 'An index stores a type'], 'An index is a position in an instruction sequence; a label is a symbolic name for a position',
  'Backpatch lists may store instruction indices, while generated branches often refer to labels that are resolved to positions later.');
q(4, 'Why are array bounds sometimes carried in a runtime descriptor?',
  ['Bounds may be determined dynamically and are needed for indexing or checks', 'The lexer needs them to tokenize brackets', 'Bounds define operator precedence', 'They replace the array base address'], 'Bounds may be determined dynamically and are needed for indexing or checks',
  'For dynamically sized arrays, the runtime must know lower and upper bounds or extents to compute offsets and enforce bounds safety.');
q(4, 'What does a computed-goto style IR instruction require?',
  ['A runtime value interpreted as a branch target or jump-table index', 'A parse tree for every label', 'A static link to the caller', 'A lexical pattern for each destination'], 'A runtime value interpreted as a branch target or jump-table index',
  'Indirect branches use a computed address or table index. They make control flow less explicit and can complicate static analysis.');
q(4, 'Why is the control-flow graph important for code generation and optimization?',
  ['It captures possible execution paths between basic blocks', 'It stores only token categories', 'It is used only for lexical errors', 'It replaces intermediate instructions'], 'It captures possible execution paths between basic blocks',
  'CFG structure supports reachability, data-flow equations, branch optimization, and reasoning about control dependence.');
q(4, 'How is a function’s entry represented in a CFG?',
  ['As the distinguished entry block where control begins', 'As every terminal in the grammar', 'As the heap root', 'As the final return instruction'], 'As the distinguished entry block where control begins',
  'The entry block is the initial node for intraprocedural control-flow analysis. It may contain the first instructions or lead to the first nonempty block.');
q(4, 'What does fall-through mean in sequential IR?',
  ['Execution proceeds to the next instruction or block without an explicit jump', 'A jump target is missing', 'The procedure returns', 'A variable has no definition'], 'Execution proceeds to the next instruction or block without an explicit jump',
  'When no branch redirects control, the next sequential instruction executes. CFGs represent this as an edge to the following block.');
q(4, 'Why might an IR use a separate `invoke` operation for a function call that can throw?',
  ['It can represent both normal and exceptional control-flow successors', 'It changes the function’s lexical scope', 'It avoids a return address', 'It is a token category'], 'It can represent both normal and exceptional control-flow successors',
  'An invoke-like instruction explicitly models the normal continuation and exception handler edge, allowing accurate control-flow and cleanup analysis.');
q(4, 'What is the purpose of an IR `phi` node at a loop header?',
  ['Merge the initial value and the value produced by the previous iteration', 'Test the loop condition', 'Allocate the loop frame', 'Return the induction variable'], 'Merge the initial value and the value produced by the previous iteration',
  'In SSA form, a loop-carried variable has different definitions on entry and back edge. A phi node selects the definition corresponding to the incoming edge.');
q(4, 'Which concept links a control-flow graph with a collection of three-address instructions?',
  ['Each CFG node is associated with a basic block containing instructions', 'Each edge is a token', 'Each variable is a block', 'Each parse tree is an instruction'], 'Each CFG node is associated with a basic block containing instructions',
  'The CFG abstracts control transfer among blocks, while each block contains the straight-line IR sequence executed along that path.');
q(4, 'Why does a compiler preserve explicit array element width in address arithmetic?',
  ['Different element types occupy different numbers of bytes', 'All elements are one byte', 'It determines lexical priority', 'It is needed for FIRST sets'], 'Different element types occupy different numbers of bytes',
  'Index scaling must use the size of the element type. Without correct width, array accesses point to the wrong memory location.');
q(4, 'A loop test’s false branch and a break statement both exit the loop. What may they share?',
  ['The loop’s exit label', 'The loop test label', 'The function’s static link', 'The body entry label'], 'The loop’s exit label',
  'Both normal termination and break transfer control to the instruction after the loop. Their pending branches can be patched to the same exit destination.');
q(4, 'What is a critical edge in a CFG?',
  ['An edge from a block with multiple successors to a block with multiple predecessors', 'Any edge in a loop', 'An edge containing a lexical error', 'An edge from entry to exit only'], 'An edge from a block with multiple successors to a block with multiple predecessors',
  'Critical edges complicate insertion of edge-specific instructions. Splitting the edge by inserting a block creates a dedicated location for such code.');
q(4, 'Why might a compiler split a critical edge before placing a copy for a phi node?',
  ['The copy must execute only on that particular predecessor-to-successor path', 'The copy belongs in every block', 'It removes all phi nodes automatically', 'The edge represents a token boundary'], 'The copy must execute only on that particular predecessor-to-successor path',
  'A dedicated intermediate block isolates the edge, so the copy executes only when control follows that path and does not affect other successors or predecessors.');
q(4, 'Which source construct most directly requires a conditional branch in IR?',
  ['An if statement whose condition is not statically known', 'A literal assignment only', 'A declaration with fixed type', 'A comment'], 'An if statement whose condition is not statically known',
  'At runtime, the condition determines which path executes, so generated IR needs a conditional transfer unless optimization proves the outcome constant.');
q(4, 'What is a fall-through successor for a conditional branch?',
  ['The next block executed when the branch condition is false or not taken', 'The branch target always', 'The function caller', 'A predecessor block'], 'The next block executed when the branch condition is false or not taken',
  'A conditional branch usually has a taken target and a sequential fall-through path. The CFG records both possible successors.');
q(4, 'Why does IR generation assign labels before final machine addresses are known?',
  ['Later layout and code emission can resolve symbolic destinations to concrete offsets', 'The machine has no addresses', 'Labels are needed only for lexing', 'It prevents code motion'], 'Later layout and code emission can resolve symbolic destinations to concrete offsets',
  'Symbolic labels preserve references through code organization. The assembler or code generator fixes numeric addresses after instruction layout.');
q(4, 'What does an indirect load instruction `t = *p` require from the runtime representation?',
  ['p contains an address to readable memory', 'p is a grammar nonterminal', 't is a label', 'The parser stack is nonempty'], 'p contains an address to readable memory',
  'Indirection interprets p as a memory address and loads the value at that location into t.');
q(4, 'What does an indirect store instruction `*p = t` require?',
  ['p points to writable memory', 't is a branch label', 'p is a type name', 'The source has no arrays'], 'p points to writable memory',
  'The instruction writes t through the address held in p. A valid pointer and writable target are required for defined behavior.');
q(4, 'What is one reason to translate a source `switch` to a binary decision tree instead of a jump table?',
  ['Case values are sparse, so a table would waste space', 'All cases are consecutive', 'A jump table cannot branch', 'The switch has no selector'], 'Case values are sparse, so a table would waste space',
  'A dense jump table is efficient for compact ranges; widely spaced case values can make it large, so a comparison tree may be more space-efficient.');
q(4, 'What does a return edge in an intraprocedural CFG usually represent?',
  ['No ordinary successor within the function graph', 'An edge to every call site', 'An edge to the function entry', 'A loop back edge'], 'No ordinary successor within the function graph',
  'The return exits the current function. Interprocedural control flow can connect it to callers, but a single-function CFG typically treats return as an exit.');
q(4, 'Why does three-address code make data dependencies easier to inspect than a nested expression?',
  ['Each intermediate result has an explicit definition and uses', 'It removes all variables', 'It encodes values in grammar rules', 'It sorts operations alphabetically'], 'Each intermediate result has an explicit definition and uses',
  'Temporaries expose producer-consumer relationships between operations, supporting reaching-definition, liveness, and optimization analyses.');

// Topic 6: local optimization within basic blocks and DAG-based value reuse.
q(5, 'Within a basic block, when is `a+b` a common subexpression that may be reused?',
  ['When a prior computation of a+b exists and neither operand was redefined since', 'Whenever the text a+b appears twice anywhere in the file', 'Only if a and b are constants', 'Only across a function call'], 'When a prior computation of a+b exists and neither operand was redefined since',
  'The earlier value remains valid only while both operand values are unchanged. A redefinition of either operand invalidates reuse.');
q(5, 'Consider `t1=a+b; a=c; t2=a+b`. Can t1 replace the second addition?',
  ['No, because a is redefined between the computations', 'Yes, because the expression text is identical', 'Yes, unless b is constant', 'No, because addition is not associative'], 'No, because a is redefined between the computations',
  'The second `a+b` uses the new value of a, whereas t1 used the old value. The expressions are syntactically alike but not the same computation.');
q(5, 'In a basic-block DAG, what does a leaf node commonly represent?',
  ['An initial value or constant used by the block', 'A branch target only', 'A completed grammar production', 'An activation record'], 'An initial value or constant used by the block',
  'Leaves represent values available at block entry or constants; internal nodes represent operations whose operands are child nodes.');
q(5, 'What does sharing one DAG node for two identical expressions enable?',
  ['Compute the expression once and reuse its value', 'Duplicate the operation twice', 'Remove all variable definitions', 'Change evaluation order arbitrarily'], 'Compute the expression once and reuse its value',
  'A shared node represents one value with multiple uses. This is common-subexpression elimination within the block, subject to side effects and redefinitions.');
q(5, 'When can constant folding replace `3*4` with `12`?',
  ['When the operation is compile-time evaluable under language semantics', 'Only after runtime profiling', 'Never for integer constants', 'Only if the result is assigned to a global'], 'When the operation is compile-time evaluable under language semantics',
  'Both operands are constants, so the compiler can evaluate the operation at compile time, provided overflow, precision, and exception rules are respected.');
q(5, 'What is constant propagation?',
  ['Replace uses of a variable with a known constant value', 'Replace every constant with a variable', 'Move code across branches', 'Allocate constants on the heap'], 'Replace uses of a variable with a known constant value',
  'If analysis proves a variable has a constant value at a use, substituting the literal can enable further folding and simplification.');
q(5, 'Given `x=5; y=x+2` with no intervening assignment to x, what can constant propagation and folding produce?',
  ['y=7', 'y=x+5', 'x=7; y=2', 'No change is possible'], 'y=7',
  'Propagate x=5 into the expression to get 5+2, then fold the constant addition to 7.');
q(5, 'What is copy propagation?',
  ['Replace uses of a copied variable with its source when the source remains unchanged', 'Replace every operation with a copy', 'Copy all code to another block', 'Propagate assignments backward in time'], 'Replace uses of a copied variable with its source when the source remains unchanged',
  'After `x=y`, uses of x can often be rewritten as y until either name is redefined, reducing unnecessary copies.');
q(5, 'For `x=y; z=x+1; y=4`, can the use of x in `z=x+1` be replaced by y?',
  ['Yes, because y has not changed between the copy and the use', 'No, because y is later redefined', 'No, because x and y have different names', 'Only if x is constant'], 'Yes, because y has not changed between the copy and the use',
  'The later assignment to y occurs after the use. At the point of `z=x+1`, x still equals the value copied from y.');
q(5, 'What is dead-code elimination?',
  ['Remove computations whose results cannot affect observable program behavior', 'Remove all branches', 'Delete every variable declaration', 'Remove code that executes frequently'], 'Remove computations whose results cannot affect observable program behavior',
  'An assignment to a value that is never used and has no side effect can be removed. Side-effecting calls or stores cannot be discarded merely because their result is unused.');
q(5, 'Which assignment is dead if y is never used afterward and the assignment has no side effect?',
  ['y = a*b', 'print(y)', 'a = input()', 'x = f() where f modifies global state'], 'y = a*b',
  'The multiplication result is stored only in y and never observed. The other options have observable I/O or side effects that make removal unsafe.');
q(5, 'Why can `x = x + 0` often be simplified to no operation?',
  ['Adding zero preserves x under the language’s arithmetic semantics', 'It always changes x to zero', 'It eliminates a required side effect', 'It changes x’s type'], 'Adding zero preserves x under the language’s arithmetic semantics',
  'The identity x+0=x permits algebraic simplification, assuming overflow, floating-point signed-zero, and exceptional semantics do not make the transformation observable.');
q(5, 'Which transformation is strength reduction?',
  ['Replace an expensive operation with a cheaper equivalent one', 'Increase the number of operations', 'Turn a variable into a keyword', 'Expand a basic block'], 'Replace an expensive operation with a cheaper equivalent one',
  'Strength reduction substitutes operations such as multiplication by a power of two with a shift when the language and target semantics make them equivalent.');
q(5, 'In a loop, how can `i*4` often be optimized when i increases by one each iteration?',
  ['Maintain an induction value that increases by 4 each iteration', 'Recompute i from the parser stack', 'Replace it with i+4 once outside the loop', 'Delete all uses of i'], 'Maintain an induction value that increases by 4 each iteration',
  'The product is a basic induction expression: its value changes by a constant stride as i increments. Updating a separate value by 4 can avoid repeated multiplication.');
q(5, 'What is a DAG-based local optimization’s limitation?',
  ['It primarily reasons within one basic block and may miss opportunities across control-flow paths', 'It cannot represent arithmetic', 'It always changes program semantics', 'It requires a context-free grammar'], 'It primarily reasons within one basic block and may miss opportunities across control-flow paths',
  'A local DAG captures straight-line dependencies. Global opportunities require data-flow information across blocks and careful handling of paths.');
q(5, 'Why can common-subexpression elimination be unsafe across a function call?',
  ['The call may modify memory or variables used by the expression', 'Calls always return the same value', 'The expression becomes regular', 'The parser stack is cleared'], 'The call may modify memory or variables used by the expression',
  'A call can have side effects or modify globals through aliases. The earlier expression’s value may no longer equal a recomputation after the call.');
q(5, 'Which expression rewrite is generally algebraically valid over mathematical integers?',
  ['x*1 → x', 'x/0 → 0', 'x−x → 1', 'x+1 → x'], 'x*1 → x',
  'Multiplication by one preserves x. Division by zero is undefined, x−x is zero rather than one, and adding one changes the value.');
q(5, 'Why must algebraic identities be checked against the source language’s numeric semantics?',
  ['Overflow, floating-point rounding, and exceptions can make an identity observably different', 'Identities never apply to variables', 'Optimization changes token kinds', 'The CFG prevents arithmetic'], 'Overflow, floating-point rounding, and exceptions can make an identity observably different',
  'Finite-width integers can overflow and floating-point arithmetic is not associative. A transformation valid over mathematical reals may violate language-defined behavior.');
q(5, 'Under IEEE floating-point, why may `(x+y)+z` differ from `x+(y+z)`?',
  ['Rounding occurs after each operation, so addition is not associative', 'Addition is not commutative', 'The parser changes identifiers', 'The operands must be integers'], 'Rounding occurs after each operation, so addition is not associative',
  'Each floating-point addition rounds its result. Different parenthesization changes intermediate rounding and can produce a different final value.');
q(5, 'What does peephole optimization inspect?',
  ['A small window of adjacent target or intermediate instructions', 'The entire grammar only', 'All possible inputs by simulation', 'The symbol table’s hash function'], 'A small window of adjacent target or intermediate instructions',
  'Peephole passes examine short instruction sequences for local patterns such as redundant moves, unnecessary jumps, or replaceable operations.');
q(5, 'Which is a typical peephole optimization?',
  ['Remove a jump to the immediately following instruction', 'Replace all calls with returns', 'Reorder all program blocks alphabetically', 'Convert every variable to a constant'], 'Remove a jump to the immediately following instruction',
  'If execution falls through to the same instruction, an unconditional branch to that next instruction has no effect and can be removed.');
q(5, 'What is a redundant load-store pair that peephole optimization may remove?',
  ['Store a register to memory and immediately reload it without intervening change', 'Load a value used by a later computation', 'Store an externally visible result', 'A conditional branch with two targets'], 'Store a register to memory and immediately reload it without intervening change',
  'If the memory location is not observed or changed in between, the value may remain in the register, making the store and reload redundant.');
q(5, 'In a basic-block DAG, what does it mean if an internal node has no variable label at block exit?',
  ['Its computed value is not needed as a final live value in the block', 'The node is necessarily a branch', 'The expression has a syntax error', 'It represents a global variable'], 'Its computed value is not needed as a final live value in the block',
  'Labels associate DAG nodes with variables whose current values they represent. An unlabeled node not used by another retained computation can often be eliminated.');
q(5, 'When building a DAG, how should a redefinition of variable x be represented?',
  ['Associate x with a new value node and stop treating it as the old node’s current label', 'Keep x attached to every previous node', 'Delete all nodes that use x', 'Turn x into a constant'], 'Associate x with a new value node and stop treating it as the old node’s current label',
  'A variable name denotes its latest value at each program point. Redefinition updates the current label so later expressions use the new definition.');
q(5, 'For block code `a=b+c; d=b+c`, which local optimization is valid if b and c are unchanged?',
  ['Compute b+c once and assign the shared result to both a and d', 'Delete both assignments', 'Replace d with b-c', 'Move the computation after the block'], 'Compute b+c once and assign the shared result to both a and d',
  'Both right sides use the same operand values and have no side effects. A shared DAG node or temporary can hold b+c for both assignments.');
q(5, 'For `t=a+b; a=9; u=a+b`, why are two distinct DAG nodes needed for the additions?',
  ['They use different versions of a', 'The operator + cannot be shared', 'DAGs forbid repeated nodes', 'b is a constant'], 'They use different versions of a',
  'The first addition uses the old value of a; the second uses 9. Value identity depends on operand definitions, not just expression text.');
q(5, 'Which operation is a candidate for constant folding?',
  ['Evaluate 8*7 at compile time as 56', 'Replace an unknown x with 56', 'Move a branch across a call blindly', 'Turn a variable declaration into a label'], 'Evaluate 8*7 at compile time as 56',
  'Both operands are known constants, so the result can be computed at compile time under the language’s integer semantics.');
q(5, 'What is algebraic simplification of `x - 0`?',
  ['Replace it with x when semantics permit', 'Replace it with 0', 'Replace it with −x', 'No transformation is valid'], 'Replace it with x when semantics permit',
  'Subtracting zero leaves x unchanged. For floating point, signed-zero and NaN rules should be considered, but ordinary arithmetic semantics permit the rewrite.');
q(5, 'Why cannot a compiler remove `x = read()` merely because x is never used later?',
  ['The read operation has an input side effect', 'Assignments are never dead', 'x is always global', 'The statement changes the grammar'], 'The read operation has an input side effect',
  'Reading input changes program-visible interaction even if the returned value is unused. Dead-code elimination must preserve side effects.');
q(5, 'Can `x = f()` be eliminated when x is dead?',
  ['Only if f is known to have no observable side effects and other relevant behavior is preserved', 'Always', 'Never, regardless of f', 'Only when x is global'], 'Only if f is known to have no observable side effects and other relevant behavior is preserved',
  'The result assignment may be dead, but the call could modify state, perform I/O, or throw. Removing it requires proving those effects are absent or unobservable.');
q(5, 'What is copy propagation’s effect on `a=b; c=a+d` when b is unchanged?',
  ['Rewrite as `c=b+d` and potentially remove the copy if a is otherwise unused', 'Rewrite as `c=a+b+d`', 'Delete c’s assignment', 'Change d to a'], 'Rewrite as `c=b+d` and potentially remove the copy if a is otherwise unused',
  'At the use, a equals b because the copy has not been invalidated. Replacing the use may make the copy assignment dead.');
q(5, 'What is the effect of constant folding before constant propagation?',
  ['It may create constants that propagation can use elsewhere', 'It prevents constants from being found', 'It changes all constants to variables', 'It is equivalent to parsing'], 'It may create constants that propagation can use elsewhere',
  'Folding a constant expression produces a literal assignment. Propagation can then substitute that value at later uses.');
q(5, 'Why are optimization passes often applied repeatedly?',
  ['One simplification can expose new opportunities for other passes', 'A single pass always removes all code', 'Repeated passes change the source language', 'The compiler must loop at runtime'], 'One simplification can expose new opportunities for other passes',
  'For example, constant propagation may enable folding, which makes a branch constant, which removes unreachable code and exposes further simplification.');
q(5, 'What is unreachable-code elimination based on?',
  ['Control-flow reachability from the procedure entry', 'Whether a variable name is short', 'The number of grammar productions', 'Token priority'], 'Control-flow reachability from the procedure entry',
  'A block that cannot be reached along any possible CFG path from entry cannot execute and may be removed, subject to language-specific initialization or metadata constraints.');
q(5, 'A constant conditional `if (false) S1 else S2` can often be optimized by what sequence?',
  ['Select S2 and remove the unreachable S1 path', 'Execute both branches', 'Replace false with a call', 'Make the condition unknown'], 'Select S2 and remove the unreachable S1 path',
  'Constant folding determines the condition, branch simplification retains only the selected arm, and unreachable-code elimination removes the other arm.');
q(5, 'What does local value numbering identify?',
  ['Equivalent computations within a basic block using operand value numbers', 'All equivalent programs in the language', 'Variables with the same spelling only', 'Every reachable block'], 'Equivalent computations within a basic block using operand value numbers',
  'Value numbering assigns abstract numbers to values and operations. Equivalent operations with identical operand value numbers can share a result.');
q(5, 'Why is value numbering stronger than textual comparison of expressions?',
  ['It can recognize equivalent computations through copies and prior simplifications', 'It ignores operand definitions', 'It requires identical variable names', 'It works only across functions'], 'It can recognize equivalent computations through copies and prior simplifications',
  'If x=y, value numbering may assign them the same current value number, allowing expressions written with x or y to be recognized as equivalent.');
q(5, 'For `x=a+b; y=b+a`, can the two additions be merged?',
  ['Only if addition is commutative under the language’s semantics and no relevant effects intervene', 'Always in every numeric type', 'Never', 'Only if a=b'], 'Only if addition is commutative under the language’s semantics and no relevant effects intervene',
  'Operand order can be canonicalized for commutative integer addition without overflow concerns. Floating-point or overloaded operators may make reordering observably different.');
q(5, 'What is a local common subexpression?',
  ['An expression computed more than once in a basic block with unchanged operands', 'Any repeated source text in different functions', 'A shared variable name', 'A repeated grammar rule'], 'An expression computed more than once in a basic block with unchanged operands',
  'Locality means the reuse opportunity is within one straight-line block, where operand redefinitions and side effects can be checked directly.');
q(5, 'Which pair can be safely merged as a local common subexpression?',
  ['t=a*b; u=a*b with no writes to a or b between', 't=a*b; a=0; u=a*b', 't=f(); u=f() where f writes a global', 't=*p; *p=1; u=*p'], 't=a*b; u=a*b with no writes to a or b between',
  'The operands retain the same values and multiplication has no side effects. The other examples include redefinitions or memory effects that change the computed value.');
q(5, 'What is a loop-invariant computation?',
  ['An expression inside a loop whose operands’ values do not change across iterations', 'A loop condition that is always false', 'A computation repeated only once', 'A value stored in the parser stack'], 'An expression inside a loop whose operands’ values do not change across iterations',
  'If operands are invariant and the operation is safe, the expression can potentially be moved outside the loop to avoid repeated evaluation.');
q(5, 'What is code motion in loop optimization?',
  ['Move a loop-invariant computation to a place where it executes fewer times', 'Move every instruction into the loop', 'Reorder tokens in the source', 'Replace a loop with recursion'], 'Move a loop-invariant computation to a place where it executes fewer times',
  'Hoisting an invariant expression to a preheader reduces execution count, provided it does not alter exceptions, side effects, or behavior on zero loop iterations.');
q(5, 'Why is hoisting `x = 1/y` out of a loop potentially unsafe if y is invariant?',
  ['The loop may execute zero times, so hoisting could introduce division by zero that never occurred', 'Division is never invariant', 'The loop body is a token', 'The result type changes'], 'The loop may execute zero times, so hoisting could introduce division by zero that never occurred',
  'Even with invariant operands, moving a potentially trapping operation before the loop changes behavior if the loop would otherwise not execute. Safety depends on exception semantics and control flow.');
q(5, 'What is an induction variable?',
  ['A variable whose value changes by a fixed amount on each loop iteration', 'A constant inside a loop', 'A variable never assigned', 'A parser nonterminal'], 'A variable whose value changes by a fixed amount on each loop iteration',
  'A basic induction variable follows a recurrence such as i=i+1. Derived induction expressions can often be updated incrementally.');
q(5, 'Given loop update `i=i+1`, how can repeated `4*i` be strength-reduced?',
  ['Set t=4*i before the loop and update t=t+4 each iteration', 'Set t=i/4 each iteration', 'Replace t by 4 permanently', 'Remove the loop test'], 'Set t=4*i before the loop and update t=t+4 each iteration',
  'Because i increases by one, 4*i increases by four. Incrementing t by four avoids repeated multiplication while maintaining the same sequence.');
q(5, 'What is a preheader in loop optimization?',
  ['A single-entry block immediately before a loop where invariant code can be placed', 'The first token of the program', 'A block inside every iteration', 'The loop’s exit block'], 'A single-entry block immediately before a loop where invariant code can be placed',
  'A preheader provides a well-defined location executed once before entering the loop, making safe hoisting and loop transformations easier.');
q(5, 'Why must a loop-invariant expression be available on every path to the loop before hoisting?',
  ['The operands must have valid reaching values at the new location', 'The loop must be right recursive', 'The expression must be a keyword', 'The body must be empty'], 'The operands must have valid reaching values at the new location',
  'Hoisted computation uses the values at its new location. If an operand is assigned differently along incoming paths or not initialized, the transformation may change behavior.');
q(5, 'For `t=i*8` inside a loop where i increases by 1, what is the derived recurrence for t?',
  ['t increases by 8 each iteration', 't increases by 1 each iteration', 't is constant', 't decreases by 8'], 't increases by 8 each iteration',
  'Each iteration changes i to i+1, so 8(i+1)=8i+8. The derived value can be updated by adding eight.');
q(5, 'What must be true before replacing multiplication by a shift for signed integers?',
  ['The target and language semantics must make the shift equivalent, including overflow behavior', 'The integer must be a floating-point value', 'The multiplier can be any odd number', 'The expression must be in a grammar rule'], 'The target and language semantics must make the shift equivalent, including overflow behavior',
  'Left shift and multiplication can differ for signed overflow, negative operands, or language-defined behavior. The rewrite is valid only when those semantics align.');
q(5, 'Which expression is a basic induction expression if i is a basic induction variable?',
  ['3*i+2', 'f(i)', 'i*i', 'a/i where a changes each iteration'], '3*i+2',
  'An affine expression of a basic induction variable changes by a constant amount when i advances by a constant stride. Nonlinear or side-effecting forms need not.');
q(5, 'What does dead-store elimination remove?',
  ['A store whose written value is overwritten before any possible read', 'Every store to global memory', 'A load of a live variable', 'A function call with a return value'], 'A store whose written value is overwritten before any possible read',
  'If no execution path observes the stored value before a later overwrite, the store is dead, provided it has no other observable effect such as volatile or memory-mapped I/O.');
q(5, 'Given `x=1; x=2; print(x)`, which assignment may be removed?',
  ['x=1', 'x=2', 'print(x)', 'Neither assignment'], 'x=1',
  'The value 1 is overwritten by x=2 before any use. The second assignment supplies the value observed by print and must remain.');
q(5, 'Why can a write to a volatile variable not generally be removed as dead?',
  ['The write itself is observable under the language or hardware interface', 'Volatile variables are always constants', 'Volatile disables parsing', 'It cannot be assigned'], 'The write itself is observable under the language or hardware interface',
  'Volatile accesses may represent device registers or externally visible memory. The compiler must preserve the specified access even if ordinary program reads do not use the value.');
q(5, 'What is the effect of simplifying `x*0` to 0?',
  ['It may be valid only if evaluating x has no observable side effect or trap', 'It is always valid even if x is a call', 'It changes 0 to x', 'It is never valid for constants'], 'It may be valid only if evaluating x has no observable side effect or trap',
  'If x is a pure variable value, multiplication by zero yields zero. If x is an expression with side effects or exceptions, deleting its evaluation can change behavior.');
q(5, 'Can `0 * f()` be replaced by 0 when f has side effects?',
  ['No, because f must still be evaluated if the source semantics evaluate it', 'Yes, zero annihilates every call', 'Only if f returns an integer', 'Yes, because calls are constants'], 'No, because f must still be evaluated if the source semantics evaluate it',
  'The arithmetic result is zero, but evaluating f may modify state, perform I/O, or throw. The compiler may preserve the call and discard only its result.');
q(5, 'Which is a valid local simplification under ordinary integer semantics?',
  ['x+0 → x', 'x/0 → 0', 'x*0 → x', 'x−x → x'], 'x+0 → x',
  'Adding zero is the additive identity. Division by zero is invalid, multiplication by zero yields zero, and x−x yields zero (subject to language-specific overflow details).');
q(5, 'Why may replacing `x/x` with 1 be unsafe?',
  ['x may be zero, and floating-point exceptional cases can also differ', 'Division always returns zero', 'x/x is not an expression', 'The lexer cannot recognize slash'], 'x may be zero, and floating-point exceptional cases can also differ',
  'At x=0 integer division is undefined or traps, and floating-point NaN/zero behavior may not equal 1. The rewrite needs proof that the operation is safe and semantics permit it.');
q(5, 'Which operation can be removed by local common-subexpression elimination?',
  ['A repeated pure expression with unchanged operands', 'A repeated function call with unknown effects', 'A repeated volatile load', 'A store to an externally visible location'], 'A repeated pure expression with unchanged operands',
  'CSE is safe when the expression is side-effect-free and its operands retain their values. Calls, volatile operations, and stores require effect-aware reasoning.');
q(5, 'What does algebraic reassociation change in `a+(b+c)`?',
  ['The grouping of operations, potentially changing floating-point rounding', 'The source variable declarations', 'The control-flow graph only', 'The token sequence always'], 'The grouping of operations, potentially changing floating-point rounding',
  'Reassociation changes which intermediate sum is rounded first. For floating-point operations, this can alter the numerical result.');
q(5, 'Why is `x*2` to `x<<1` not universally safe for every source language?',
  ['Shift behavior for signed values and overflow may differ from multiplication', 'Shifts cannot use constants', 'Multiplication has no semantics', 'The result becomes a label'], 'Shift behavior for signed values and overflow may differ from multiplication',
  'Languages define signed left shift and overflow differently. The compiler must ensure target shift semantics match the original multiplication for all possible x.');
q(5, 'What is a DAG node’s label set used for in local optimization?',
  ['Associate variables currently holding that node’s value', 'List source line numbers only', 'Store every possible successor block', 'Represent grammar terminals'], 'Associate variables currently holding that node’s value',
  'If several variables have the same current value, they may label one DAG node. Assignments and redefinitions update these associations.');
q(5, 'When an assignment `x = y` occurs in DAG construction, what can happen if x and y already label the same node?',
  ['No new value node is needed; x can be attached to y’s node', 'The node must be deleted', 'A multiplication node is created', 'The block ends'], 'No new value node is needed; x can be attached to y’s node',
  'A copy does not compute a new value. The DAG can associate x with the existing value represented by y.');
q(5, 'Why does a redefinition remove a variable’s old label from its DAG node?',
  ['The variable no longer denotes the old value after the assignment', 'The value node ceases to exist automatically', 'All variables are constants', 'Labels are immutable'], 'The variable no longer denotes the old value after the assignment',
  'DAG labels track the current value of each name. Once redefined, the old node may still be needed by other labels or computations, but not as x’s current value.');
q(5, 'What is a common-subexpression elimination hazard involving pointer loads?',
  ['A store through an alias can change the loaded memory value', 'Pointers cannot be operands', 'Loads are always constants', 'The basic block has too few instructions'], 'A store through an alias can change the loaded memory value',
  'A repeated `*p` load is reusable only if no intervening store may modify the location pointed to by p, including writes through aliases or calls.');
q(5, 'What does alias analysis contribute to local optimization?',
  ['Determine whether two memory references may denote the same location', 'Determine whether a grammar is ambiguous', 'Choose lexical rule order', 'Compute stack depth exactly'], 'Determine whether two memory references may denote the same location',
  'Knowing whether pointers alias lets the compiler decide if a store invalidates a previously loaded value or if memory operations can be reordered.');
q(5, 'Which is a safe reason to invalidate a remembered expression value?',
  ['An operand is redefined', 'A comment is skipped', 'A label is renamed consistently', 'The expression appears in another source file'], 'An operand is redefined',
  'A redefinition changes the value on which the prior computation depended. The old result cannot represent the new expression unless equivalence is separately proven.');
q(5, 'What is local constant propagation’s limitation at a control-flow join?',
  ['Different incoming paths may give a variable different values', 'Constants cannot appear in IR', 'Basic blocks have no predecessors', 'It works only on labels'], 'Different incoming paths may give a variable different values',
  'Within one block, values are straightforward to track. Across joins, a variable may be constant on one path but not another, requiring global data-flow analysis.');
q(5, 'Why can a compiler replace `if (x==x)` with true only under certain assumptions?',
  ['NaN, volatile reads, or side effects can invalidate the simple identity', 'Equality is never reflexive', 'x must be a keyword', 'The branch must be backward'], 'NaN, volatile reads, or side effects can invalidate the simple identity',
  'For ordinary stable integer values x equals itself, but IEEE NaN compares unequal to itself, and repeated volatile or side-effecting evaluations may differ.');
q(5, 'What is the purpose of local dead-code elimination after CSE?',
  ['Remove computations whose results became unused after sharing', 'Restore duplicate computations', 'Rebuild the parse tree', 'Make all variables live'], 'Remove computations whose results became unused after sharing',
  'CSE can make an earlier temporary or assignment unnecessary. Dead-code elimination removes the now-unused definition if it has no side effects.');
q(5, 'A basic block computes t1=a+b; t2=a+b; print(t2). Which simplification is possible?',
  ['Use t1 for the print and remove t2’s duplicate computation', 'Remove both additions and print', 'Replace t2 with a−b', 'Move print before the assignments'], 'Use t1 for the print and remove t2’s duplicate computation',
  'The operands are unchanged, so t2 can be replaced by t1. The first result remains live because print uses it.');
q(5, 'Why is a branch instruction itself not usually removed by arithmetic CSE?',
  ['It controls execution rather than computing a reusable arithmetic value', 'Branches are never optimized', 'A branch is a token', 'Branches have no semantics'], 'It controls execution rather than computing a reusable arithmetic value',
  'CSE targets repeated value computations. Branches may be simplified or removed by control-flow optimizations, but not by reusing arithmetic results.');
q(5, 'Which optimization is most directly enabled by simplifying `x=2+3` to `x=5`?',
  ['Constant propagation', 'Lexical analysis', 'Stack unwinding', 'LR state merging'], 'Constant propagation',
  'After folding the expression, x has a known constant value that can be substituted into later uses.');
q(5, 'What does strength reduction replace in the loop expression `i*8`?',
  ['Repeated multiplication with an incrementing recurrence such as t+=8', 'The loop with a grammar rule', 'All variables with constants', 'A branch with a function call'], 'Repeated multiplication with an incrementing recurrence such as t+=8',
  'As i advances by one, i*8 advances by eight. Maintaining the derived value with addition reduces repeated multiplication cost.');
q(5, 'Why can an induction variable’s update be removed if it has no uses?',
  ['Its value cannot affect observable behavior', 'All loop updates are dead by definition', 'It is a label', 'The loop must be infinite'], 'Its value cannot affect observable behavior',
  'If no later computation or control condition uses the variable and it has no side effects, its update is dead. The loop itself may still have other effects.');
q(5, 'Which statement about peephole optimization is correct?',
  ['It applies local instruction patterns after or during code generation', 'It proves program equivalence for arbitrary programs', 'It computes FOLLOW sets', 'It handles only source comments'], 'It applies local instruction patterns after or during code generation',
  'Peephole optimization replaces short instruction sequences with equivalent, often cheaper sequences. It is a local technique rather than a general equivalence procedure.');
q(5, 'What is an example of eliminating a redundant jump?',
  ['Remove `goto L` when L labels the immediately following instruction', 'Remove a conditional branch whose result is unknown', 'Delete a return instruction', 'Replace a jump with a token'], 'Remove `goto L` when L labels the immediately following instruction',
  'Execution reaches L naturally by falling through, so the jump adds no behavior and can be removed.');
q(5, 'Why can local optimization be performed independently on basic blocks?',
  ['There are no internal control-flow joins or branches in a basic block', 'Each block has no data dependencies', 'Blocks contain only constants', 'No values cross block boundaries'], 'There are no internal control-flow joins or branches in a basic block',
  'A block executes as a straight-line sequence, so local transformations can reason about a single path. Values may still enter from or leave to other blocks.');
q(5, 'When may common-subexpression elimination increase register pressure?',
  ['A shared result must remain live over a longer region', 'It always shortens every live range', 'It deletes all temporaries', 'It changes the source type'], 'A shared result must remain live over a longer region',
  'Reusing one value can extend its lifetime until the last use, keeping a register occupied longer. A compiler may choose recomputation to reduce pressure.');
q(5, 'Why might recomputing a cheap expression be preferable to reusing a stored temporary?',
  ['It can shorten live ranges and reduce register spills', 'It makes the expression constant', 'It avoids all execution', 'It removes control flow'], 'It can shorten live ranges and reduce register spills',
  'An extra cheap operation may cost less than keeping a value live across many instructions or spilling it to memory. Optimization balances computation and storage.');
q(5, 'What is copy folding in a DAG?',
  ['Represent a copy by attaching another variable label to the same value node', 'Replace every copy with multiplication', 'Delete the source variable', 'Move copies to the heap'], 'Represent a copy by attaching another variable label to the same value node',
  'A copy does not create a new computed value. The DAG can mark both source and destination as names for the same node.');
q(5, 'Which condition makes `x-x` simplification potentially unsafe for floating-point values?',
  ['If x is NaN, x−x is NaN rather than zero', 'Floating-point subtraction is not defined', 'x must be a string', 'The result is always x'], 'If x is NaN, x−x is NaN rather than zero',
  'IEEE arithmetic propagates NaN, so replacing x−x by 0 changes behavior when x is NaN. Signed zero and exceptions may also matter in strict modes.');
q(5, 'Why might an optimizer avoid reassociating integer addition in a language with trapping overflow?',
  ['The intermediate grouping can change whether an overflow trap occurs', 'Addition is nonassociative for all integers', 'Variables cannot be reordered', 'The grammar is left recursive'], 'The intermediate grouping can change whether an overflow trap occurs',
  'Even if final mathematical sums agree, one grouping may overflow at an intermediate step while another does not. Trapping semantics make the difference observable.');
q(5, 'What is local algebraic simplification of `x*1 + 0`?',
  ['x', '1', '0', 'x+1'], 'x',
  'Multiplication by one leaves x unchanged, and adding zero also leaves it unchanged, so the compound expression simplifies to x under the applicable arithmetic semantics.');
q(5, 'Why should an optimizer preserve evaluation of an expression that can throw an exception?',
  ['The exception is observable program behavior', 'Exceptions are lexical tokens', 'The expression is always dead', 'Control-flow graphs ignore exceptions'], 'The exception is observable program behavior',
  'Removing or moving a potentially trapping operation can change whether and when an exception occurs. Safe transformations must respect exceptional control flow.');
q(5, 'What optimization can remove a branch when its condition is a compile-time constant?',
  ['Conditional-branch simplification', 'Copy propagation only', 'Register allocation', 'Left factoring'], 'Conditional-branch simplification',
  'A known condition selects one successor. The branch can become an unconditional transfer or fall-through, and the other path may become unreachable.');
q(5, 'Why does a DAG represent repeated constants with shared leaves?',
  ['Equal constants denote the same value and need not be duplicated as distinct computations', 'Constants are always variables', 'It forces common code across procedures', 'It changes their numeric type'], 'Equal constants denote the same value and need not be duplicated as distinct computations',
  'A constant leaf can be shared by every operation using that literal value, keeping the local graph compact.');
q(5, 'What does the root-to-leaf structure of an expression DAG encode?',
  ['Operation dependencies among computed values', 'The lexical scope chain', 'The order of parser states', 'The runtime heap layout'], 'Operation dependencies among computed values',
  'An operation node points to operand nodes. The directed acyclic structure captures how intermediate values depend on earlier values and where sharing occurs.');
q(5, 'Can a local optimizer eliminate a computation whose result is used as an array store address?',
  ['No, if that address affects the observable store', 'Yes, every address computation is dead', 'Only if the array is global', 'Only after parsing'], 'No, if that address affects the observable store',
  'The address computation is necessary to determine where the store occurs. It can be simplified or reused but not removed while the store depends on it.');
q(5, 'Which transformation is copy propagation followed by dead-code elimination?',
  ['`t=x; y=t+1` becomes `y=x+1`, then remove t=x if t is unused', '`x=y` becomes `x=y+1`', 'A branch becomes a call', 'A loop becomes a token'], '`t=x; y=t+1` becomes `y=x+1`, then remove t=x if t is unused',
  'Replacing t by its source x eliminates the use of t. The assignment to t can then be removed as dead if it has no side effect.');
q(5, 'Why can a common subexpression be reused after an unrelated variable assignment?',
  ['The assignment does not redefine its operands or affect the expression’s memory/side effects', 'Any assignment preserves every expression', 'The assigned variable is always constant', 'Assignments do not change values'], 'The assignment does not redefine its operands or affect the expression’s memory/side effects',
  'An unrelated scalar assignment leaves the expression’s operands unchanged. For memory expressions, aliasing and calls still need consideration.');
q(5, 'What is the local optimizer’s treatment of an operation with undefined behavior in the source language?',
  ['It may use the language’s defined optimization assumptions, but must preserve behavior on defined executions', 'It must always preserve a result for undefined cases', 'It cannot optimize any arithmetic', 'It converts the operation to a token'], 'It may use the language’s defined optimization assumptions, but must preserve behavior on defined executions',
  'Compiler transformations are constrained by language semantics. Undefined behavior can permit aggressive transformations, while defined overflow or trapping semantics require stricter preservation.');
q(5, 'What is one risk of moving a computation before a conditional branch?',
  ['It may execute on paths where the source computation was not executed', 'It always lowers code size', 'It changes the variable’s lexical scope', 'It makes the expression regular'], 'It may execute on paths where the source computation was not executed',
  'Speculation across a branch can introduce side effects, exceptions, or invalid operations on paths that previously skipped the computation.');
q(5, 'When is speculative execution of a pure expression more likely to be safe?',
  ['When it has no side effects or traps and its operands are available', 'When it writes volatile memory', 'When it calls an unknown function', 'When it may divide by zero'], 'When it has no side effects or traps and its operands are available',
  'Pure, nontrapping computation can often be evaluated on additional paths without observable change. Operations that may trap or affect state need stronger proof.');
q(5, 'What does instruction combining do in local optimization?',
  ['Replace a short sequence of operations with an equivalent single or cheaper operation', 'Combine grammar symbols into nonterminals', 'Merge all function frames', 'Union token languages'], 'Replace a short sequence of operations with an equivalent single or cheaper operation',
  'A peephole or machine-specific pass may recognize a sequence such as multiply then add and use a fused instruction when semantics permit.');
q(5, 'Why can fused multiply-add produce a different floating-point result from separate multiply and add?',
  ['FMA rounds once, while separate operations round twice', 'FMA uses integer arithmetic', 'Separate operations have no rounding', 'The operands are evaluated in a different language'], 'FMA rounds once, while separate operations round twice',
  'A fused operation computes the product and sum with one final rounding. Separate operations round the product first, so the results can differ.');
q(5, 'Which property must a local optimization preserve?',
  ['Observable behavior for all executions defined by the source semantics', 'The exact number of source statements', 'The original variable names in machine code', 'The same intermediate temporaries'], 'Observable behavior for all executions defined by the source semantics',
  'Optimization may change instruction count and representation, but it must preserve the program’s defined observable results, effects, and control behavior.');
q(5, 'Why is a transformation that removes an unused pure temporary often safe?',
  ['The temporary has no externally observable effect and its value is unused', 'Every temporary is a source variable', 'It changes only the lexer', 'The temporary is always global'], 'The temporary has no externally observable effect and its value is unused',
  'If the producing computation is pure and the result has no uses, deleting it cannot affect program-visible behavior.');
q(5, 'What is the purpose of iterative local optimization until no changes occur?',
  ['Reach a stable form where these local rules expose no further opportunities', 'Guarantee globally optimal code', 'Prove termination of the source program', 'Remove every branch'], 'Reach a stable form where these local rules expose no further opportunities',
  'Applying simplifications repeatedly can expose new patterns. A fixed point means the selected local rewrite set has no further changes, not that global optimality is guaranteed.');
q(5, 'What does a compiler’s optimization level typically control?',
  ['Which transformations and how aggressively they are applied', 'The source language grammar', 'The number of tokens in the input', 'Whether the program is syntactically valid'], 'Which transformations and how aggressively they are applied',
  'Optimization settings select passes and trade compile time, code size, speed, and debugging behavior. They do not change the source grammar.');
q(5, 'Why may a compiler retain a seemingly redundant assignment for debugging?',
  ['It can preserve source-variable locations and step-by-step correspondence', 'Assignments are never optimized', 'The parser requires it', 'It improves lexical recognition'], 'It can preserve source-variable locations and step-by-step correspondence',
  'Debug-friendly compilation may limit transformations that make source variables difficult to track or cause execution to diverge from source-level stepping.');
q(5, 'Which local transformation is value preserving but may increase code size?',
  ['Inlining a small expression or function body at a call site', 'Deleting unreachable instructions', 'Removing a redundant jump', 'Folding constants'], 'Inlining a small expression or function body at a call site',
  'Inlining can eliminate call overhead and expose optimization opportunities, but duplicates the callee body and can increase generated code size.');
q(5, 'Why is function inlining not strictly a local basic-block transformation?',
  ['It replaces a call with code from another procedure and changes interprocedural structure', 'It only examines one instruction', 'It requires no code', 'It is lexical analysis'], 'It replaces a call with code from another procedure and changes interprocedural structure',
  'Inlining crosses procedure boundaries and may require argument substitution, control-flow integration, and return handling, beyond local DAG optimization.');
q(5, 'What does a side-effect analysis tell a local optimizer?',
  ['Whether an operation can modify state or observe externally visible effects', 'Whether a token is a keyword', 'Which grammar is LR(1)', 'How many stack frames exist'], 'Whether an operation can modify state or observe externally visible effects',
  'Effect information determines whether calls, loads, stores, and expressions can be removed, reordered, or reused safely.');
q(5, 'If two expressions use the same operands but one is integer addition and the other floating addition, can they share a DAG node?',
  ['Not unless their operation semantics and types are identical', 'Always because the symbol is +', 'Never if operands have names', 'Only when both are constants'], 'Not unless their operation semantics and types are identical',
  'The operation node must include type and semantics. Integer and floating addition can have different width, overflow, rounding, and exception behavior.');
q(5, 'What is the result of folding `2^3` at compile time if exponentiation is a defined pure operator?',
  ['8', '6', '5', '23'], '8',
  'Constant folding applies the operator to known literal operands according to its defined semantics: two raised to the third power is eight.');
q(5, 'Why is `x*0` simplification different for an integer expression and an expression with a function call operand?',
  ['The call may have effects even though the product value is zero', 'Integers cannot be multiplied by zero', 'Functions are not expressions', 'The lexer treats them differently'], 'The call may have effects even though the product value is zero',
  'The arithmetic result can be simplified, but evaluation of the call may be observable. A correct transformation must preserve that evaluation if the source semantics require it.');
q(5, 'A basic block ends with a branch. Why does local CSE stop at the block boundary?',
  ['A different path may intervene and global value availability must be analyzed', 'Expressions cannot cross labels', 'Variables cease to exist at labels', 'The branch resets all registers'], 'A different path may intervene and global value availability must be analyzed',
  'Across blocks, values may be redefined on some paths or unavailable on others. Global data-flow analysis is needed to establish safe availability.');
q(5, 'What is the role of a dominator in deciding whether a computation is available at a program point?',
  ['A dominating computation executes on every path to that point', 'It marks a lexical token', 'It specifies variable type', 'It stores a call’s return value'], 'A dominating computation executes on every path to that point',
  'If block D dominates block N, every path from entry to N passes through D. This property supports safe code placement and global CSE reasoning.');
q(5, 'Why can removing a redundant load be unsafe if memory is modified by an unknown call?',
  ['The call may change the loaded location through an alias', 'Calls cannot access memory', 'Loads are always volatile', 'The variable name changes'], 'The call may change the loaded location through an alias',
  'An unknown function can write through a pointer or modify globals. Unless effects or alias information rule this out, a later load may observe a different value.');
q(5, 'Which is the best criterion for replacing a repeated expression with a saved temporary?',
  ['Same operator semantics, same operand values, and no intervening invalidating effects', 'Same printed text only', 'Same source line', 'Same variable names regardless of assignments'], 'Same operator semantics, same operand values, and no intervening invalidating effects',
  'Correct reuse requires semantic equivalence at the two program points. Textual similarity alone ignores redefinitions, memory effects, and type-specific behavior.');
q(5, 'What is a local optimization’s effect on the source program’s parse tree?',
  ['It generally operates on an intermediate representation after parsing, not by rewriting the parse tree directly', 'It always changes the grammar', 'It removes the lexer', 'It modifies the source tokenization'], 'It generally operates on an intermediate representation after parsing, not by rewriting the parse tree directly',
  'Optimization typically works on AST, IR, or machine instructions. Parsing has already established program structure and is not rerun for each local rewrite.');
q(5, 'Why can dead-code elimination follow constant branch simplification?',
  ['The untaken branch becomes unreachable and its computations have no effect', 'The branch creates a new symbol table', 'Constants are removed by the lexer', 'Dead code causes an LR conflict'], 'The untaken branch becomes unreachable and its computations have no effect',
  'Once a constant condition selects one path, the other path cannot execute. Its instructions can be removed unless special metadata or initialization semantics require retaining them.');
q(5, 'What is a local optimization’s fixed point?',
  ['A representation to which none of the repeatedly applied selected local rewrites make further changes', 'A value that is always zero', 'A loop that runs forever', 'The first parser state'], 'A representation to which none of the repeatedly applied selected local rewrites make further changes',
  'A fixed point indicates stabilization under a chosen pass set. It does not imply the generated code is globally optimal or that every possible optimization was applied.');

// Topic 7: forward/backward data flow, fixed points, liveness, and constants.
q(6, 'For a basic block B, what does LIVEOUT[B] represent?',
  ['Variables live immediately after B', 'Variables defined only in B', 'All variables declared in the procedure', 'Constants used inside B'], 'Variables live immediately after B',
  'A variable is live at a point if its current value may be used along some path before being redefined. LIVEOUT describes this at the block exit.');
q(6, 'For backward liveness analysis, which equation is standard?',
  ['IN[B]=USE[B] ∪ (OUT[B]−DEF[B])', 'IN[B]=DEF[B] ∪ (OUT[B]−USE[B])', 'OUT[B]=GEN[B] ∩ IN[B]', 'IN[B]=OUT[B]∩DEF[B]'], 'IN[B]=USE[B] ∪ (OUT[B]−DEF[B])',
  'A variable is live at block entry if used before any definition in B, or if live at exit and not killed by a definition in B.');
q(6, 'For liveness, how is OUT[B] computed from successor blocks?',
  ['The union of IN sets of all successors of B', 'The intersection of DEF sets of predecessors', 'The complement of USE[B]', 'The union of GEN sets only'], 'The union of IN sets of all successors of B',
  'If a variable is live at entry to any successor, its value may be needed after B. Therefore OUT is the union over successor IN sets.');
q(6, 'Why is liveness a backward data-flow analysis?',
  ['Information about future uses propagates from successors toward predecessors', 'It follows source text in reverse lexicographic order', 'It analyzes only definitions', 'Its transfer function is always intersection'], 'Information about future uses propagates from successors toward predecessors',
  'Whether a value is needed at a point depends on later uses. The equations therefore propagate information backward from block exits to entries.');
q(6, 'For block B with USE={x}, DEF={y}, and OUT={y,z}, what is IN[B]?',
  ['{x,z}', '{x,y,z}', '{y}', '{x}'], '{x,z}',
  'IN=USE∪(OUT−DEF)={x}∪({y,z}−{y})={x,z}. The definition of y in B kills its prior value.');
q(6, 'In liveness analysis, a definition of x in block B removes which value from propagated OUT information?',
  ['The value of x that existed before the definition', 'Every variable in OUT', 'The newly defined value of x', 'All variables used in B'], 'The value of x that existed before the definition',
  'DEF kills the incoming value of x because the block overwrites it. If x is used before that definition, x still appears through USE.');
q(6, 'What does USE[B] contain in standard liveness equations?',
  ['Variables used in B before any definition of them in B', 'All variables assigned in B', 'Variables live only after B', 'All constants in the program'], 'Variables used in B before any definition of them in B',
  'A use-before-def needs the incoming value from outside the block. Uses after a local definition do not require the incoming value.');
q(6, 'For block code `x=1; y=x+z`, which variables are in USE[B]?',
  ['{z}', '{x,z}', '{x,y,z}', '{y}'], '{z}',
  'x is defined before its use in the block, so its incoming value is not needed. z is used without a prior block definition and belongs to USE.');
q(6, 'For block code `x=y; y=3`, which variables are in DEF[B]?',
  ['{x,y}', '{y}', '{x}', '∅'], '{x,y}',
  'Both x and y are assigned in the block. DEF includes variables defined anywhere in the block, while USE separately tracks use-before-def.');
q(6, 'What is a reaching definition of variable x at a program point?',
  ['A definition of x that may reach the point along a path without another definition of x', 'Any declaration of x in the source', 'A use of x after the point', 'A constant assigned to any variable'], 'A definition of x that may reach the point along a path without another definition of x',
  'A definition reaches a point if there exists a path from that definition to the point with no intervening redefinition of the same variable.');
q(6, 'Is reaching-definitions analysis forward or backward?',
  ['Forward', 'Backward', 'Neither; it is lexical', 'It alternates direction by token'], 'Forward',
  'Definitions flow from where they are generated toward later program points, so the analysis propagates information from predecessors to successors.');
q(6, 'For reaching definitions, what is the usual block OUT equation?',
  ['OUT[B]=GEN[B] ∪ (IN[B]−KILL[B])', 'OUT[B]=USE[B] ∪ (IN[B]−DEF[B])', 'OUT[B]=IN[B]∩KILL[B]', 'OUT[B]=GEN[B]−IN[B]'], 'OUT[B]=GEN[B] ∪ (IN[B]−KILL[B])',
  'Definitions generated in B reach its exit, while incoming definitions killed by assignments in B are removed.');
q(6, 'For reaching definitions, how is IN[B] usually computed?',
  ['The union of OUT sets of predecessor blocks', 'The intersection of successor IN sets', 'The complement of GEN[B]', 'The union of USE sets'], 'The union of OUT sets of predecessor blocks',
  'A definition reaches block B if it reaches along any incoming control-flow path, so the may-analysis combines predecessor OUT sets by union.');
q(6, 'Why does a reaching-definitions analysis use union at a join?',
  ['A definition may reach along any predecessor path', 'A definition must reach along every path', 'Definitions are backward facts', 'Union removes all ambiguity'], 'A definition may reach along any predecessor path',
  'Reaching definitions is a may analysis: if one path carries a definition to the join, it is included. The union represents all possible reaching definitions.');
q(6, 'What does KILL[B] contain for reaching definitions?',
  ['Definitions of variables that are reassigned in B, generated elsewhere', 'Definitions generated in B only', 'Variables used before definition', 'All successor blocks'], 'Definitions of variables that are reassigned in B, generated elsewhere',
  'An assignment to x kills previous definitions of x because they cannot reach past the assignment. GEN holds the new definitions made in B.');
q(6, 'What is an available expression at a program point?',
  ['An expression already computed on every path to the point and whose operands remain unchanged', 'An expression computed on at least one path', 'Any expression appearing in the grammar', 'A variable live at function exit'], 'An expression already computed on every path to the point and whose operands remain unchanged',
  'Available expressions is a must analysis used for global CSE. The expression must have been evaluated on all paths and not invalidated by operand redefinitions.');
q(6, 'Is available-expressions analysis a forward or backward analysis?',
  ['Forward', 'Backward', 'Only intraprocedural lexical', 'Neither'], 'Forward',
  'An expression becomes available after it is computed and remains available as control flows forward until an operand is redefined.');
q(6, 'At a CFG join, how are available-expression facts usually combined?',
  ['By intersection of predecessor OUT sets', 'By union of predecessor OUT sets', 'By complement', 'By concatenating sets'], 'By intersection of predecessor OUT sets',
  'An expression is available only if it is available along every incoming path, so the must analysis intersects predecessor facts.');
q(6, 'What invalidates an available expression x+y?',
  ['A definition of x or y', 'A use of z', 'A branch that preserves both operands', 'A comment'], 'A definition of x or y',
  'The previous computed result no longer equals a recomputation if either operand changes. Assignments to unrelated variables do not kill it.');
q(6, 'What does constant propagation determine?',
  ['Whether a variable has a known constant value at a program point', 'Whether every expression is available', 'Which variables are live at exit only', 'The number of activation records'], 'Whether a variable has a known constant value at a program point',
  'The analysis tracks abstract values such as a specific constant, unknown, or not-yet-reached state and propagates them through assignments and control flow.');
q(6, 'At a join where x=1 on one predecessor and x=1 on another, what constant fact can be assigned to x?',
  ['x is constant 1', 'x is unknown because paths differ', 'x is undefined', 'x is live only'], 'x is constant 1',
  'Both paths provide the same constant, so the merge retains the fact x=1. Constant propagation loses precision only when incoming values disagree or are unknown.');
q(6, 'At a join where x=1 on one predecessor and x=2 on another, what is the merged value for x in a simple constant-propagation lattice?',
  ['Not a constant / overdefined', 'Constant 1', 'Constant 2', 'Unreachable'], 'Not a constant / overdefined',
  'The value depends on which path executed, so no single constant represents x after the join. The analysis marks it nonconstant or overdefined.');
q(6, 'What does the lattice value “unreachable” or bottom often represent in constant propagation?',
  ['No execution path has yet reached this program point', 'Every possible integer value', 'The constant zero', 'A live variable'], 'No execution path has yet reached this program point',
  'Bottom represents lack of information because the point is not known to be reachable yet. It differs from overdefined, which means many values are possible.');
q(6, 'Why do data-flow analyses iterate equations to a fixed point?',
  ['Facts circulate through loops and can require repeated propagation until stable', 'The CFG changes every iteration', 'Variables are re-tokenized', 'A fixed point means all values are constants'], 'Facts circulate through loops and can require repeated propagation until stable',
  'A loop may carry facts back to earlier blocks. Repeated transfer and merge operations continue until no IN or OUT set changes.');
q(6, 'For a forward may analysis, what is a common merge operator at a join?',
  ['Union', 'Intersection', 'Set difference only', 'Arithmetic addition'], 'Union',
  'A may analysis records facts that can hold on at least one path. The union of predecessor facts preserves possibilities from every path.');
q(6, 'For a forward must analysis, what is a common merge operator at a join?',
  ['Intersection', 'Union', 'Symmetric difference', 'Concatenation'], 'Intersection',
  'A must fact must hold on every incoming path. Intersection retains only facts common to all predecessor sets.');
q(6, 'Why is liveness a may analysis?',
  ['A variable is live if it may be used along some future path before redefinition', 'It must be used on every future path', 'It concerns only constants', 'It flows forward from definitions'], 'A variable is live if it may be used along some future path before redefinition',
  'If any possible path needs the current value, the value must be preserved. Therefore successor live sets combine by union.');
q(6, 'Why is available-expressions analysis a must analysis?',
  ['Reuse is safe only when the expression has been computed on every path', 'It is enough that one path computed it', 'Expressions flow backward', 'It tracks variable definitions only'], 'Reuse is safe only when the expression has been computed on every path',
  'At a join, a value from only one path cannot safely replace recomputation on another. Intersection ensures availability on all paths.');
q(6, 'For a block B, if `USE[B]={a}`, `DEF[B]={b}`, and `OUT[B]={a,b,c}`, what is IN[B]?',
  ['{a,c}', '{a,b,c}', '{b}', '{c}'], '{a,c}',
  'IN=USE∪(OUT−DEF)={a}∪({a,b,c}−{b})={a,c}. b’s incoming value is overwritten in B.');
q(6, 'A variable x is defined in B and also used earlier in B before that definition. Does x belong to USE[B]?',
  ['Yes', 'No, because it is defined somewhere in B', 'Only if x is global', 'Only if B has a loop'], 'Yes',
  'USE records a use that occurs before any definition in the block. A later definition does not erase the need for x’s incoming value at the earlier use.');
q(6, 'For `x=1; y=x; z=y`, what is USE[B]?',
  ['∅', '{x}', '{y}', '{x,y,z}'], '∅',
  'Every use of x and y follows a definition within the same block, and z is only defined. No incoming variable value is needed.');
q(6, 'For `y=x; x=1`, what is USE[B]?',
  ['{x}', '∅', '{y}', '{x,y}'], '{x}',
  'The first instruction uses x before the block defines it. y is defined, not used, so only x belongs to USE.');
q(6, 'In backward liveness, what is the boundary condition at a procedure exit when no variables are live beyond it?',
  ['OUT[exit]=∅', 'IN[exit]=all variables', 'OUT[exit]=all definitions', 'IN[exit]=∅ always'], 'OUT[exit]=∅',
  'At a terminal exit, no later program point uses local values, so the live-out set is empty unless return values or externally observable state are modeled as uses.');
q(6, 'How does a use after a block affect liveness before the block?',
  ['It propagates backward through OUT and IN unless killed by a definition', 'It has no effect before the block', 'It adds the variable to every DEF set', 'It removes all predecessor edges'], 'It propagates backward through OUT and IN unless killed by a definition',
  'A future use makes the current value live backward until an assignment overwrites it or the value becomes otherwise irrelevant.');
q(6, 'What is the effect of a definition of x before all uses of x in a block on incoming liveness of x?',
  ['It kills the incoming value, so x need not be live-in solely for those later uses', 'It makes the old x live-in', 'It adds x to USE', 'It makes all variables live'], 'It kills the incoming value, so x need not be live-in solely for those later uses',
  'The block supplies a new value before the uses. The previous value from before block entry is irrelevant unless used earlier in the block.');
q(6, 'A variable is live at a point if what condition holds?',
  ['Its current value may be read along some path before being redefined', 'It is declared in the current function', 'It has a constant value', 'It was assigned at least once'], 'Its current value may be read along some path before being redefined',
  'Liveness is about whether the current definition can affect a future use. A declared or previously assigned variable may still be dead if overwritten before use.');
q(6, 'Why is liveness useful for register allocation?',
  ['Values with overlapping live ranges cannot share the same register', 'Live variables must be placed on the heap', 'It determines parser states', 'It removes all temporaries automatically'], 'Values with overlapping live ranges cannot share the same register',
  'Liveness identifies when each value must remain available. Interfering live ranges constrain register sharing, while nonoverlapping values can reuse a register.');
q(6, 'At a program point, x and y are both live. What does that imply for simple register allocation?',
  ['They generally cannot occupy the same register if both distinct values are needed', 'They must be constants', 'One is necessarily dead', 'They must be stored globally'], 'They generally cannot occupy the same register if both distinct values are needed',
  'Simultaneously live distinct values interfere because overwriting one register would destroy a value needed later. Coalescing or value equality can alter this only with proof.');
q(6, 'What is a live range?',
  ['The set of program points where a particular value may be needed', 'The lexical length of a variable name', 'The lifetime of a source file', 'The range of DFA states'], 'The set of program points where a particular value may be needed',
  'A value’s live range begins at its definition and extends through paths to its last use, accounting for control flow and redefinitions.');
q(6, 'What is a reaching definition analysis used for?',
  ['Determine which assignments may supply a variable’s value at a point', 'Find which variables are live after return only', 'Tokenize assignment statements', 'Determine heap fragmentation'], 'Determine which assignments may supply a variable’s value at a point',
  'The analysis tracks definitions along CFG paths and supports constant propagation, use-definition chains, and other optimizations.');
q(6, 'If block B assigns x and no later definition of x occurs before block C, can B’s definition reach C?',
  ['Yes, if there is a CFG path from B to C with no intervening definition of x', 'No, definitions never cross blocks', 'Only if C is a predecessor of B', 'Only if x is constant'], 'Yes, if there is a CFG path from B to C with no intervening definition of x',
  'Reaching definitions follows paths through the CFG. Any intervening assignment to x kills B’s definition along that path.');
q(6, 'In a reaching-definitions analysis, why is the entry IN set often empty?',
  ['No program-local definitions reach the procedure before its entry', 'Every variable is undefined forever', 'The analysis is backward', 'All definitions are killed at entry'], 'No program-local definitions reach the procedure before its entry',
  'The entry has no predecessor within the procedure, so its initial set is empty unless parameters or globals are modeled as initial definitions.');
q(6, 'For a reaching-definitions block with GEN={d3} and KILL={d1,d2}, IN={d1,d2,d4}, what is OUT?',
  ['{d3,d4}', '{d1,d2,d3,d4}', '{d1,d2}', '{d3}'], '{d3,d4}',
  'OUT=GEN∪(IN−KILL)={d3}∪({d1,d2,d4}−{d1,d2})={d3,d4}.');
q(6, 'Why does a reaching-definitions analysis need to include multiple definitions of the same variable at a join?',
  ['Different control-flow paths may carry different last assignments', 'Variables can have no definitions', 'The analysis is a must analysis', 'All paths execute every block'], 'Different control-flow paths may carry different last assignments',
  'At a branch join, one path may execute one assignment and another path a different assignment. Both can reach the join, so union retains both possibilities.');
q(6, 'What does a use-definition chain associate?',
  ['A variable use with definitions that may reach it', 'A token with its DFA state', 'A block with its successor labels only', 'A type with an activation record'], 'A variable use with definitions that may reach it',
  'Use-def information links each use to potential source assignments, supporting optimization and debugging analyses.');
q(6, 'What is an available expression’s GEN set for a block?',
  ['Expressions computed in the block and not invalidated later within it', 'All expressions used before definition', 'All variables assigned in successors', 'Expressions killed by every predecessor'], 'Expressions computed in the block and not invalidated later within it',
  'GEN contains expressions that are guaranteed to be available at block exit due to computation in the block, accounting for later operand redefinitions.');
q(6, 'What is an available expression’s KILL set for a block?',
  ['Expressions whose operands are redefined in the block', 'Expressions generated by the block', 'Variables live at exit', 'All constants'], 'Expressions whose operands are redefined in the block',
  'If an operand changes, any previously computed expression containing it is no longer guaranteed to have its current value.');
q(6, 'For available expressions, what is a typical IN equation?',
  ['IN[B]=∩ OUT[P] over predecessors P', 'IN[B]=∪ OUT[S] over successors S', 'IN[B]=USE[B]−DEF[B]', 'IN[B]=GEN[B]∪KILL[B]'], 'IN[B]=∩ OUT[P] over predecessors P',
  'An expression must be available on every incoming path, so predecessor OUT sets are intersected. The entry boundary is commonly initialized to the universe of expressions for a must analysis.');
q(6, 'Why is the entry boundary for available expressions commonly initialized to the universe?',
  ['It supports the greatest fixed point for a must analysis, with facts removed when not guaranteed', 'No expressions are available at any point', 'The analysis is a may analysis', 'The entry executes all expressions'], 'It supports the greatest fixed point for a must analysis, with facts removed when not guaranteed',
  'Must analyses often begin optimistically with all candidate facts and iteratively remove those not supported by every path. The precise boundary is defined by the problem formulation.');
q(6, 'What direction does reaching-definitions information flow?',
  ['Forward from definitions toward later points', 'Backward from uses to definitions only', 'From exits to entry only', 'Across tokens only'], 'Forward from definitions toward later points',
  'Definitions are generated at assignments and propagated along control-flow edges to successor blocks.');
q(6, 'What direction does available-expressions information flow?',
  ['Forward', 'Backward', 'Only from exits', 'It has no direction'], 'Forward',
  'An expression becomes available after it is evaluated, then remains available forward until its operands are redefined.');
q(6, 'What direction does liveness information flow?',
  ['Backward from future uses', 'Forward from definitions only', 'Only from entry', 'Across lexical tokens in reverse'], 'Backward from future uses',
  'A value is needed because of later uses, so live facts propagate from successors to predecessors.');
q(6, 'What is a data-flow framework’s transfer function?',
  ['A function mapping facts at one side of a block to facts at the other side', 'A parser transition on a terminal', 'A conversion from source to machine code', 'A register calling convention'], 'A function mapping facts at one side of a block to facts at the other side',
  'The transfer function describes how executing a block changes the analysis facts, often using GEN/KILL sets or statement-level equations.');
q(6, 'What is a monotone data-flow framework property useful for?',
  ['Ensuring iterative solution converges over a finite-height lattice under standard conditions', 'Guaranteeing the program terminates', 'Making every analysis exact for all paths', 'Removing the need for a CFG'], 'Ensuring iterative solution converges over a finite-height lattice under standard conditions',
  'Monotone transfer and meet operations over a finite-height lattice ensure iterative fixed-point algorithms stabilize, though the result is an abstraction of program behavior.');
q(6, 'What is the difference between a may analysis and a must analysis?',
  ['May records facts true on some path; must records facts true on every path', 'May is backward and must is forward always', 'May uses intersection; must uses union', 'There is no difference'], 'May records facts true on some path; must records facts true on every path',
  'The distinction determines how information merges at control-flow joins: union for many may analyses and intersection for many must analyses.');
q(6, 'Which data-flow fact is typically a may property?',
  ['A definition may reach a point', 'An expression is available on every path', 'A variable is constant on every path', 'A value is initialized on all paths'], 'A definition may reach a point',
  'Reaching definitions asks whether there exists a path on which a definition survives, so it is a may analysis and uses union at joins.');
q(6, 'Which data-flow fact is typically a must property?',
  ['An expression is available on all paths to a point', 'A definition reaches on some path', 'A variable may be live on some path', 'A call may modify memory'], 'An expression is available on all paths to a point',
  'Safe reuse requires the expression to have been computed along every possible path. Thus availability is a must fact.');
q(6, 'What is constant propagation’s abstract value when a variable can hold different constants on different paths?',
  ['Overdefined or nonconstant', 'One arbitrary constant', 'Unreachable', 'Always zero'], 'Overdefined or nonconstant',
  'At a join, differing constants cannot be represented as one constant. The analysis marks the value as nonconstant or overdefined.');
q(6, 'If a block is unreachable, what constant-propagation state may be assigned to its variables?',
  ['Unreachable/bottom state', 'Overdefined for every variable', 'Constant zero', 'Live'], 'Unreachable/bottom state',
  'No execution reaches the block, so its variable values do not constrain reachable successors. A bottom state distinguishes this from reachable but unknown values.');
q(6, 'For constant propagation, what is the join of constant 4 and constant 4?',
  ['Constant 4', 'Overdefined', 'Unreachable', 'Constant 8'], 'Constant 4',
  'Both incoming paths agree on the same constant, so the merged abstract value remains that constant.');
q(6, 'When two incoming paths provide different literal values for x, what is the constant-propagation merge?',
  ['Overdefined', 'Constant 4', 'Constant 5', 'Unreachable'], 'Overdefined',
  'The variable can have either value depending on the path, so no single constant is valid after the join.');
q(6, 'What does a constant-propagation transfer do for assignment `x=7`?',
  ['Set the abstract value of x to constant 7', 'Set x to overdefined necessarily', 'Kill every variable’s value', 'Set x to unreachable'], 'Set the abstract value of x to constant 7',
  'A literal assignment establishes a known constant for x, regardless of its previous abstract value.');
q(6, 'What does constant propagation do for `x=y+2` when y is known constant 3?',
  ['Set x to constant 5', 'Set x to 3', 'Set x to overdefined always', 'Set y to 5'], 'Set x to constant 5',
  'The transfer evaluates the expression abstractly: y=3 makes y+2 equal to 5, so x receives that constant if arithmetic semantics permit folding.');
q(6, 'What happens to x’s constant fact after assignment `x=input()`?',
  ['x becomes overdefined or unknown unless input is constrained', 'x remains its old constant', 'x becomes zero', 'The block becomes unreachable'], 'x becomes overdefined or unknown unless input is constrained',
  'The input value is not known statically, so the prior constant fact is killed and x is treated as nonconstant.');
q(6, 'What is common-subexpression elimination across basic blocks based on?',
  ['Available-expression information and control-flow paths', 'Token priority only', 'The number of parser states', 'Stack allocation'], 'Available-expression information and control-flow paths',
  'An expression can be reused globally when it is available at the use along every incoming path and its operands remain unchanged.');
q(6, 'At a join, an expression computed on only one predecessor is not available globally because what?',
  ['The other path reaches the join without computing it', 'The expression is necessarily invalid', 'A CFG cannot have joins', 'Expressions are backward facts'], 'The other path reaches the join without computing it',
  'A global replacement must be valid on all executions reaching the point. One path lacking the computation means the expression is not available on every path.');
q(6, 'How does a definition of operand x affect available expression `x+y`?',
  ['It kills the availability of x+y', 'It generates x+y', 'It makes y dead', 'It does not affect any expression'], 'It kills the availability of x+y',
  'After x changes, the previously computed sum corresponds to an old value and cannot stand for the current x+y.');
q(6, 'What is the main purpose of liveness equations in dead-code elimination?',
  ['Determine whether an assigned value is used in the future', 'Find all constants', 'Compute lexical scope', 'Choose grammar productions'], 'Determine whether an assigned value is used in the future',
  'An assignment whose result is not live afterward can be removed if its operation has no side effects or traps.');
q(6, 'For statement `x=y+z`, what are the statement-level USE and DEF sets?',
  ['USE={y,z}, DEF={x}', 'USE={x}, DEF={y,z}', 'USE={x,y,z}, DEF=∅', 'USE=∅, DEF={y,z}'], 'USE={y,z}, DEF={x}',
  'The right-hand side reads y and z, while the assignment defines x. These sets feed block-level liveness transfer.');
q(6, 'For statement `x=x+1`, does x belong to USE and DEF?',
  ['Yes, it is both used and defined', 'Only USE', 'Only DEF', 'Neither'], 'Yes, it is both used and defined',
  'The old value of x is read in the right-hand side and a new value is assigned on the left. Statement-level analysis therefore includes x in both sets.');
q(6, 'When scanning a block backward to compute USE and DEF, how should `x=...` affect prior uses?',
  ['The assignment kills later need for the incoming x unless x was used earlier before this definition', 'It makes every variable dead', 'It adds x to USE unconditionally', 'It removes x from all future OUT sets'], 'The assignment kills later need for the incoming x unless x was used earlier before this definition',
  'A definition satisfies uses after it within the block. If x is used before the definition, however, that earlier use still makes x live-in.');
q(6, 'What is a fixed point of data-flow equations?',
  ['A set of IN/OUT facts unchanged by another application of all transfer and merge functions', 'A CFG node with no successors', 'A constant variable', 'A grammar start symbol'], 'A set of IN/OUT facts unchanged by another application of all transfer and merge functions',
  'At a fixed point, equations are simultaneously satisfied. Further iteration cannot add or remove facts under the chosen analysis.');
q(6, 'Why can worklist algorithms speed up data-flow analysis?',
  ['They revisit only blocks affected by changed predecessor or successor facts', 'They remove all equations', 'They calculate exact runtime paths', 'They avoid building a CFG'], 'They revisit only blocks affected by changed predecessor or successor facts',
  'A worklist schedules blocks whose inputs may have changed, avoiding repeated evaluation of unaffected blocks while still converging to the fixed point.');
q(6, 'For a backward analysis, when should predecessors be revisited after a block’s IN fact changes?',
  ['When the changed fact can affect their OUT equations', 'Never', 'Only at end of compilation', 'Only when a token is reclassified'], 'When the changed fact can affect their OUT equations',
  'Backward transfer uses successor information. A change in a block’s entry/exit facts may propagate to predecessor blocks, which are then reprocessed.');
q(6, 'What does a control-flow predecessor set contain?',
  ['Blocks with edges entering the current block', 'Blocks reached from the current block', 'Variables used in the block', 'Definitions killed by the block'], 'Blocks with edges entering the current block',
  'Predecessors are incoming neighbors in the CFG. Forward analyses commonly merge their OUT facts to form a block’s IN facts.');
q(6, 'What does a control-flow successor set contain?',
  ['Blocks reachable by one outgoing edge from the current block', 'Blocks that always execute before it', 'All variables defined later', 'The function’s callers'], 'Blocks reachable by one outgoing edge from the current block',
  'Successors are outgoing neighbors. Backward analyses commonly merge successor IN facts to form a block’s OUT facts.');
q(6, 'Why can a loop require multiple liveness iterations?',
  ['A use near the loop header can make a value live backward through the loop back edge', 'Liveness ignores back edges', 'Every loop defines every variable', 'The equations are nonlinear'], 'A use near the loop header can make a value live backward through the loop back edge',
  'Information propagates around cycles. Repeated updates continue until the loop-carried live facts stabilize.');
q(6, 'What does a GEN set represent in a forward data-flow analysis?',
  ['Facts created by executing the block', 'Facts that are always removed', 'Variables used only before definition', 'All facts at procedure exit'], 'Facts created by executing the block',
  'GEN summarizes facts introduced within a block, such as new reaching definitions or expressions computed and still available at block exit.');
q(6, 'What does a KILL set represent?',
  ['Facts invalidated by executing the block', 'Facts generated by every predecessor', 'The variables returned from a function', 'All unreachable blocks'], 'Facts invalidated by executing the block',
  'KILL captures incoming facts that no longer hold after the block, such as earlier definitions of a variable that is reassigned.');
q(6, 'For reaching definitions, if a block assigns x twice, which definition belongs to GEN at block exit?',
  ['The last assignment to x in the block', 'Both assignments always', 'The first assignment only', 'Neither definition'], 'The last assignment to x in the block',
  'The first assignment is killed by the second before block exit. Only the final definition can reach successors from this block.');
q(6, 'For reaching definitions, what does an assignment to x kill?',
  ['All other definitions of x that may enter the block', 'All definitions of every variable', 'Uses of x in successors', 'The new definition it generates'], 'All other definitions of x that may enter the block',
  'After the assignment, prior definitions of x cannot reach past that point. Definitions of unrelated variables remain unaffected.');
q(6, 'What is the role of an initial/boundary condition in data-flow analysis?',
  ['Specify facts at entry or exit where the CFG has no ordinary predecessor/successor', 'Define the source grammar', 'Choose token patterns', 'Determine register names'], 'Specify facts at entry or exit where the CFG has no ordinary predecessor/successor',
  'Boundary values seed the iterative equations. For example, reaching definitions often starts with no definitions at entry, while liveness uses an empty exit set.');
q(6, 'Why can data-flow results be conservative rather than exact?',
  ['The analysis merges paths and abstracts values to remain computable', 'The compiler lacks a parser', 'Every CFG is acyclic', 'All variables are constants'], 'The analysis merges paths and abstracts values to remain computable',
  'Static analyses approximate potentially many executions. Conservative results preserve soundness, sometimes retaining extra values or refusing an optimization that would be safe on actual runs.');
q(6, 'What does soundness mean for a liveness analysis used in register allocation?',
  ['It must not incorrectly declare a value dead if a future use can observe it', 'It must mark every variable live forever', 'It must compute source types', 'It guarantees optimal register assignment'], 'It must not incorrectly declare a value dead if a future use can observe it',
  'A sound analysis may overapproximate liveness, causing extra register pressure, but must avoid losing values that the program can use.');
q(6, 'What is the consequence of an overly conservative liveness result?',
  ['Fewer optimization opportunities or more register spills, but correctness is retained', 'Incorrect program results necessarily', 'Every variable is deleted', 'The CFG becomes ambiguous'], 'Fewer optimization opportunities or more register spills, but correctness is retained',
  'Overestimating live values uses more registers than necessary and may cause spills. It is safe but less efficient.');
q(6, 'What does a data-flow fact at a block boundary summarize?',
  ['An abstract property of program states at that control-flow point', 'The full concrete state for every possible execution', 'Only the lexical token stream', 'The parse tree shape'], 'An abstract property of program states at that control-flow point',
  'Data-flow sets summarize properties such as possible definitions, live values, or available expressions rather than enumerating all runtime states.');
q(6, 'Which use of live-variable information is most direct?',
  ['Decide whether an assignment’s destination value is used later', 'Resolve an overloaded identifier', 'Calculate a regular expression', 'Choose a grammar production'], 'Decide whether an assignment’s destination value is used later',
  'If the destination is not live after an assignment and the operation has no side effects, the assignment can be eliminated.');
q(6, 'At a branch join, x is live on one successor but not the other. Is x live-out of the branch block?',
  ['Yes, because liveness uses the union of successor IN sets', 'No, because it is not live on every successor', 'Only if x is constant', 'The result is undefined'], 'Yes, because liveness uses the union of successor IN sets',
  'A value must be preserved if any possible path uses it. Union includes x when at least one successor requires it.');
q(6, 'At a branch join, expression e is available on one predecessor but not the other. Is e available at the join?',
  ['No, because availability requires intersection across predecessors', 'Yes, because one path computed it', 'Only if both paths are loops', 'Always'], 'No, because availability requires intersection across predecessors',
  'Safe global reuse requires e to have been computed on every path. One predecessor lacking e removes it from the intersection.');
q(6, 'What is the effect of an assignment `x=y` on liveness when processing backward?',
  ['Add y as a use and kill x as a prior value', 'Add x and y to DEF', 'Kill y and add x', 'No change'], 'Add y as a use and kill x as a prior value',
  'The right side reads y, making its incoming value live; the left side defines x, so the old x value is overwritten.');
q(6, 'For statement `x=y+z`, what is the backward transfer on a live set L after the statement?',
  ['(L−{x})∪{y,z}', '(L−{y,z})∪{x}', 'L∪{x,y,z}', 'L−{x,y,z}'], '(L−{x})∪{y,z}',
  'The assignment kills the old value of x and generates uses of y and z. Thus live-before equals live-after without x, plus y and z.');
q(6, 'Why does a branch condition contribute variables to USE of its block?',
  ['The condition reads those values to choose a successor', 'Branches define every variable', 'The condition is a constant by syntax', 'CFG edges contain no variables'], 'The condition reads those values to choose a successor',
  'Variables tested in a conditional branch affect control flow. Their values are needed at the branch, so they are uses in liveness analysis.');
q(6, 'What is a reaching-definition kill set for an assignment to x?',
  ['All definitions of x except the current one that may reach the block', 'Every use of x', 'All definitions of y for y≠x', 'The current generated assignment'], 'All definitions of x except the current one that may reach the block',
  'The assignment supersedes earlier x definitions. It generates its own definition while killing competing prior definitions of x.');
q(6, 'A block contains `x=1; if c goto L`. What reaching definition of x leaves the block?',
  ['The definition from x=1', 'Any earlier definition of x only', 'No definition because of the branch', 'A definition from L'], 'The definition from x=1',
  'The assignment generates a new x definition, and the conditional branch does not redefine x. That definition reaches either successor unless a later assignment intervenes.');
q(6, 'Why can reaching definitions be used to identify a constant assignment at a use?',
  ['If all reaching definitions assign the same constant, the value is known', 'Any reaching definition makes the value constant', 'Definitions are irrelevant to values', 'It only tracks live ranges'], 'If all reaching definitions assign the same constant, the value is known',
  'If every possible last assignment to the variable gives the same literal, the compiler can conclude the variable has that constant at the use.');
q(6, 'What is the relation between constant propagation and reaching definitions?',
  ['Constant propagation can use definition/value information to determine constants at uses', 'They are identical analyses in every formulation', 'Reaching definitions flows backward', 'Constant propagation ignores assignments'], 'Constant propagation can use definition/value information to determine constants at uses',
  'Reaching definitions records candidate assignments; constant propagation tracks abstract values directly. Both reason about how assignments affect values across control flow.');
q(6, 'Why is a loop’s constant-propagation result often initially unknown and later overdefined?',
  ['The loop-carried value may change each iteration and the fixed point reflects multiple values', 'Loops contain no assignments', 'The entry block is unreachable', 'Constants cannot flow through CFGs'], 'The loop-carried value may change each iteration and the fixed point reflects multiple values',
  'An induction variable updated in the loop takes multiple values. Iteration propagates this fact around the back edge until the analysis marks it nonconstant.');
q(6, 'What is the value of x after a reachable block executes `x=6` regardless of predecessor values?',
  ['Constant 6', 'The predecessor’s value', 'Overdefined by definition', 'Unreachable'], 'Constant 6',
  'The assignment overwrites x with a literal, so the outgoing abstract value is constant six regardless of incoming x.');
q(6, 'Why might a compiler use a topological order for a forward data-flow analysis on an acyclic CFG?',
  ['Each block can be processed after its predecessors, often avoiding repeated iteration', 'It makes every CFG cyclic', 'It computes liveness backward', 'It removes boundary conditions'], 'Each block can be processed after its predecessors, often avoiding repeated iteration',
  'In a DAG-shaped CFG, predecessor facts are final once processed in topological order. Cycles require iteration or a strongly connected component strategy.');
q(6, 'What is a strongly connected component in a CFG useful for?',
  ['Identify cyclic regions where data-flow facts may need iterative propagation', 'Store function parameters', 'Group tokens by regex', 'Compute operator precedence'], 'Identify cyclic regions where data-flow facts may need iterative propagation',
  'Nodes in a strongly connected component can reach one another, commonly forming loops. Solving components in graph order can organize fixed-point iteration.');
q(6, 'What does a data-flow analysis transfer function do for a statement-level assignment?',
  ['Update abstract facts according to the read and write effects of the statement', 'Generate machine code immediately', 'Select a parser reduction', 'Change lexical scope'], 'Update abstract facts according to the read and write effects of the statement',
  'For liveness it adds uses and removes killed values; for reaching definitions it generates the new assignment and kills prior definitions.');
q(6, 'Why can data-flow analyses be formulated over sets?',
  ['Many useful facts are finite properties such as definitions, variables, or expressions', 'Programs contain no values', 'Sets eliminate all control flow', 'The parser only accepts sets'], 'Many useful facts are finite properties such as definitions, variables, or expressions',
  'A finite universe of facts supports lattice operations such as union and intersection and guarantees finite-height iterative convergence.');
q(6, 'What does “meet-over-all-paths” mean conceptually?',
  ['Combine the analysis result from every possible CFG path using the analysis meet operator', 'Select one arbitrary path', 'Take the shortest source path', 'Merge all grammar productions'], 'Combine the analysis result from every possible CFG path using the analysis meet operator',
  'The ideal result aggregates facts over all execution paths. Practical iterative analyses compute a fixed-point approximation over CFG nodes.');
q(6, 'Why can loops make exact path enumeration impractical?',
  ['A loop permits infinitely many paths with different iteration counts', 'A CFG cannot have a loop', 'Every loop is unbounded in memory', 'Tokens repeat forever'], 'A loop permits infinitely many paths with different iteration counts',
  'A loop can execute zero, one, or arbitrarily many times, creating infinitely many path instances. Data-flow equations summarize them without explicit enumeration.');
q(6, 'Which property is needed for a liveness-based dead assignment removal?',
  ['The assigned value is not live afterward and the assignment has no observable side effect', 'The variable is declared globally', 'The assignment is in a loop', 'The source is syntactically ambiguous'], 'The assigned value is not live afterward and the assignment has no observable side effect',
  'Liveness shows the result is unused, but side effects or traps in the right-hand computation may still require execution. Both conditions matter.');
q(6, 'A call may modify global variable g. How should this affect liveness and available-expression analysis?',
  ['Treat g or expressions depending on g as potentially affected unless call effects prove otherwise', 'Assume g is unchanged always', 'Remove all call edges', 'Mark every local variable constant'], 'Treat g or expressions depending on g as potentially affected unless call effects prove otherwise',
  'Unknown call side effects may redefine globals and aliased memory. Conservative analyses invalidate affected facts unless interprocedural summaries prove preservation.');
q(6, 'What does a call summary provide to data-flow analysis?',
  ['Information about values or memory the call may read, define, or preserve', 'The function’s parse tree only', 'The scanner’s token patterns', 'The stack frame’s exact address'], 'Information about values or memory the call may read, define, or preserve',
  'Interprocedural summaries describe side effects and data dependencies, improving precision around calls without inlining every callee.');
q(6, 'Why does liveness of a variable at a block exit depend on successor blocks?',
  ['A successor may use the value before redefining it', 'A successor defines the current block', 'Successors determine the variable’s type', 'Variables are live only within blocks'], 'A successor may use the value before redefining it',
  'If any successor needs the incoming value, the value must be preserved at the current block’s exit. The OUT set is the union of successor IN sets.');
q(6, 'What does a definition kill in liveness but generate in reaching-definitions analysis?',
  ['The old value’s need in liveness and prior assignment facts in reaching definitions', 'All control-flow edges', 'The variable’s type', 'The function return address'], 'The old value’s need in liveness and prior assignment facts in reaching definitions',
  'An assignment overwrites the old value, so it kills that incoming value’s liveness, while simultaneously generating a new reaching definition.');
q(6, 'At a loop exit, why can a variable be live-out even if it is not used inside the loop body?',
  ['It may be used after the loop along the exit successor', 'Loops make all variables live', 'The variable is always a constant', 'The CFG has no exit edge'], 'It may be used after the loop along the exit successor',
  'Liveness follows successor paths beyond the loop. A later use can make the value live through the loop even if the body itself does not read it.');
q(6, 'For an available-expression must analysis, what does the empty set mean at a join?',
  ['No candidate expression is guaranteed available on all incoming paths', 'Every expression is available', 'The block is unreachable', 'All variables are dead'], 'No candidate expression is guaranteed available on all incoming paths',
  'Intersection can be empty when predecessors have no common available expression. This differs from reachability and from liveness.');
q(6, 'Why must the universe of expressions for available-expression analysis exclude expressions with side effects?',
  ['Repeated evaluation may not be equivalent when an expression changes state or observes state', 'Side effects are always constants', 'The CFG cannot represent calls', 'Expressions with side effects are regular'], 'Repeated evaluation may not be equivalent when an expression changes state or observes state',
  'A call or volatile read may produce a different result or observable action each time. Such computations cannot safely be treated as reusable pure expressions.');
q(6, 'What does transfer for an assignment `x=y+z` do to available expressions containing x?',
  ['Kill them because x is redefined', 'Generate every expression containing x', 'Leave them all available', 'Kill expressions containing y or z only'], 'Kill them because x is redefined',
  'Any available expression whose operand x is redefined may now have a different value. The assignment may generate y+z if the expression is eligible and remains valid.');
q(6, 'What is the effect of an assignment `x=y+z` on the available expression y+z at block exit?',
  ['It can generate y+z if neither y nor z is redefined afterward', 'It always kills y+z because x is assigned', 'It has no effect', 'It makes y and z unavailable'], 'It can generate y+z if neither y nor z is redefined afterward',
  'The operation computes y+z, so it becomes available. A later redefinition of y or z in the same block would kill it before exit.');
q(6, 'Why is `x=y+y` not a common-subexpression computation for `y+y` unless that expression is actually evaluated?',
  ['Availability requires prior evaluation, not merely matching operands in an assignment', 'All assignments compute every expression', 'The expression is a token', 'y is necessarily constant'], 'Availability requires prior evaluation, not merely matching operands in an assignment',
  'An expression is available only after its value has been computed along the path. Similar variable occurrences alone do not establish a stored result.');
q(6, 'What is the purpose of solving data-flow equations to the least or greatest fixed point as appropriate?',
  ['Select the intended conservative solution consistent with boundary facts and lattice ordering', 'Guarantee machine code is minimal', 'Make variables globally scoped', 'Avoid all iteration'], 'Select the intended conservative solution consistent with boundary facts and lattice ordering',
  'May and must analyses use lattice order and boundary conditions to choose a sound fixed point. Monotone iteration from the appropriate extremal element reaches that solution.');
q(6, 'A may analysis initialized at the empty set typically grows facts through iteration. What fixed point is sought?',
  ['The least fixed point above the bottom boundary', 'The greatest fixed point below the universe', 'A random fixed point', 'No fixed point'], 'The least fixed point above the bottom boundary',
  'For a forward may analysis with union, starting from empty sets and applying monotone transfer grows reachable facts toward the least solution satisfying the equations.');
q(6, 'A must analysis initialized at the universe commonly removes unsupported facts. What fixed point is sought?',
  ['The greatest fixed point below the top boundary', 'The least fixed point from empty only', 'A maximal number of variables', 'An unreachable state'], 'The greatest fixed point below the top boundary',
  'Must analyses often start optimistically at the universe and intersect/kill facts until only those guaranteed by all paths remain.');
q(6, 'What does it mean if a variable is not live after an assignment but is live before it?',
  ['The right-hand side uses its incoming value, or another earlier use requires it', 'The assignment has no destination', 'The variable is constant', 'The CFG is disconnected'], 'The right-hand side uses its incoming value, or another earlier use requires it',
  'An assignment may kill the old destination value but also read the same variable or other operands. Thus a variable can be needed before the statement even if its new value is not needed after.');
q(6, 'For `x=x+1`, if x is dead after the statement, is the statement necessarily removable?',
  ['It depends on whether evaluating the operation can have observable effects or traps', 'Yes, liveness alone always permits removal', 'No assignment is ever removable', 'Only if x is global'], 'It depends on whether evaluating the operation can have observable effects or traps',
  'The result is dead, but arithmetic may trap or have language-specific effects. If it is a pure nontrapping operation, the assignment can be removed; otherwise its evaluation may need preservation.');
q(6, 'How does liveness help decide whether a value can be spilled and later reloaded?',
  ['It identifies the interval over which the value must remain available', 'It provides the variable’s type only', 'It determines the branch target', 'It computes the source lexeme'], 'It identifies the interval over which the value must remain available',
  'A live value must be preserved across points where it may be used. Register allocation can spill it to memory and reload before its next use.');
q(6, 'What is an interference graph in register allocation?',
  ['A graph connecting values whose live ranges overlap', 'The CFG with tokens as nodes', 'A graph of grammar productions', 'A heap free-list graph'], 'A graph connecting values whose live ranges overlap',
  'Each node represents a value or temporary; an edge means the two values cannot share a register because they are simultaneously live.');
q(6, 'If two variables never overlap in liveness, what register-allocation option is possible?',
  ['They may share one register', 'They must use different registers', 'They must go on the heap', 'They must be constants'], 'They may share one register',
  'Nonoverlapping live ranges do not interfere, so the same physical register can hold each value at different program points.');
q(6, 'Why does a definition of x kill previous reaching definitions of x but not definitions of y?',
  ['Assignments affect the value of their destination variable only', 'All variables share one value', 'Data-flow sets ignore variable names', 'The CFG has one block'], 'Assignments affect the value of their destination variable only',
  'An assignment to x supersedes earlier x values. Definitions of an unrelated variable y can still reach the point.');
q(6, 'What is the effect of a loop back edge on reaching-definitions sets?',
  ['Definitions from earlier iterations may reach the loop header, requiring fixed-point iteration', 'It erases all definitions', 'It makes the analysis backward', 'It guarantees every variable is constant'], 'Definitions from earlier iterations may reach the loop header, requiring fixed-point iteration',
  'A definition inside the loop can flow back to the header and influence later iterations. The IN/OUT equations must iterate until these cyclic facts stabilize.');
q(6, 'Why might a constant be lost at a loop header even if it is constant before the loop?',
  ['The loop body may assign a different value on a back edge', 'Loops always erase constants', 'The variable is live', 'The CFG cannot have a header'], 'The loop body may assign a different value on a back edge',
  'At the header, the value merges the initial path and repeated-iteration paths. If any path changes it, the joined value may no longer be constant.');
q(6, 'What is the meaning of `OUT[B]` for a forward reaching-definitions analysis?',
  ['Definitions that may reach immediately after block B', 'Definitions used before B', 'Variables live at B entry', 'Expressions available only at exit'], 'Definitions that may reach immediately after block B',
  'OUT is the result of applying B’s transfer function to IN, summarizing possible last definitions at the block exit.');
q(6, 'What is the meaning of `IN[B]` for a forward analysis?',
  ['Facts immediately before block B', 'Facts after every successor', 'Variables used only in B', 'All facts killed by B'], 'Facts immediately before block B',
  'IN summarizes the analysis information arriving at the block entry, typically merged from predecessor OUT sets.');
q(6, 'Which is a valid block transfer for reaching definitions if B generates d and kills k?',
  ['OUT=(IN−k)∪d', 'OUT=(IN∪k)−d', 'OUT=IN∩k', 'OUT=d−IN'], 'OUT=(IN−k)∪d',
  'The transfer removes incoming definitions invalidated by B, then adds definitions generated by B.');
q(6, 'Which is a valid backward liveness transfer for a block?',
  ['IN=USE∪(OUT−DEF)', 'IN=DEF∪(OUT−USE)', 'IN=GEN∩OUT', 'IN=KILL−OUT'], 'IN=USE∪(OUT−DEF)',
  'Uses before definitions require incoming values, and live-out values survive backward unless defined within the block.');
q(6, 'How should successor liveness be combined if a block has three outgoing edges?',
  ['Union the three successors’ IN sets', 'Intersect only the first two', 'Use the predecessor sets', 'Choose the smallest set'], 'Union the three successors’ IN sets',
  'A value is live-out if any possible successor path needs it. Therefore take the union of all successor live-in sets.');
q(6, 'How should predecessor available-expression facts be combined at a block with three incoming edges?',
  ['Intersect the three predecessor OUT sets', 'Union only the first two', 'Use successor sets', 'Choose the largest set'], 'Intersect the three predecessor OUT sets',
  'An expression must be available on every incoming path. Intersecting all predecessor OUT sets retains only common facts.');
q(6, 'Why is an available expression potentially useful for global common-subexpression elimination?',
  ['A previously computed value can replace recomputation at a later block', 'It proves a variable is dead', 'It determines stack depth', 'It changes the expression’s type'], 'A previously computed value can replace recomputation at a later block',
  'If the expression is available at a use and a stored result can be identified, the compiler can reuse that value instead of recomputing.');
q(6, 'What extra condition is needed beyond expression availability to replace a computation with a prior temporary?',
  ['The prior result must still be accessible and represent the expression value', 'The temporary must be named t1', 'The prior block must be adjacent', 'The expression must be a constant'], 'The prior result must still be accessible and represent the expression value',
  'The expression may be available semantically, but the computed result may have been overwritten or not carried through a suitable variable/SSA value. The replacement must reference a valid value.');
q(6, 'What does “constant propagation” mean when used as a compiler optimization?',
  ['Use a statically proven constant value at later computations or branches', 'Replace all variables with zero', 'Propagate runtime values between processes', 'Convert constants into identifiers'], 'Use a statically proven constant value at later computations or branches',
  'Once a value is known at compile time, the compiler can substitute it, fold operations, and simplify branches while preserving semantics.');
q(6, 'If `x=3` on entry to a block and the block contains `y=x+2`, what value is propagated to y?',
  ['5', '3', '2', 'Unknown necessarily'], '5',
  'The constant x=3 is substituted into the addition and folded: 3+2=5, assuming ordinary integer arithmetic without an exceptional issue.');
q(6, 'Why can constant propagation expose dead code?',
  ['A branch condition may become constant, making one successor unreachable', 'It deletes all variable declarations', 'It changes the function’s calling convention', 'Constants create new CFG edges'], 'A branch condition may become constant, making one successor unreachable',
  'Substitution and folding can resolve a conditional test. The untaken branch can then be removed by reachability-based dead-code elimination.');
q(6, 'What is the central correctness requirement for a data-flow-based optimization?',
  ['The analysis facts used to justify the transformation must conservatively hold on every relevant execution path', 'The optimization must reduce code size', 'The analysis must use union always', 'The source grammar must be LL(1)'], 'The analysis facts used to justify the transformation must conservatively hold on every relevant execution path',
  'An optimization is sound only if its assumptions cover all paths where the transformed code executes. May/must merge choices are designed to preserve this guarantee.');
q(6, 'What does a data-flow solution at a fixed point not necessarily guarantee?',
  ['That the generated program is globally optimal', 'That all equations are satisfied', 'That the iteration stabilized', 'That facts were propagated'], 'That the generated program is globally optimal',
  'A fixed point solves a particular analysis, not the global code-optimization problem. Other transformations, cost models, or more precise analyses may find further improvements.');
q(6, 'Why can constant propagation be represented with a lattice rather than plain sets?',
  ['Values include constants, unknown/unreachable, and conflicting or nonconstant states with ordered joins', 'Lattices store source text only', 'Sets cannot represent variables', 'A CFG requires a lattice grammar'], 'Values include constants, unknown/unreachable, and conflicting or nonconstant states with ordered joins',
  'The abstract domain has multiple kinds of information and a join operation to merge control-flow paths. A lattice formalizes that ordering and convergence.');
q(6, 'What is the meet/join operation for constant facts at a control-flow merge expected to do?',
  ['Retain a constant only when incoming facts agree; otherwise mark nonconstant', 'Always choose the first predecessor', 'Add constants numerically', 'Intersect variable names only'], 'Retain a constant only when incoming facts agree; otherwise mark nonconstant',
  'A sound merge cannot claim a single constant when paths disagree. Equal constants remain precise; conflicting values become overdefined.');
q(6, 'What effect can an unknown function call have on reaching definitions of globals?',
  ['It may generate new definitions for globals it modifies', 'It always kills every local definition', 'It has no effect on data flow', 'It makes all globals constant'], 'It may generate new definitions for globals it modifies',
  'A call summary or conservative assumption must account for global assignments and pointer-mediated writes that can alter values across the call.');
q(6, 'What is a use-before-def in block-level liveness?',
  ['A read of a variable before the block assigns it', 'A variable defined after all uses', 'An assignment with no right side', 'A use of a constant literal'], 'A read of a variable before the block assigns it',
  'Such a read requires the value from before block entry and therefore places the variable in USE[B].');
q(6, 'Why is `DEF[B]` not enough by itself to compute live-in variables?',
  ['Uses before definitions and live-out values must also be considered', 'DEF contains all uses', 'Liveness is a forward analysis only', 'DEF is always empty'], 'Uses before definitions and live-out values must also be considered',
  'Live-in includes variables read before being defined in B, plus values needed after B that are not overwritten in B. DEF alone omits both distinctions.');
q(6, 'What does the KILL set do to incoming reaching-definition facts at a block?',
  ['Remove definitions made obsolete by assignments in the block', 'Add every new definition', 'Remove all uses', 'Reverse the CFG'], 'Remove definitions made obsolete by assignments in the block',
  'A reassignment invalidates previous definitions of the same variable. The block’s own new definition is included in GEN.');
q(6, 'Which statement about data-flow analysis and runtime execution is correct?',
  ['It statically approximates possible facts without enumerating every execution', 'It executes every path on the target machine', 'It replaces the source program with a test suite', 'It is performed by the lexer'], 'It statically approximates possible facts without enumerating every execution',
  'The compiler solves equations over a CFG to conservatively summarize many possible runs. It does not need to execute the program on all inputs.');
q(6, 'Why can a control-flow graph contain a back edge?',
  ['A loop body can transfer control to an earlier test or header block', 'The parser reads tokens backward', 'A function returned to its caller', 'A definition was killed'], 'A loop body can transfer control to an earlier test or header block',
  'Loop iteration creates a directed edge from a later block back to an earlier block. This cycle drives fixed-point iteration in data-flow analysis.');
q(6, 'What is a reaching definition’s path condition?',
  ['There exists a path from definition to point with no intervening redefinition of that variable', 'Every path must pass through the definition', 'The variable must be constant', 'The path must be acyclic'], 'There exists a path from definition to point with no intervening redefinition of that variable',
  'Reaching definitions is a may property: one unobstructed path is sufficient for a definition to be included at the point.');
q(6, 'What is a live variable’s path condition?',
  ['There exists a future path with a use before redefinition', 'Every path uses it immediately', 'The variable has no definition', 'It was declared globally'], 'There exists a future path with a use before redefinition',
  'A variable is live if its current value could matter along at least one possible continuation before a new definition overwrites it.');
q(6, 'What is an available expression’s path condition?',
  ['Every path to the point has evaluated it since the operands’ last definitions', 'Some path computed it once', 'It is in the source grammar', 'All variables are live'], 'Every path to the point has evaluated it since the operands’ last definitions',
  'Availability is a must property: all paths reaching the point must contain a valid computation that has not been invalidated.');
q(6, 'Why may a compiler use bit vectors for GEN, KILL, USE, and liveness sets?',
  ['Finite program entities can be encoded as bits for efficient union, intersection, and difference', 'Bit vectors make the analysis exact for every program', 'They eliminate CFG construction', 'They store runtime pointer values'], 'Finite program entities can be encoded as bits for efficient union, intersection, and difference',
  'A bit per variable, expression, or definition allows fast set operations using machine-word instructions.');
q(6, 'What is one effect of choosing a different block processing order in a worklist algorithm?',
  ['It can change the number of iterations but not the final fixed point under standard monotone conditions', 'It changes program semantics', 'It makes union become intersection', 'It invalidates the CFG'], 'It can change the number of iterations but not the final fixed point under standard monotone conditions',
  'Scheduling affects convergence speed. With a monotone finite-height framework and correct boundary conditions, fair iteration reaches the same selected fixed point.');
q(6, 'How can a loop’s `i=i+1` affect whether i is live at the loop header?',
  ['If the condition or later code reads i, the updated value may be live across the back edge', 'Loop induction variables are never live', 'Assignment makes i dead forever', 'Liveness ignores loop edges'], 'If the condition or later code reads i, the updated value may be live across the back edge',
  'The next iteration’s condition or body may use the newly updated i. The back edge propagates that future use to the loop body and header.');
q(6, 'What is the effect of a redefinition of y on liveness of x?',
  ['None directly, unless x and y alias the same memory location', 'It always kills x', 'It always makes x live', 'It changes x’s type'], 'None directly, unless x and y alias the same memory location',
  'Distinct scalar variables have independent liveness. For memory references or aliases, a store through y’s address may affect a location denoted by x, requiring alias-aware analysis.');
q(6, 'What is an interprocedural data-flow analysis?',
  ['An analysis that propagates facts across procedure-call boundaries', 'An analysis only within one basic block', 'Lexical scanning of multiple files', 'A parser that reads multiple tokens'], 'An analysis that propagates facts across procedure-call boundaries',
  'Interprocedural analysis models function calls and returns, using call graphs or summaries to reason about effects and values across procedures.');
q(6, 'Why are call summaries useful when analyzing a large program?',
  ['They summarize a callee’s effects so callers need not reanalyze its full body each time', 'They replace the symbol table', 'They make all calls pure', 'They remove function parameters'], 'They summarize a callee’s effects so callers need not reanalyze its full body each time',
  'A summary can state which globals are read or modified, what values are returned, and other effects, improving scalability and precision.');
q(6, 'What is the difference between a variable being defined and being live?',
  ['Defined means assigned; live means its current value may be used later', 'They are synonyms', 'Defined is a type property; live is a lexical property', 'Live means uninitialized'], 'Defined means assigned; live means its current value may be used later',
  'A variable can be defined but dead if its value is never used. It can be live-in before a definition because an incoming value is needed.');
q(6, 'Can a variable be live-in to a block but not live-out?',
  ['Yes; it may be used before being redefined and never needed after the block', 'No; liveness only grows forward', 'Only for constants', 'Only if the block is unreachable'], 'Yes; it may be used before being redefined and never needed after the block',
  'An incoming value can be consumed by a use in the block, after which the variable is overwritten and no later use requires the old value.');
q(6, 'Can a variable be live-out of a block but not live-in?',
  ['Yes; the block may define it before a later use', 'No; live-out is always a subset of live-in', 'Only when it is global', 'Only for unreachable blocks'], 'Yes; the block may define it before a later use',
  'If the block assigns x and a successor uses x, the new value is live-out while the old incoming value is not needed, so x need not be live-in.');
q(6, 'Why does live-variable analysis not track exact numeric values?',
  ['It answers whether values may be needed, not what those values are', 'It is a constant-propagation analysis', 'The CFG contains no variables', 'Values cannot be represented statically'], 'It answers whether values may be needed, not what those values are',
  'Liveness abstracts each variable to a live/dead fact. Constant propagation and reaching definitions analyze different properties of values and assignments.');
q(6, 'Which analysis is most directly used to determine if an expression is available at a block entry?',
  ['Available-expressions data flow', 'Liveness only', 'Lexical analysis', 'Type inference only'], 'Available-expressions data flow',
  'Available expressions computes whether each candidate expression has been evaluated on all paths and remains valid at each program point.');
q(6, 'What does a conservative “may be modified” call summary do to available-expression facts?',
  ['Kills expressions that depend on potentially modified memory or globals', 'Generates every expression', 'Makes all expressions constants', 'Has no effect'], 'Kills expressions that depend on potentially modified memory or globals',
  'If the call may alter an expression operand, the prior result may no longer match recomputation. Conservative invalidation prevents unsafe CSE.');
q(6, 'Why are transfer equations usually written separately for IN and OUT?',
  ['They distinguish facts before a block from facts after applying its statements', 'The two sets are always identical', 'Only parsers use equations', 'It changes the program’s runtime'], 'They distinguish facts before a block from facts after applying its statements',
  'IN summarizes incoming facts, and the transfer function maps them to OUT. Neighboring blocks then exchange OUT and IN information over CFG edges.');
q(6, 'What does convergence of a data-flow iteration mean?',
  ['No block’s IN or OUT facts change in another pass', 'The source program has halted', 'All loops were removed', 'Every variable is constant'], 'No block’s IN or OUT facts change in another pass',
  'At convergence the equations are stable, so the computed facts form a fixed-point solution. Program runtime behavior is unrelated to this compile-time iteration.');
q(6, 'Why can a compiler stop iterating when a data-flow worklist is empty?',
  ['No pending block can change facts and propagate further updates', 'All variables have been deleted', 'The input has ended', 'Every function returned'], 'No pending block can change facts and propagate further updates',
  'The worklist contains blocks needing reevaluation. When it is empty after all changes propagate, the analysis has reached its fixed point.');
q(6, 'What distinguishes a data-flow analysis from a data-flow optimization?',
  ['The analysis computes facts; the optimization uses those facts to transform code', 'They are unrelated concepts', 'An optimization only computes sets', 'An analysis emits machine code'], 'The analysis computes facts; the optimization uses those facts to transform code',
  'Liveness or available-expression analysis determines properties. Dead-code elimination or CSE then applies transformations justified by those results.');
q(6, 'Which pair is correctly matched?',
  ['Liveness—backward may analysis', 'Reaching definitions—backward must analysis', 'Available expressions—backward may analysis', 'Constant propagation—lexical analysis'], 'Liveness—backward may analysis',
  'Liveness propagates future-use information backward and is a may property because use along any path makes a value live.');
q(6, 'Which pair is correctly matched for the usual framework?',
  ['Available expressions—forward must analysis', 'Liveness—forward must analysis', 'Reaching definitions—backward must analysis', 'Constant propagation—lexer analysis'], 'Available expressions—forward must analysis',
  'Available expressions move forward from computations and require the expression to hold on every path, making the usual analysis forward and must.');
q(6, 'Which pair is correctly matched for reaching definitions?',
  ['Forward may analysis', 'Backward must analysis', 'Forward must analysis', 'Backward lexical analysis'], 'Forward may analysis',
  'A definition flows forward, and it is included if it reaches by at least one path. This is the standard forward may formulation.');
q(6, 'What is the role of a lattice top element in a must analysis?',
  ['Represent the optimistic set of all candidate facts before constraints remove unsupported ones', 'Represent no facts in every framework', 'Represent a syntax error', 'Store a runtime address'], 'Represent the optimistic set of all candidate facts before constraints remove unsupported ones',
  'For a must analysis, initialization at top is common; transfer and intersection progressively retain only facts guaranteed by all paths.');
q(6, 'What is the role of a lattice bottom element in a may analysis?',
  ['Represent initially no known facts before generation and propagation', 'Represent every possible fact', 'Represent the exit block', 'Store a function result'], 'Represent initially no known facts before generation and propagation',
  'Starting at bottom lets a may analysis grow only facts justified by reachable paths and block generation.');
q(6, 'Why is the “all variables live” initialization not generally used at every point for liveness?',
  ['Boundary conditions and backward equations determine which values are actually needed', 'Liveness has no sets', 'Every variable is dead', 'Variables are declared at runtime'], 'Boundary conditions and backward equations determine which values are actually needed',
  'Liveness is seeded by uses at exits or subsequent blocks and propagated backward. Marking everything live would be safe but too imprecise for optimization.');
q(6, 'What can an optimizer safely conclude if a variable is not live after its assignment and the right-hand side is pure and nontrapping?',
  ['The assignment can be removed', 'The variable is constant', 'The block is unreachable', 'The assignment must be moved to the heap'], 'The assignment can be removed',
  'The result is never observed, and evaluating the right-hand side has no effect or trap. Removing the assignment preserves observable behavior.');
q(6, 'Why may a store remain necessary even if the stored variable is not live in the conventional scalar-variable sense?',
  ['The memory location may be observable through aliases, volatile access, or external effects', 'Stores never affect memory', 'Liveness includes only constants', 'The parser requires stores'], 'The memory location may be observable through aliases, volatile access, or external effects',
  'Scalar liveness alone may not capture memory observability. Alias, escape, volatile, and I/O semantics determine whether the store can be removed.');
q(6, 'What is the relationship between data-flow analysis and compiler optimization safety?',
  ['Sound data-flow facts justify transformations without examining every runtime path individually', 'Analysis guarantees optimality', 'Optimization does not use analysis', 'The relation is only lexical'], 'Sound data-flow facts justify transformations without examining every runtime path individually',
  'Analyses conservatively summarize possible paths. Optimizations rely on these facts to make changes while preserving behavior across all executions represented by the CFG.');

q(0, 'Which expression denotes strings over {a,b} with exactly one occurrence of a?',
  ['b*ab*', '(a|b)*a(a|b)*', 'a*b*', 'ab*'], 'b*ab*',
  'The single unstarred a is the only a in any generated string, and the b-only starred portions allow any number of b symbols on either side.');
q(0, 'Which token pattern matches a hexadecimal integer beginning with `0x` followed by at least one hexadecimal digit?',
  ['0[xX][0-9A-Fa-f]+', '0[xX][0-9A-Fa-f]*', '[0-9]+x', 'x[0-9A-Fa-f]+'], '0[xX][0-9A-Fa-f]+',
  'The prefix is zero followed by x or X, and plus requires one or more hexadecimal digits. Star would incorrectly allow the incomplete prefix alone.');
q(1, 'For grammar S→aS|bS|ε, what language is generated?',
  ['{a,b}*', 'a*b*', '(ab)*', 'Only ε'], '{a,b}*',
  'Each recursive step emits either a or b, and the epsilon production terminates. Any finite string over {a,b} can therefore be generated.');
q(1, 'For grammar S→aSb|ab, which language is generated?',
  ['{a^n b^n:n≥1}', '{a^n b^m:n,m≥1}', '{(ab)^n:n≥1}', '{a^n b:n≥1}'], '{a^n b^n:n≥1}',
  'The base case gives one a and one b; each recursive step adds one a before S and one b after it, preserving equal counts and block order.');
q(1, 'For A→aA|ε, what is FIRST(A)?',
  ['{a,ε}', '{a}', '{ε}', '{A}'], '{a,ε}',
  'The recursive alternative begins with a, and the epsilon production makes A nullable.');
q(1, 'For S→AB, A→a|ε, B→b|ε, what is FOLLOW(A) from the production S→AB if S is the start symbol?',
  ['{b,$}', '{a,$}', '{ε}', '{a,b}'], '{b,$}',
  'FIRST(B)−{ε} contributes b. Since B is nullable, FOLLOW(S)={ $ } also propagates to FOLLOW(A).');
q(1, 'For grammar S→aA, A→b|ε, what is FOLLOW(A)?',
  ['{$}', '{a}', '{b}', '{ε}'], '{$}',
  'A is at the end of the start production, so FOLLOW(S) is included in FOLLOW(A). The start symbol contributes the end marker $.');
q(1, 'Which transformation is needed to make a recursive-descent parser avoid the common prefix in A→ab|ac?',
  ['Left factoring to A→aA′, A′→b|c', 'Eliminate all terminals', 'Convert to CNF only', 'Add left recursion'], 'Left factoring to A→aA′, A′→b|c',
  'The alternatives share prefix a. Factoring consumes the common part once and makes the choice using the next symbol b or c.');
q(1, 'For an LL(1) grammar, if A→a and A→b, what must be true of their FIRST sets?',
  ['They are disjoint', 'They are identical', 'Both contain ε', 'They must equal FOLLOW(A)'], 'They are disjoint',
  'The alternatives begin with different terminals, so the parser can select the production from one lookahead token. Overlapping FIRST sets would create a table conflict.');
q(1, 'What is the LR(0) closure of item set containing A→α·Bβ?',
  ['Include B→·γ for each production B→γ', 'Include A→αB·β only', 'Include all FOLLOW(B) terminals as items', 'Delete the original item'], 'Include B→·γ for each production B→γ',
  'The dot precedes nonterminal B, so parsing may begin any B production. Closure adds those productions with their dots at the beginning.');
q(1, 'For item A→α·aβ, what does GOTO on terminal a do?',
  ['Advance the dot to A→αa·β', 'Reduce A immediately', 'Delete the item', 'Add B productions for every nonterminal'], 'Advance the dot to A→αa·β',
  'GOTO advances the dot over the given grammar symbol and then computes closure of the resulting item set.');
q(1, 'Which LR family uses FOLLOW sets to place reductions for completed items?',
  ['SLR(1)', 'Canonical LR(1)', 'LL(1)', 'Recursive descent'], 'SLR(1)',
  'SLR reduces by A→α on terminals in FOLLOW(A). Canonical LR(1) uses specific lookahead symbols attached to items.');
q(1, 'Which LR method generally creates the largest parser table among SLR(1), LALR(1), and canonical LR(1)?',
  ['Canonical LR(1)', 'SLR(1)', 'LALR(1)', 'All have identical state sets'], 'Canonical LR(1)',
  'Canonical LR(1) preserves lookahead context in its states and therefore commonly has more states than the merged LALR collection or SLR automaton.');
q(1, 'A completed LR item A→α· appears in an SLR state. On which lookaheads is reduction by A→α entered?',
  ['FOLLOW(A)', 'FIRST(α)', 'All nonterminals', 'Only ε'], 'FOLLOW(A)',
  'SLR uses the grammar-wide FOLLOW set for the left-hand nonterminal to determine valid reduction columns.');
q(1, 'What does an LR parser do after a reduce action by A→β?',
  ['Pop β’s symbols/states, then push A and the GOTO destination state', 'Consume another input token', 'Clear the stack', 'Return to the start state unconditionally'], 'Pop β’s symbols/states, then push A and the GOTO destination state',
  'Reduction replaces the recognized right-hand side by its left-hand nonterminal. GOTO from the exposed state determines the new parser state.');
q(1, 'Why can canonical LR(1) parse some grammars that SLR(1) cannot?',
  ['It keeps item-specific lookaheads and avoids reductions on unrelated FOLLOW terminals', 'It ignores the grammar', 'It has no reduce actions', 'It uses zero lookahead'], 'It keeps item-specific lookaheads and avoids reductions on unrelated FOLLOW terminals',
  'SLR’s global FOLLOW sets may be too broad in a particular state. Canonical LR(1) carries precise context, preventing some spurious conflicts.');
q(1, 'Which condition marks an accepting configuration of an LR parser?',
  ['The augmented start item is complete and the lookahead is end marker', 'The stack is empty before reading input', 'Any completed item is present', 'The lexer returns an identifier'], 'The augmented start item is complete and the lookahead is end marker',
  'Acceptance confirms the start production has been recognized and the input is fully consumed, represented by the completed augmented item with $.');

const expected = [100, 100, 150, 100, 100, 100, 100];
for (let i=0;i<banks.length;i++) {
  const questions = banks[i].slice(0, 150);
  if (questions.length < 100 || questions.length > 150) throw new Error(`Topic ${i+1} has ${questions.length}; expected 100–150`);
  const file = path.join(outDir, `${names[i]}.json`);
  fs.mkdirSync(outDir,{recursive:true});
  fs.writeFileSync(file,JSON.stringify({topicIndex:i,questions},null,2)+'\n','utf8');
  console.log(`Wrote ${questions.length} questions for topic ${i+1}.`);
}
