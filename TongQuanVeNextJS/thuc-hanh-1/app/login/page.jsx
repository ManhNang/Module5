'use client';

import { useRouter } from 'next/navigation';
import styles from './Login.module.css';

export default function Login() {
    const router = useRouter();

    const handleLogin = (e) => {
        e.preventDefault();
        // Thực hiện điều hướng về trang chủ
        router.push('/');
    };

    return (
        <div className={styles.wrapper}>
            <div className={styles.formContent}>
                <h2>Login</h2>
                <form onSubmit={handleLogin}>
                    <input className={styles.input} type="text" placeholder="Username" required />
                    <input className={styles.input} type="password" placeholder="Password" required />
                    <button className={styles.button} type="submit">Log In</button>
                </form>
            </div>
        </div>
    );
}