import React, { useState } from "react";
import { Send, Wrench, AlertTriangle, Info } from "lucide-react";
import "./Forms.css";

const ReportIssue = () => {
  const [formData, setFormData] = useState({
    equipment: "",
    priority: "Normal",
    description: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("FixIt Kaydı Oluşturuldu:", formData);
    alert("Arıza kaydı FixIt sistemine iletildi ! 🛠️");
  };

  return (
    <div className="form-page">
      <div className="form-card elite-shadow">
        <div className="form-header">
          <Wrench size={40} color="#4318FF" strokeWidth={2.5} />
          <h2>FixIt: Yeni Arıza Bildir</h2>
          <p>Saha ekipmanlarındaki aksaklıkları teknik ekibe iletin.</p>
        </div>

        <form className="form-body" onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Arızalı Birim / Ekipman</label>
            <input 
              type="text" 
              placeholder="Örn: Pompa #4, Tank Sensörü..." 
              required
              onChange={(e) => setFormData({...formData, equipment: e.target.value})}
            />
          </div>

          <div className="input-group">
            <label>Öncelik Seviyesi</label>
            <select onChange={(e) => setFormData({...formData, priority: e.target.value})}>
              <option value="Düşük">Düşük - Periyodik</option>
              <option value="Normal">Normal - Günlük</option>
              <option value="Kritik">Kritik - Acil Müdahale</option>
            </select>
          </div>

          <div className="input-group">
            <label>Arıza Detayı</label>
            <textarea 
              placeholder="Sorunu kısaca açıklayın..." 
              required
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            ></textarea>
          </div>

          <button type="submit" className="btn-submit">
            <Send size={18} /> Teknik Servis Talebi Aç
          </button>
          
            <div className="info-note"> 
              <Info size={14} /> <span>Kaydınız direkt Yakup K. paneline düşecektir.</span>
            </div>
        </form>
      </div>
    </div>
  );
};

export default ReportIssue;