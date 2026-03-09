import { createServer, Model } from 'miragejs';

export function makeServer() {
  return createServer({
    models: {
      product: Model,
    },

    seeds(server) {
      const products = [
        {
          id: '1',
          name: 'Wireless Headphones',
          price: 79.99,
          category: 'Electronics',
          description:
            'Premium wireless headphones with active noise cancellation, 30-hour battery life, and comfortable over-ear design.',
          image: 'https://picsum.photos/seed/headphones/400/300',
          rating: 4.5,
        },
        {
          id: '2',
          name: 'Running Shoes',
          price: 129.99,
          category: 'Clothing',
          description:
            'Lightweight running shoes with responsive cushioning and breathable mesh upper. Perfect for daily training.',
          image: 'https://picsum.photos/seed/shoes/400/300',
          rating: 4.2,
        },
        {
          id: '3',
          name: 'JavaScript: The Good Parts',
          price: 25.0,
          category: 'Books',
          description:
            'A classic guide to the best features of JavaScript. Essential reading for any web developer.',
          image: 'https://picsum.photos/seed/jsbook/400/300',
          rating: 4.8,
        },
        {
          id: '4',
          name: 'Coffee Maker',
          price: 59.99,
          category: 'Home & Kitchen',
          description:
            '12-cup programmable coffee maker with auto-shutoff, brew strength control, and built-in grinder.',
          image: 'https://picsum.photos/seed/coffee/400/300',
          rating: 4.0,
        },
        {
          id: '5',
          name: 'Mechanical Keyboard',
          price: 149.99,
          category: 'Electronics',
          description:
            'Full-size mechanical keyboard with Cherry MX switches, RGB backlighting, and USB-C connectivity.',
          image: 'https://picsum.photos/seed/keyboard/400/300',
          rating: 4.7,
        },
        {
          id: '6',
          name: 'Winter Jacket',
          price: 199.99,
          category: 'Clothing',
          description:
            'Waterproof insulated winter jacket with removable hood. Rated for temperatures down to -20°C.',
          image: 'https://picsum.photos/seed/jacket/400/300',
          rating: 4.3,
        },
        {
          id: '7',
          name: 'Clean Code',
          price: 35.0,
          category: 'Books',
          description:
            'A handbook of agile software craftsmanship by Robert C. Martin. Learn to write code that is easy to read and maintain.',
          image: 'https://picsum.photos/seed/cleancode/400/300',
          rating: 4.6,
        },
        {
          id: '8',
          name: 'Desk Lamp',
          price: 39.99,
          category: 'Home & Kitchen',
          description:
            'LED desk lamp with adjustable brightness, color temperature control, and USB charging port.',
          image: 'https://picsum.photos/seed/lamp/400/300',
          rating: 3.9,
        },
        {
          id: '9',
          name: 'Bluetooth Speaker',
          price: 49.99,
          category: 'Electronics',
          description:
            'Portable waterproof Bluetooth speaker with 360° sound, 12-hour battery, and built-in microphone.',
          image: 'https://picsum.photos/seed/speaker/400/300',
          rating: 4.4,
        },
        {
          id: '10',
          name: 'Yoga Mat',
          price: 29.99,
          category: 'Clothing',
          description:
            'Non-slip yoga mat with alignment lines, 6mm thickness, and carrying strap included.',
          image: 'https://picsum.photos/seed/yogamat/400/300',
          rating: 4.1,
        },
      ];

      products.forEach((product) => server.create('product', product));
    },

    routes() {
      this.namespace = 'api';
      this.timing = 300; // 300ms delay for visible loading states

      // GET /api/products?search=...&category=...
      this.get('/products', (schema, request) => {
        const search = (request.queryParams.search || '').toLowerCase();
        const category = request.queryParams.category || '';

        let products = schema.products.all().models;

        if (category && category !== 'All') {
          products = products.filter((p) => p.attrs.category === category);
        }

        if (search) {
          products = products.filter((p) =>
            p.attrs.name.toLowerCase().includes(search)
          );
        }

        return { products: products.map((p) => p.attrs) };
      });

      // GET /api/products/:id
      this.get('/products/:id', (schema, request) => {
        const product = schema.products.find(request.params.id);

        if (!product) {
          return new Response(404, {}, { error: 'Product not found' });
        }

        return { product: product.attrs };
      });
    },
  });
}
