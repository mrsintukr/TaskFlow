import { TestCase } from '../types/curriculum';

export interface TestCaseResult {
  testCaseId: string;
  label: string;
  inputDisplay: string;
  expected: number;
  actual: number | null;
  passed: boolean;
  error?: string;
  isHidden?: boolean;
}

export interface EvaluationResult {
  compileError?: string;
  allPassed: boolean;
  passedCount: number;
  totalCount: number;
  results: TestCaseResult[];
}

type TokenType =
  | 'INT'
  | 'IF'
  | 'ELSE'
  | 'FOR'
  | 'WHILE'
  | 'RETURN'
  | 'IDENT'
  | 'NUMBER'
  | 'OP'
  | 'PUNC'
  | 'EOF';

interface Token {
  type: TokenType;
  value: string;
  pos: number;
}

const KEYWORDS: Record<string, TokenType> = {
  int: 'INT',
  if: 'IF',
  else: 'ELSE',
  for: 'FOR',
  while: 'WHILE',
  return: 'RETURN',
};

const TWO_CHAR_OPS = new Set([
  '==',
  '!=',
  '<=',
  '>=',
  '&&',
  '||',
  '++',
  '--',
  '+=',
  '-=',
  '*=',
  '/=',
]);

const SINGLE_CHAR_OPS = new Set(['+', '-', '*', '/', '%', '<', '>', '=', '!']);
const PUNCS = new Set(['(', ')', '{', '}', '[', ']', ';', ',']);

function tokenize(source: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < source.length) {
    const ch = source[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    // Single-line comment
    if (ch === '/' && source[i + 1] === '/') {
      i += 2;
      while (i < source.length && source[i] !== '\n') i++;
      continue;
    }
    // Multi-line comment
    if (ch === '/' && source[i + 1] === '*') {
      i += 2;
      while (i < source.length && !(source[i] === '*' && source[i + 1] === '/')) i++;
      if (i >= source.length) {
        throw new Error('Unterminated block comment.');
      }
      i += 2;
      continue;
    }
    // Numbers
    if (/[0-9]/.test(ch)) {
      const start = i;
      while (i < source.length && /[0-9]/.test(source[i])) i++;
      tokens.push({ type: 'NUMBER', value: source.slice(start, i), pos: start });
      continue;
    }
    // Identifiers / keywords
    if (/[a-zA-Z_]/.test(ch)) {
      const start = i;
      while (i < source.length && /[a-zA-Z0-9_]/.test(source[i])) i++;
      const word = source.slice(start, i);
      tokens.push({
        type: KEYWORDS[word] ?? 'IDENT',
        value: word,
        pos: start,
      });
      continue;
    }
    // Two-character operators
    const two = source.slice(i, i + 2);
    if (TWO_CHAR_OPS.has(two)) {
      tokens.push({ type: 'OP', value: two, pos: i });
      i += 2;
      continue;
    }
    // Single-character operators
    if (SINGLE_CHAR_OPS.has(ch)) {
      tokens.push({ type: 'OP', value: ch, pos: i });
      i++;
      continue;
    }
    // Punctuation
    if (PUNCS.has(ch)) {
      tokens.push({ type: 'PUNC', value: ch, pos: i });
      i++;
      continue;
    }

    throw new Error(`Unexpected character '${ch}' near position ${i}.`);
  }

  tokens.push({ type: 'EOF', value: '', pos: source.length });
  return tokens;
}

// Minimal AST nodes for beginner C subset
type Expr =
  | { kind: 'num'; value: number }
  | { kind: 'var'; name: string }
  | { kind: 'index'; target: string; index: Expr }
  | { kind: 'unary'; op: string; arg: Expr }
  | { kind: 'update'; op: '++' | '--'; name: string; prefix: boolean }
  | { kind: 'binary'; op: string; left: Expr; right: Expr }
  | { kind: 'assign'; target: { kind: 'var'; name: string } | { kind: 'index'; target: string; index: Expr }; op: string; value: Expr };

type Stmt =
  | { kind: 'block'; body: Stmt[] }
  | { kind: 'varDecl'; decls: { name: string; init?: Expr }[] }
  | { kind: 'expr'; expr: Expr }
  | { kind: 'if'; cond: Expr; thenBranch: Stmt; elseBranch?: Stmt }
  | { kind: 'for'; init?: Stmt; cond?: Expr; update?: Expr; body: Stmt }
  | { kind: 'while'; cond: Expr; body: Stmt }
  | { kind: 'return'; value: Expr }
  | { kind: 'empty' };

interface ParsedFunction {
  name: string;
  params: { name: string; isArray: boolean }[];
  body: Stmt[];
}

class Parser {
  private tokens: Token[];
  private pos = 0;

  constructor(tokens: Token[]) {
    this.tokens = tokens;
  }

  private peek(offset = 0): Token {
    return this.tokens[Math.min(this.pos + offset, this.tokens.length - 1)];
  }

  private consume(): Token {
    return this.tokens[this.pos++];
  }

  private expect(type: TokenType, value?: string): Token {
    const tok = this.peek();
    if (tok.type !== type || (value !== undefined && tok.value !== value)) {
      throw new Error(
        `Syntax error: expected ${value ?? type}, found '${tok.value || 'end of input'}'.`
      );
    }
    return this.consume();
  }

  private match(type: TokenType, value?: string): boolean {
    const tok = this.peek();
    if (tok.type === type && (value === undefined || tok.value === value)) {
      this.consume();
      return true;
    }
    return false;
  }

  parseFunction(): ParsedFunction {
    this.expect('INT');
    const nameTok = this.expect('IDENT');
    this.expect('PUNC', '(');
    const params: { name: string; isArray: boolean }[] = [];

    if (!(this.peek().type === 'PUNC' && this.peek().value === ')')) {
      do {
        this.expect('INT');
        const pName = this.expect('IDENT').value;
        let isArray = false;
        if (this.match('PUNC', '[')) {
          this.expect('PUNC', ']');
          isArray = true;
        }
        params.push({ name: pName, isArray });
      } while (this.match('PUNC', ','));
    }

    this.expect('PUNC', ')');
    const block = this.parseBlock();
    return {
      name: nameTok.value,
      params,
      body: block.body,
    };
  }

  private parseBlock(): { kind: 'block'; body: Stmt[] } {
    this.expect('PUNC', '{');
    const body: Stmt[] = [];
    while (!(this.peek().type === 'PUNC' && this.peek().value === '}')) {
      if (this.peek().type === 'EOF') {
        throw new Error("Syntax error: missing closing '}'.");
      }
      body.push(this.parseStmt());
    }
    this.expect('PUNC', '}');
    return { kind: 'block', body };
  }

  private parseStmt(): Stmt {
    const tok = this.peek();
    if (tok.type === 'PUNC' && tok.value === '{') {
      return this.parseBlock();
    }
    if (tok.type === 'PUNC' && tok.value === ';') {
      this.consume();
      return { kind: 'empty' };
    }
    if (tok.type === 'INT') {
      const decl = this.parseVarDecl();
      this.expect('PUNC', ';');
      return decl;
    }
    if (tok.type === 'IF') {
      this.consume();
      this.expect('PUNC', '(');
      const cond = this.parseExpr();
      this.expect('PUNC', ')');
      const thenBranch = this.parseStmt();
      let elseBranch: Stmt | undefined;
      if (this.match('ELSE')) {
        elseBranch = this.parseStmt();
      }
      return { kind: 'if', cond, thenBranch, elseBranch };
    }
    if (tok.type === 'WHILE') {
      this.consume();
      this.expect('PUNC', '(');
      const cond = this.parseExpr();
      this.expect('PUNC', ')');
      const body = this.parseStmt();
      return { kind: 'while', cond, body };
    }
    if (tok.type === 'FOR') {
      this.consume();
      this.expect('PUNC', '(');
      let init: Stmt | undefined;
      if (!(this.peek().type === 'PUNC' && this.peek().value === ';')) {
        if (this.peek().type === 'INT') {
          init = this.parseVarDecl();
        } else {
          init = { kind: 'expr', expr: this.parseExpr() };
        }
      }
      this.expect('PUNC', ';');

      let cond: Expr | undefined;
      if (!(this.peek().type === 'PUNC' && this.peek().value === ';')) {
        cond = this.parseExpr();
      }
      this.expect('PUNC', ';');

      let update: Expr | undefined;
      if (!(this.peek().type === 'PUNC' && this.peek().value === ')')) {
        update = this.parseExpr();
      }
      this.expect('PUNC', ')');
      const body = this.parseStmt();
      return { kind: 'for', init, cond, update, body };
    }
    if (tok.type === 'RETURN') {
      this.consume();
      const value = this.parseExpr();
      this.expect('PUNC', ';');
      return { kind: 'return', value };
    }

    const expr = this.parseExpr();
    this.expect('PUNC', ';');
    return { kind: 'expr', expr };
  }

  private parseVarDecl(): { kind: 'varDecl'; decls: { name: string; init?: Expr }[] } {
    this.expect('INT');
    const decls: { name: string; init?: Expr }[] = [];
    do {
      const name = this.expect('IDENT').value;
      let init: Expr | undefined;
      if (this.match('OP', '=')) {
        init = this.parseExpr();
      }
      decls.push({ name, init });
    } while (this.match('PUNC', ','));
    return { kind: 'varDecl', decls };
  }

  private parseExpr(): Expr {
    return this.parseAssign();
  }

  private parseAssign(): Expr {
    const left = this.parseOr();
    const tok = this.peek();
    if (
      tok.type === 'OP' &&
      (tok.value === '=' || tok.value === '+=' || tok.value === '-=' || tok.value === '*=' || tok.value === '/=')
    ) {
      this.consume();
      if (left.kind !== 'var' && left.kind !== 'index') {
        throw new Error('Invalid assignment target.');
      }
      const right = this.parseAssign();
      return { kind: 'assign', target: left, op: tok.value, value: right };
    }
    return left;
  }

  private parseOr(): Expr {
    let left = this.parseAnd();
    while (this.match('OP', '||')) {
      left = { kind: 'binary', op: '||', left, right: this.parseAnd() };
    }
    return left;
  }

  private parseAnd(): Expr {
    let left = this.parseEquality();
    while (this.match('OP', '&&')) {
      left = { kind: 'binary', op: '&&', left, right: this.parseEquality() };
    }
    return left;
  }

  private parseEquality(): Expr {
    let left = this.parseComparison();
    while (this.peek().type === 'OP' && (this.peek().value === '==' || this.peek().value === '!=')) {
      const op = this.consume().value;
      left = { kind: 'binary', op, left, right: this.parseComparison() };
    }
    return left;
  }

  private parseComparison(): Expr {
    let left = this.parseAdditive();
    while (
      this.peek().type === 'OP' &&
      (this.peek().value === '<' ||
        this.peek().value === '<=' ||
        this.peek().value === '>' ||
        this.peek().value === '>=')
    ) {
      const op = this.consume().value;
      left = { kind: 'binary', op, left, right: this.parseAdditive() };
    }
    return left;
  }

  private parseAdditive(): Expr {
    let left = this.parseMultiplicative();
    while (this.peek().type === 'OP' && (this.peek().value === '+' || this.peek().value === '-')) {
      const op = this.consume().value;
      left = { kind: 'binary', op, left, right: this.parseMultiplicative() };
    }
    return left;
  }

  private parseMultiplicative(): Expr {
    let left = this.parseUnary();
    while (
      this.peek().type === 'OP' &&
      (this.peek().value === '*' || this.peek().value === '/' || this.peek().value === '%')
    ) {
      const op = this.consume().value;
      left = { kind: 'binary', op, left, right: this.parseUnary() };
    }
    return left;
  }

  private parseUnary(): Expr {
    const tok = this.peek();
    if (tok.type === 'OP' && (tok.value === '-' || tok.value === '+' || tok.value === '!')) {
      this.consume();
      return { kind: 'unary', op: tok.value, arg: this.parseUnary() };
    }
    if (tok.type === 'OP' && (tok.value === '++' || tok.value === '--')) {
      const op = this.consume().value as '++' | '--';
      const ident = this.expect('IDENT').value;
      return { kind: 'update', op, name: ident, prefix: true };
    }
    return this.parsePrimary();
  }

  private parsePrimary(): Expr {
    const tok = this.peek();
    if (tok.type === 'NUMBER') {
      this.consume();
      return { kind: 'num', value: parseInt(tok.value, 10) };
    }
    if (tok.type === 'IDENT') {
      this.consume();
      if (this.match('PUNC', '[')) {
        const index = this.parseExpr();
        this.expect('PUNC', ']');
        return { kind: 'index', target: tok.value, index };
      }
      if (this.peek().type === 'OP' && (this.peek().value === '++' || this.peek().value === '--')) {
        const op = this.consume().value as '++' | '--';
        return { kind: 'update', op, name: tok.value, prefix: false };
      }
      return { kind: 'var', name: tok.value };
    }
    if (this.match('PUNC', '(')) {
      const expr = this.parseExpr();
      this.expect('PUNC', ')');
      return expr;
    }
    throw new Error(`Unexpected token '${tok.value || 'end of input'}' in expression.`);
  }
}

class ReturnSignal {
  value: number;
  constructor(value: number) {
    this.value = value;
  }
}

const MAX_STEPS = 5000;

function executeFunction(
  fn: ParsedFunction,
  inputArray: number[],
  extraArg?: number
): number {
  const scopes: Map<string, number>[] = [new Map()];
  const arrays = new Map<string, number[]>();

  if (fn.params.length < 2 || !fn.params[0].isArray) {
    throw new Error(
      `Function signature must start with (int arr[], int n) so tests can pass the array and length.`
    );
  }

  arrays.set(fn.params[0].name, [...inputArray]);
  scopes[0].set(fn.params[1].name, inputArray.length);
  if (extraArg !== undefined && fn.params.length >= 3) {
    scopes[0].set(fn.params[2].name, extraArg);
  }

  let steps = 0;

  function tick() {
    steps++;
    if (steps > MAX_STEPS) {
      throw new Error(
        'Execution limit reached (possible infinite loop). Check your loop condition and counter update.'
      );
    }
  }

  function getVar(name: string): number {
    for (let i = scopes.length - 1; i >= 0; i--) {
      if (scopes[i].has(name)) {
        return scopes[i].get(name)!;
      }
    }
    throw new Error(`Undefined variable '${name}'.`);
  }

  function setVar(name: string, val: number) {
    for (let i = scopes.length - 1; i >= 0; i--) {
      if (scopes[i].has(name)) {
        scopes[i].set(name, Math.trunc(val));
        return;
      }
    }
    throw new Error(`Cannot assign to undeclared variable '${name}'.`);
  }

  function evalExpr(expr: Expr): number {
    tick();
    switch (expr.kind) {
      case 'num':
        return expr.value;
      case 'var':
        return getVar(expr.name);
      case 'index': {
        const arr = arrays.get(expr.target);
        if (!arr) throw new Error(`Unknown array '${expr.target}'.`);
        const idx = evalExpr(expr.index);
        if (idx < 0 || idx >= arr.length) {
          throw new Error(
            `Out-of-bounds read: ${expr.target}[${idx}] is outside valid indexes 0..${arr.length - 1}.`
          );
        }
        return arr[idx];
      }
      case 'unary': {
        const v = evalExpr(expr.arg);
        if (expr.op === '-') return -v;
        if (expr.op === '+') return v;
        if (expr.op === '!') return v === 0 ? 1 : 0;
        return v;
      }
      case 'update': {
        const current = getVar(expr.name);
        const next = expr.op === '++' ? current + 1 : current - 1;
        setVar(expr.name, next);
        return expr.prefix ? next : current;
      }
      case 'binary': {
        if (expr.op === '&&') {
          return evalExpr(expr.left) !== 0 && evalExpr(expr.right) !== 0 ? 1 : 0;
        }
        if (expr.op === '||') {
          return evalExpr(expr.left) !== 0 || evalExpr(expr.right) !== 0 ? 1 : 0;
        }
        const l = evalExpr(expr.left);
        const r = evalExpr(expr.right);
        switch (expr.op) {
          case '+':
            return l + r;
          case '-':
            return l - r;
          case '*':
            return l * r;
          case '/':
            if (r === 0) throw new Error('Division by zero.');
            return Math.trunc(l / r);
          case '%':
            if (r === 0) throw new Error('Modulo by zero.');
            return l % r;
          case '<':
            return l < r ? 1 : 0;
          case '<=':
            return l <= r ? 1 : 0;
          case '>':
            return l > r ? 1 : 0;
          case '>=':
            return l >= r ? 1 : 0;
          case '==':
            return l === r ? 1 : 0;
          case '!=':
            return l !== r ? 1 : 0;
          default:
            throw new Error(`Unsupported operator '${expr.op}'.`);
        }
      }
      case 'assign': {
        const rhs = evalExpr(expr.value);
        if (expr.target.kind === 'var') {
          const cur = expr.op === '=' ? 0 : getVar(expr.target.name);
          const next = applyAssignOp(cur, rhs, expr.op);
          setVar(expr.target.name, next);
          return next;
        } else {
          const arr = arrays.get(expr.target.target);
          if (!arr) throw new Error(`Unknown array '${expr.target.target}'.`);
          const idx = evalExpr(expr.target.index);
          if (idx < 0 || idx >= arr.length) {
            throw new Error(
              `Out-of-bounds write: ${expr.target.target}[${idx}] is outside valid indexes 0..${arr.length - 1}.`
            );
          }
          const cur = expr.op === '=' ? 0 : arr[idx];
          const next = applyAssignOp(cur, rhs, expr.op);
          arr[idx] = Math.trunc(next);
          return arr[idx];
        }
      }
    }
  }

  function applyAssignOp(cur: number, rhs: number, op: string): number {
    switch (op) {
      case '=':
        return rhs;
      case '+=':
        return cur + rhs;
      case '-=':
        return cur - rhs;
      case '*=':
        return cur * rhs;
      case '/=':
        if (rhs === 0) throw new Error('Division by zero.');
        return Math.trunc(cur / rhs);
      default:
        throw new Error(`Unsupported assignment '${op}'.`);
    }
  }

  function execStmt(stmt: Stmt): void {
    tick();
    switch (stmt.kind) {
      case 'empty':
        return;
      case 'block':
        scopes.push(new Map());
        try {
          for (const s of stmt.body) {
            execStmt(s);
          }
        } finally {
          scopes.pop();
        }
        return;
      case 'varDecl':
        for (const d of stmt.decls) {
          const val = d.init ? evalExpr(d.init) : 0;
          scopes[scopes.length - 1].set(d.name, Math.trunc(val));
        }
        return;
      case 'expr':
        evalExpr(stmt.expr);
        return;
      case 'if':
        if (evalExpr(stmt.cond) !== 0) {
          execStmt(stmt.thenBranch);
        } else if (stmt.elseBranch) {
          execStmt(stmt.elseBranch);
        }
        return;
      case 'while':
        while (evalExpr(stmt.cond) !== 0) {
          tick();
          execStmt(stmt.body);
        }
        return;
      case 'for':
        scopes.push(new Map());
        try {
          if (stmt.init) execStmt(stmt.init);
          while (!stmt.cond || evalExpr(stmt.cond) !== 0) {
            tick();
            execStmt(stmt.body);
            if (stmt.update) evalExpr(stmt.update);
          }
        } finally {
          scopes.pop();
        }
        return;
      case 'return':
        throw new ReturnSignal(evalExpr(stmt.value));
    }
  }

  try {
    for (const stmt of fn.body) {
      execStmt(stmt);
    }
  } catch (err) {
    if (err instanceof ReturnSignal) {
      return err.value;
    }
    throw err;
  }

  throw new Error('Function finished without executing a return statement.');
}

export function evaluateCExercise(
  code: string,
  expectedFunctionName: string,
  testCases: TestCase[]
): EvaluationResult {
  if (!code.trim()) {
    return {
      compileError: 'Write your C function before running tests.',
      allPassed: false,
      passedCount: 0,
      totalCount: testCases.length,
      results: [],
    };
  }

  let parsed: ParsedFunction;
  try {
    const tokens = tokenize(code);
    const parser = new Parser(tokens);
    parsed = parser.parseFunction();
  } catch (err) {
    return {
      compileError: err instanceof Error ? err.message : 'Unable to parse C function.',
      allPassed: false,
      passedCount: 0,
      totalCount: testCases.length,
      results: [],
    };
  }

  if (parsed.name !== expectedFunctionName) {
    return {
      compileError: `Expected function named '${expectedFunctionName}', but found '${parsed.name}'.`,
      allPassed: false,
      passedCount: 0,
      totalCount: testCases.length,
      results: [],
    };
  }

  const results: TestCaseResult[] = testCases.map((tc) => {
    const extraDisplay =
      tc.extraArg !== undefined
        ? `, ${tc.extraArgName ?? 'target'} = ${tc.extraArg}`
        : '';
    const inputDisplay = tc.isHidden
      ? 'Hidden test input'
      : `arr = {${tc.inputArray.join(', ')}}, n = ${tc.inputArray.length}${extraDisplay}`;

    try {
      const actual = executeFunction(parsed, tc.inputArray, tc.extraArg);
      const passed = actual === tc.expected;
      return {
        testCaseId: tc.id,
        label: tc.label,
        inputDisplay,
        expected: tc.expected,
        actual,
        passed,
        isHidden: tc.isHidden,
      };
    } catch (err) {
      return {
        testCaseId: tc.id,
        label: tc.label,
        inputDisplay,
        expected: tc.expected,
        actual: null,
        passed: false,
        error: err instanceof Error ? err.message : 'Runtime error',
        isHidden: tc.isHidden,
      };
    }
  });

  const passedCount = results.filter((r) => r.passed).length;

  return {
    allPassed: passedCount === testCases.length,
    passedCount,
    totalCount: testCases.length,
    results,
  };
}
