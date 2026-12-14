<?php
/**
 * Налаштування форми заявок. Скопіюйте цей файл у config.php і заповніть.
 * config.php не потрапляє в git (див. .gitignore).
 */
return [
    // Telegram: створіть бота через @BotFather, додайте його в робочий чат,
    // вкажіть токен бота та id чату (для груп id починається з «-»).
    'telegram_bot_token' => '',
    'telegram_chat_id'   => '',

    // E-mail: якщо порожньо — заявка йде на e-mail філії, яку обрав клієнт.
    'mail_to'            => '',
    'mail_from'          => 'no-reply@driving.net.ua',
    'send_branch_email'  => true,
];
