import { isAuthorized } from '../api/auth'
import { Navigate } from 'react-router-dom';

const ChatPage = () => {
    if (!isAuthorized()){
      return <Navigate to='/login' />
    }

    return(
      <div>
        <p>Загрузка...</p>
      </div>
    )

}

export default ChatPage;