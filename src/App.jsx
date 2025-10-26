import "./App.css";
import { useState } from "react";
import Rating from "./rating";

function App() {
  const [products, setProducts] = useState([
    { id: 1, name: "Quand Trident shirts", price: 13.99, oldPrice: 20.99, image: "/src/components/img1.jfif", count: 310 },
    { id: 2, name: "Quant olap shirts", price: 19.99, oldPrice: 25.99, image: "/src/components/img2.jfif", count: 120 },
    { id: 3, name: "Quant ruybi shirts", price: 15.99, oldPrice: 22.99, image: "/src/components/img3.png", count: 87 },
  ]);

  const updateCount = (id) => {
    setProducts((prevProducts) =>
      prevProducts.map((product) =>
        product.id === id ? { ...product, count: product.count + 1 } : product
      )
    );
  };

  return (
    <div className="container py-5">
      {products.map((product) => (
        <div className="row mb-4 p-3 rounded" key={product.id}>
          {/* Image section */}
          <div className="img-section col-lg-3 d-flex justify-content-center align-items-center">
            <img src={product.image} alt={product.name} className="bg-dark"  style={{width: "100%" , height: "75%" , background: "cover" ,borderRadius: "5px"}}/>
          </div>

          {/* Description section */}
          <div className="col-lg-5 d-flex justify-content-start py-3 text-dark">
            <div className="row-1">
              <h5>{product.name}</h5>
              <div className="row-2 ratings d-flex align-items-center">
                {/*  Each card has its own Rating & count */}
                <Rating onRate={() => updateCount(product.id)} />
                <p className="m-0 p-1 mt-4">{product.count}</p>
              </div>
              <div className="row-3">
                <p>
                  100% cotton • Light weight • Best finish • Unique design • For men •
                  Casual
                </p>
              </div>
              <div className="row-4">
                <p>There are many variations of passages of Lorem Ipsum a...</p>
              </div>
            </div>
          </div>

          {/* Price section */}
          <div className="col-lg-4">
            <div className="cart">
              <h4>
                ${product.price} <span><del>${product.oldPrice}</del></span>
              </h4>
              <p>Free Shipping</p>
              <button type="button" className="btn btn-primary me-2">DETAILS</button>
              <button type="button" className="speical btn btn-primary">ADD TO WISHLIST</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;
