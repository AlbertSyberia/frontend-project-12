import request from './request';
import { useAuthStore } from '../store/useAuthStore';

async function getMessages () {
    const token = useAuthStore.getState().token
    if(!token) {
        throw new Error('Не выполнен вход в систему')
    } 
    const messages = await request('GET','/messages', { token })
    return messages
}

async function createMessage({ body, channelId }) {
    const token = useAuthStore.getState().token;
    if (!token) {
        throw new Error('Не выполнен вход в систему');
    }
    const username = useAuthStore.getState().username;
    const message = await request('POST', '/messages', {
        token,
        body: { body, channelId, username },
    });
    return message;
}

//GET /messages — получить список каналов
//POST /messages — создать канал
//PATCH /messages/:id — переименовать
//DELETE /messages/:id — удалить

export { getMessages, createMessage };