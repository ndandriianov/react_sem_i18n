import i18n from "i18next";
import {initReactI18next} from "react-i18next";

i18n
  .use(initReactI18next)
  .init({
    lng: "ru",
    fallbackLng: "ru",

    interpolation: {
      escapeValue: false
    },

    resources: {
      en: {
        translation: {
          text: "You have $t(unread_message, {\"count\": {{unread_message}} })",
          unread_message_one: "{{count}} unread message",
          unread_message_other: "{{count}} unread messages",

          messages: "Messages",

          show_messages: "Show messages",
          hide_messages: "Hide messages",
        }
      },
      ru: {
        translation: {
          text: "У вас $t(unread_message, {\"count\": {{unread_message}}  })",
          unread_message_one: "{{count}} непрочитанное сообщение",
          unread_message_few: "{{count}} непрочитанных сообщения",
          unread_message_many: "{{count}} непрочитанных сообщений",

          messages: "Сообщения",

          show_messages: "Показать сообщения",
          hide_messages: "Скрыть сообщения",
        }
      }
    }
  });

export default i18n;

// «У вас N непрочитанных сообщений»

// $t(message, {"count": {{message}} }