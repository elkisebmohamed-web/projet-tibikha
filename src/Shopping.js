import { useEffect, useState } from "react";

export default function Shopping(props){
    const liste=props.liste
    const setliste=props.setliste
    const [achetes,setachetes]=useState([])
    
    function supprimezz(index) {
        let nouvelle = liste.filter((l, i)=>i!==index);
        setliste(nouvelle);
    }
    function fusioner() {
        let resultat = []
        liste.forEach((l) => {
            let existe = resultat.find((r) => r.ingredient === l.ingredient)
            if (existe) {
                existe.mesure = parseFloat(existe.mesure) + parseFloat(l.mesure);
            }else {
                resultat.push({
                    ingredient: l.ingredient,
                    mesure: l.mesure
                })
        }
    })
    return resultat
}
    function changeretat(index) {
        if (achetes.includes(index)) {
            setachetes(achetes.filter((i)=>i!==index))
        }else{
            setachetes([...achetes,index])
        }
    }
    let Listes=liste.length
    let nombreachetes=achetes.length
    let reste=Listes-nombreachetes
    console.log(props.liste)
    return (
    <div className="container mt-4">
        <h2 className="text-center text-success fw-bold mb-4">Ma liste de courses</h2>
        <div className="row text-center mb-4">
            <div className="col-md-4 mb-3">
                <div className="card bg-success text-white shadow">
                    <div className="card-body">
                        <h5>Total</h5>
                        <h2>{Listes}</h2>
                    </div>
                </div>
            </div>
            <div className="col-md-4 mb-3">
                <div className="card bg-primary text-white shadow">
                    <div className="card-body">
                        <h5>Achetés</h5>
                        <h2>{nombreachetes}</h2>
                    </div>
                </div>
            </div>
            <div className="col-md-4 mb-3">
                <div className="card bg-warning shadow">
                    <div className="card-body">
                        <h5>Restants</h5>
                        <h2>{reste}</h2>
                    </div>
                </div>
            </div>
        </div>
        <div className="card-header bg-success text-white">
            <h4>liste de course</h4>
        </div>
        {liste.map((l,index)=>(
            <div className="d-flex justify-content-between align-items-center border-bottom py-3" key={index}>
                <div>
                    <input className="form-check-input me-2" type="checkbox" checked={achetes.includes(index)} onChange={()=>changeretat(index)}/>
                    <span style={{textDecoration: achetes.includes(index) ? 'line-through' : 'none'}}>{l.ingredient} - {l.mesure}</span>
                </div>
                    <button  className="btn btn-danger btn-sm" onClick={()=>supprimezz(index)}>supprimez</button>
            </div>
        ))}
        <div className="card shadow border-0">
            <div className="card-header bg-success text-white">
                <h4 className="mb-0">Ingrédients regroupés</h4>
            </div>
            <div className="card-body">
                {fusioner().map((l,index) =>(
                    <p key={index}>{l.ingredient} : {l.mesure}</p>
                    ))}
            </div>
        </div>
    </div>
    )
}