import React from 'react';
import './Header.css';

const Header = ({ lastUpdated }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <div className="logo"></div>
          <h1 className="site-title">Bảng Giá Vàng Trực Tuyến</h1>
        </div>
        <div className="header-right">
          {lastUpdated && (
            <div className="update-time">
              <span className="update-label">Cập nhật lúc:</span>
              <span className="update-value">{lastUpdated}</span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
