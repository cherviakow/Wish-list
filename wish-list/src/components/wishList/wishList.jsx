import css from "./wishList.module.css";

export default function WishList() {
  const products = [
    { id: 1, name: "wish1" },
    { id: 2, name: "wish2" },
    { id: 3, name: "wish3" },
  ];

  return (
    <>
      <div className={css.gridWish}>
        {products.map((product) => (
          <div key={product.id} className={css.card}>
            <h1>{product.name}</h1>
          </div>
        ))}
      </div>
    </>
  );
}
