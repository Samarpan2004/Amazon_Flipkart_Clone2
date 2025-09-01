import Link from 'next/link';
export default function Home({ products }) {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-semibold mb-6">Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map(p=> (
          <div key={p._id} className="border rounded p-4 shadow-sm">
            <img src={p.images[0]||'/placeholder.png'} alt={p.name} className="w-full h-40 object-cover mb-3" />
            <h3 className="font-medium">{p.name}</h3>
            <p className="text-sm text-gray-600">₹{p.price}</p>
            <Link href={`/product/${p._id}`} className="text-blue-600 mt-2 inline-block">View</Link>
          </div>
        ))}
      </div>
    </div>
  )
}
export async function getServerSideProps(){
  const res = await fetch((process.env.NEXT_PUBLIC_BACKEND_URL||'http://localhost:5000') + '/api/products');
  const json = await res.json();
  return { props: { products: json.products || [] } };
}
