import { useParams } from "react-router-dom";
import axios from "axios"
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"
export default function Details(props){
    const {id}=useParams()
    const[recette,setrecette]=useState({})
    const [portions, setportions] = useState(2)
    const navigate = useNavigate()
    
    const ingr=Object.keys(recette).filter(k => k.includes('strIngredient') && recette[k])
    useEffect(()=>{
        axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
        .then(res=>setrecette(res.data.meals[0]))
        
    },[id])
    function ajouterfavoris(recette) {
        let existe = props.favoris.find(
            (f) => f.idMeal === recette.idMeal
        )
        if (!existe) {
            props.setfavoris([...props.favoris, recette])
            navigate('/favoris')
        }
        console.log(recette)
    }
    function ajouterliste() {
        let nouvelle = [...props.liste]
        for (let i = 1; i <= 20; i++) {
            let ingredient = recette['strIngredient' + i]
            let mesure = recette['strMeasure' + i]
             if (ingredient) {
                nouvelle.push({
                    idMeal: recette.idMeal,
                    strMeal: recette.strMeal,
                    ingredient: ingredient,
                    mesure: mesure
                })
            }}
            props.setliste(nouvelle);
            alert('Ajouté à la liste de courses !');
        }
    function calculerMesure(mesure){
    let nombre = parseFloat(mesure);
    return isNaN(nombre) ? mesure : mesure.replace(nombre, nombre * portions / 2);
    }
    useEffect(() => {
        if (recette) {
            let existe =props.historique.find((r)=>r.idMeal ===recette.idMeal)
        if (!existe) {
            props.setHistorique([...props.historique, recette])
        }}
    },[recette])
    return (
        <div className="container mt-4">
            <div className="card shadow border-0">
                <div className="col-md-5">
                    <img className="img-fluid rounded-start h-100 w-100" style={{ objectFit: 'cover' }} src={recette.strMealThumb}/>
                </div>
                <div className="col-md-7">
                    <div className="card-body p-4">
                        <h2 className="text-success fw-bold mb-3">{recette.strMeal}</h2>
                        <div className="mb-4">
                            <h5>Ingrédients :</h5>
                            <ul className="list-group">
                                {ingr.map((key)=>
                                <li className="list-group-item" key={key}>{recette[key]}</li>
                                )}
                            </ul>
                            <button className="btn btn-danger mb-3" onClick={()=>ajouterfavoris(recette)}>ajouter favoris</button>   
                            <h2 className="text-success mt-3">comment preparer:</h2>
                            <p className="text-secondary">{recette.strInstructions}</p>
                            <button className="btn btn-success mb-4" onClick={ajouterliste}>ajouter aux liste</button>
                            <h3>nombre de personne</h3>
                            <div className="d-flex align-items-center gap-3 mb-4">
                                <button className="btn btn-outline-success" onClick={()=>{if(portions>1){setportions(portions-1)}}}>-</button>
                                <span className="fw-bold fs-4">{portions}</span>
                                <button className="btn btn-outline-success" onClick={()=>setportions(portions+1)}>+</button>
                            </div>
                            <h5>Quantités des ingrédients :</h5>
                            <ul className="list-group">
                                {Object.keys(recette).filter((key)=>key.includes('strIngredient') && recette[key]).map((k)=>{
                                    let ingredient = recette[k]
                                    let i = k.replace('strIngredient', '')
                                    let mesure = recette['strMeasure' + i]
                                    return (
                                    <li className="list-group-item" key={k}>{ingredient} - {calculerMesure(mesure)}</li>
                                )
                            })
                            }
                            </ul>
                     </div>
                    </div>
                 </div>
            
            </div>
        </div>
        
    )
}