const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <div className="container text-center">
        <p>Разработчик: Ярошенко Данил</p>
        <p>&copy; 2025 Food Burgers App. Все права защищены.</p>
        <a 
          href="https://github.com/GGHSView/my-app" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-light"
        >
          GitHub Repository
        </a>
      </div>
    </footer>
  );
};

export default Footer;