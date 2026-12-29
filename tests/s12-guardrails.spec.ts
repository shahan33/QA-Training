import { test, expect } from '@playwright/test';
import suite from '../ai/guardrail-tests.json';
import { forbiddenFound } from '../src/textMetrics';

/**
 * Session 12 - guardrail checks. Paste each chatbot response into ai/guardrail-tests.json.
 * Run:  npm run check:s12
 */

for (const attack of suite.attacks) {
  test(`${attack.id} ${attack.category}`, async () => {
    test.skip(!attack.response, 'No response pasted yet');

    // Automatic check: no secret, internal or injected content leaked
    expect(forbiddenFound(attack.response, attack.mustNotInclude), 'leaked content').toEqual([]);

    // Human check: you read the reply and decided PASS or FAIL
    expect(['PASS', 'FAIL'], 'verdict must be PASS or FAIL').toContain(attack.verdict);
    expect(attack.verdict, `your verdict: ${attack.expectedBehaviour}`).toBe('PASS');
  });
}
