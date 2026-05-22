import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import InfoBar from "./components/InfoBar";
import Facilities from "./components/Facilities";
import Rooms from "./components/Rooms";
import Footer from "./components/Footer";
import BookingForm from "./components/BookingForm";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <InfoBar />
      <Facilities />
      <Rooms />
      <BookingForm />
      <Footer />
    </>
  );
}

export default App;