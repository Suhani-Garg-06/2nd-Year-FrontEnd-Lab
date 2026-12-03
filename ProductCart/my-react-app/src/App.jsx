
import ProductCard from "./Product";
import "./App.css";

function App() {

    const products = [
        {
            id: 1,
            title: "Wireless Headphones",
            category: "Electronics",
            price: 2499,
            rating: 4.5,
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
            description: "Experience premium sound quality with wireless freedom."
        },
        {
            id: 2,
            title: "Smart Watch",
            category: "Accessories",
            price: 3999,
            rating: 4.7,
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
            description: "Track your fitness and stay connected every day."
        },
        {
            id: 3,
            title: "Digital Camera",
            category: "Electronics",
            price: 15999,
            rating: 4.8,
            image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500",
            description: "Capture your favourite moments in stunning detail."
        },
        {
            id: 4,
            title: "Running Shoes",
            category: "Fashion",
            price: 2999,
            rating: 4.4,
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
            description: "Comfortable and lightweight shoes for everyday running."
        },
        {
            id: 5,
            title: "Backpack",
            category: "Accessories",
            price: 1499,
            rating: 4.3,
            image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
            description: "A stylish backpack with plenty of storage space."
        },
        {
            id: 6,
            title: "Sunglasses",
            category: "Fashion",
            price: 999,
            rating: 4.2,
            image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500",
            description: "Modern sunglasses for a stylish everyday look."
        }
    ];

    return (
        <div className="container">

            <nav className="navbar">
                <h2>ShopEase.</h2>
                <div className="nav-links">
                    <a href="#home">Home</a>
                    <a href="#products">Products</a>
                    <a href="#about">About</a>
                </div>
            </nav>

            <section className="hero" id="home">
                <p className="subtitle">WELCOME TO SHOPEASE</p>
                <h1>Find Your Perfect Product</h1>
                <p>Discover quality products at amazing prices.</p>
                <a href="#products" className="shop-btn">
                    Shop Now
                </a>
            </section>

            <section className="products-section" id="products">

                <div className="section-heading">
                    <h1>Our Products</h1>
                    <p>Explore our latest collection</p>
                </div>

                <div className="product-list">
                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}
                </div>

            </section>

            <footer id="about">
                <h2>ShopEase.</h2>
                <p>Your everyday shopping destination.</p>
                <p>© 2026 ShopEase. All rights reserved.</p>
            </footer>

        </div>
    );
}

export default App;

