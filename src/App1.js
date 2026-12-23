import { BrowserRouter, Route, Routes } from "react-router-dom";
import Nav from "./Nav";
import Liste from "./Liste";
import Details from "./Details";
import Favoris from "./Favoris";
import Shopping from "./Shopping";
import Plan from "./Plan";
import Historique from "./Historique";
import { useState } from "react";
export default function App1(){
    const [historique, setHistorique]=useState([])
    const [favoris, setfavoris] = useState([])
    const [liste,setliste]=useState([])
    return (
        <BrowserRouter>
        <Routes>
           <Route path="/" element={<Nav/>} >
           <Route path="liste" element={<Liste/>} />
           <Route path="details/:id" element={<Details favoris={favoris} setfavoris={setfavoris} liste={liste} setliste={setliste} historique={historique} setHistorique={setHistorique}/>}/>
           <Route path="favoris" element={<Favoris favoris={favoris} setfavoris={setfavoris} />} />
           <Route path="shopping" element={<Shopping liste={liste} setliste={setliste} />} />
           <Route path="plan" element={<Plan />} />
           <Route path="historique" element={<Historique historique={historique} setHistorique={setHistorique}/>}/>
           </Route>
        </Routes>
        </BrowserRouter>
    )
}