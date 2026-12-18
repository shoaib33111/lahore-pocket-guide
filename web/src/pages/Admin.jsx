import { useEffect, useState } from "react";
import { createPlace, deletePlace, getPlaces, updatePlace } from "../services/api";
import { useAuth } from "../context/AuthContext";

const emptyForm = {
  name: "",
  category: "",
  area: "",
  address: "",
  description: "",
  imageUrl: "",
};

const Admin = () => {
  const { token } = useAuth();
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadPlaces = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getPlaces();
      setPlaces(data.places);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPlaces();
  }, []);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    if (!form.name || !form.category || !form.area || !form.address || !form.description) {
      setError("Name, category, area, address and description are required");
      return;
    }
    try {
      setLoading(true);
      if (editingId) {
        await updatePlace(editingId, form, token);
        setSuccess("Place updated successfully");
      } else {
        await createPlace(form, token);
        setSuccess("Place created successfully");
      }
      resetForm();
      await loadPlaces();
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleEdit = (place) => {
    setEditingId(place._id);
    setForm({
      name: place.name,
      category: place.category,
      area: place.area,
      address: place.address,
      description: place.description,
      imageUrl: place.imageUrl || "",
    });
    setSuccess("");
    setError("");
  };

  const handleDelete = async (id) => {
    setError("");
    setSuccess("");
    try {
      setLoading(true);
      await deletePlace(id, token);
      setSuccess("Place deleted successfully");
      await loadPlaces();
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <main className="page-container">
      <h1>Admin Dashboard</h1>
      {loading && <p className="status">Loading...</p>}
      {error && <p className="status status-error">{error}</p>}
      {success && <p className="status status-success">{success}</p>}

      <form className="form-card admin-form" onSubmit={handleSubmit}>
        <h2>{editingId ? "Edit Place" : "Add Place"}</h2>
        <label>Name<input name="name" value={form.name} onChange={handleChange} required /></label>
        <label>Category<input name="category" value={form.category} onChange={handleChange} required /></label>
        <label>Area<input name="area" value={form.area} onChange={handleChange} required /></label>
        <label>Address<input name="address" value={form.address} onChange={handleChange} required /></label>
        <label>Description<textarea name="description" value={form.description} onChange={handleChange} required /></label>
        <label>Image URL<input name="imageUrl" value={form.imageUrl} onChange={handleChange} /></label>
        <div className="form-actions">
          <button className="button" type="submit">{editingId ? "Update Place" : "Add Place"}</button>
          {editingId && <button className="button button-secondary" type="button" onClick={resetForm}>Cancel</button>}
        </div>
      </form>

      <section className="admin-list">
        <h2>Places</h2>
        {places.length === 0 ? (
          <p className="status">No places available.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>Name</th><th>Category</th><th>Area</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {places.map((place) => (
                  <tr key={place._id}>
                    <td>{place.name}</td>
                    <td>{place.category}</td>
                    <td>{place.area}</td>
                    <td>
                      <button className="button button-small" type="button" onClick={() => handleEdit(place)}>Edit</button>
                      <button className="button button-danger button-small" type="button" onClick={() => handleDelete(place._id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
};

export default Admin;
