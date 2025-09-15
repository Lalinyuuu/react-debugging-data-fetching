// import { useState, useEffect } from "react";
// import axios from "axios";
// import "./App.css";

// function App() {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     const fetchData = () => {
//       try {
//         const response = await axios.get("https://dummyjson.com/products");
//         setProducts(response.data.data);
//       } catch (error) {
//         console.error("Error fetching data:", error);
//       }
//     };
//     fetchData();
//   }, []);

//   return (
//     <div className="app-container">
//       <h1>Product List</h1>
//       <div className="product-list">
//         {products.map((product) => (
//           <div className="product-card" key={product.id}>
//             <h2>{product.title}</h2>
//             <p>Description: {product.description}</p>
//             <p>Price: ${product.price}</p>
//             <img src={product.picture} alt={product.title} />
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default App;

import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError("");
        const response = await axios.get("https://dummyjson.com/products?limit=20");
        
        setProducts(response.data.products || []);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError(err.message || "Failed to fetch");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) return <div className="app-container"><h2>Loading...</h2></div>;
  if (error) return <div className="app-container"><h2 style={{color: "crimson"}}>Error: {error}</h2></div>;

  return (
    <div className="app-container">
      <h1>Product List</h1>
      <div className="product-list">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img
              src={product.thumbnail || (product.images && product.images[0])}
              alt={product.title}
              style={{ width: "100%", height: 150, objectFit: "cover", borderRadius: 6 }}
            />
            <h2>{product.title}</h2>
            <p>Description: {product.description}</p>
            <p>Price: ${product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;