// src/pages/admin/ProductsPage.jsx
import React from "react";
import ProductsTable from "../../components/admin/products/ProductsTable";

const ProductsPage = () => {
  return (
    <div className="admin-page">
      <h2 className="admin-page-title">Products Management</h2>
      <ProductsTable />
    </div>
  );
};

export default ProductsPage;
