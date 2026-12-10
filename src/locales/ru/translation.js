export default {
    login: {
        title: 'Вход',
        usernameLabel: 'Ваш ник',
        passwordLabel: 'Пароль',
        btn: 'Войти',
        question: 'Нет аккаунта?',
    },
    registration: {
        title: 'Регистрация',
        username: 'Ваш ник',
        password: 'Пароль',
        confirmPassword: 'Подтверждение пароля',
        btn: 'Зарегистрироваться',
    },

    channel: {
        add: 'Добавить канал',
        renameBtn: 'Переименовать',
        delete: 'Удалить',
        rename: 'Переименовать',
        newName: 'Название',
        nameChannel: 'Имя канала',
        questionDelete: 'Удалить канал',
    },
    message: {
        placeholder: 'Введите сообщение...',
    },
    common: {
        chatHeader: 'Hexlet Chat',
        exit: 'Выйти',
        notFound: 'Страница не найдена',
        offer: 'Но вы можете перейти',
        goHome: 'на Главную страницу',
        cancel: 'Отмена',
        submit: 'Отправить',
        loading: 'Загрузка...',
        question: 'Уверены?',
    },
    
    errors: {
        errorform: {
            empty: 'Введите имя',
            minLength: 'Минимум 6 символов',
            invalidCredentials: 'Неверные имя пользователя или пароль',
            networkError: 'Ошибка сети, попробуйте позже',
            channelsError: 'Не удалось загрузить каналы'
        },
        errorChannel: {
            existsСhannel :'Канал с таким названием уже существует',
            nameLength: 'Имя канала должно быть от 3 до 20 символов',
            emptyName: 'Введите название канала',
            renameError: 'Не удалось переименовать канал',
            createError: 'Не удалось создать канал',
            deleteError: 'Не удалось удалить канал',
        },
        errorRegistration: {
            existsUser: 'Пользователь с таким именем уже существует',
            nameLengthUser: 'Имя пользователя должно быть от 3 до 20 символов',
            passwordLength: 'Пароль должен быть не менее 6 символов',
            passwordMatch: 'Пароли должны совпадать',
            networkError: 'Произошла ошибка, попробуйте позже'
        },
        errorMessage: {
            sendError: 'Не удалось отправить сообщение',
        }
    },
}
