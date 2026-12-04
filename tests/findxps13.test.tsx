/** @jest-environment jsdom */

import { test, expect, jest } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import ProductList from '../app/products/page';

test('products page displays XPS 13', async () => {
  const mockProduct = [
    {
        brand: 'Dell',
        collectionId: 'pbc_4092854851',
        collectionName: 'products',
        created: '2026-12-03 23:23:39.494Z',
        description: 'Dell laptop',
        id: 'ix0mn1xiuvdtvws',
        image: 'https://tudublin17.b-cdn.net/dell-xps-13.webp',
        model: 'XPS 13',
        price: '2099.99',
        updated: '2026-12-03 23:23:39.494Z'
    }
  ];

  global.fetch = jest.fn<typeof fetch>().mockResolvedValue({
    ok: true,
    status: 200,
    json: async () => mockProduct
  } as Response);

  render(<ProductList />);
  
  expect(await screen.findByText('XPS 13')).toBeTruthy();

});
