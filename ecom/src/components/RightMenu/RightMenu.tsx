import type { FC } from 'react';
import ProductCard, { type Product } from '../ProductCard/ProductCard';

const RightMenu: FC = () => {
  const products: Product[] = [
    { id: 1, name: 'Smartphone', price: '$599', img: 'https://via.placeholder.com/150' },
    { id: 2, name: 'Laptop', price: '$999', img: 'https://via.placeholder.com/150' },
    { id: 3, name: 'Headphones', price: '$199', img: 'https://via.placeholder.com/150' },
    { id: 4, name: 'Camera', price: '$799', img: 'https://via.placeholder.com/150' },
  ];

  const handleAddToCart = (product: Product) => {
    alert(`Added ${product.name} to cart!`);
  };

  return (
    <div className="p-3">
      <h5 className="mb-4 text-center">Featured Products</h5>
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {products.map((product) => (
          <div className="col" key={product.id}>
            <ProductCard product={product} onAddToCart={handleAddToCart} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default RightMenu;
