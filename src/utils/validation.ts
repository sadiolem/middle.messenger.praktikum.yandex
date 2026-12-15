export function validate(name: string, value: string): string {
  switch (name) {
    case "login":
      if (!/^.{3,20}$/.test(value)) {
        return "От 3 до 20 символов";
      }
      if (!/^[a-zA-Z0-9_-]+$/.test(value)) {
        return "Только латиница, цифры, - и _";
      }
      if (/^\d+$/.test(value)) {
        return "Не может состоять только из цифр";
      }
      break;
    case "password":
    case "old_password":
    case "new_password":
      if (!/^.{8,40}$/.test(value)) {
        return "От 8 до 40 символов";
      }
      if (!/[A-Z]/.test(value)) {
        return "Нужна заглавная латинская буква";
      }
      if (!/\d/.test(value)) {
        return "Нужна хотя бы одна цифра";
      }
      break;
    case "first_name":
    case "second_name":
      if (!/^[a-zA-Zа-яёА-ЯЁ-]*$/.test(value)) {
        return "Только буквы и дефис";
      }
      if (!/^[A-ZА-ЯЁ]/.test(value)) {
        return "Первая буква должна быть заглавной";
      }
      break;
    case "email":
      if (!/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~@-]*$/.test(value)) {
        return "Только латиница, цифры и спецсимволы";
      }
      if (!/^[^@]+@[^@]+$/.test(value)) {
        return "Почта в формате name@mail.ru";
      }
      if (
        !/@[a-zA-Z0-9-]*[a-zA-Z][a-zA-Z0-9-]*(\.[a-zA-Z0-9-]+)+$/.test(value)
      ) {
        return "После @ нужен домен, например mail.ru";
      }
      break;
    case "phone":
      if (!/^\+?\d*$/.test(value)) {
        return "Только цифры, можно + в начале";
      }
      if (!/^\+?\d{10,15}$/.test(value)) {
        return "От 10 до 15 цифр";
      }
      break;
    default:
      return "";
  }
  return "";
}

export function validateRequired(value: string): string {
  return value.trim() ? "" : "Обязательное поле";
}
