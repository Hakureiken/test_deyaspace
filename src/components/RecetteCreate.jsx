import { useState } from "react"
import { supabase } from '../supabaseClient';
import './RecetteCreate.css'

export default function RecetteDetail({refresh}) {
    const [err, setErr] = useState('')
    const [ingredients, setIngredients] = useState([])
    const [etapes, setEtapes] = useState([])
    const [dataForm, setDataForm] = useState(
        {
            titre: '',
            categorie: '',
            temps_minutes: '',
            portions: '',
            ingredients: '',
            etapes: '',
        }
    )
    
    async function createRecette(event) {
        event.preventDefault()

        if (!dataForm.titre) {
            
            setErr('Erreur, le titre est vide, veuillez le remplir')
            return;
        }
        setErr('')
        dataForm.ingredients = ingredients
        dataForm.etapes = etapes
        const { data, error } = await supabase.from('recettes').upsert(dataForm)
        
        if (error) {
            console.error(error)
            return;
        }
        setDataForm({
            titre: '',
            categorie: '',
            temps_minutes: '',
            portions: '',
            ingredients: '',
            etapes: '',
        })
        setIngredients([])
        setEtapes([])
        refresh()
    }

    function handleChange(e) {
        const { name, value } = e.target

        setDataForm((prev) => ({...prev, [name]: value}))
    }

    function addIngredient() {
        setIngredients((prev) => ([...prev, dataForm.ingredients]))
    }

    function addEtape() {
        setEtapes((prev) => ([...prev, dataForm.etapes]))
    }
    

    return <>
        <form onSubmit={createRecette}>
            <h2>Ajouter une recette</h2>
            <div className="titre">
                <label htmlFor="titre">titre</label>
                <input id="titre" name="titre" value={dataForm.titre} onChange={handleChange} type="text" />
                {err ? <><br/><span style={{color: 'red'}}>{err}</span></> :''}
            </div>
            <div className="categorie">
                <label htmlFor="categorie">catégorie</label>
                <input id="categorie" name="categorie" value={dataForm.categorie} onChange={handleChange} type="text" />
            </div>
            <div className="temps_minutes">
                <label htmlFor="temps_minutes">temps (en min)</label>
                <input id="temps_minutes" name="temps_minutes" value={dataForm.temps_minutes} onChange={handleChange} type="number" />
            </div>
            <div className="portions">
                <label htmlFor="portions">portions</label>
                <input id="portions" name="portions" value={dataForm.portions} onChange={handleChange} type="number" />
            </div>
            <div className="ingredients">
                <label htmlFor="ingredients">ingrédients</label>
                <input id="ingredients" name="ingredients" value={dataForm.ingredients} onChange={handleChange} type="text" />
                <span onClick={addIngredient}>ajouter ingrédient</span>
                { 
                    ingredients && ingredients.map((ingredient, index) => {
                        return <p key={index}>{ingredient}</p>
                    })
                }
            </div>
            <div className="etape">
                <label htmlFor="etapes">étapes</label>
                <input id="etapes" name="etapes" value={dataForm.etapes} onChange={handleChange} type="text" />
                <span onClick={addEtape}>ajouter étape</span>
                { 
                    etapes && etapes.map((etape, index) => {
                        return <p key={index}>{etape}</p>
                    })
                }
            </div>
            <button id="submit">submit</button>
        </form>
    </>
}