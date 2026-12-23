
export default function Favoris(props) {
    return (<>
    <div className="container mt-4">
        <h2 className="text-center text-success fw-bold mb-4">Mes recettes favorites</h2>
        <div className="row">
            {props.favoris.map(F => (
                <div className="col-md-4 col-sm-6 mb-4"  key={F.idMeal}>
                    <div className="card h-100 shadow">
                        <img className="card-img-top" src={F.strMealThumb} width="200" alt={F.strMeal} />
                        <div className="card-body text-center">
                            <h3 className="card-title fw-bold">{F.strMeal}</h3>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
        </>
    )
}