
import { Routes, Route } from "react-router-dom";

import { Home } from "./page/Home";
import { About } from "./page/About";
import { Apply } from "./page/Apply";
import { Services } from "./page/Services";
import { NavBar } from "./component/NarBars";
import { BookNow } from "./page/BookNow";
import { ProjectDetails } from "./page/ProjectDetails";
import WhatsAppButton from "./component/WhatsAppButton";
import { Portfolio } from "./component/Portfolio";
import { Port } from "./page/Port";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/apply" element={<Apply />} />
        <Route path="/service" element={<Services />} />
        <Route path="/nar" element={<NavBar />} />
        <Route path="/book" element={<BookNow />} />
        <Route path="/portfolio" element={<Port />} />
        <Route
          path="/portfolio/:slug"
          element={<ProjectDetails />}
        />

      </Routes>

      {/* Floating WhatsApp button */}
      <WhatsAppButton />
    </>
  );
}

export default App;
