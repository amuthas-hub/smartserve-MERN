import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [providers, setProviders] = useState([]);

  const [providerData, setProviderData] = useState({
    name: "",
    service: "",
    location: "",
    experience: ""
  });

  const [bookingData, setBookingData] = useState({
    customerName: "",
    providerName: "",
    date: ""
  });

  // FETCH PROVIDERS
  const fetchProviders = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/providers");
      const data = await res.json();
      setProviders(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProviders();
  }, []);

  // ADD PROVIDER
  const addProvider = async (e) => {
    e.preventDefault();

    try {
      await fetch("http://localhost:5000/api/providers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(providerData)
      });

      setProviderData({
        name: "",
        service: "",
        location: "",
        experience: ""
      });

      fetchProviders();
    } catch (error) {
      console.log(error);
    }
  };

  // BOOK SERVICE
  const bookService = async (e) => {
    e.preventDefault();

    try {
      await fetch("http://localhost:5000/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(bookingData)
      });

      alert("Booking Confirmed Successfully");

      setBookingData({
        customerName: "",
        providerName: "",
        date: ""
      });
    } catch (error) {
      console.log(error);
    }
  };

  // DELETE PROVIDER
  const deleteProvider = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/providers/${id}`, {
        method: "DELETE"
      });

      fetchProviders();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      {/* HERO SECTION */}
      <div className="hero">
        <div className="overlay">
          <h1>SmartServe</h1>
          <p>
            Find Trusted Electricians, Plumbers, Cleaners & Local Experts
          </p>
          <button>Explore Services</button>
        </div>
      </div>

      {/* FORMS */}
      <div className="forms-container">
        {/* PROVIDER FORM */}
        <form className="form-card" onSubmit={addProvider}>
          <h2>Add Service Provider</h2>

          <input
            type="text"
            placeholder="Provider Name"
            value={providerData.name}
            onChange={(e) =>
              setProviderData({ ...providerData, name: e.target.value })
            }
            required
          />

          <input
            type="text"
            placeholder="Service Type"
            value={providerData.service}
            onChange={(e) =>
              setProviderData({ ...providerData, service: e.target.value })
            }
            required
          />

          <input
            type="text"
            placeholder="Experience"
            value={providerData.experience}
            onChange={(e) =>
              setProviderData({
                ...providerData,
                experience: e.target.value
              })
            }
            required
          />

          <input
            type="text"
            placeholder="Location"
            value={providerData.location}
            onChange={(e) =>
              setProviderData({ ...providerData, location: e.target.value })
            }
            required
          />

          <button type="submit">Add Provider</button>
        </form>

        {/* BOOKING FORM */}
        <form className="form-card" onSubmit={bookService}>
          <h2>Book a Service</h2>

          <input
            type="text"
            placeholder="Customer Name"
            value={bookingData.customerName}
            onChange={(e) =>
              setBookingData({
                ...bookingData,
                customerName: e.target.value
              })
            }
            required
          />

          <input
            type="text"
            placeholder="Provider Name"
            value={bookingData.providerName}
            onChange={(e) =>
              setBookingData({
                ...bookingData,
                providerName: e.target.value
              })
            }
            required
          />

          <input
            type="date"
            value={bookingData.date}
            onChange={(e) =>
              setBookingData({ ...bookingData, date: e.target.value })
            }
            required
          />

          <button type="submit">Confirm Booking</button>
        </form>
      </div>

      {/* PROVIDERS */}
      <div className="providers-section">
        <h2>Popular Service Providers</h2>

        <div className="cards">
          {providers.map((provider) => (
            <div className="card" key={provider._id}>
              <img
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop"
                alt="service"
              />

              <div className="card-content">
                <h3>{provider.name}</h3>
                <p><strong>Service:</strong> {provider.service}</p>
                <p><strong>Location:</strong> {provider.location}</p>
                <p><strong>Experience:</strong> {provider.experience}</p>

                <button onClick={() => deleteProvider(provider._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
