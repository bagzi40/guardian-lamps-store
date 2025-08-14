export default function ProductCard({product}) {
    return (
      <div className="product-card" style={{border:"1px solid #ccc", padding:"10px", width:"200px"}}>
        <img src={product.image} alt={product.name} style={{width:"100%"}} />
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <p>UGX {product.price.toLocaleString()}</p>
        <p>Category: {product.category}</p>
      </div>
    );
  }
  