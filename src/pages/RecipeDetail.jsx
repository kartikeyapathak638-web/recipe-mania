import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import Loader from '../components/Loader';


function RecipeDetail() {
  const {id}= useParams();
  const [recipes,setRecipes] = useState([])
  const [loading,setLoading]=useState(true)
  const [error,setError]=useState(false)

  async function fetchRecipes(){
    setLoading(true)
    setError(false)
    try {
      const {data}= await axios(`https://dummyjson.com/recipes/${id}`)
      setRecipes(data)
    } catch (error) {
      setError(true)
    }
    setLoading(false)
  }
  useEffect(()=>{
    fetchRecipes()
  },[id])

  if(loading){
    return <Loader />
  }
  else if(error){
    return <main className="max-w-xl mx-auto px-4 py-16">
      <div role="alert" className="brutal bg-accent p-8 text-center">
        <p className="font-bold mb-6">Couldn't load this recipe.</p>
        <Link to="/" className="brutal press inline-block bg-card px-5 py-2 font-bold uppercase">Back to home</Link>
      </div>
    </main>
  }
  else{


  return ( <main className="max-w-6xl mx-auto px-4 py-8">
      <Link to="/" className="brutal press bg-card px-4 py-2 font-bold uppercase inline-flex items-center gap-2 mb-10">
        <svg className="w-4 h-4 stroke-current fill-none" strokeWidth="2" viewBox="0 0 24 24">
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
        Back to Home
      </Link>

      <div className="flex flex-col md:flex-row gap-10 mb-12">
        <img
          src={recipes.image}
          alt={recipes.name}
          className="brutal w-full md:w-1/2 h-80 md:h-auto object-cover"
        />
        <div className="md:w-1/2 flex flex-col justify-center">
          <h1 className="font-display text-4xl md:text-5xl uppercase leading-none mb-4">{recipes.name}</h1>
          <p className="self-start border-[3px] border-text bg-blue px-3 py-1 font-bold mb-4">{recipes.cuisine} / {recipes.difficulty}</p>
          <div className="flex items-center gap-2 mb-4 font-bold">
            <svg className="w-5 h-5 fill-yellow stroke-text stroke-2" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <span>{recipes.rating} ({recipes.reviewCount} reviews)</span>
          </div>
          <div className="brutal bg-mint grid grid-cols-2 gap-3 p-4 mb-6">
            <p><strong>Prep time:</strong> {recipes.prepTimeMinutes} mins</p>
            <p><strong>Cook time:</strong> {recipes.cookTimeMinutes} mins</p>
            <p><strong>Servings:</strong> {recipes.servings}</p>
            <p><strong>Calories:</strong> {recipes.caloriesPerServing} kcal</p>
          </div>
          <p className="text-sm mb-1">
            <strong>Meal Type:</strong> {recipes.mealType.join(', ')}
          </p>
          <p className="text-sm">
            <strong>Tags:</strong> {recipes.tags.join(', ')}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        <div className="brutal bg-card p-6">
          <h2 className="font-display text-2xl uppercase mb-4">Ingredients</h2>
          <ul className="list-[square] pl-5 space-y-2 font-medium">
            {recipes.ingredients.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="brutal bg-card p-6">
          <h2 className="font-display text-2xl uppercase mb-4">Instructions</h2>
          <ol className="list-decimal pl-6 space-y-4 marker:font-display">
            {recipes.instructions.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </main>
  );}
}
export default RecipeDetail;