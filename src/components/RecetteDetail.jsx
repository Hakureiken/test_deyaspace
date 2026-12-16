import { useParams } from "react-router-dom"
import * as recettes from '../../recettes.json'
import { useEffect, useState } from "react";

export default function RecetteDetail() {
    const { id } = useParams();
    const [ recetteDetail, setRecetteDetail] = useState(null)
    console.log('id : ', id);

    useEffect(() => {
        recettes.default.map((recette) => {
            console.log(recette);
            
            if (recette.id == id) {
                setRecetteDetail(recette)
            }
        })
    })
    
    return <div>
        <h1>{recetteDetail?.titre}</h1>
    </div>
}