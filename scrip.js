let compliments = [
    "Ты самая добрая",
    "Ты незаменима",
    "Ты самая красивая",
    "Ты самая крутая",
    "Ты лучше всех",
    "Ты сияешь ярче солнца",
    "Ты прекрасна",
    "Ты словно весенний цветок",
    "Ты наполняешь мир теплом",
    "Ты удивительная"
];

// Основная функция генерации поздравления
function generate() {
    // ПОЛУЧАЕМ ЭЛЕМЕНТЫ - проверь, точно ли такие id в HTML
    let nameInput = document.getElementById("name");
    let roleSelect = document.getElementById("role");
    
    // Проверяем, нашли ли элементы
    if (!nameInput || !roleSelect) {
        alert("Ошибка: не найдены поля ввода! Проверь id в HTML");
        return;
    }
    
    // Получаем значения
    let name = nameInput.value;
    let role = roleSelect.value;
    
    // ВЫБИРАЕМ СЛУЧАЙНЫЙ КОМПЛИМЕНТ
    let randomIndex = Math.floor(Math.random() * compliments.length);
    let randomText = compliments[randomIndex];
    
    // ФОРМИРУЕМ СООБЩЕНИЕ - используем обратные кавычки!
    let message = `С 8 марта, ${role} ${name}! ${randomText}! 💐`;
    
    // ПОКАЗЫВАЕМ СООБЩЕНИЕ
    let outputDiv = document.getElementById("output");
    outputDiv.innerHTML = `
        <div style="
            background: #fff0f5;
            border-radius: 20px;
            padding: 25px;
            margin-top: 20px;
            border: 3px solid #ff69b4;
            text-align: center;
            font-size: 24px;
            color: #c71585;
            box-shadow: 0 10px 30px rgba(255,105,180,0.3);
        ">
            <h2 style="color: #ff1493; margin-bottom: 15px;">🌸 Поздравление 🌸</h2>
            <p style="font-size: 22px; line-height: 1.5;">${message}</p>
            <p style="color: #ff69b4; font-size: 20px; margin-top: 15px;">❤️ С 8 марта! ❤️</p>
        </div>
    `;
    
    // Для отладки - покажи в консоли
    console.log("Случайный индекс:", randomIndex);
    console.log("Комплимент:", randomText);
    console.log("Сообщение:", message);
}