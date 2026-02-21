import React from 'react';

const Admin: React.FC = () => {
  return (
    <div className="container mt-4">
      <div className="row mb-4 align-items-center">
        <div className="col">
          <h2 className="fw-bold">Admin Dashboard</h2>
        </div>
        <div className="col text-end">
          <button className="btn btn-primary d-flex align-items-center gap-2 ms-auto">
            <i className="bi bi-plus-circle"></i> Add New Product
          </button>
        </div>
      </div>

      <div className="row g-4 mb-5">
        <div className="col-md-3">
          <div className="card border-0 shadow-sm bg-primary text-white p-3">
            <h6 className="text-uppercase small">Total Products</h6>
            <h3>124</h3>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 shadow-sm bg-success text-white p-3">
            <h6 className="text-uppercase small">Total Orders</h6>
            <h3>852</h3>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 shadow-sm bg-warning text-white p-3">
            <h6 className="text-uppercase small">Total Customers</h6>
            <h3>1,205</h3>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 shadow-sm bg-info text-white p-3">
            <h6 className="text-uppercase small">Net Revenue</h6>
            <h3>$42,500</h3>
          </div>
        </div>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white py-3">
          <h5 className="mb-0">Product Inventory</h5>
        </div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="bg-light">
                <tr>
                  <th className="px-4">Product ID</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-4 text-muted">#PROD-001</td>
                  <td className="fw-bold">Smartphone X10</td>
                  <td>Electronics</td>
                  <td>$599</td>
                  <td><span className="badge bg-success-subtle text-success">45 In Stock</span></td>
                  <td className="text-center">
                    <button className="btn btn-sm btn-outline-primary me-2"><i className="bi bi-pencil"></i></button>
                    <button className="btn btn-sm btn-outline-danger"><i className="bi bi-trash"></i></button>
                  </td>
                </tr>
                <tr>
                  <td className="px-4 text-muted">#PROD-002</td>
                  <td className="fw-bold">Laptop Pro 15</td>
                  <td>Electronics</td>
                  <td>$1,299</td>
                  <td><span className="badge bg-danger-subtle text-danger">2 Low Stock</span></td>
                  <td className="text-center">
                    <button className="btn btn-sm btn-outline-primary me-2"><i className="bi bi-pencil"></i></button>
                    <button className="btn btn-sm btn-outline-danger"><i className="bi bi-trash"></i></button>
                  </td>
                </tr>
                <tr>
                  <td className="px-4 text-muted">#PROD-003</td>
                  <td className="fw-bold">Running Shoes</td>
                  <td>Fashion</td>
                  <td>$89</td>
                  <td><span className="badge bg-success-subtle text-success">120 In Stock</span></td>
                  <td className="text-center">
                    <button className="btn btn-sm btn-outline-primary me-2"><i className="bi bi-pencil"></i></button>
                    <button className="btn btn-sm btn-outline-danger"><i className="bi bi-trash"></i></button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
