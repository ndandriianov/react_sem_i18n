import { useState } from "react";
import getRandomTimeTodayBeforeNow from "./helpers/getRandomTimeTodayBeforeNow.ts";
import Messages from "./components/Messages.tsx";

function App() {
  const [show, setShow] = useState(false);
  const [messages, setMessages] = useState<number | null>(null);
  const [timestamp, setTimestamp] = useState<Date | null>(null);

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
    <>
      <button onClick={handleClick}>{!show ? "Показать сообщения" : "Скрыть сообщения"}</button>

      {show && messages !== null && timestamp !== null && (
        <Messages messages={messages} timestamp={timestamp} />
      )}
    </>
  );
}

export default App;