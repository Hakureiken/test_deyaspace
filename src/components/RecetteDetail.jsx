import { useParams } from "react-router-dom"
import * as recettes from '../../recettes.json'
import { useEffect, useState } from "react";
import './recetteDetail.css'

export default function RecetteDetail() {
    const { id } = useParams();
    const [ recetteDetail, setRecetteDetail] = useState(null)

    useEffect(() => {
        recettes.default.map((recette) => {
            
            if (recette.id == id) {         
                console.log(recette);
                       
                setRecetteDetail(recette)
            }
        })
    })
    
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