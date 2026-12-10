'use client';
//import PlaywrightProductList from '@/components/PlayWrightProductList';
import Link from 'next/link';
export default function Home() {
  return (
     <main>
      <h1>Welcome to Pet Store</h1>

      <Link href="/products">
        View Products
      </Link>
    </main>
  );
}

