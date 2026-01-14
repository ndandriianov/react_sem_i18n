import { useState } from "react";
import getRandomTimeTodayBeforeNow from "./helpers/getRandomTimeTodayBeforeNow.ts";
import Messages from "./components/Messages.tsx";
import { useTranslation } from "react-i18next";
import styles from "./App.module.css";

function App() {
  const [show, setShow] = useState(false);
  const [messages, setMessages] = useState<number | null>(null);
  const [timestamp, setTimestamp] = useState<Date | null>(null);

  const { t, i18n } = useTranslation();

  const handleClick = () => {
    if (!show) {
      setMessages(Math.ceil(Math.random() * 10));
      setTimestamp(getRandomTimeTodayBeforeNow());
      setShow(true);
    } else {
      setShow(false);
    }
  };

  return (
    <div style={{maxWidth: '1000px', margin: 'auto'}}>
      <div className={styles.controls}>
        <button className={styles.button} onClick={handleClick}>
          {!show ? t('show_messages') : t('hide_messages')}
        </button>

        {i18n.language !== "ru" && (
          <button className={styles.button} onClick={() => i18n.changeLanguage('ru')}>Русский</button>
        )}

        {i18n.language !== "en" && (
          <button className={styles.button} onClick={() => i18n.changeLanguage('en')}>English</button>
        )}
      </div>

      {show && messages !== null && timestamp !== null && (
        <Messages messages={messages} timestamp={timestamp}/>
      )}
    </div>
  );
}

export default App;
