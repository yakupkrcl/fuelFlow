import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import { AuthProvider, useAuth } from './context/AuthContext';

import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Staff from "./pages/Staff";
import PumpOperations from "./pages/PumpOperations";
import PriceManagement from "./pages/PriceManagement";
import Operations from "./pages/Operations";
import QuickPriceUpdate from "./pages/QuickPriceUpdate";
import ShiftClose from "./pages/ShiftClose";
import CriticalStock from "./pages/CriticalStock";
import Campaigns from "./pages/Campaigns";
import Logistics from "./pages/Logistics";
import Tanks from "./pages/Tanks";
import Finance from "./pages/Finance";
import SalesHistory from "./pages/SalesHistory";
import Maintenance from "./pages/Maintenance";
import Settings from "./pages/Settings";
import ReportIssue from "./pages/ReportIssue";
import NewLoyalty from "./pages/NewLoyalty";
import Sustainability from "./pages/Sustainability";
import SalesTerminal from "./pages/SalesTerminal";

// 🔐 ROTA KONTROL BİLEŞENİ
const AppRoutes = () => {
  const { user } = useAuth(); // Artık Provider içinde olduğu için hata vermez

  return (
    <Routes>
      {/* 1. GRUP: DIŞARIDA KALANLAR */}
      <Route path="/login" element={!user ? <Login /> : <Navigate to="/" replace />} />
      <Route path="/register" element={!user ? <Register /> : <Navigate to="/" />} />
      {/* 2. GRUP: KORUMALI ROTALAR (Giriş yapılmadıysa Login'e atar) */}
      <Route path="/" element={user ? <MainLayout /> : <Navigate to="/login" replace />}>
        <Route index element={<Dashboard />} />
        
        {/* OPERASYONLAR */}
        <Route path="operasyonlar/pompalar" element={<PumpOperations />} /> 
        <Route path="operasyonlar/fiyatlar" element={<PriceManagement />} />
        <Route path="operasyonlar/vardiya" element={<Staff />} />
        <Route path="operasyonlar/saha-canli" element={<Operations />} />
        <Route path="operasyonlar/hizli-fiyat" element={<QuickPriceUpdate />} />
        <Route path="operasyonlar/vardiya-kapat" element={<ShiftClose />} />
        <Route path="operasyonlar/kritik-stok" element={<CriticalStock />} />
        <Route path="operasyonlar/kampanyalar" element={<Campaigns />} />

        {/* DİĞERLERİ */}
        <Route path="stoklar/lojistik" element={<Logistics />} />
        <Route path="stoklar/tanklar" element={<Tanks />} />
        <Route path="raporlar/finans" element={<Finance />} />
        <Route path="raporlar/satis" element={<SalesHistory />} />
        <Route path="bakim" element={<Maintenance />} />
        <Route path="ayarlar" element={<Settings />} />
        <Route path="bakim/yeni-ariza" element={<ReportIssue />} />
        <Route path="sadakat/yeni-kayit" element={<NewLoyalty />} />
        <Route path="surdurulebilirlik" element={<Sustainability />} />
        <Route path="pos" element={<SalesTerminal />} />
      </Route>

      {/* Hata Koruması */}
      <Route path="*" element={<Navigate to={user ? "/" : "/login"} replace />} />
    </Routes>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}