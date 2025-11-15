const About = () => {
  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <h1 className="text-center mb-4">О проекте</h1>
          <div className="card">
            <div className="card-body">
              <h3>Food Burgers App</h3>
              <p>
                Это SPA-приложение создано для любителей кулинарии, а особенно бургеров. Здесь вы можете найти 
                рецепты различных блюд со всего мира, фильтровать их по категориям и 
                изучать подробные инструкции приготовления.
              </p>
              <h5>Функциональность:</h5>
              <ul>
                <li>Просмотр категорий блюд</li>
                <li>Поиск рецептов</li>
                <li>Детальное описание каждого рецепта</li>
                <li>Список ингредиентов и инструкции</li>
                <li>Видео рецепты</li>
              </ul>
              <p>
                Приложение использует TheMealDB API для получения данных о рецептах.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;