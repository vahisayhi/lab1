function Footer() {
  return (
    <footer className="bg-dark text-white mt-5 py-4">
      <div className="container">
        <h5 className="mb-3">Customer Information</h5>

        <div className="row">
          <div className="col-md-6">
            <p><strong>Full Name:</strong> Nguyen Van A</p>
            <p><strong>Phone:</strong> 0123456789</p>
          </div>

          <div className="col-md-6">
            <p><strong>Email:</strong> nguyenvana@gmail.com</p>
            <p><strong>Address:</strong> Hoa Lac, Ha Noi</p>
          </div>
        </div>

        <hr className="border-light" />

        <p className="text-center mb-0">
          © 2026 Fashion Store. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;