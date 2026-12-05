import request from './request';
import { useAuthStore } from '../store/useAuthStore';



async function getChannels () {
    const token = useAuthStore.getState().token
    if(!token) {
        throw new Error('Не выполнен вход в систему')
    } 
    const responses = await request('GET', '/channels', { token })
    return responses
}

export default getChannels

//GET /channels — получить список каналов
//POST /channels — создать канал
//PATCH /channels/:id — переименовать
//DELETE /channels/:id — удалить