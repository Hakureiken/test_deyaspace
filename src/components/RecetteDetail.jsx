import { useParams } from "react-router-dom"
import { supabase } from '../supabaseClient';
import * as recettes from '../../recettes.json'
import { useEffect, useState } from "react";
import './recetteDetail.css'

export default function RecetteDetail() {
    const { id } = useParams();
    const [ recetteDetail, setRecetteDetail] = useState(null)

    useEffect(() => {
        // on call supabase pour récupérer la recette aevc l'id souhaité
        getRecetteById()

        // on map les recettes du fichier json pour trouver celui avec le bon id et l'afficher 
        // recettes.default.map((recette) => {
            
        //     if (recette.id == id) {         
        //         console.log(recette);
                       
        //         setRecetteDetail(recette)
        //     }
        // })
    }, [])

    // récupère la recette voulue par id
    async function getRecetteById() {
        const { data, error } = await supabase.from('Recette').select('*').eq('id', id).single()

        if (error) {
            console.error(error)
            return;
        }
        setRecetteDetail(data)
        
    }
    
    return <div>
        <h1>Recette pour : {recetteDetail?.titre}</h1>
        <h2>Catégorie : {recetteDetail?.categorie}</h2>
        <p><span className="prerequis">Prérequis des ingrédients : </span>{ recetteDetail?.ingredients?.map((ingredient, index) => {
            return (<span key={index}>{ingredient}, </span>)
        })}</p>
        <p>
            <span className="etapes">Suivez ces étapes dans l'ordre : </span>
            { recetteDetail?.etapes?.map((etape, index) => (
                <span key={index} className="etape_recette">{etape}</span>
            )) }
        </p>
        <p className="duree">
            durée de la préparation environ {recetteDetail?.temps_minutes} minutes
            <br />
            pour {recetteDetail?.portions} personnes
        </p>
    </div>
}