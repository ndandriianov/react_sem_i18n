import { useTranslation } from "react-i18next";
import formatDate from "../helpers/formatDate.ts";
import styles from "./Messages.module.css";

interface Props {
  messages: number;
  timestamp: Date;
}

function Messages({ messages, timestamp }: Props) {
  const { t } = useTranslation();

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>{t('messages')}</h1>
      <div className={styles.message}>
        {t('text', { unread_message: messages })}
      </div>
      <div className={styles.timestamp}>{formatDate(timestamp)}</div>
    </div>
  );
}

export default Messages;
