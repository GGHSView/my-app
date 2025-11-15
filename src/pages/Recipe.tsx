import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { Meal } from '../types';
import { MealAPI } from '../api/api';
import Preloader from '../components/Preloader';

const Recipe = () => {
  const { id } = useParams<{ id: string }>();
  const [meal, setMeal] = useState<Meal | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMeal = async () => {
      if (!id) return;
      
      try {
        const data = await MealAPI.getMealById(id);
        setMeal(data);
      } catch (error) {
        console.error('Error fetching meal:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMeal();
  }, [id]);

  if (loading) {
    return <Preloader />;
  }

  if (!meal) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">Рецепт не найден</div>
      </div>
    );
  }

  // Получаем ингредиенты
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim()) {
      ingredients.push({ ingredient, measure });
    }
  }

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-6">
          <img 
            src={meal.strMealThumb} 
            alt={meal.strMeal}
            className="img-fluid rounded"
          />
        </div>
        <div className="col-md-6">
          <h1>{meal.strMeal}</h1>
          <p><strong>Категория:</strong> {meal.strCategory}</p>
          <p><strong>Кухня:</strong> {meal.strArea}</p>
          
          <h3>Ингредиенты:</h3>
          <ul className="list-group mb-3">
            {ingredients.map((item, index) => (
              <li key={index} className="list-group-item">
                {item.ingredient} - {item.measure}
              </li>
            ))}
          </ul>

          {meal.strYoutube && (
            <a 
              href={meal.strYoutube} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-danger mb-3"
            >
              Смотреть видео рецепт
            </a>
          )}
        </div>
      </div>
      
      <div className="row mt-4">
        <div className="col-12">
          <h3>Инструкции:</h3>
          <div className="card">
            <div className="card-body">
              <p style={{ whiteSpace: 'pre-line' }}>{meal.strInstructions}</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-4">
        <Link to="/" className="btn btn-secondary">
          ← Назад к категориям
        </Link>
      </div>
    </div>
  );
};

export default Recipe;