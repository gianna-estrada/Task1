/** @jest-environment node */

import { test, expect } from '@jest/globals';

test('admin page contains the word statistics', async () => {
  const response = await fetch('http://localhost:3000/admin');
  const html = await response.text();
  expect(response.status).toBe(200);
  expect(html).toMatch("statistics");
});
