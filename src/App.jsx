import "./App.css";
import Navbar from "./components/Layouts/Navbar/Navbar";
import Hero from "./components/Home/Hero"

function App() {
  return (
    <>
      <div className="container">
        <Navbar />
        <Hero />
      </div>
    </>
  );
}

export default App;
