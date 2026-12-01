# Digital Logic — GATE CSE

## Official GATE 2027 syllabus

The official GATE CS syllabus lists Digital Logic as:

- Boolean algebra and minimization: algebraic technique, Karnaugh map, and tabular method
- Design of combinational and sequential circuits
- Number representation and arithmetic: fixed-point and floating-point

Source: [GATE 2027 CS syllabus — IIT Madras](https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf)

## Topics to study

### 1. Number systems and binary codes

- Positional representation in binary, octal, decimal, and hexadecimal
- Conversion between bases, including fractional values
- Signed and unsigned interpretation of bit patterns
- Binary, BCD, Gray, and excess-3 codes
- Code conversion and detection of invalid BCD patterns
- Parity bits and simple error-detection properties

### 2. Boolean algebra and logic gates

- Boolean variables, functions, literals, and truth tables
- Identity, null, complement, idempotent, and absorption laws
- De Morgan's laws, duality, and consensus theorem
- AND, OR, NOT, NAND, NOR, XOR, and XNOR gates
- Universal-gate implementations using NAND and NOR
- Deriving and comparing equivalent logic expressions

### 3. Boolean function forms and minimization

- Minterms, maxterms, and truth-table indexing
- Canonical sum-of-products and product-of-sums forms
- Conversion between truth tables, minterm lists, and maxterm lists
- Algebraic simplification of Boolean expressions
- Karnaugh maps for two, three, and four variables
- Prime implicants, essential prime implicants, and minimum covers
- Don't-care conditions and their use in minimization
- Tabular (Quine–McCluskey) minimization for larger functions

### 4. Combinational arithmetic circuits

- Half adders and full adders
- Ripple-carry adders and carry propagation
- Carry look-ahead and carry generation/propagation terms
- Binary subtractors and adder-subtractor circuits
- Magnitude comparators
- Arithmetic overflow in fixed-width operations
- Gate-level delay and area comparisons for arithmetic designs

### 5. Combinational circuit components and design

- Multiplexers and implementation of Boolean functions using MUXes
- Demultiplexers and decoders
- Encoders and priority encoders
- Code converters
- Programmable logic array (PLA) and programmable array logic (PAL)
- Designing circuits from truth tables and verbal specifications
- Cascading MSI components and reasoning about select/control inputs

### 6. Latches, flip-flops, and timing

- SR latch and its forbidden or indeterminate input condition
- Gated latches and level-sensitive behavior
- D, SR, JK, and T flip-flops
- Characteristic tables, characteristic equations, and excitation tables
- Edge-triggered versus level-triggered storage
- Asynchronous preset and clear
- Setup time, hold time, clock-to-Q delay, and propagation delay
- Timing constraints and identifying race or metastability scenarios

### 7. Sequential circuit analysis and design

- State, state transitions, and output behavior
- State tables and state diagrams
- Moore and Mealy machines
- Sequential circuit analysis from flip-flop equations
- State minimization and equivalent-state identification
- State assignment and binary encoding
- Counters: asynchronous, synchronous, mod-n, ring, and Johnson
- Registers, shift registers, and serial/parallel data movement
- Designing a sequential circuit from a required sequence or specification

### 8. Fixed-point representation and arithmetic

- Unsigned and signed fixed-width representation
- Sign-magnitude, one's-complement, and two's-complement numbers
- Range and resolution of n-bit representations
- Sign extension and truncation
- Addition and subtraction in fixed-width arithmetic
- Carry, borrow, overflow, and overflow detection
- Arithmetic shifts and their relation to scaling
- Representability and rounding effects in fixed-point calculations

### 9. Floating-point representation and arithmetic

- Normalized binary floating-point representation
- Sign, exponent, and significand fields
- Biased exponent and exponent range
- Normal and subnormal numbers, zero, infinity, and NaN
- Representable precision and spacing between adjacent values
- Floating-point addition and subtraction: exponent alignment and normalization
- Rounding and loss of significance
- Overflow, underflow, and representation error

## Recommended study order

1. Number systems and binary codes
2. Boolean algebra and logic gates
3. Boolean function forms and minimization
4. Combinational circuit components and arithmetic circuits
5. Latches, flip-flops, and timing
6. Sequential circuit analysis and design
7. Fixed-point and floating-point representation and arithmetic

## Practice expectations

Practice truth-table interpretation, Boolean simplification, K-map grouping, circuit construction, and state-machine traces. For numerical questions, show intermediate steps for base conversion, minterm indexing, carry/overflow, timing, and floating-point normalization.
