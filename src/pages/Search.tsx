import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import type { Meal } from '../types';
import { MealAPI } from '../api/api';
import Preloader from '../components/Preloader';

const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const searchMeals = async () => {
      if (!query.trim()) {
        setLoading(false);
        return;
      }
      
      try {
        setError(null);
        console.log('Searching for:', query);
        const data = await MealAPI.searchMeals(query);
        console.log('Search results:', data);
        setMeals(data);
      } catch (error) {
        console.error('Error searching meals:', error);
        setError('Не удалось выполнить поиск. Попробуйте позже.');
      } finally {
        setLoading(false);
      }
    };

    searchMeals();
  }, [query]);

  if (loading) {
    return (
      <div className="container mt-4">
        <Preloader />
        <p className="text-center">Ищем рецепты по запросу: "{query}"</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">
          <h4>Ошибка поиска</h4>
          <p>{error}</p>
          <Link to="/" className="btn btn-primary">Вернуться на главную</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">
        {query ? `Результаты поиска: "${query}"` : 'Поиск рецептов'}
      </h1>
      
      {!query ? (
        <div className="alert alert-info text-center">
          <p>Введите поисковый запрос для поиска рецептов</p>
          <Link to="/" className="btn btn-primary">Вернуться на главную</Link>
        </div>
      ) : meals.length === 0 ? (
        <div className="alert alert-warning text-center">
          <p>По запросу "{query}" ничего не найдено.</p>
          <p>Попробуйте другие ключевые слова, например: "pasta", "chicken", "cake"</p>
          <Link to="/" className="btn btn-primary">Вернуться к категориям</Link>
        </div>
      ) : (
        <>
          <p className="text-center mb-4">Найдено рецептов: {meals.length}</p>
          <div className="row">
            {meals.map((meal) => (
              <div key={meal.idMeal} className="col-md-3 mb-4">
                <div className="card h-100">
                  <img 
                    src={meal.strMealThumb} 
                    className="card-img-top" 
                    alt={meal.strMeal}
                    style={{ height: '200px', objectFit: 'cover' }}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x200/4A5568/FFFFFF?text=No+Image';
                    }}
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
        </>
      )}
    </div>
  );
};

export default Search;