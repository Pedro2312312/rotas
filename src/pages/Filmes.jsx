import { Link } from 'react-router-dom';
export default function Filmes() {
    return (
        <div>
            <h2>Filmes 2025</h2>
            <ul>
                <li><Link to='/filmes/avatar'>Avatar 3</Link></li>
                <li><Link to='/filmes/minecraft'>Minecraft o filme</Link></li>
                <li><Link to='/filmes/lucasNeto'>Lucas neto</Link></li>
            </ul>
        </div>
    )
}