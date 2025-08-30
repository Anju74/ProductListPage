const ProductList = ({ productData }) => {
  return (
    <div>
      {productData?.length > 0 ? (
        productData.map((products) => {
          return (
            <div key={products.id}>
              <img src={products.image} alt={products.title} />
              <h3>{products.title}</h3>
              <h3>{products.price}</h3>
              <p>{products.rating.rate}</p>
            </div>
          );
        })
      ) : (
        <p>Product Not Found</p>
      )}
    </div>
  );
};

export default ProductList;
