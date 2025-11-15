import type { Meal, Category } from '../types';
import { API_BASE_URL } from './config';

const fixImageUrl = (url: string): string => {
  if (!url) return url;
  return url.replace('www.themealdb.com', 'themealdb.com');
};

export class MealAPI {
  static async getCategories(): Promise<Category[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/categories.php`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return (data.categories || []).map((category: Category) => ({
        ...category,
        strCategoryThumb: fixImageUrl(category.strCategoryThumb)
      }));
    } catch (error) {
      console.error('API Error in getCategories:', error);
      throw error;
    }
  }

  static async getMealsByCategory(category: string): Promise<Meal[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/filter.php?c=${category}`);
      const data = await response.json();
      return (data.meals || []).map((meal: Meal) => ({
        ...meal,
        strMealThumb: fixImageUrl(meal.strMealThumb)
      }));
    } catch (error) {
      console.error('API Error in getMealsByCategory:', error);
      throw error;
    }
  }

  static async getMealById(id: string): Promise<Meal | null> {
    try {
      const response = await fetch(`${API_BASE_URL}/lookup.php?i=${id}`);
      const data = await response.json();
      if (data.meals && data.meals[0]) {
        const meal = data.meals[0];
        return {
          ...meal,
          strMealThumb: fixImageUrl(meal.strMealThumb)
        };
      }
      return null;
    } catch (error) {
      console.error('API Error in getMealById:', error);
      throw error;
    }
  }

  static async searchMeals(query: string): Promise<Meal[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/search.php?s=${query}`);
      const data = await response.json();
      return (data.meals || []).map((meal: Meal) => ({
        ...meal,
        strMealThumb: fixImageUrl(meal.strMealThumb)
      }));
    } catch (error) {
      console.error('API Error in searchMeals:', error);
      throw error;
    }
  }
}