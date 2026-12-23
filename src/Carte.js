import React from "react"
export default function Carte(recette){
    return(
        <div>
            <img alt={recette.image}/>
            <h2>{recette.titre}</h2>
            <button>Voir détails</button>
        </div>

    )
}