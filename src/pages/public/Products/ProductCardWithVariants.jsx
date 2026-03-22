import React from 'react';
import ProductCard from '../../../components/ProductCard/ProductCard';
import { useProducts } from '../../../context/ProductContext';

const ProductCardWithVariants = ({ product }) => {
  const { productVariants } = useProducts();

  const productWithVariants = {
    ...product,
    variants: productVariants.filter(v => v.productId === product.id)
  };

  return <ProductCard product={productWithVariants} />;
};

export default ProductCardWithVariants;
