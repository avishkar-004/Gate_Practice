# Compiler Design — GATE CSE

## Official syllabus scope

The GATE 2027 CS syllabus lists lexical analysis, parsing, syntax-directed translation, runtime environments, intermediate code generation, local optimisation, and data-flow analyses including constant propagation, liveness analysis, and common-subexpression elimination. The study units below organize those items into focused topics. [Official GATE 2027 CS syllabus](https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf)

## Topics to study

### 1. Lexical Analysis

- Tokens, lexemes, patterns, and regular definitions
- Regular expressions and finite automata for token recognition
- Converting regular expressions to NFA/DFA and DFA implementation
- Longest-match (maximal-munch) rule and rule priority
- Resolving lexical ambiguities and token boundaries
- Input buffering, sentinels, and lookahead
- Lexical errors and recovery
- Symbol-table interaction and token attributes

### 2. Parsing

- Context-free grammars, derivations, and parse trees
- Ambiguity, precedence, and associativity
- Left recursion elimination and left factoring
- FIRST and FOLLOW sets
- Predictive parsing and LL(1) parsing tables
- Shift-reduce parsing and handle recognition
- LR(0) items, closure, and goto
- SLR(1), canonical LR(1), and LALR(1) parsing concepts
- Shift-reduce and reduce-reduce conflicts
- Parse-table construction and parser actions

### 3. Syntax-Directed Translation

- Syntax-directed definitions and translation schemes
- Synthesized and inherited attributes
- Dependency graphs and attribute evaluation order
- S-attributed and L-attributed definitions
- Type expressions, type checking, and type conversion
- Translation of expressions and control-flow constructs
- Semantic actions during parsing
- Syntax trees and annotated parse trees

### 4. Runtime Environments

- Storage organization and memory layout
- Static, stack, and heap allocation
- Activation records and procedure calls
- Access links, control links, and nonlocal variables
- Static and dynamic scoping implications
- Parameter-passing methods
- Recursion and stack behavior
- Heap management and lifetime of objects
- Runtime organization for arrays and records

### 5. Intermediate Code Generation

- Intermediate representations and three-address code
- Quadruples, triples, and indirect triples
- Translating arithmetic expressions and assignments
- Boolean expressions and short-circuit evaluation
- Control-flow translation and jump targets
- Backpatching: `truelist`, `falselist`, and `nextlist`
- Array element address calculations
- Procedure calls, parameters, and return values
- Basic blocks and control-flow graphs

### 6. Local Optimization

- Basic blocks and local transformations
- Common-subexpression elimination within a block
- DAG representation of a basic block
- Copy propagation and constant folding
- Algebraic simplification
- Dead-code elimination
- Strength reduction and induction variables
- Peephole optimization
- Correctness constraints, side effects, and evaluation order

### 7. Data-Flow Analysis

- Control-flow graphs and data-flow equations
- Forward and backward analyses
- Reaching definitions and available expressions
- Live-variable analysis: `USE`, `DEF`, `IN`, and `OUT`
- Constant propagation and lattice-based values
- Global common-subexpression elimination
- Fixed-point iteration and boundary conditions
- `GEN`/`KILL` sets and transfer functions
- Register-allocation implications of liveness

## Suggested study order

Study lexical analysis and parsing first, then syntax-directed translation. Continue with intermediate code and runtime storage. Finish with local optimization and data-flow analysis, using control-flow graphs and worked program fragments throughout.

## Scope note

This outline follows the compiler-design items explicitly named in the GATE syllabus. It does not expand into compiler construction topics that are not listed there, such as machine-dependent register allocation algorithms or full code-generator design.
