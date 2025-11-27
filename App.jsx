import { useState, useEffect } from "react";

export default function App() {
  const [time, setTime] = useState(new Date());
  const [random, setRandom] = useState(Math.random());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>Моя React страница</h1>

      {/* 1. О себе */}
      <section style={block}>
        <h2>1. О себе</h2>
        <p>Меня зовут Диана. Я изучаю React. Учусь на 3 курсе, специалист в UX/UI дизайне </p>
      </section>

      {/* 2. Текущая дата и время */}
      <section style={block}>
        <h2>2. Текущая дата и время</h2>
        <p>{time.toLocaleString()}</p>
      </section>

      {/* 3. Рандомные числа */}
      <section style={block}>
        <h2>3. Рандомные числа</h2>
        <p>{random}</p>
        <button onClick={() => setRandom(Math.random())}>
          Сгенерировать новое число
        </button>
      </section>
    </div>
  );
}

const block = {
  border: "1px solid #ccc",
  padding: 15,
  borderRadius: 10,
  marginBottom: 20
};
