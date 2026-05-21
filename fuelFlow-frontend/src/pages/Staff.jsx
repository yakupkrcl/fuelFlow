import React, { useState } from 'react';
import { Users, Clock, UserPlus, Play, Square, Award, X, Save } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './Staff.css';

const Staff = () => {
  const [isShiftActive, setIsShiftActive] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  const [staffList, setStaffList] = useState([
    { name: "Ahmet Yılmaz", role: "POMPACI", zone: "Ada 1", sales: "14.250 ₺", status: "Aktif" },
    { name: "Yakup Krc", role: "ADMIN", zone: "Yönetim", sales: "-", status: "Aktif" }
  ]);

  
  const [newStaff, setNewStaff] = useState({
    username: '',
    fullName: '',
    role: 'POMPACI',
    zone: '',
    initialPassword: ''
  });

 
  const handleSave = (e) => {
    e.preventDefault();
    const newEntry = {
      name: newStaff.fullName,
      role: newStaff.role,
      zone: newStaff.zone || "Belirtilmedi",
      sales: "0 ₺",
      status: "Aktif"
    };
    
    setStaffList([...staffList, newEntry]); // Listeyi güncelle (State'e yeni eleman ekle)
    setShowAddModal(false);
    
    
    setNewStaff({ username: '', fullName: '', role: 'POMPACI', zone: '', initialPassword: '' });
  };

  return (
    <div className="staff-page">
      <header className="page-header">
        <div className="header-info">
          <h2>Personel & Vardiya Yönetimi</h2>
          <p>Güvenli satış için vardiya kontrolü ve personel yetkilendirme.</p>
        </div>
        <div className="header-actions">
          <button 
            className={`shift-btn ${isShiftActive ? 'stop' : 'start'}`}
            onClick={() => setIsShiftActive(!isShiftActive)}
          >
            {isShiftActive ? <><Square size={18} /> Vardiyayı Kapat</> : <><Play size={18} /> Vardiyayı Başlat</>}
          </button>
          <button className="add-staff-btn" onClick={() => setShowAddModal(true)}>
            <UserPlus size={18} /> Yeni Personel
          </button>
        </div>
      </header>

      
      <div className="staff-stats">
        <div className="stat-mini-card">
          <Users color="#4318FF" />
          <div><span>Toplam Kadro</span><h4>{staffList.length} Kişi</h4></div>
        </div>
        <div className="stat-mini-card">
          <Clock color={isShiftActive ? "#05CD99" : "#EE5D50"} />
          <div><span>Sistem Durumu</span><h4>{isShiftActive ? "SATIŞA AÇIK" : "KAPALI"}</h4></div>
        </div>
        <div className="stat-mini-card">
          <Award color="#FFB800" />
          <div><span>Günün Elemanı</span><h4>Ahmet Y.</h4></div>
        </div>
      </div>

     
      <div className="staff-table-wrapper">
        <table className="staff-table">
          <thead>
            <tr>
              <th>Personel</th>
              <th>Rol (Enum)</th>
              <th>Görev Bölgesi</th>
              <th>Vardiya Satışı</th>
              <th>Durum</th>
              <th>İşlem</th>
            </tr>
          </thead>
          <tbody>
            {staffList.map((staff, i) => (
              <motion.tr 
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <td><strong>{staff.name}</strong></td>
                <td><span className="role-badge">{staff.role}</span></td>
                <td>{staff.zone}</td>
                <td className="sales-text">{staff.sales}</td>
                <td>
                  <span className={`status-badge ${staff.status.toLowerCase()}`}>
                    {staff.status}
                  </span>
                </td>
                <td><button className="action-btn">Yönet</button></td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      
      <AnimatePresence>
        {showAddModal && (
          <div className="modal-overlay">
            <motion.div 
              className="staff-modal"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
            >
              <div className="modal-header-top">
                <h3><UserPlus size={20} /> Personel Kaydı</h3>
                <button className="close-x" onClick={() => setShowAddModal(false)}><X /></button>
              </div>

              <form onSubmit={handleSave} className="staff-form">
                <div className="form-row">
                  <div className="f-group">
                    <label>Ad Soyad</label>
                    <input type="text" placeholder="Mehmet Demir" required 
                           value={newStaff.fullName}
                           onChange={e => setNewStaff({...newStaff, fullName: e.target.value})} />
                  </div>
                  <div className="f-group">
                    <label>Kullanıcı Adı</label>
                    <input type="text" placeholder="mdemir123" required 
                           value={newStaff.username}
                           onChange={e => setNewStaff({...newStaff, username: e.target.value})} />
                  </div>
                </div>

                <div className="form-row">
                  <div className="f-group">
                    <label>Rol (Enum)</label>
                    <select value={newStaff.role} onChange={e => setNewStaff({...newStaff, role: e.target.value})}>
                      <option value="POMPACI">POMPACI</option>
                      <option value="MARKET">MARKET</option>
                      <option value="MUHASEBE">MUHASEBE</option>
                      <option value="ADMIN">ADMIN</option>
                    </select>
                  </div>
                  <div className="f-group">
                    <label>Görev Bölgesi</label>
                    <input type="text" placeholder="Ada 3 / Kasa" 
                           value={newStaff.zone}
                           onChange={e => setNewStaff({...newStaff, zone: e.target.value})} />
                  </div>
                </div>

                <div className="f-group">
                  <label>Geçici Şifre</label>
                  <input type="password" placeholder="••••••••" required 
                         value={newStaff.initialPassword}
                         onChange={e => setNewStaff({...newStaff, initialPassword: e.target.value})} />
                </div>

                <div className="modal-footer">
                  <button type="button" className="c-btn" onClick={() => setShowAddModal(false)}>İptal</button>
                  <button type="submit" className="s-btn"><Save size={18}/> Personeli Oluştur</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Staff;