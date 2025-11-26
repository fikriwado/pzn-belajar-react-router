import { useNavigate } from 'react-router';

const Home = () => {
  const navigate = useNavigate();

  const handleClick = () => navigate({ pathname: '/data' });

  return (
    <div>
      <h1>Home Page</h1>
      <p>Welcome to the home page!</p>
      <button onClick={handleClick}>Go to Data Page</button>
    </div>
  );
};

export default Home;
