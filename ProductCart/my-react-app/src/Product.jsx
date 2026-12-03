
function ProductCard({ product }) {

    return (
        <div className="product-card">

            <div className="product-image">
                <img src={product.image} alt={product.title} />
            </div>

            <div className="product-info">

                <span className="category">
                    {product.category}
                </span>

                <h2>{product.title}</h2>

                <p>{product.description}</p>

                <div className="rating">
                    ⭐ {product.rating} / 5
                </div>

                <div className="product-bottom">
                    <h3>₹{product.price.toLocaleString("en-IN")}</h3>
                    <button>Add to Cart</button>
                </div>

            </div>

        </div>
    );
}

export default ProductCard;
