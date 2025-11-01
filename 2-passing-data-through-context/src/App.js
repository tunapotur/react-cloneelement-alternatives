import List from "./List.js";
import Row from "./Row.js";
import { products } from "./data.js";

export default function App() {
  return (
    <>
      <h1>Passing data through context </h1>
      <List
        items={products}
        renderItem={(product) => <Row title={product.title} />}
      />
    </>
  );
}
