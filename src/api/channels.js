import request from './request';
import { useAuthStore } from '../store/useAuthStore';

export async function getChannels () {
    const token = useAuthStore.getState().token
    if(!token) {
        throw new Error('Не выполнен вход в систему')
    } 
    const responses = await request('GET', '/channels', { token })
    return responses
}

export async function createChannel (nameChannel) {
    const token = useAuthStore.getState().token
    if(!token) {
        throw new Error('Не выполнен вход в систему')
    } 
    const responses = await request('POST', '/channels', { token, body: { name: nameChannel.name },})
    return responses
}

export async function renameChannel (id, nameChannel) {
    const token = useAuthStore.getState().token
    if(!token) {
        throw new Error('Не выполнен вход в систему')
    }
    const responses = await request('PATCH', `/channels/${id}`, { token, body: { name: nameChannel.name },})
    return responses
}

export async function deleteChannel (id) {
    const token = useAuthStore.getState().token
    if(!token) {
        throw new Error('Не выполнен вход в систему')
    }
    const responses = await request('DELETE', `/channels/${id}`, { token })
    return responses
}
