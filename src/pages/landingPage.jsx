import Footer from "../components/footer/Footer";
import NavBar from "../components/navBar/navBar";
import Products from "../components/products/products";
import HeroSection from "../components/heroSection/heroSection";
import styles from './landingPage.module.css';

const LandingPage = ()=> {
    return(
        <>
        <div>
            <NavBar/>
        </div>
        <div className={styles.sideBarProducts}>
            <HeroSection/>
            <Products/>
        </div>
        <div>
             <Footer/> 
        </div>
        
        </>
    )
}

export default LandingPage;