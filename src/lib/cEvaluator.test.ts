import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateCExercise } from './cEvaluator';
import { TestCase } from '../types/curriculum';

const findMaxTests: TestCase[] = [
  { id: 't1', label: 'Standard', inputArray: [14, 29, 8, 42, 19], expected: 42 },
  { id: 't2', label: 'All negative', inputArray: [-12, -4, -9, -20], expected: -4 },
  { id: 't3', label: 'Single element', inputArray: [7], expected: 7 },
];

test('evaluateCExercise passes a correct findMax C implementation including negative values', () => {
  const code = `
    int findMax(int arr[], int n) {
      int max = arr[0];
      for (int i = 1; i < n; i++) {
        if (arr[i] > max) {
          max = arr[i];
        }
      }
      return max;
    }
  `;

  const result = evaluateCExercise(code, 'findMax', findMaxTests);
  assert.equal(result.compileError, undefined);
  assert.equal(result.allPassed, true);
  assert.equal(result.passedCount, 3);
});

test('evaluateCExercise evaluates 3-argument linearSearch(arr, n, target)', () => {
  const code = `
    int linearSearch(int arr[], int n, int target) {
      for (int i = 0; i < n; i++) {
        if (arr[i] == target) {
          return i;
        }
      }
      return -1;
    }
  `;

  const tests: TestCase[] = [
    { id: 'ls1', label: 'Middle', inputArray: [14, 8, 27, 19, 3], extraArg: 27, extraArgName: 'target', expected: 2 },
    { id: 'ls2', label: 'First', inputArray: [9, 4, 1], extraArg: 9, extraArgName: 'target', expected: 0 },
    { id: 'ls3', label: 'Absent', inputArray: [5, 10, 15], extraArg: 7, extraArgName: 'target', expected: -1 },
  ];

  const result = evaluateCExercise(code, 'linearSearch', tests);
  assert.equal(result.compileError, undefined);
  assert.equal(result.allPassed, true);
  assert.equal(result.passedCount, 3);
  assert.match(result.results[0].inputDisplay, /target = 27/);
});

test('evaluateCExercise evaluates 3-argument binarySearch(arr, n, target) and catches < vs <= boundary bug', () => {
  const correctCode = `
    int binarySearch(int arr[], int n, int target) {
      int low = 0;
      int high = n - 1;
      while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) {
          return mid;
        }
        if (arr[mid] < target) {
          low = mid + 1;
        } else {
          high = mid - 1;
        }
      }
      return -1;
    }
  `;

  const tests: TestCase[] = [
    { id: 'bs1', label: 'Found at low==high', inputArray: [4, 11, 18, 25, 31, 44, 52], extraArg: 31, extraArgName: 'target', expected: 4 },
    { id: 'bs2', label: 'Single element', inputArray: [15], extraArg: 15, extraArgName: 'target', expected: 0 },
    { id: 'bs3', label: 'Absent', inputArray: [2, 6, 10, 14], extraArg: 9, extraArgName: 'target', expected: -1 },
  ];

  const passRes = evaluateCExercise(correctCode, 'binarySearch', tests);
  assert.equal(passRes.compileError, undefined);
  assert.equal(passRes.allPassed, true);
  assert.equal(passRes.passedCount, 3);

  const buggyCode = correctCode.replace('while (low <= high)', 'while (low < high)');
  const failRes = evaluateCExercise(buggyCode, 'binarySearch', tests);
  assert.equal(failRes.allPassed, false);
  assert.equal(failRes.results[1].passed, false);
  assert.equal(failRes.results[1].actual, -1);
});

test('evaluateCExercise catches initializing max = 0 bug on all-negative arrays', () => {
  const buggyCode = `
    int findMax(int arr[], int n) {
      int max = 0;
      for (int i = 0; i < n; i++) {
        if (arr[i] > max) {
          max = arr[i];
        }
      }
      return max;
    }
  `;

  const result = evaluateCExercise(buggyCode, 'findMax', findMaxTests);
  assert.equal(result.allPassed, false);
  assert.equal(result.results[0].passed, true);
  assert.equal(result.results[1].passed, false);
  assert.equal(result.results[1].actual, 0);
  assert.equal(result.results[1].expected, -4);
});

test('evaluateCExercise catches out-of-bounds loop condition (i <= n)', () => {
  const oobCode = `
    int findMax(int arr[], int n) {
      int max = arr[0];
      for (int i = 0; i <= n; i++) {
        if (arr[i] > max) {
          max = arr[i];
        }
      }
      return max;
    }
  `;

  const result = evaluateCExercise(oobCode, 'findMax', findMaxTests);
  assert.equal(result.allPassed, false);
  assert.match(result.results[0].error ?? '', /Out-of-bounds read/i);
});

test('evaluateCExercise terminates safely on infinite loops', () => {
  const infiniteCode = `
    int sumArray(int arr[], int n) {
      int total = 0;
      int i = 0;
      while (i < n) {
        total += arr[i];
      }
      return total;
    }
  `;

  const result = evaluateCExercise(infiniteCode, 'sumArray', [
    { id: 's1', label: 'Basic', inputArray: [1, 2, 3], expected: 6 },
  ]);
  assert.equal(result.allPassed, false);
  assert.match(result.results[0].error ?? '', /Execution limit reached/i);
});

test('evaluateCExercise reports function name mismatches and syntax errors cleanly', () => {
  const wrongName = evaluateCExercise(
    'int wrongFn(int arr[], int n) { return arr[0]; }',
    'findMax',
    findMaxTests
  );
  assert.match(wrongName.compileError ?? '', /Expected function named 'findMax'/);

  const syntaxErr = evaluateCExercise(
    'int findMax(int arr[], int n) { return arr[0] }',
    'findMax',
    findMaxTests
  );
  assert.ok(syntaxErr.compileError);
});
