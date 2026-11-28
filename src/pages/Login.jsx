import "./Login.css";

function Login() {
  return (
    <div className="login">
      <h1>Hotel Booking</h1>
      <p>Book your perfect stay!</p>

      <form>
        <input placeholder="First Name" required />
        <input placeholder="Last Name" required />
        <input type="email" placeholder="Email" required />
        <input placeholder="Contact Number" required />
        <input type="number" placeholder="Number of Guests" required />
        <label> Check In</label>
        <input type="date" placeholder="Check In" required />

         
        <label> Check Out </label>
        <input type="date" value="Check Out" placeholder="Check Out" required />

        <button type="submit">Book Now</button>
      </form>
    </div>
  );
}

export default Login;