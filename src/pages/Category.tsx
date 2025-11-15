import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { Meal } from '../types';
import { MealAPI } from '../api/api';
import Preloader from '../components/Preloader';

const Category = () => {
  const { categoryName } = useParams<{ categoryName: string }>();
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMeals = async () => {
      if (!categoryName) return;
      
      try {
        const data = await MealAPI.getMealsByCategory(categoryName);
        setMeals(data);
      } catch (error) {
        console.error('Error fetching meals:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMeals();
  }, [categoryName]);

  if (loading) {
    return <Preloader />;
  }

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <h1 className="text-center mb-4">Рецепты: {categoryName}</h1>
          <div className="row">
            {meals.map((meal) => (
              <div key={meal.idMeal} className="col-md-3 mb-4">
                <div className="card h-100">
                  <img 
                    src={meal.strMealThumb} 
                    className="card-img-top" 
                    alt={meal.strMeal}
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                  <div className="card-body">
                    <h5 className="card-title">{meal.strMeal}</h5>
                    <Link 
                      to={`/recipe/${meal.idMeal}`}
                      className="btn btn-primary btn-sm"
                    >
                      Подробнее
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Category;