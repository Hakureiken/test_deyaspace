import { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
import { createClient } from '@supabase/supabase-js';
import * as recettes from '../../recettes.json'

export default function Recette() {
    const [allRecettes, setAllRecettes] = useState(recettes.default)
    const [filter, setFilter] = useState('')
    const supabaseURL = import.meta.env.VITE_SUPABASE_URL; // endpoint dans supabase
    const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY; // clé publishable de supabase
    console.log(supabaseURL,supabaseKey);


    useEffect(() => {
        // on met les recettes à vide
        setAllRecettes('')

        recettes.default.map(recette => {
            // on vérifie si un titre de recette correspond à la recherche, si c'est le cas on l'ajoute
            if (recette.titre.toLowerCase().includes(filter.toLowerCase())) {
                setAllRecettes(prev => [...prev, recette]) // aide chatgpt, intention de faire setAllRecettes(...allRecettes, recette)
            }
            
        })
        // si pas de filtre actif (qu'il est vide) on affiche toutes les recettes
        if (!filter) {
            setAllRecettes(recettes.default)
        }
    }, [filter])
    
    return <>
        <h1>Hello recette</h1>
        <input type="text" placeholder='Chercher une recette' name='search' value={filter} onChange={(e) => setFilter(e.target.value)}/>
        { allRecettes && allRecettes?.map((recette, index) => {
            return  <Link to={`recettes/${recette.id}`} key={index}>
                       <h2>{recette.titre}</h2>
                       <span>Catégorie : {recette.categorie}</span>
                       <br />
                       <span>Durée de préparation : {recette.temps_minutes}min</span>
                    </Link>
        }) }
    </>
}