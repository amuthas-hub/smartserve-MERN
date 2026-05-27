import { useState } from "react";

function BookingPage() {

  const [booking,setBooking] = useState({
    customer:"",
    service:"",
    date:""
  });

  const handleChange = (e) => {

    setBooking({
      ...booking,
      [e.target.name]:e.target.value
    });
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    alert("Booking Confirmed");
  };

  return (

    <form
      className="form"
      onSubmit={handleSubmit}
    >

      <h2>Book Service</h2>

      <input
        type="text"
        name="customer"
        placeholder="Customer Name"
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="service"
        placeholder="Service Needed"
        onChange={handleChange}
        required
      />

      <input
        type="date"
        name="date"
        onChange={handleChange}
        required
      />

      <button type="submit">
        Confirm Booking
      </button>

    </form>
  );
}

export default BookingPage;
