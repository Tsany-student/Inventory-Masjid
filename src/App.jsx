import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { tambahBarang, hapusBarang, updateBarang } from './Features/InventorySlice';
import './App.css';

function App() {
  const [nama, setNama] = useState('');
  const [jumlah, setJumlah] = useState('');
  const [editId, setEditId] = useState(null);

  const barang = useSelector((state) => state.inventory);
  const dispatch = useDispatch();

  const handleSimpan = (e) => {
    e.preventDefault();
    if (editId) {
      dispatch(updateBarang({ id: editId, nama, jumlah }));
      setEditId(null);
    } else {
      dispatch(tambahBarang({ nama, jumlah }));
    }
    setNama('');
    setJumlah('');
  };

  const handleEdit = (item) => {
    setEditId(item.id);
    setNama(item.nama);
    setJumlah(item.jumlah);
  };

  return (
    <div className="container">
      <div className="card">
        <h2 className="title">🕌 Inventory Masjid</h2>
        
        <form onSubmit={handleSimpan} className="form">
          <input 
            className="input-field"
            placeholder="Nama Barang" 
            value={nama} 
            onChange={(e) => setNama(e.target.value)} 
            required
          />
          <input 
            className="input-field"
            type="number" 
            placeholder="Kuantitas" 
            value={jumlah} 
            onChange={(e) => setJumlah(e.target.value)} 
            required
          />
          <button type="submit" className={editId ? "btn-update" : "btn-tambah"}>
            {editId ? '⚡ Update' : '➕ Tambah'}
          </button>
        </form>

        <div className="list-container">
          {barang.length === 0 ? (
            <div className="empty-state">Data kosong.</div>
          ) : (
            barang.map((item) => (
              <div key={item.id} className="list-item">
                <div className="item-info">
                  <span className="item-title">{item.nama}</span>
                  <span className="item-qty">{item.jumlah} Unit</span>
                </div>
                <div className="action-buttons">
                  <button onClick={() => handleEdit(item)} className="btn-edit">Edit</button>
                  <button onClick={() => dispatch(hapusBarang(item.id))} className="btn-hapus">Hapus</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;