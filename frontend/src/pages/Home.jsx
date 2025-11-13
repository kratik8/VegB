import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css'; 

const Home = () => {
  return (
    <div className="home-page">
      <h1>Welcome to VegBasket 🥕</h1>
      <p>Fresh vegetables and dairy products delivered to your doorstep.</p>
      <Link to="/products" className="btn">Shop Now</Link>
    </div>
  );
};

export default Home;

