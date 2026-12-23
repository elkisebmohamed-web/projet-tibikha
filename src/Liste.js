import React, { useEffect,useState } from "react"
import axios from "axios"
import { Link } from "react-router-dom";

export default function Liste(){
   const [recete, setRecete]=useState([])
   const [recherche,setRecherhe]=useState("")
   const [categorie, setCategorie]=useState("")

   useEffect(()=>{
    axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${recherche}`)
    .then(res=>{setRecete(res.data.meals)})
   },[recherche])
   const catégories=[...new Set(recete.map(r=>r.strCategory))]
   const resultat = recete.filter(r=>r.strMeal.toLowerCase().includes(recherche.toLowerCase()) &&(categorie==="" || r.strCategory=== categorie))
     return (<>
    <div className="container mt-4">
        <select onChange={(e) => setCategorie(e.target.value)} className="form-select">
            <option value="">Touts les catégories</option>
            {catégories.map(c=>(
                <option value={c}>{c}</option>
            )
            )}
        </select>
        <div className="col-md-8">
            <label className="form-label">cherche un plat</label>
            <input className="form-control" type="text" value={recherche} onChange={(e)=>setRecherhe(e.target.value)}/>
        </div>
        <div className="row">
            {resultat.map(r=>{
                return (
                <div className="col-md-4 col-sm-6 mb-4" key={r.idMeal}>
                    <div className="card h-100 shadow">
                        <img src={r.strMealThumb} className="card-img-top"/>
                        <div className="card-body text-center">
                            <h2 className="card-title fw-bold">{r.strMeal}</h2>
                            <Link className="btn btn-success" to={`/details/${r.idMeal}`}>Voir détails</Link>
                        </div>
                    </div>
                </div> 
                )
                })}
        </div>
    </div>
       </>
    )
}