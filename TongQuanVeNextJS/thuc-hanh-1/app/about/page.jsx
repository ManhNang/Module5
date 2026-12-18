export default function About() {
    return (
        <div style={styles.container}>
            <h1 style={styles.title}>📘 About Us</h1>
            <p style={styles.text}>
                We are a small team dedicated to building fast, accessible, and beautiful web experiences with Next.js App Router.
            </p>
        </div>
    );
}

const styles = {
    container: {
        background: '#fff',
        padding: '40px',
        borderRadius: '12px',
        boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
        textAlign: 'center',
    },
    title: {
        fontSize: '30px',
        marginBottom: '16px',
        color: '#2980b9',
    },
    text: {
        fontSize: '17px',
        color: '#555',
        lineHeight: '1.6',
    },
};