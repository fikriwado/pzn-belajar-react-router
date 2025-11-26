import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';

const ProductSearch = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') || '');

  const handleSearch = () => {
    if (!search) return;
    navigate({
      pathname: '/data/products/search',
      search: `?search=${search}`
    });
  };

  return (
    <>
      <h1>Search Product</h1>
      <input type='text' value={search} onChange={(e) => setSearch(e.target.value)} />
      <button onClick={handleSearch}>Search</button>

      <p>Kamu mencari: {searchParams.get('search')}</p>
    </>
  );
};

export default ProductSearch;
