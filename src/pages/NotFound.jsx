import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="not-found">
      <h1>Страница не найдена</h1>
      <p>Но вы можете перейти <Link to="/" >на Главную страницу</Link></p> 
    </div>
  )
};
 
export default NotFound;
