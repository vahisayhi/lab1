import ProductCard from "./ProductCard";

import nu1 from "../Images/Nu1.jpg";
import nu2 from "../Images/Nu2.jpg";
import nu3 from "../Images/Nu3.jpg";
import nam1 from "../Images/nam1.jpg";
import nam2 from "../Images/nam2.jpg";
import nam3 from "../Images/nam3.jpg";

function ProductList() {
  const products = [
    {
      id: 1,
      name: "Women's Dress",
      price: 12000,
      image: nu1,
    },
    {
      id: 2,
      name: "Women's Jacket",
      price: 45000,
      image: nu2,
    },
    {
      id: 3,
      name: "Women's Shirt",
      price: 25000,
      image: nu3,
    },
    {
      id: 4,
      name: "Men's T-Shirt",
      price: 20000,
      image: nam1,
    },
    {
      id: 5,
      name: "Men's Jacket",
      price: 50000,
      image: nam2,
    },
    {
      id: 6,
      name: "Men's Jeans",
      price: 40000,
      image: nam3,
    },
  ];

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Our Products</h2>

      <div className="row">
        {products.map((product) => (
          <div className="col-md-4 mb-4" key={product.id}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;