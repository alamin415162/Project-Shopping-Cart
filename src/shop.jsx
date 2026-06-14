import { Link } from "react-router"
import Navbar from "./navbar"
import styles from './style.module.css'

const Card = () => {
    return (
        <div className={styles.card}>
            <button>Add to Cart</button>
            <input type="text" placeholder="amount"/>
        </div>
    )

}


export default function Shop() {
    return (

        <>
            <Navbar pageName="Shop"/>
            <div className={styles.shop}>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
            </div>
        </>
    )
}