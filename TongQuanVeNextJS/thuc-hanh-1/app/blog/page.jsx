export default function Blog() {
    return (
        <div style={styles.container}>
            <h1 style={styles.title}>📰 Blog</h1>
            <p style={styles.text}>
                Explore our latest blog posts and updates about web development, design trends, and modern frontend technologies.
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
        color: '#16a085',
    },
    text: {
        fontSize: '17px',
        color: '#555',
        lineHeight: '1.6',
    },
};