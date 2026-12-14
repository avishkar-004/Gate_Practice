# Theory of Computation — GATE CSE

## Official syllabus scope

The GATE 2027 CS syllabus names regular expressions and finite automata; context-free grammars and pushdown automata; regular and context-free languages and the pumping lemma; Turing machines; and undecidability. The study topics below organize that scope into focused units for preparation. See the [official GATE 2027 CS syllabus](https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf).

## Topics to study

### 1. Regular expressions and regular languages

- Regular-expression syntax and operator precedence
- Languages denoted by regular expressions
- Constructing expressions for specified language patterns
- Converting regular expressions to finite automata
- Reasoning about whether a language is regular

### 2. Finite automata

- Deterministic finite automata (DFA)
- Nondeterministic finite automata (NFA)
- Epsilon transitions and epsilon-NFA
- Subset construction: NFA to DFA
- Removing epsilon transitions
- DFA equivalence, distinguishability, and minimization
- Product constructions for combining automata

### 3. Properties and analysis of regular languages

- Closure under union, intersection, complement, difference, concatenation, and Kleene star
- Testing membership and emptiness using automata
- Distinguishing regular from non-regular languages
- Applying the pumping lemma for regular languages
- Choosing and analyzing distinguishing strings

### 4. Context-free grammars

- Grammar definitions, derivations, and generated languages
- Leftmost and rightmost derivations
- Parse trees and ambiguity
- Simplifying grammars: removing useless, unit, and epsilon productions
- Chomsky normal form and related grammar transformations
- Designing grammars for specified language patterns

### 5. Pushdown automata

- PDA states, stack operations, and transitions
- Acceptance by final state and by empty stack
- Tracing computations and stack contents
- Designing PDAs for context-free languages
- Converting between context-free grammars and pushdown automata

### 6. Context-free languages and their properties

- Recognizing context-free languages and comparing them with regular languages
- Closure properties of context-free languages
- Intersections with regular languages
- Applying the pumping lemma for context-free languages
- Constructing arguments that a language is not context-free

### 7. Turing machines

- Machine configurations and transition behavior
- Designing Turing machines for basic language-recognition tasks
- Acceptance, rejection, and non-termination
- Deciders versus recognizers
- Equivalent descriptions and basic variants of the Turing-machine model

### 8. Decidability and undecidability

- Decidable and recognizable languages
- Decidable and undecidable problems
- Halting problem and its implications
- Mapping reductions and reduction-based undecidability proofs
- Applying reductions while preserving the required direction

## Study order

Study regular expressions and finite automata first, then regular-language properties. Continue with grammars, pushdown automata, and context-free-language properties. Finish with Turing machines and decidability. Practice construction, conversion, language membership, equivalence, and proof questions throughout.

## Scope note

This outline follows the current GATE 2027 CS syllabus. General computational-complexity topics such as P, NP, NP-completeness, and space complexity are not listed in that syllabus and are not included as separate study units here.
