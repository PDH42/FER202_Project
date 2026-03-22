import React, { useState } from 'react';
import database from '../../../data/database.json';
import './Products.css';

const StaffProducts = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const products = database.products || [];

  return (
    <div className="staff-products">
      <h1>Quan ly san pham</h1>
      <div className="filters">
        <input type="text" placeholder="Tim kiem..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
      </div>
      <table>
        <thead>
          <tr><th>SKU</th><th>Ten</th><th>Gia</th><th>Ton kho</th></tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.price?.toLocaleString()}</td>
              <td>{p.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StaffProducts;
