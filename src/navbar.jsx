import { Link } from "react-router"
import styles from "./style.module.css"

const Navbar = ({pageName}) => {
  return (
    <div className={styles.navBar}>
      <div className="logo">
        <h1>{pageName}</h1>
      </div>
      <div className="navlinks">
        <li><Link to='/'>Home</Link></li>
        <li><Link to='/shop'>Shop</Link></li>
        <li><Link to='/cart'>Cart</Link></li>
      </div>
    </div>
  )
}

export default Navbar;