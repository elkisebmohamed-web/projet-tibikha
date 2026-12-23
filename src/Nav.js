import { Link, Outlet } from 'react-router-dom'
export default function Nav(){
    return (<>
        <div>
            <nav className="navbar navbar-expand-lg navbar-dark bg-success shadow">
                <div className="container">
                    <div className="navbar-nav ms-auto">
                        <Link className="nav-link" to={'/'}>Acceuil</Link>
                        <Link className="nav-link" to={'/favoris'}>Favoris</Link>
                        <Link className="nav-link" to={'/liste'}>liste de course</Link>
                        <Link className="nav-link" to={'/shopping'}>shopping</Link>
                        <Link className="nav-link" to={'/plan'}>plan</Link>
                        <Link className="nav-link" to={'/historique'}>historique</Link>
                    </div>
                </div>
            </nav>
            <div className="text-center py-4 bg-light">
                <h1 className="fw-bold text-success">welcome to your recette</h1>
            </div>
        </div>
        <Outlet/>
        </>
    )
}