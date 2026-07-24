import { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ClassList from "./components/ClassList";

function App() {
  const [classes, setClasses] = useState([
    {
      id: 1,
      name: "Yoga",
      trainer: "Darren",
      slots: 5,
    },
    {
      id: 2,
      name: "HIIT",
      trainer: "Musa",
      slots: 3,
    },
    {
      id: 3,
      name: "Zumba",
      trainer: "Tk",
      slots: 2,
    },
  ]);

  const handleBooking = (id) => {
    setClasses((prevClasses) =>
      prevClasses.map((gymClass) =>
        gymClass.id === id && gymClass.slots > 0
          ? { ...gymClass, slots: gymClass.slots - 1 }
          : gymClass
      )
    );
  };

  useEffect(() => {
    console.log("Class bookings updated.");
  }, [classes]);

  return (
    <>
      <Header />
      <ClassList classes={classes} onBook={handleBooking} />
      <Footer />
    </>
  );
}

export default App;