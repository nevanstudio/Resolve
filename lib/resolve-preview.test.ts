import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EXAMPLE_SOLUTION,
  PROBLEM_CATEGORIES,
  PROBLEM_MAX_LENGTH,
  SOLVING_MODES,
  calculateStepProgress,
  validateProblemInput,
} from './resolve-preview';

test('validateProblemInput handles empty and whitespace-only input', () => {
  const emptyResult = validateProblemInput('');
  assert.equal(emptyResult.isEmpty, true);
  assert.equal(emptyResult.canPreview, false);
  assert.equal(emptyResult.remaining, PROBLEM_MAX_LENGTH);

  const spacesResult = validateProblemInput('    \n  ');
  assert.equal(spacesResult.isEmpty, true);
  assert.equal(spacesResult.canPreview, false);
  assert.ok(spacesResult.message);
});

test('validateProblemInput allows valid input within limit', () => {
  const text = 'My router drops connections every evening around 8pm.';
  const result = validateProblemInput(text);
  assert.equal(result.isEmpty, false);
  assert.equal(result.isOverLimit, false);
  assert.equal(result.canPreview, true);
  assert.equal(result.message, null);
  assert.equal(result.remaining, PROBLEM_MAX_LENGTH - text.length);
});

test('validateProblemInput flags text exceeding max length', () => {
  const longText = 'a'.repeat(PROBLEM_MAX_LENGTH + 5);
  const result = validateProblemInput(longText);
  assert.equal(result.isOverLimit, true);
  assert.equal(result.canPreview, false);
  assert.equal(result.remaining, -5);
  assert.match(result.message ?? '', /5 characters/);
});

test('calculateStepProgress computes counts and ignores unknown IDs', () => {
  const initial = calculateStepProgress(EXAMPLE_SOLUTION.steps, []);
  assert.deepEqual(initial, { completedCount: 0, totalCount: 4, percent: 0 });

  const half = calculateStepProgress(EXAMPLE_SOLUTION.steps, [
    'cause',
    'resources',
    'nonexistent',
    'cause',
  ]);
  assert.deepEqual(half, { completedCount: 2, totalCount: 4, percent: 50 });

  const complete = calculateStepProgress(
    EXAMPLE_SOLUTION.steps,
    EXAMPLE_SOLUTION.steps.map((s) => s.id)
  );
  assert.deepEqual(complete, { completedCount: 4, totalCount: 4, percent: 100 });
});

test('solving modes and categories contain complete metadata', () => {
  assert.equal(SOLVING_MODES.instant.name, 'Instant Solve');
  assert.equal(SOLVING_MODES.guided.name, 'Guided Solve');
  assert.equal(PROBLEM_CATEGORIES.length, 6);
  for (const cat of PROBLEM_CATEGORIES) {
    assert.ok(cat.starterPrompt.length > 10);
  }
});
