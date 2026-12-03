
import { http, HttpResponse } from 'msw';

export const mockProducts = [
  {
    id: 'product-1',
    name: 'Wireless Gaming Mouse',
    price: 29.99,
  },
  {
    id: 'product-2',
    name: 'Mechanical Keyboard',
    price: 79.99,
  },
];
export const mockProducts2 = [
   {
    id: 'product-1',
    name: 'Wireless Gaming Mouse',
    price: 29.99,
    category: 'electronics',
  },
  {
    id: 'product-2',
    name: 'Bikini Swimsuit',
    price: 79.99,
    category: 'clothing',
  },
]
export const handlers = [
  http.get('*/api/products', () => {
    return HttpResponse.json({
      products: mockProducts,
    });
  }),
  http.get('*/api/products2', ({request}) => {
    const url = new URL(request.url);
    const category = url.searchParams.get('category');
    if (category && category !== 'all') {
      const filteredProducts = mockProducts2.filter((product) => product.category === category);
      return HttpResponse.json({ products: filteredProducts });
    }
    return HttpResponse.json({ products: mockProducts2 });
  }),
  http.post('*/api/checkout', async ({request}) => {
      let body: any;
  try {
    body = await request.json();
  } catch {
    return HttpResponse.json(
      { success: false, message: 'Invalid request body.' },
      { status: 400 }
    );
  }
    if (!body) {
      return HttpResponse.json({
        success: false,
        message: 'Invalid request body.',
      }, { status: 400 });
    } else {
      if (!body.name || !body.email || !body.address) {
        return HttpResponse.json({
          success: false,
          message: 'All fields are required.',
        }, { status: 400 });
      } 
    }
    

    return HttpResponse.json({
      success: true,
      message: 'Order placed successfully!',
      order: body
    });
  })
];
