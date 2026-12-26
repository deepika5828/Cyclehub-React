import { LoaderCircle } from "lucide-react";
import "./Loader.css";

function Loader() {
  return (
    <div className="loader" role="status">
      <LoaderCircle size={42} />
      <p>Loading products...</p>
    </div>
  );
}

export default Loader;