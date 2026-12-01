# Databases - GATE CSE

## Official GATE 2027 syllabus

The official GATE CS syllabus lists these database topics:

- Entity-Relationship (ER) model
- Relational model: relational algebra, tuple calculus and SQL
- Integrity constraints
- Normal forms
- File organization
- Indexing, including B-trees and B+ trees
- Transactions and concurrency control

## Topics to study

### 1. ER model and conceptual design

- Entity sets, entity instances, attributes and keys
- Simple, composite, single-valued, multivalued and derived attributes
- Relationship sets, degree and roles
- Mapping cardinality: one-to-one, one-to-many and many-to-many
- Total and partial participation constraints
- Weak entity sets and identifying relationships
- Generalization, specialization and inheritance
- Converting an ER diagram into relational schemas
- Identifying keys and constraints after ER-to-relational mapping

### 2. Relational model and constraints

- Relations, tuples, attributes and domains
- Superkeys, candidate keys, primary keys and foreign keys
- Entity integrity and referential integrity
- Domain, key, uniqueness and not-null constraints
- Foreign-key actions and constraint checking
- Relational schemas versus relation instances
- NULL values and three-valued logic

### 3. Relational algebra

- Selection, projection, rename and set operations
- Cartesian product and joins
- Theta, equi, natural, left, right and full outer joins
- Division and queries involving "for all"
- Translating English queries into relational algebra
- Equivalence of relational algebra expressions
- Relational algebra expression trees and query rewriting
- Selection and projection pushdown
- Set versus bag semantics where relevant

### 4. Tuple relational calculus

- Tuple variables, predicates and quantifiers
- Atomic formulas and Boolean connectives
- Existential and universal quantification
- Safe and unsafe expressions
- Translating queries between tuple calculus and relational algebra
- Queries involving negation, existence and "for all"

### 5. SQL

- CREATE TABLE and basic schema definition
- SELECT, FROM and WHERE
- DISTINCT, ORDER BY and aliases
- Aggregate functions and GROUP BY
- HAVING and the difference between WHERE and HAVING
- Nested and correlated subqueries
- EXISTS, NOT EXISTS, IN, NOT IN, ANY and ALL
- Joins and set operations
- NULL behavior, three-valued logic and aggregate handling
- Primary-key, foreign-key, UNIQUE, CHECK and NOT NULL constraints
- Views and basic view behavior
- Translating SQL queries into relational algebra

### 6. Functional dependencies and normalization

- Functional dependencies and attribute closure
- Finding candidate keys from a set of dependencies
- Armstrong's axioms and inference of dependencies
- Minimal covers and canonical covers
- Lossless-join decomposition
- Dependency preservation
- First, second and third normal forms
- Boyce-Codd normal form (BCNF)
- Decomposition into 3NF and BCNF
- Distinguishing update, insertion and deletion anomalies

### 7. File organization and storage

- Records, blocks and blocking factor
- Fixed-length and variable-length records
- Heap, sequential and hash file organization
- Primary, clustering and secondary access paths
- Cost of scans and record retrievals using disk I/O counts
- Static hashing and collision handling
- Comparing file organizations for different access patterns

### 8. Indexing and B/B+ trees

- Dense and sparse indexes
- Primary, clustering and secondary indexes
- Multilevel indexes
- Index search, insertion and deletion
- B-tree and B+ tree structure and properties
- Fan-out, node capacity, height and occupancy calculations
- Search, range-query and update costs
- Leaf-level links in B+ trees
- Choosing an index for equality and range predicates

### 9. Transactions and concurrency control

- Transaction properties: atomicity, consistency, isolation and durability
- Transaction schedules and serial schedules
- Conflict serializability and precedence graphs
- View serializability and blind writes
- Recoverable, cascadeless and strict schedules
- Lock-based protocols and lock compatibility
- Shared and exclusive locks
- Two-phase locking and strict two-phase locking
- Deadlocks, wait-for graphs and prevention basics
- Timestamp-ordering protocol
- Recoverability and schedule analysis

## Recommended study order

1. Relational model, keys and integrity constraints
2. Relational algebra, tuple calculus and SQL
3. ER modeling and schema mapping
4. Functional dependencies, keys and normalization
5. File organization, disk I/O costs and hashing
6. Index structures and B/B+ tree operations
7. Transactions, serializability, locking and recovery properties

## Official reference

[GATE 2027 CS syllabus - IIT Madras](https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf)
