/** @jest-environment node */

import { test, expect } from '@jest/globals';

test('add product page contains the button Add Product', async () => {
  const response = await fetch('http://localhost:3000/addProduct');
  const html = await response.text();
  expect(response.status).toBe(200);
  expect(html).toMatch("Add Product");
});
