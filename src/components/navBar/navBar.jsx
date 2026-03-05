import { FaShoppingCart, FaUser, FaSearch } from "react-icons/fa";
import styles from './navBar.module.css';

const NavBar = ()=> {
    return(
        <header className={styles.navbar}>
            <div className={styles.logos}>
                <h2>SHOP.CO</h2>
            </div>
            <nav className={styles.navLinks}>
                <a href="#shop" className={styles.shop}>Shop</a>
                <a href="#sale" className={styles.sale}>On Sale</a>
                <a href="#new" className={styles.new}>New Arrivals</a>
                <a href="#brand" className={styles.brand}>Brands</a>
                <span style={{ display: 'flex', alignItems: 'center', gap: '5px' , border: 'solid', borderColor: "grey", borderRadius: '10px'}}>
                    <FaSearch />
                    <input type="search" placeholder="Search for products..."  style={{border: 'none', outline: 'none', width: '100%'}}/>
                </span>
                
                <FaShoppingCart style={{ cursor: 'pointer' }} />
                <FaUser style={{ cursor: 'pointer' }} />
            </nav>
        </header>
    );
};

export default NavBar;