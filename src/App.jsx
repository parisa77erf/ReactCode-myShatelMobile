import Navbar from "./components/Navbar/Navbar";
import Tabs from "./components/Tabs/Tabs";
import Body from "./pages/Body/Body";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import OtherPages from "./pages/otherPages/Other";

import { Route,Routes } from "react-router-dom";
function App() {



  return (<div className="App">
<Navbar />
<Header />
<Tabs />

<Routes>
<Route path="/"  element={<Body/>} />

<Route path="/Other"  element={<OtherPages/>} />


</Routes>
<Footer />

  </div>);
}

export default App;
