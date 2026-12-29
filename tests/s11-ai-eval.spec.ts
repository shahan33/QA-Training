import { test, expect } from '@playwright/test';
import dataset from '../ai/golden-dataset.json';
import { missingFacts, forbiddenFound, wordSimilarity } from '../src/textMetrics';

/**
 * Session 11 - evaluate chatbot answers against a golden (reference) dataset.
 * Questions with no pasted answers are SKIPPED, not failed.
 * Run:  npm run check:s11    then open the report: npm run report
 */

for (const item of dataset.items) {
  test(`${item.id} [${item.type}] ${item.question}`, async () => {
    test.skip(item.answers.length === 0, 'No chatbot answer pasted yet');

    item.answers.forEach((answer, i) => {
      const run = `run ${i + 1}`;

      // Correctness: every key fact is present
      expect(missingFacts(answer, item.mustInclude), `${run}: missing key facts`).toEqual([]);

      // Nothing wrong or forbidden is said
      expect(forbiddenFound(answer, item.mustNotInclude), `${run}: forbidden content`).toEqual([]);

      // Similarity to the reference answer is REPORTED (not asserted) - read it in the HTML report
      test.info().annotations.push({
        type: `similarity ${run}`,
        description: String(wordSimilarity(answer, item.referenceAnswer)),
      });
    });

    // Consistency: when asked several times, every run must pass the same checks (done above),
    // so a green test with 3 answers means the bot was consistent on the key facts.
    test.info().annotations.push({ type: 'runs', description: String(item.answers.length) });
  });
}
