import React, { useState } from 'react';
import './App.css';

const products = [
  { id: 1, name: 'İpek Saten Elbise', price: '1.250 TMT', category: 'Gece Elbisesi', img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500' },
  { id: 2, name: 'Kaşmir Bej Kaban', price: '2.400 TMT', category: 'Dış Giyim', img: 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=500' },
  { id: 3, name: 'Viktorya Dönemi Bluz', price: '850 TMT', category: 'Üst Giyim', img: 'https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=500' },
  { id: 4, name: 'Yüksek Bel Deri Pantolon', price: '1.100 TMT', category: 'Alt Giyim', img: 'https://images.unsplash.com/photo-1552874869-5c39ec9288dc?w=500' },
];

function App() {
  return (
    <div className="fashion-store">
      {/* İnce Duyuru Çubuğu */}
      <div className="promo-bar">YENİ SEZONDA %20 İNDİRİM FIRSATI - KOD: FASHION20</div>

      <nav className="nav-main">
        <div className="nav-links">
          <span>KOLEKSİYON</span>
          <span>HİKAYEMİZ</span>
        </div>
        <div className="brand-logo">VOGUE & VELVET</div>
        <div className="nav-icons">
          <span>ARA</span>
          <span>HESABIM</span>
          <span className="cart-count">SEPET (0)</span>
        </div>
      </nav>

      <header className="hero-banner">
        <div className="hero-content">
          <small>2026 İLKBAHAR/YAZ</small>
          <h1>Zarafetin Yeni Tanımı</h1>
          <button className="cta-btn">ŞİMDİ KEŞFET</button>
        </div>
      </header>

      <section className="catalog">
        <div className="section-title">
          <h2>ÖNE ÇIKAN PARÇALAR</h2>
          <p>En çok tercih edilen küratör seçimleri</p>
        </div>

        <div className="product-grid">
          {products.map(p => (
            <div key={p.id} className="item-card">
              <div className="image-wrapper">
                <img src={p.img} alt={p.name} />
                <button className="quick-add">HIZLI EKLE +</button>
              </div>
              <div className="item-info">
                <p className="item-cat">{p.category}</p>
                <h3>{p.name}</h3>
                <p className="item-price">{p.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="luxury-footer">
        <p>BÜLTENE KAYDOLUN VE %10 İNDİRİM KAZANIN</p>
        <div className="email-sub">
          <input type="email" placeholder="E-posta adresiniz" />
          <button>ABONE OL</button>
        </div>
      </footer>
    </div>
  );
}

export default App;