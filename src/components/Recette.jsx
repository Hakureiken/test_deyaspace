import { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
import { supabase } from '../supabaseClient';
import RecetteCreate from './RecetteCreate.jsx'
import * as recettes from '../../recettes.json'

export default function Recette() {
    const [allRecettes, setAllRecettes] = useState(null)
    const [filter, setFilter] = useState('')
    
    
    useEffect(() => {
        // on met les recettes à vide
        setAllRecettes('')

        recettes.default.map(recette => {
            // on vérifie si un titre de recette correspond à la recherche, si c'est le cas on l'ajoute
            if (recette.titre.toLowerCase().includes(filter.toLowerCase())) {
                setAllRecettes(prev => [...prev, recette]) // aide chatgpt, intention de faire setAllRecettes(...allRecettes, recette)
            }
            
        })
        // si pas de filtre actif (qu'il est vide) on affiche toutes les recettes en appelant supabase
        if (!filter) {
            getRecettes()
        }
    }, [filter])

    // on récupère toutes les recettes dans supabase
    async function getRecettes() {
        const { data, error } = await supabase.from('Recette').select('*')

        if (error) {
            console.error(error)
            return;
        }
        setAllRecettes(data)
    }
    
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
        <br />
        <RecetteCreate></RecetteCreate>
    </>
}