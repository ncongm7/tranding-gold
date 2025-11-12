import React, { useState, useRef, useEffect } from "react";
import "./FilterBar.css";

const FilterBar = ({ vendors, selectedVendors, onSelectionChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Đóng dropdown khi click bên ngoài
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleToggleVendor = (vendorName) => {
    if (selectedVendors.includes(vendorName)) {
      onSelectionChange(selectedVendors.filter((v) => v !== vendorName));
    } else {
      onSelectionChange([...selectedVendors, vendorName]);
    }
  };

  const handleSelectAll = () => {
    if (selectedVendors.length === vendors.length) {
      onSelectionChange([]);
    } else {
      onSelectionChange(vendors);
    }
  };

  const handleClearAll = () => {
    onSelectionChange([]);
  };

  return (
    <div className="filter-bar">
      <div className="filter-container">
        <div className="filter-label">
          <span className="filter-icon">🔍</span>
          <span>Lọc theo nhà cung cấp:</span>
        </div>

        <div className="filter-dropdown" ref={dropdownRef}>
          <button
            className="dropdown-toggle"
            onClick={() => setIsOpen(!isOpen)}
          >
            {selectedVendors.length === 0
              ? "Tất cả nhà cung cấp"
              : selectedVendors.length === vendors.length
              ? "Tất cả nhà cung cấp"
              : `${selectedVendors.length} nhà cung cấp được chọn`}
            <span className={`arrow ${isOpen ? "open" : ""}`}>▼</span>
          </button>

          {isOpen && (
            <div className="dropdown-menu">
              <div className="dropdown-actions">
                <button className="action-btn" onClick={handleSelectAll}>
                  {selectedVendors.length === vendors.length
                    ? "Bỏ chọn tất cả"
                    : "Chọn tất cả"}
                </button>
                {selectedVendors.length > 0 && (
                  <button className="action-btn clear" onClick={handleClearAll}>
                    Xóa
                  </button>
                )}
              </div>

              <div className="dropdown-list">
                {vendors.map((vendor) => (
                  <label key={vendor} className="dropdown-item">
                    <input
                      type="checkbox"
                      checked={selectedVendors.includes(vendor)}
                      onChange={() => handleToggleVendor(vendor)}
                    />
                    <span className="vendor-name">{vendor}</span>
                    <span className="checkmark">✓</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>

        {selectedVendors.length > 0 &&
          selectedVendors.length < vendors.length && (
            <div className="selected-tags">
              {selectedVendors.map((vendor) => (
                <span key={vendor} className="tag">
                  {vendor}
                  <button
                    className="tag-remove"
                    onClick={() => handleToggleVendor(vendor)}
                    aria-label={`Xóa ${vendor}`}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
      </div>
    </div>
  );
};

export default FilterBar;
