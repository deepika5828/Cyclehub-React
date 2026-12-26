import { useEffect, useState } from "react";
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../api/products";
import "./Admin.css";

const EMPTY = {
  name: "",
  brand: "",
  category: "",
  price: "",
  stock: "",
  image: "",
};

function Admin() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch(() =>
        setMessage("Could not load products. Is json-server running?"),
      );
  }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const reset = () => {
    setForm(EMPTY);
    setErrors({});
    setEditId(null);
  };

  const validate = () => {
    const found = {};
    if (!form.name.trim()) found.name = "Name is required";
    if (!form.category) found.category = "Select a category";
    if (!(Number(form.price) > 0))
      found.price = "Price must be a number above 0";
    if (!(Number(form.stock) > 0))
      found.stock = "Stock must be a number above 0";
    setErrors(found);
    return Object.keys(found).length === 0;
  };

  const save = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const product = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
    };

    try {
      if (editId === null) {
        const created = await addProduct(product);
        setProducts([...products, created]);
        setMessage("Product added");
      } else {
        const updated = await updateProduct(editId, product);
        setProducts(products.map((p) => (p.id === editId ? updated : p)));
        setMessage("Product updated");
      }
      reset();
    } catch {
      setMessage("Could not save the product");
    }
  };

  const edit = (product) => {
    setForm({ ...EMPTY, ...product });
    setEditId(product.id);
    setErrors({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const remove = async (product) => {
    if (!window.confirm(`Delete ${product.name}?`)) return;
    try {
      await deleteProduct(product.id);
      setProducts(products.filter((p) => p.id !== product.id));
      if (editId === product.id) reset();
      setMessage("Product deleted");
    } catch {
      setMessage("Could not delete the product");
    }
  };

  const field = (name, label, type = "text") => (
    <label>
      {label}
      <input name={name} type={type} value={form[name]} onChange={change} />
      {errors[name] && <small>{errors[name]}</small>}
    </label>
  );

  return (
    <div className="admin">
      <header className="admin-header">
        <span className="admin-label">CYCLEHUB MANAGEMENT</span>

        <h1>
          Admin <span>Dashboard</span>
        </h1>

        <p>Manage your CycleHub products with ease.</p>

        <div className="admin-heading-line"></div>
      </header>

      {message && (
        <p className="admin-message" role="status">
          {message}
        </p>
      )}

      <div className="admin-layout">
        <form className="admin-form" onSubmit={save} noValidate>
          <h2>{editId === null ? "Add product" : "Edit product"}</h2>
          {field("name", "Name")}
          {field("brand", "Brand")}
          <label>
            Category
            <select name="category" value={form.category} onChange={change}>
              <option value="">Select category</option>
              <option>Cycles</option>
              <option>Kids</option>
              <option>Accessories</option>
            </select>
            {errors.category && <small>{errors.category}</small>}
          </label>
          {field("price", "Price (₹)", "number")}
          {field("stock", "Stock", "number")}
          {field("image", "Image path (/images/...)")}

          <button type="submit" className="primary">
            {editId === null ? "Add product" : "Save changes"}
          </button>
          {editId !== null && (
            <button type="button" onClick={reset}>
              Cancel
            </button>
          )}
        </form>

        <div className="admin-table">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td>{p.category}</td>
                  <td>₹{Number(p.price).toLocaleString("en-IN")}</td>
                  <td>{p.stock}</td>
                  <td>
                    <button type="button" onClick={() => edit(p)}>
                      Edit
                    </button>
                    <button
                      type="button"
                      className="delete"
                      onClick={() => remove(p)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Admin;
