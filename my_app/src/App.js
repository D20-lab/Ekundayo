import React from "react";
import Banner from "./components/Banner";
import About from "./components/About";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Product from "./Component/Product";

function App() {
    return(
        <div>
          <Banner />
          <About />
          <Product />
          <Contact />
        </div>
    );
}

export default App;