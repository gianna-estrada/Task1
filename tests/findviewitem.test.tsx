/** @jest-environment jsdom */

import { test, expect, jest } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import ProductList from '../app/products/page';

test('products page displays View Item', async () => {
  const mockProduct = [
    {
      brand: 'Acer',
      collectionId: 'pbc_4092854851',
      collectionName: 'products',
      created: '2026-12-03 22:50:11.585Z',
      description: 'Acer laptop',
      id: 'h0o8lhyetda4hxd',
      image: 'https://tudublin17.b-cdn.net/acer-aspire-laptop.webp',
      model: 'Aspire Go 15',
      price: '949.99',
      updated: '2026-12-03 23:14:15.404Z'
    }
  ];

  global.fetch = jest.fn<typeof fetch>().mockResolvedValue({
    ok: true,
    status: 200,
    json: async () => mockProduct
  } as Response);

  render(<ProductList />);
  
  expect(await screen.findByText('View Item')).toBeTruthy();

});
