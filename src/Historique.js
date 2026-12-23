import { Link } from "react-router-dom"
export default function Historique(props){
    function supprimer(id){
    let supp= props.historique.filter((s)=>s.idMeal !== id)
        props.setHistorique(supp)
    }
    return(
    <div className="container mt-4">
        <h2 className="text-center text-success fw-bold mb-4">Historique des recettes</h2>
        <div className="row">
            {props.historique.map((r)=>(
                <div className="col-md-4 col-sm-6 mb-4" key={r.idMeal}>
                    <div className="card h-100 shadow">
                        <img className="card-img-top" src={r.strMealThumb} alt={r.strMeal} />
                        <div className="card-body text-center">
                            <h3 className="card-title fw-bold">{r.strMeal}</h3>
                            <Link className="btn btn-success me-2" to={`/details/${r.idMeal}`}>Voir recette</Link>
                            <button className="btn btn-danger" onClick={()=>supprimer(r.idMeal)}>Supprimer</button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
    )
}