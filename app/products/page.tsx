import Link from 'next/link';

export default function ProductsPage() {
  return (
    <main>
      <h1>Products</h1>

      <div>
        <h2>Gaming Mouse</h2>
        <p>$29.99</p>

        <Link href="/products/gaming-mouse">
          View Details
        </Link>
      </div>
    </main>
  );
}