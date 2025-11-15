const Contact = () => {
  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <h1 className="text-center mb-4">Контакты</h1>
          <div className="card">
            <div className="card-body">
              <h3>Свяжитесь с нами</h3>
              <p>
                Если у вас есть вопросы или предложения по улучшению приложения, 
                пожалуйста, свяжитесь с разработчиком:
              </p>
              <ul className="list-group list-group-flush">
                <li className="list-group-item">
                  <strong>Разработчик:</strong> Ярошенко Данил
                </li>
                <li className="list-group-item">
                  <strong>Email:</strong> danil@example.com
                </li>
                <li className="list-group-item">
                  <strong>GitHub:</strong>{' '}
                  <a 
                    href="https://github.com/GGHSView" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    github.com/GGHSView
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;