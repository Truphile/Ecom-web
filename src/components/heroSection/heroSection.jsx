import styles from './heroSection.module.css';

const HeroSection = () => {
  return (
    <div>
      <div className={styles.heroSection}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroHeadline}>
            FIND CLOTHES <br /> THAT MATCHES <br />YOUR STYLE
          </h1>
          <p className={styles.heroDescription}>
            Browse through our diverse collection and find the perfect pieces that reflect your unique taste and style.
          </p>
          <button className={styles.shopButton}>SHOP NOW</button>
          
          <div className={styles.statsContainer}>
            <div className={styles.stat}>
              <div className={styles.statNumber}>200+</div>
              <p className={styles.statLabel}>International Brands</p>
            </div>
            <div className={styles.stat}>
              <div className={styles.statNumber}>2,000+</div>
              <p className={styles.statLabel}>High-Quality Products</p>
            </div>
            <div className={styles.stat}>
              <div className={styles.statNumber}>30,000+</div>
              <p className={styles.statLabel}>Happy Customers</p>
            </div>
          </div>
        </div>

        <div className={styles.heroImageContainer}>
          <span className={`${styles.star} ${styles.star1}`}>✦</span>
          <span className={`${styles.star} ${styles.star2}`}>✦</span>
        </div>
      </div>

      <div className={styles.brandsBar}>
        <div className={styles.brandLogo}>
          <h3>VERSACE</h3>
        </div>
        <div className={styles.brandLogo}>
          <h3>GUCCI</h3>
        </div>
        <div className={styles.brandLogo}>
          <h3>PRADA</h3>
        </div>
        <div className={styles.brandLogo}>
          <h3>ZARA</h3>
        </div>
        <div className={styles.brandLogo}>
          <h3>H&M</h3>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;