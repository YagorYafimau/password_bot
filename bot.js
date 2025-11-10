const TelegramBot = require('node-telegram-bot-api');

// ======= Настройки =======
const TOKEN = '8516148127:AAEMxFz_ZegC0-MYT8LOBiHOV219VIhH4qA';
const ADMIN_ID = 356847474; // ваш Telegram ID для /broadcast
const bot = new TelegramBot(TOKEN, { polling: true });

// ======= Языки =======
const translations = {
    en: {
        start: 'Choose password type:',
        enterLength: 'Enter desired password length (e.g., 12):',
        invalidLength: 'Please enter a number between 4 and 128.',
        generated: 'Your password',
        generateMore: 'Generate again',
        chooseType: 'Choose another type',
        supportText: 'Support the author ❤️\n\n💎 BTC: bc1q5wlgf4q43jdxwmm96s0ml8jp34q9rg42lfw0xx\n⚡ ETH: 0xF36bD79C0B663148E2Be437937080bF0eF448517\n💵 USDT (ERC20): 0xF36bD79C0B663148E2Be437937080bF0eF448517\n☀️ SOL: AiYNToJARAyVkscXU57p9oySMqZEbRNgbg51m9CPka5X\n🚀 TON: UQC-pb8AlppivRpYOJVdJVeDJkEVngmCRIOP-RL5HGbe2e-3',
        backToGen: 'Back to generation',
        broadcastStart: '📢 Broadcast started. Recipients: ',
        broadcastEnd: '✅ Broadcast finished.\nSuccessful: ',
        broadcastError: 'Errors: '
    },
    ru: {
        start: 'Выберите тип пароля:',
        enterLength: 'Введите желаемую длину пароля (например, 12):',
        invalidLength: 'Введите корректное число от 4 до 128.',
        generated: 'Ваш пароль',
        generateMore: 'Сгенерировать ещё',
        chooseType: 'Выбрать другой тип',
        supportText: 'Поддержите автора ❤️\n\n💎 BTC: bc1q5wlgf4q43jdxwmm96s0ml8jp34q9rg42lfw0xx\n⚡ ETH: 0xF36bD79C0B663148E2Be437937080bF0eF448517\n💵 USDT (ERC20): 0xF36bD79C0B663148E2Be437937080bF0eF448517\n☀️ SOL: AiYNToJARAyVkscXU57p9oySMqZEbRNgbg51m9CPka5X\n🚀 TON: UQC-pb8AlppivRpYOJVdJVeDJkEVngmCRIOP-RL5HGbe2e-3',
        backToGen: 'Вернуться к генерации',
        broadcastStart: '📢 Рассылка началась. Получателей: ',
        broadcastEnd: '✅ Рассылка завершена.\nУспешно: ',
        broadcastError: 'Ошибок: '
    },
    uk: {
        start: 'Оберіть тип пароля:',
        enterLength: 'Введіть бажану довжину пароля (наприклад, 12):',
        invalidLength: 'Введіть коректне число від 4 до 128.',
        generated: 'Ваш пароль',
        generateMore: 'Згенерувати ще',
        chooseType: 'Оберіть інший тип',
        supportText: 'Підтримайте автора ❤️\n\n💎 BTC: bc1q5wlgf4q43jdxwmm96s0ml8jp34q9rg42lfw0xx\n⚡ ETH: 0xF36bD79C0B663148E2Be437937080bF0eF448517\n💵 USDT (ERC20): 0xF36bD79C0B663148E2Be437937080bF0eF448517\n☀️ SOL: AiYNToJARAyVkscXU57p9oySMqZEbRNgbg51m9CPka5X\n🚀 TON: UQC-pb8AlppivRpYOJVdJVeDJkEVngmCRIOP-RL5HGbe2e-3',
        backToGen: 'Повернутись до генерації',
        broadcastStart: '📢 Розсилка розпочалась. Одержувачів: ',
        broadcastEnd: '✅ Розсилка завершена.\nУспішно: ',
        broadcastError: 'Помилок: '
    },
    es: {
        start: 'Elija el tipo de contraseña:',
        enterLength: 'Ingrese la longitud deseada de la contraseña (por ejemplo, 12):',
        invalidLength: 'Ingrese un número entre 4 y 128.',
        generated: 'Su contraseña',
        generateMore: 'Generar otra vez',
        chooseType: 'Elegir otro tipo',
        supportText: 'Apoya al autor ❤️\n\n💎 BTC: bc1q5wlgf4q43jdxwmm96s0ml8jp34q9rg42lfw0xx\n⚡ ETH: 0xF36bD79C0B663148E2Be437937080bF0eF448517\n💵 USDT (ERC20): 0xF36bD79C0B663148E2Be437937080bF0eF448517\n☀️ SOL: AiYNToJARAyVkscXU57p9oySMqZEbRNgbg51m9CPka5X\n🚀 TON: UQC-pb8AlppivRpYOJVdJVeDJkEVngmCRIOP-RL5HGbe2e-3',
        backToGen: 'Volver a la generación',
        broadcastStart: '📢 Inicio de envío. Destinatarios: ',
        broadcastEnd: '✅ Envío terminado.\nExitosos: ',
        broadcastError: 'Errores: '
    },
    id: {
        start: 'Pilih jenis kata sandi:',
        enterLength: 'Masukkan panjang kata sandi yang diinginkan (misal 12):',
        invalidLength: 'Masukkan angka antara 4 hingga 128.',
        generated: 'Kata sandi Anda',
        generateMore: 'Buat lagi',
        chooseType: 'Pilih jenis lain',
        supportText: 'Dukung penulis ❤️\n\n💎 BTC: bc1q5wlgf4q43jdxwmm96s0ml8jp34q9rg42lfw0xx\n⚡ ETH: 0xF36bD79C0B663148E2Be437937080bF0eF448517\n💵 USDT (ERC20): 0xF36bD79C0B663148E2Be437937080bF0eF448517\n☀️ SOL: AiYNToJARAyVkscXU57p9oySMqZEbRNgbg51m9CPka5X\n🚀 TON: UQC-pb8AlppivRpYOJVdJVeDJkEVngmCRIOP-RL5HGbe2e-3',
        backToGen: 'Kembali ke generasi',
        broadcastStart: '📢 Pengiriman dimulai. Penerima: ',
        broadcastEnd: '✅ Pengiriman selesai.\nBerhasil: ',
        broadcastError: 'Kesalahan: '
    },
    pt: {
        start: 'Escolha o tipo de senha:',
        enterLength: 'Digite o comprimento desejado da senha (ex: 12):',
        invalidLength: 'Digite um número entre 4 e 128.',
        generated: 'Sua senha',
        generateMore: 'Gerar novamente',
        chooseType: 'Escolher outro tipo',
        supportText: 'Apoie o autor ❤️\n\n💎 BTC: bc1q5wlgf4q43jdxwmm96s0ml8jp34q9rg42lfw0xx\n⚡ ETH: 0xF36bD79C0B663148E2Be437937080bF0eF448517\n💵 USDT (ERC20): 0xF36bD79C0B663148E2Be437937080bF0eF448517\n☀️ SOL: AiYNToJARAyVkscXU57p9oySMqZEbRNgbg51m9CPka5X\n🚀 TON: UQC-pb8AlppivRpYOJVdJVeDJkEVngmCRIOP-RL5HGbe2e-3',
        backToGen: 'Voltar à geração',
        broadcastStart: '📢 Início da transmissão. Destinatários: ',
        broadcastEnd: '✅ Transmissão concluída.\nCom sucesso: ',
        broadcastError: 'Erros: '
    },
    de: {
        start: 'Wählen Sie den Passworttyp:',
        enterLength: 'Geben Sie die gewünschte Passwortlänge ein (z.B. 12):',
        invalidLength: 'Bitte geben Sie eine Zahl zwischen 4 und 128 ein.',
        generated: 'Ihr Passwort',
        generateMore: 'Nochmals generieren',
        chooseType: 'Anderen Typ wählen',
        supportText: 'Unterstütze den Autor ❤️\n\n💎 BTC: bc1q5wlgf4q43jdxwmm96s0ml8jp34q9rg42lfw0xx\n⚡ ETH: 0xF36bD79C0B663148E2Be437937080bF0eF448517\n💵 USDT (ERC20): 0xF36bD79C0B663148E2Be437937080bF0eF448517\n☀️ SOL: AiYNToJARAyVkscXU57p9oySMqZEbRNgbg51m9CPka5X\n🚀 TON: UQC-pb8AlppivRpYOJVdJVeDJkEVngmCRIOP-RL5HGbe2e-3',
        backToGen: 'Zurück zur Generierung',
        broadcastStart: '📢 Broadcast gestartet. Empfänger: ',
        broadcastEnd: '✅ Broadcast beendet.\nErfolgreich: ',
        broadcastError: 'Fehler: '
    }
};

// ======= Типы паролей =======
const passwordTypes = {
    'Strong': 'Strong password (letters, numbers, symbols)',
    'Numbers': 'Numbers only (PIN)',
    'Letters': 'Letters only',
    'HEX': 'HEX key (0-9, A-F)'
};

// ======= Хранение состояния пользователей =======
const userState = {};
const userStats = {}; // { chatId: timestamp }

// ======= Функция генерации пароля =======
function generatePassword(type, length = 12) {
    const letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()-_=+[]{}<>?';
    let chars = '';
    let password = '';

    switch(type) {
        case 'Strong':
            chars = letters + numbers + symbols;
            for (let i = 0; i < length; i++) password += chars.charAt(Math.floor(Math.random() * chars.length));
            break;
        case 'Numbers':
            chars = numbers;
            for (let i = 0; i < length; i++) password += chars.charAt(Math.floor(Math.random() * chars.length));
            break;
        case 'Letters':
            chars = letters;
            for (let i = 0; i < length; i++) password += chars.charAt(Math.floor(Math.random() * chars.length));
            break;
        case 'HEX':
            chars = '0123456789ABCDEF';
            for (let i = 0; i < length; i++) password += chars.charAt(Math.floor(Math.random() * chars.length));
            break;
        default:
            password = 'Error';
    }
    return password;
}

// ======= Язык пользователя =======
function getUserLang(chatId) {
  return userState[chatId]?.lang || 'en';
}

// ======= Клавиатура выбора языка =======
function getLanguageKeyboard() {
  return {
    reply_markup: {
      inline_keyboard: [
        [{ text: '🇷🇺 Русский', callback_data: 'lang_ru' }, { text: '🇬🇧 English', callback_data: 'lang_en' }],
        [{ text: '🇺🇦 Українська', callback_data: 'lang_uk' }, { text: '🇪🇸 Español', callback_data: 'lang_es' }],
        [{ text: '🇩🇪 Deutsch', callback_data: 'lang_de' }, { text: '🇮🇩 Bahasa', callback_data: 'lang_id' }],
        [{ text: '🇵🇹 Português', callback_data: 'lang_pt' }]
      ]
    }
  };
}

// ======= Клавиатура выбора типа =======
function getTypeKeyboard(lang) {
    return {
        reply_markup: {
            inline_keyboard: [
                [{ text: '🔒 Strong', callback_data: 'type_Strong' }],
                [{ text: '🔢 Numbers', callback_data: 'type_Numbers' }],
                [{ text: '🔤 Letters', callback_data: 'type_Letters' }],
                [{ text: '🧬 HEX', callback_data: 'type_HEX' }],
                [{ text: '🌐 Change Language', callback_data: 'back_lang' }]
            ]
        }
    };
}

// ======= Клавиатура действий после генерации =======
function getActionKeyboard(type, lang) {
    return {
        reply_markup: {
            inline_keyboard: [
  [{ text: '🔄 ' + translations[lang].generateMore, callback_data: `regen_${type}` }],
  [{ text: '⬅️ ' + translations[lang].chooseType, callback_data: 'back' }],
  [{ text: '💖 Support / Donate', callback_data: 'support' }]
]
        }
    };
}

// ======= Клавиатура поддержки =======
function getSupportKeyboard(lang, type=null) {
    return {
        reply_markup: {
            inline_keyboard: [
                [{ text: '⬅️ ' + translations[lang].backToGen, callback_data: type ? `regen_${type}` : 'back' }]
            ]
        }
    };
}

// ======= Старт =======
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  if (!userStats[chatId]) {
    userStats[chatId] = Date.now();
}
  userState[chatId] = {}; // сброс состояния
  bot.sendMessage(
    chatId,
    '🌐 Please select your language / Выберите язык / Оберіть мову:',
    getLanguageKeyboard()
  );
});

// ======= Обработка кнопок =======
bot.on('callback_query', (query) => {
    const chatId = query.message.chat.id;
    const data = query.data;

    // 🟢 Если пользователь выбрал язык
    if (data.startsWith('lang_')) {
        const lang = data.split('_')[1];
        userState[chatId] = { lang }; // сохраняем язык
        if (!userStats[chatId]) {
    userStats[chatId] = Date.now();
}

        bot.sendMessage(
            chatId,
            translations[lang].start,
            getTypeKeyboard(lang)
        );

        bot.answerCallbackQuery(query.id);
        return; // прекращаем дальнейшую обработку
    }

    // 🟢 Получаем язык из состояния пользователя
    const lang = getUserLang(chatId);
    if (!userStats[chatId]) {
    userStats[chatId] = Date.now();
}

    // 🟢 Если пользователь хочет вернуться к выбору языка
if (data === 'back_lang') {
    bot.sendMessage(
        chatId,
        '🌐 Please select your language / Выберите язык / Оберіть мову:',
        getLanguageKeyboard()
    );
    delete userState[chatId].type;
    delete userState[chatId].awaitLength;
    bot.answerCallbackQuery(query.id);
    return;
}

    // ======= Обработка кнопок =======
    if (data.startsWith('type_')) {
        const type = data.split('_')[1];
        userState[chatId] = { ...userState[chatId], type }; // сохраняем тип пароля
        bot.sendMessage(chatId, `Введите количество паролей (1-15):`);
userState[chatId].awaitCount = true;

    } else if (data.startsWith('regen_')) {
        const type = data.split('_')[1];
        const length = userState[chatId]?.length || 12;
        const pwd = generatePassword(type, length);
        bot.sendMessage(
            chatId,
            `${translations[lang].generated} (${type}, длина ${length}):\n${pwd}`,
            getActionKeyboard(type, lang)
        );
    } else if (data === 'back') {
        bot.sendMessage(chatId, translations[lang].start, getTypeKeyboard(lang));
        delete userState[chatId].type;
    } else if (data === 'support') {
        const type = userState[chatId]?.type || null;
        bot.sendMessage(chatId, translations[lang].supportText, getSupportKeyboard(lang, type));
    }

    bot.answerCallbackQuery(query.id);
});

// ======= Обработка ввода длины =======
// ======= Обработка ввода количества паролей / длины =======
bot.on('message', (msg) => {
    const chatId = msg.chat.id;
    const text = msg.text?.trim();
    const lang = getUserLang(chatId);

    if (!userStats[chatId]) {
    userStats[chatId] = Date.now();
}

    if (!text || text.startsWith('/')) return;

    const state = userState[chatId];
    if (!state || !state.type) return;

    // Ввод количества паролей
    if (state?.awaitCount) {
        const count = parseInt(text);
        if (isNaN(count) || count < 1 || count > 15) {
            bot.sendMessage(chatId, 'Введите корректное число от 1 до 15.');
            return;
        }
        state.count = count;
        state.awaitCount = false;

        const type = state.type;
        let passwords = [];

        if (type === 'Passphrase') {
            // Генерируем Passphrase случайной длины до 28 символов
            for (let i = 0; i < count; i++) {
                const pwd = generatePassword(type);
                passwords.push(pwd.length > 28 ? pwd.slice(0,28) : pwd);
            }

            bot.sendMessage(
                chatId,
                `${translations[lang].generated} (${type}):\n${passwords.join('\n')}`,
                getActionKeyboard(type, lang)
            );
        } else {
            // Для остальных типов спрашиваем длину
            bot.sendMessage(chatId, translations[lang].enterLength);
            state.awaitLength = true;
        }

        return;
    }

    // Ввод длины пароля для остальных типов
    if (state?.awaitLength) {
        const length = parseInt(text);
        if (isNaN(length) || length < 4 || length > 128) {
            bot.sendMessage(chatId, translations[lang].invalidLength);
            return;
        }
        state.length = length;
        state.awaitLength = false;

        const type = state.type;
        const count = state.count || 1;
        let passwords = [];
        for (let i = 0; i < count; i++) {
            passwords.push(generatePassword(type, length));
        }

        bot.sendMessage(
            chatId,
            `${translations[lang].generated} (${type}, длина ${length}):\n${passwords.join('\n')}`,
            getActionKeyboard(type, lang)
        );
    }
});

// ======= Команда /broadcast =======
bot.onText(/\/broadcast (.+)/, async (msg, match) => {
    if (msg.from.id !== ADMIN_ID) return; // только админ
    const text = match[1];
    let success = 0, errors = 0;
    bot.sendMessage(msg.chat.id, `${translations['ru'].broadcastStart}${allUsers.size}`);

    for (let id of allUsers) {
        try {
            await bot.sendMessage(id, text);
            success++;
        } catch {
            errors++;
        }
    }

    bot.sendMessage(msg.chat.id, `${translations['ru'].broadcastEnd}${success}\n${translations['ru'].broadcastError}${errors}`);
});

// ======= Команда /broadcast =======
bot.onText(/\/broadcast (.+)/, async (msg, match) => {
    if (msg.from.id !== ADMIN_ID) return; // только админ
    const text = match[1];
    let success = 0, errors = 0;
    bot.sendMessage(msg.chat.id, `${translations['ru'].broadcastStart}${allUsers.size}`);

    for (let id of allUsers) {
        try {
            await bot.sendMessage(id, text);
            success++;
        } catch {
            errors++;
        }
    }

    bot.sendMessage(msg.chat.id, `${translations['ru'].broadcastEnd}${success}\n${translations['ru'].broadcastError}${errors}`);
});

// ======= Команда /stats =======
bot.onText(/\/stats/, (msg) => {
    if (msg.from.id !== ADMIN_ID) return; // только админ
    const now = Date.now();
    let total = 0, today = 0, month = 0;

    for (let ts of Object.values(userStats)) {
        total++;
        const diff = now - ts;
        if (diff <= 24*60*60*1000) today++;           // за последние 24 часа
        if (diff <= 30*24*60*60*1000) month++;       // за последние 30 дней
    }

    bot.sendMessage(msg.chat.id,
        `📊 Статистика пользователей:\n` +
        `Всего: ${total}\n` +
        `За месяц: ${month}\n` +
        `За сегодня: ${today}`
    );
});

console.log('Бот запущен. Пользователи могут генерировать пароли, делать донат и получать рассылки.');