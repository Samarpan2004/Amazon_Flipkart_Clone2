import { useRouter } from 'next/router'; import { useState } from 'react'; import axios from 'axios'; import Script from 'next/script';
export default function ProductPage({ product }) {
  const router = useRouter(); const [loading, setLoading] = useState(false);
  if(!product) return <div className="p-6">Product not found</div>;
  const addToCart = () => { const cart = JSON.parse(localStorage.getItem('cart')||'[]'); cart.push({ product: product._id, name: product.name, qty:1, price: product.price }); localStorage.setItem('cart', JSON.stringify(cart)); router.push('/cart'); };
  return (
    <div className="max-w-3xl mx-auto p-6">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      <h1 className="text-2xl font-semibold mb-2">{product.name}</h1>
      <img src={product.images[0]||'/placeholder.png'} className="w-full h-64 object-cover mb-4" />
      <p className="mb-4">{product.description}</p>
      <p className="text-lg font-medium mb-4">₹{product.price}</p>
      <div className="flex gap-3">
        <button onClick={addToCart} className="px-4 py-2 bg-gray-800 text-white rounded">Add to cart</button>
        <button onClick={async ()=>{ try{ setLoading(true); const amount = product.price; const { data: order } = await axios.post((process.env.NEXT_PUBLIC_BACKEND_URL||'http://localhost:5000') + '/api/payments/create-order', { amount }); const options = { key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID, amount: order.amount, currency: order.currency, order_id: order.id, handler: function (response){ alert('Payment successful! Payment id: ' + response.razorpay_payment_id); } }; const rzp = new window.Razorpay(options); rzp.open(); }catch(e){ console.error(e); alert('Payment failed'); }finally{ setLoading(false); } }} className="px-4 py-2 bg-green-600 text-white rounded">{loading? 'Processing...':'Buy Now (Pay)'}</button>
      </div>
    </div>
  )
}
export async function getServerSideProps(ctx){ const { id } = ctx.params; const res = await fetch((process.env.NEXT_PUBLIC_BACKEND_URL||'http://localhost:5000') + '/api/products/' + id); const product = await res.json().catch(()=>null); if(!product || product.message==='Product not found') return { notFound: true }; return { props: { product } }; }
