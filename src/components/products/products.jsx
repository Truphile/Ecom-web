import { useState } from "react";
import { useGetAllProductsQuery } from "../../apis/productApi";
import styles from './products.module.css';

const INITIAL_DISPLAY_COUNT = 4;
const LOAD_MORE_COUNT = 4;

const ProductCard = ({ product }) => (
    <div className={styles.productCard}>
        <div className={styles.imageWrapper}>
            <img
                src={product.image}
                alt={product.name}
                className={styles.productImage}
            />
        </div>
        <div className={styles.productInfo}>
            <h3 className={styles.productName}>{product.title}</h3>
            <p className={styles.productRating}>⭐⭐⭐⭐☆</p>
            <p className={styles.productPrice}>${product.price}</p>
        </div>
    </div>
);

const Products = () => {
    const { data } = useGetAllProductsQuery();
    const [visibleCount, setVisibleCount] = useState(INITIAL_DISPLAY_COUNT);

    const handleLoadMore = () => {
        setVisibleCount(prev => prev + LOAD_MORE_COUNT);
    };

    return (
        <div className={styles.productsContainer}>
            <div className={styles.productsHeader}>
                <h2>Featured Products</h2>
            </div>

            <div className={styles.productsGrid}>
                {data?.slice(0, visibleCount).map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

        
            {data?.length > visibleCount && (
                <div className={styles.buttonWrapper}>
                    <button
                        onClick={handleLoadMore}
                        className={styles.toggleButton}
                    >
                        Load More ({data.length - visibleCount} remaining) ▼
                    </button>
                </div>
            )}
        </div>
    );
};

export default Products;
