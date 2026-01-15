import Image from 'next/image'
import styles from './aside.module.css'
import logo from './logo.png'
export const Aside = () => {

    return (
        <aside className={styles.aside}>
            {/* <img src="/logo.png" alt="Logo da code connect" /> */}
            <Image src={logo} alt = "Logo da code connect" />
        </aside>
    )
}