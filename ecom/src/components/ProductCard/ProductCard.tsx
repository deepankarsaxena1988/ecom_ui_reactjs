import React from 'react';

export interface Product {
  id: number;
  name: string;
  price: string;
  img: string;
  description?: string;
}

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="card h-100 shadow-sm border-0 product-card">
      <div className="position-relative overflow-hidden" style={{ height: '180px' }}>
        <img 
          src={product.img} 
          className="card-img-top p-3 w-100 h-100" 
          alt={product.name} 
          style={{ objectFit: 'contain' }}
        />
        <div className="product-overlay d-flex align-items-center justify-content-center">
            <button className="btn btn-light btn-sm rounded-circle mx-1"><i className="bi bi-eye"></i></button>
            <button className="btn btn-light btn-sm rounded-circle mx-1"><i className="bi bi-heart"></i></button>
        </div>
      </div>
      <div className="card-body d-flex flex-column">
        <h6 className="card-title text-center mb-1">{product.name}</h6>
        <p className="card-text text-center fw-bold text-primary mb-3">{product.price}</p>
        <div className="mt-auto d-grid">
          <button 
            className="btn btn-dark btn-sm d-flex align-items-center justify-content-center gap-2"
            onClick={() => onAddToCart && onAddToCart(product)}
          >
            <i className="bi bi-cart-plus"></i> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
