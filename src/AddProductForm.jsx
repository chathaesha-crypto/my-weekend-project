import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useCartStore } from './store';
import { useState } from 'react';

const productSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  price: z
    .number({ invalid_type_error: 'Price must be a number' })
    .positive('Price must be greater than 0'),
});

function AddProductForm() {
  const addToCart = useCartStore((state) => state.addToCart);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(productSchema),
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true); // Button disable
    
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    const newProduct = {
      id: Date.now(),
      title: data.name,
      price: data.price,
      image: 'https://via.placeholder.com/100',
    };
    addToCart(newProduct);
    reset();
    setIsSubmitting(false);
    alert('Product added to cart!');
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', maxWidth: '400px', margin: '20px auto', background: '#f9f9f9' }}>
      <h3>➕ Add New Product</h3>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div style={{ marginBottom: '10px' }}>
          <label>Product Name: </label>
          <input {...register('name')} style={{ width: '100%', padding: '8px' }} />
          {errors.name && <p style={{ color: 'red', margin: '4px 0' }}>⚠️ {errors.name.message}</p>}
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Price ($): </label>
          <input type="number" step="0.01" {...register('price', { valueAsNumber: true })} style={{ width: '100%', padding: '8px' }} />
          {errors.price && <p style={{ color: 'red', margin: '4px 0' }}>⚠️ {errors.price.message}</p>}
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting}
          style={{ 
            width: '100%', 
            padding: '10px', 
            background: isSubmitting ? '#6c757d' : '#28a745', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px', 
            cursor: isSubmitting ? 'not-allowed' : 'pointer' 
          }}
        >
          {isSubmitting ? '⏳ Adding...' : '✅ Add Product'}
        </button>
      </form>
    </div>
  );
}

export default AddProductForm;