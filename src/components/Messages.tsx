import {useTranslation} from "react-i18next";

function Messages() {
  const {t, i18n} = useTranslation();

  return (
    <div>
      <h1>Messages</h1>
      <>{t('text', {unread_message: 1})}</>
      {
        i18n.language == "ru"
        ||
        <button onClick={() => i18n.changeLanguage('ru')}>Русский</button>
      }
      {
        i18n.language == "en"
        ||
        <button onClick={() => i18n.changeLanguage("en")}>English</button>
      }
    </div>
  );
}

export default Messages;