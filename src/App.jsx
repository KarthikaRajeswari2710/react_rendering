import { Route, Routes } from "react-router-dom";
import Boolean from "./Boolean";
import Number from "./number";
import Navbar from "./Navbar";
import Homepage from "./Homepage";
import String from "./string";

const App = () => {
  return (
    <>
      <header>
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/SERVICE" element={<String />} />
            <Route path="/ABOUT" element={<Number />} />
            <Route path="/PRODUCT" element={<Boolean />} />
          </Routes>
        </main>
      </header>
    </>
  );
};

export default App;
