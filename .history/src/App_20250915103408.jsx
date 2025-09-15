import Product from "./components/Product";

function App() {
    return (
        <div className='app'>
            <h1>My products</h1>
            <Product
                name='product 1'
                price='39.99'
            />
        </div>
    );
}

export default App;
