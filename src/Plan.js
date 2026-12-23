import { useEffect,useState } from "react"
import axios from "axios"
export default function Plan(){
    const [plan, setplan] = useState([])
    const [recette,setrecette]=useState([])
    const jours = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche']
    useEffect(()=>{
        axios.get('https://www.themealdb.com/api/json/v1/1/search.php?s=')
        .then(res=>setrecette(res.data.meals))
    },[])
    function ajouter(jour,id){
        let rece=recette.find((r)=>r.idMeal===id)
        let nouveau = [...plan];
        nouveau.push({
            jour: jour,
            recette: rece
        })
        setplan(nouveau)
    }
    function supprimer(p){
    let nouveau = plan.filter((n) => n!==p)
    setplan(nouveau)
}
    return(
    <div className="container mt-4">
        <h2 className="text-center text-success fw-bold mb-4">mon plan</h2>
        <div className="row">
            {jours.map((j)=>{
                return <div className="col-md-6 col-lg-4 mb-4"  key={j}>

                    <div className="card shadow h-100">
                        <div className="card-header bg-success text-white">
                            <h4 className="mb-0">{j}</h4>
                        </div>
                        <div className="card-body">
                            <select className="form-select mb-3" onChange={(e)=>ajouter(j,e.target.value)}>
                                <option value="">choisir</option>
                                {recette.map((r)=>(
                                    <option value={r.idMeal}>{r.strMeal}</option>
                                    ))}
                            </select>
                            {plan.filter((p) => p.jour === j)
                            .map((p, index) => (
                            <div className="d-flex justify-content-between align-items-center border-bottom py-2" key={index}>
                                <p className="mb-0 fw-bold">{p.recette.strMeal}</p>
                                <button className="btn btn-danger btn-sm" onClick={()=>supprimer(p)}>supprimez</button>
                            </div>
                        ))}
                        </div>
                    </div>
            </div>
            })}
        </div>
        </div>
    )

}