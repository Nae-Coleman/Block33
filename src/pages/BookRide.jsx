import { useState } from "react";

export default function BookRide() {
  const [form, setForm] = useState({
    name: "",
    pickup: "",
    dropoff: "",
    service: "",
  });

  const [errors, setErrors] = useState({});

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function validate() {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.pickup.trim()) newErrors.pickup = "Pickup location is required";
    if (!form.dropoff.trim())
      newErrors.dropoff = "Dropoff location is required";
    if (!form.service) newErrors.service = "Please select a service";

    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();

    const foundErrors = validate();
    if (Object.keys(foundErrors).length > 0) {
      setErrors(foundErrors);
      return;
    }

    alert("Ride booked successfully!");
    setForm({
      name: "",
      pickup: "",
      dropoff: "",
      service: "",
    });
    setErrors({});
  }

  return (
    <div className="page">
      <h1>Book a Ride</h1>

      <form onSubmit={handleSubmit} className="booking-form">
        <label>Name</label>
        <input name="name" value={form.name} onChange={handleChange} />
        {errors.name && <p className="error">{errors.name}</p>}

        <label>Pickup Location</label>
        <input name="pickup" value={form.pickup} onChange={handleChange} />
        {errors.pickup && <p className="error">{errors.pickup}</p>}

        <label>Dropoff Location</label>
        <input name="dropoff" value={form.dropoff} onChange={handleChange} />
        {errors.dropoff && <p className="error">{errors.dropoff}</p>}

        <label>Service Type</label>
        <select name="service" value={form.service} onChange={handleChange}>
          <option value="">Select a service</option>
          <option value="standard">Standard Ride</option>
          <option value="luxury">Luxury Ride</option>
          <option value="airport">Airport Pickup</option>
          <option value="delivery">Package Delivery</option>
        </select>
        {errors.service && <p className="error">{errors.service}</p>}

        <button type="submit">Book Ride</button>
      </form>
    </div>
  );
}
