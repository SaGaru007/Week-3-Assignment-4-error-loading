async function getProducts() {
  
  await new Promise((resolve) => setTimeout(resolve, 3000));

    if (Math.random() > 0.5) {
    throw new Error("Failed to fetch products!");
  }


  return [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Mouse" },
    { id: 3, name: "Keyboard" },
  ];
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">
        Products List
      </h2>

      <ul className="space-y-2">
        {products.map((product) => (
          <li
            key={product.id}
            className="p-3 bg-white shadow rounded"
          >
            {product.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
