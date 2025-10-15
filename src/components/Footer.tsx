import React from 'react';

const Footer = () => {
  return (
    <footer className="text-center text-lg-start mt-5 text-white" style={{ backgroundColor: 'rgba(0, 0, 0, 0.4)' }}>
      <div className="container p-4">
        <div className="d-flex flex-column flex-md-row justify-content-center align-items-center">
          <h5 className="text-uppercase fs-2 fw-bold mb-2 mb-md-0">런던한인성당</h5>
          <span className="vr mx-3 d-none d-md-inline-block"></span> {/* Vertical line for medium and up */}
          <div className="text-center text-md-start mb-2 mb-md-0">
            <p className="mb-0 fs-6">104-106 Benhill Wood Road</p>
            <p className="mb-0 fs-6">Sutton, SM1 3SR</p>
          </div>
          <span className="vr mx-3 d-none d-md-inline-block"></span> {/* Vertical line for medium and up */}
          <p className="mb-0 fs-6 me-3">TEL: 020 8644 1223</p>
          <span className="vr mx-3 d-none d-md-inline-block"></span> {/* Vertical line for medium and up */}
          <p className="mb-0 fs-6">info@londonkoreancatholic.co.uk</p>
        </div>
      </div>

      <div className="text-center p-3">
        © 2025 London Korean Catholic Church. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;