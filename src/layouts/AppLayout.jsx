import { NavLink, Outlet, useLocation } from 'react-router';

const AppLayout = () => {
  const location = useLocation();

  return (
    <>
      <div style={{ backgroundColor: 'red', padding: '4px 8px' }}>
        <h1>This is Header</h1>
      </div>
      <div>
        <ul>
          <li>
            <NavLink to='/data/products'>Products</NavLink>
          </li>
          <li>
            <NavLink to='/data/sellers'>Sellers</NavLink>
          </li>
          <li>
            <NavLink to='/data/customers'>Customers</NavLink>
          </li>
          <li>
            <NavLink to={{ pathname: '/data/products', search: '?category=shoes', hash: '#top' }}>Products</NavLink>
          </li>
        </ul>
      </div>
      <div style={{ border: '1px solid #ddd', margin: '24px 0', padding: '4px' }}>
        <Outlet />
      </div>
      <div style={{ backgroundColor: 'yellow', padding: '4px 8px' }}>
        <p style={{ margin: 0 }}>This is Footer</p>
        <small style={{ fontStyle: 'italic' }}>
          Location: {location.pathname}
          {location.search}
          {location.hash}
        </small>
      </div>
    </>
  );
};

export default AppLayout;
