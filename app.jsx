import {browserrouter,routes,route,link}from "next-router-dom";
import Home from"./Home";
import About from"./About";
import Contact from"./Contact";

function App(){
    return(
        <BrowserRouter>
        <nav>
            <link to="/Home">Home</link>
            <link to="/About">About</link>
            <link to="/Contact">Contact</link>
            <Routes>
                <Route path="/Home" element={<Home/>}/>
                <Route path="/About" element={<About/>}/>
                <Route path="/Contact" element={<Contact/>}/>
            </Routes>

        </nav>
        </BrowserRouter>
    )
}
