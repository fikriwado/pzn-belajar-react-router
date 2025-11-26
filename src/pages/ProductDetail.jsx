import { useParams } from 'react-router';

const ProductDetail = () => {
  const params = useParams();

  return (
    <div>
      <h1>Product Detail {params.id}</h1>
      <p>Welcome to the product detail page!</p>
    </div>
  );
};

export default ProductDetail;
