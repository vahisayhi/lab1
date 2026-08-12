

function ProductCard({ product }) {
  return (
    <div className="card h-100 shadow-sm">
      <img
        src={product.image}
        className="card-img-top"
        alt={product.name}
        style={{ height: "250px", objectFit: "cover" }}
      />

      <div className="card-body text-center">
        <h5 className="card-title">{product.name}</h5>
        <p className="text-danger fw-bold">{product.price} VND</p>

        <button className="btn btn-dark">
          View Detail
        </button>
      </div>
    </div>
  );
}

export default ProductCard;