import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const NotFound = () => {
   const { t } = useTranslation();
  return (
    <div className="not-found">
      <h1>{t('common.notFound')}</h1>
      <p>{t('common.passing')} <Link to="/" >{t('common.return')}</Link></p> 
    </div>
  )
};
 
export default NotFound;
