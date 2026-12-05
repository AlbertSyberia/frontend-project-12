import { create } from 'zustand';

export const useChatStore = create((set) => ({
    activeChannelId: null,
    isModalOpen: false,

    setActiveChannel: (id) => set({ activeChannelId: id }),
    openModal: () => set({ isModalOpen: true }),
    closeModal: () => set({ isModalOpen: false }),
}));