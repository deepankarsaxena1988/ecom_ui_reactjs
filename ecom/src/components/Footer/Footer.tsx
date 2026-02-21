import type { FC } from 'react';

const Footer: FC = () => (
  <footer className="bg-dark text-white pt-4 pb-2 mt-5">
    <div className="container text-center text-md-start">
      <div className="row">
        <div className="col-md-3 col-lg-4 col-xl-3 mx-auto mb-4">
          <h6 className="text-uppercase fw-bold mb-4">E-Commerce Store</h6>
          <p>
            Your one-stop shop for all things electronic, fashion, and home. Quality products delivered to your doorstep.
          </p>
        </div>

        <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mb-4">
          <h6 className="text-uppercase fw-bold mb-4">Products</h6>
          <p><a href="#!" className="text-reset">Electronics</a></p>
          <p><a href="#!" className="text-reset">Fashion</a></p>
          <p><a href="#!" className="text-reset">Home & Kitchen</a></p>
        </div>

        <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mb-4">
          <h6 className="text-uppercase fw-bold mb-4">Useful links</h6>
          <p><a href="#!" className="text-reset">Pricing</a></p>
          <p><a href="#!" className="text-reset">Settings</a></p>
          <p><a href="#!" className="text-reset">Orders</a></p>
          <p><a href="#!" className="text-reset">Help</a></p>
        </div>

        <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mb-md-0 mb-4">
          <h6 className="text-uppercase fw-bold mb-4">Contact</h6>
          <p><i className="bi bi-house-door-fill me-3"></i> New York, NY 10012, US</p>
          <p><i className="bi bi-envelope-fill me-3"></i> info@example.com</p>
          <p><i className="bi bi-telephone-fill me-3"></i> + 01 234 567 88</p>
        </div>
      </div>
    </div>
    <div className="text-center p-3" style={{ backgroundColor: 'rgba(0, 0, 0, 0.05)' }}>
      © 2026 E-Commerce Store. All rights reserved.
    </div>
  </footer>
);

export default Footer;
