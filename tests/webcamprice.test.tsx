/** @jest-environment jsdom */

import { test, expect, jest } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import ProductList from '../app/products/page';

test('products page displays Lenovo webcam price', async () => {
  const mockProduct = [
    {
        brand: 'Lenovo',
        collectionId: 'pbc_4092854851',
        collectionName: 'products',
        created: '2026-12-03 22:48:29.857Z',
        description: 'Lenovo web camera',
        id: 'v6hv8qu2mrh7e99',
        image: 'https://tudublin17.b-cdn.net/lenovo-webcam.webp',
        model: 'Performance FHD Webcam',
        price: '69.99',
        updated: '2026-12-03 23:14:04.835Z'
    }
  ];

  global.fetch = jest.fn<typeof fetch>().mockResolvedValue({
    ok: true,
    status: 200,
    json: async () => mockProduct
  } as Response);

  render(<ProductList />);
  
  expect(await screen.findByText('€69.99')).toBeTruthy();

});
