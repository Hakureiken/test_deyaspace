import { useState } from 'react';
import { Link } from "react-router-dom";
import * as recettes from '../../recettes.json'

export default function Recette() {
    const [allRecettes, setAllRecettes] = useState(recettes.default)
    console.log(allRecettes);
    
    return <>
        <h1>Hello recette</h1>
        { allRecettes.map((recette, index) => {
            {console.log(recette);}
            return  <Link to={`recettes/${recette.id}`} key={index}>
                       <h2>{recette.titre}</h2>
                       <span>Catégorie : {recette.categorie}</span>
                       <br />
                       <span>Durée de préparation : {recette.temps_minutes}min</span>
                    </Link>
        }) }
    </>
}