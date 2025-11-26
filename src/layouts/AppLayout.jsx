import { Link, Outlet } from 'react-router';

const AppLayout = () => {
  return (
    <>
      <div style={{ backgroundColor: 'red', padding: '4px 8px' }}>
        <h1>This is Header</h1>
      </div>
      <div>
        <ul>
          <li>
            <Link to='/data/products'>Products</Link>
          </li>
          <li>
            <Link to='/data/sellers'>Sellers</Link>
          </li>
          <li>
            <Link to='/data/customers'>Customers</Link>
          </li>
          <li>
            <Link to={{ pathname: '/data/products', search: '?category=shoes', hash: '#top' }}>Customers</Link>
          </li>
        </ul>
      </div>
      <div style={{ border: '1px solid #ddd', margin: '24px 0', padding: '4px' }}>
        <Outlet />
      </div>
      <div style={{ backgroundColor: 'yellow', padding: '4px 8px' }}>
        <p>This is Footer</p>
      </div>
    </>
  );
};

export default AppLayout;
