import React from 'react';

interface LeftMenuProps {
  isCollapsed: boolean;
  toggleSidebar: () => void;
}

const LeftMenu: React.FC<LeftMenuProps> = ({ isCollapsed, toggleSidebar }) => (
  <div className={`p-3 border-end h-100 bg-light shadow-sm overflow-hidden ${isCollapsed ? 'text-center' : ''}`} style={{ transition: 'all 0.3s ease' }}>
    <div className="d-flex align-items-center justify-content-between mb-3 px-1">
      {!isCollapsed && <h5 className="mb-0 text-primary">Categories</h5>}
      <button className="btn btn-outline-primary btn-sm rounded-circle shadow-none border-0" onClick={toggleSidebar} title={isCollapsed ? 'Expand Menu' : 'Collapse Menu'}>
        <i className={`bi ${isCollapsed ? 'bi-chevron-right' : 'bi-chevron-left'} fs-5`}></i>
      </button>
    </div>

    {!isCollapsed ? (
      <div className="accordion accordion-flush" id="categoryAccordion">
        <div className="accordion-item bg-transparent">
          <h2 className="accordion-header" id="headingOne">
            <button className="accordion-button collapsed bg-transparent shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="false" aria-controls="collapseOne">
              <i className="bi bi-laptop me-2"></i> Electronics
            </button>
          </h2>
          <div id="collapseOne" className="accordion-collapse collapse" aria-labelledby="headingOne" data-bs-parent="#categoryAccordion">
            <div className="accordion-body p-0 ps-4">
              <ul className="list-group list-group-flush small">
                <li className="list-group-item list-group-item-action bg-transparent border-0">Mobiles</li>
                <li className="list-group-item list-group-item-action bg-transparent border-0">Laptops</li>
                <li className="list-group-item list-group-item-action bg-transparent border-0">Accessories</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="accordion-item bg-transparent border-0">
          <h2 className="accordion-header" id="headingTwo">
            <button className="accordion-button collapsed bg-transparent shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
              <i className="bi bi-bag-check me-2"></i> Fashion
            </button>
          </h2>
          <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#categoryAccordion">
            <div className="accordion-body p-0 ps-4">
              <ul className="list-group list-group-flush small">
                <li className="list-group-item list-group-item-action bg-transparent border-0">Men's Wear</li>
                <li className="list-group-item list-group-item-action bg-transparent border-0">Women's Wear</li>
                <li className="list-group-item list-group-item-action bg-transparent border-0">Footwear</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="accordion-item bg-transparent border-0">
          <h2 className="accordion-header" id="headingThree">
            <button className="accordion-button collapsed bg-transparent shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
              <i className="bi bi-house me-2"></i> Home & Kitchen
            </button>
          </h2>
          <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#categoryAccordion">
            <div className="accordion-body p-0 ps-4">
              <ul className="list-group list-group-flush small">
                <li className="list-group-item list-group-item-action bg-transparent border-0">Cookware</li>
                <li className="list-group-item list-group-item-action bg-transparent border-0">Furniture</li>
                <li className="list-group-item list-group-item-action bg-transparent border-0">Decor</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    ) : (
      <div className="d-flex flex-column gap-4 mt-3">
        <div className="p-2 cursor-pointer" title="Electronics">
          <i className="bi bi-laptop fs-4 text-primary"></i>
        </div>
        <div className="p-2 cursor-pointer" title="Fashion">
          <i className="bi bi-bag-check fs-4 text-primary"></i>
        </div>
        <div className="p-2 cursor-pointer" title="Home & Kitchen">
          <i className="bi bi-house fs-4 text-primary"></i>
        </div>
      </div>
    )}
  </div>
);

export default LeftMenu;
