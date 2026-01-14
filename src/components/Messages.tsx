import {useTranslation} from "react-i18next";
import formatDate from "../helpers/formatDate.ts";

interface Props {
  messages: number;
  timestamp: Date;
}

function Messages({messages, timestamp}: Props) {
  const {t} = useTranslation();

  return (
    <div>
      <h1>{t('messages')}</h1>
      <>{t('text', {unread_message: messages})}</>
      <>{formatDate(timestamp)}</>
    </div>
  );
}

export default Messages;