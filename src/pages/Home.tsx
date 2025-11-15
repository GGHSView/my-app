import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import type { Category } from '../types';
import { MealAPI } from '../api/api';
import Preloader from '../components/Preloader';

const Home = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchLoading, setSearchLoading] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await MealAPI.getCategories();
        setCategories(data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  // Функция для обработки поиска с задержкой
  const handleSearch = useCallback(async () => {
    if (!searchQuery.trim()) return;
    
    setSearchLoading(true);
    try {
      // Здесь можно добавить предварительный поиск или другую логику
      console.log('Searching for:', searchQuery);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setSearchLoading(false);
    }
  }, [searchQuery]);

  if (loading) {
    return <Preloader />;
  }

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10">
          <h1 className="text-center mb-4">Добро пожаловать в мир рецептов!</h1>
          
          {/* Поиск с улучшенной обработкой */}
          <div className="row justify-content-center mb-4">
            <div className="col-md-8 col-lg-6">
              <div className="input-group">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Введите название блюда..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
                <Link 
                  to={`/search?q=${encodeURIComponent(searchQuery)}`}
                  className={`btn btn-primary ${!searchQuery.trim() ? 'disabled' : ''}`}
                  onClick={(e) => !searchQuery.trim() && e.preventDefault()}
                >
                  {searchLoading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Поиск...
                    </>
                  ) : (
                    'Найти'
                  )}
                </Link>
              </div>
              <small className="text-muted">
                Попробуйте: "pasta", "chicken", "cake"
              </small>
            </div>
          </div>

          {/* Категории */}
          <h2 className="text-center mb-4">Категории блюд</h2>
          <div className="row justify-content-center">
            {categories.map((category) => (
              <div key={category.idCategory} className="col-sm-6 col-md-4 col-lg-3 mb-4">
                <div className="card h-100 shadow-sm">
                  <img 
                    src={category.strCategoryThumb} 
                    className="card-img-top" 
                    alt={category.strCategory}
                    style={{ height: '200px', objectFit: 'cover' }}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x200/4A5568/FFFFFF?text=No+Image';
                    }}
                  />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{category.strCategory}</h5>
                    <p className="card-text flex-grow-1">
                      {category.strCategoryDescription?.substring(0, 100)}...
                    </p>
                    <Link 
                      to={`/category/${category.strCategory}`}
                      className="btn btn-primary mt-auto"
                    >
                      Смотреть рецепты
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

export default Home;