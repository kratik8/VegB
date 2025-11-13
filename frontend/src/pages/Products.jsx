import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Products.css';

const Products = () => {
  const categories = [
    {
      name: 'Vegetables',
      image: '/images/vegetable.jpg',
      description: 'Fresh farm-picked vegetables for your healthy meals.',
      link: '/products/vegetables',
    },
    {
      name: 'Dairy Products',
      image: '/images/dairy.jpg',
      description: 'Pure and fresh milk, paneer, butter, and more.',
      link: '/products/dairy',
    },
    {
      name: 'Instamart Groceries',
      image: '/images/grocery.jpg',
      description: 'Everyday essentials and groceries delivered instantly.',
      link: '/products/groceries',
    },
  ];

  return (
    <div className="products-page">
      <h1>Our Product Categories</h1>
      <div className="categories">
        {categories.map((item, index) => (
          <div className="category-card" key={index}>
            <img src={item.image} alt={item.name} className="category-img" />
            <h2>{item.name}</h2>
            <p>{item.description}</p>
            <Link to={item.link} className="btn">View Items</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;

