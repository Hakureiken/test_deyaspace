import { useState } from "react"
import { supabase } from '../supabaseClient';

export default function RecetteDetail() {
    const [err, setErr] = useState('')
    const [ingredients, setIngredient] = useState([])
    const [etapes, setEtapes] = useState([])
    const [dataForm, setDataForm] = useState(
        {
            titre: '',
            categorie: '',
            temps: '',
            portions: '',
            ingredients: '',
            etapes: '',
        }
    )

    async function createRecette(event) {
        event.preventDefault()
        console.log('houh');
        if (!dataForm.titre) {
            dataForm.ingredients = ingredients
            dataForm.etapes = etapes
            console.log(dataForm);
            
            setErr('Erreur, le titre est vide, veuillez le remplir')
            return;
        }
        const { data, error } = await supabase.from('Recette').upsert(JSON.stringify(dataForm))

        if (error) {
            console.error(error)
            return;
        }

    }

    function handleChange(e) {
        const { name, value } = e.target

        setDataForm((prev) => ({...prev, [name]: value}))
    }

    function addIngredient() {
        setIngredient((prev) => ([...prev, dataForm.ingredients]))
    }

    function addEtape() {
        setEtapes((prev) => ([...prev, dataForm.etapes]))
    }
    

    return <>
        <form onSubmit={createRecette}>
            <h2>Ajouter une recette</h2>
            <label htmlFor="titre">titre</label>
            <input name="titre" value={dataForm.titre} onChange={handleChange} type="text" />
            {err ? <><br/><span style={{color: 'red'}}>{err}</span></> :''}
            <br />

            <label htmlFor="categorie">catégorie</label>
            <input name="categorie" value={dataForm.categorie} onChange={handleChange} type="text" />
            <br />

            <label htmlFor="temps">temps</label>
            <input name="temps" value={dataForm.temps} onChange={handleChange} type="text" />
            <br />

            <label htmlFor="portions">portions</label>
            <input name="portions" value={dataForm.portions} onChange={handleChange} type="text" />
            <br />

            <label htmlFor="ingredients">ingrédients</label>
            <input name="ingredients" value={dataForm.ingredients} onChange={handleChange} type="text" />
            <span onClick={addIngredient}>ajouter ingrédient</span>
            { 
                ingredients && ingredients.map((ingredient, index) => {
                    return <><br /><span key={index}>{ingredient}</span></>
                })
            }
            <br />

            <label htmlFor="etapes">étapes</label>
            <input name="etapes" value={dataForm.etapes} onChange={handleChange} type="text" />
            <span onClick={addEtape}>ajouter étape</span>
            <br />

            <button>submit</button>
        </form>
    </>
}