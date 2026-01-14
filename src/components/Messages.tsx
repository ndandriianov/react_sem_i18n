import {useTranslation} from "react-i18next";
import formatDate from "../helpers/formatDate.ts";

interface Props {
  messages: number;
  timestamp: Date;
}

function Messages({messages, timestamp}: Props) {
  const {t, i18n} = useTranslation();

  return (
    <div>
      <h1>Messages</h1>
      <>{t('text', {unread_message: messages})}</>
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

      <>{formatDate(timestamp)}</>
    </div>
  );
}

export default Messages;