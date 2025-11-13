// src/pages/admin/UsersPage.jsx
import React from "react";
import UsersTable from "../../components/admin/users/UsersTable";

const UsersPage = () => {
  return (
    <div className="admin-page">
      <h2 className="admin-page-title">Users Management</h2>
      <UsersTable />
    </div>
  );
};

export default UsersPage;
