// ===== ЕДИНЫЙ ИСТОЧНИК НОМЕРА ТЕЛЕФОНА =====
// Номер хранится в localStorage под ключом 'auth_phone'.
// Формат: +7 (XXX) XXX-XX-XX

const AUTH_PHONE_KEY = 'auth_phone';
const AUTH_TIME_KEY  = 'auth_time';

// Маска: приводит любую строку к формату +7 (XXX) XXX-XX-XX
function formatPhone(raw) {
    let value = String(raw || '').replace(/\D/g, '');
    if (value.length > 0 && value[0] !== '7') {
        value = '7' + value.slice(0, 10);
    }
    value = value.slice(0, 11);
    let formatted = '+7';
    if (value.length > 1) formatted += ' (' + value.slice(1, 4);
    if (value.length > 4) formatted += ') ' + value.slice(4, 7);
    if (value.length > 7) formatted += '-' + value.slice(7, 9);
    if (value.length > 9) formatted += '-' + value.slice(9, 11);
    return formatted;
}

// Проверка формата
function isValidPhone(phone) {
    return /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/.test(String(phone || '').trim());
}

// Получить текущий номер (или null)
function getPhone() {
    const phone = localStorage.getItem(AUTH_PHONE_KEY);
    return phone ? phone : null;
}

// Сохранить номер (используется при логине)
function setPhone(phone) {
    const formatted = formatPhone(phone);
    localStorage.setItem(AUTH_PHONE_KEY, formatted);
    localStorage.setItem(AUTH_TIME_KEY, Date.now().toString());
    return formatted;
}

// Выйти
function clearPhone() {
    localStorage.removeItem(AUTH_PHONE_KEY);
    localStorage.removeItem(AUTH_TIME_KEY);
}

// Проверка авторизации (24 часа)
function isAuthorized() {
    const phone = localStorage.getItem(AUTH_PHONE_KEY);
    const time  = localStorage.getItem(AUTH_TIME_KEY);
    if (!phone || !time) return false;
    if (Date.now() - parseInt(time, 10) > 60000) { //86400000
        clearPhone();
        return false;
    }
    return isValidPhone(phone);
}

// Экспорт в глобальную область
window.PhoneAuth = {
    formatPhone,
    isValidPhone,
    getPhone,
    setPhone,
    clearPhone,
    isAuthorized
};
