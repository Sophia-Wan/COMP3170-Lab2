function Product(props) {
    return (
        <div className='product'>
            <img
                src=''
                alt=''
            />
            <p>
                <span className='pr-name'>{props.name}</span>
                <span className='pr-price'>${props.price}</span>
            </p>
        </div>
    );
}
export default Product;
