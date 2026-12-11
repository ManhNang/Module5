function Welcome(props) {
    console.log(props); // Dùng để kiểm tra cấu trúc của props trong DevTools
    return <h1>Hello: {props.name}</h1>;
}

export default Welcome;