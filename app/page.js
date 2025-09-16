"use client";

import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";

const mealBlocks = [
  {
    title: "ЗАВТРАК",
    dishes: [
      { title: "Овсянка с беконом/вареньем", desc: "Сытно, сладко, быстро", img: "🥣", ingredients: ["Овсянка", "Бекон", "Варенье", "Семена чиа", "Фрукты"] },
      { title: "Йогурт с семенами чиа", desc: "Легко, полезно, вкусно", img: "🍶", ingredients: ["Йогурт", "Семена чиа", "Фрукты", "Мёд"] },
      { title: "Фруктовый салат", desc: "Свежо, витаминно, красиво", img: "🥗", ingredients: ["Яблоко", "Банан", "Киви", "Апельсин", "Мята"] }
    ]
  },
  {
    title: "ОБЕД",
    dishes: [
      { title: "Том Ям", desc: "Остро, ароматно, насыщенно", img: "🍜", ingredients: ["Лапша", "Креветки", "Грибы", "Лимон", "Кокосовое молоко"] },
      { title: "Рамен", desc: "Горячо, сытно, вкусно", img: "🍲", ingredients: ["Лапша", "Мясо/тофу", "Кукуруза", "Зелень", "Соус чили"] }
    ]
  },
  {
    title: "УЖИН",
    dishes: [
      { title: "Рисовый боул", desc: "Сытно, легко, красиво", img: "🍚", ingredients: ["Рис", "Курица/тофу", "Овощи", "Зелень", "Соус"] },
      { title: "Картошка с запеченной курицей", desc: "Тепло, сытно, вкусно", img: "🥔", ingredients: ["Картофель", "Курица/тофу", "Овощи", "Специи"] }
    ]
  }
];

const passes = [
  { title: "Пасс на 1 блюдо", price: 40, desc: "Разово или на месяц — быстро и удобно." },
  { title: "Пасс на 2 блюда", price: 71, desc: "Идеально для пары или двух приёмов пищи." },
  { title: "Пасс на 3 блюда", price: 111, desc: "Полный день — завтрак, обед, ужин." },
  { title: "Мега-пасс на 4 блюда", price: 140, desc: "Четыре блюда сразу — удобно использовать разово или растянуть." }
];

export default function App() {
  const controls = useAnimation();
  const { ref, inView } = useInView({ triggerOnce: true });

  useEffect(() => {
    if (inView) controls.start("visible");
  }, [controls, inView]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-[#DFF3E3] relative overflow-hidden p-6">

      {/* Плавающие ингредиенты */}
      <motion.div className="absolute top-0 left-0 w-full h-full pointer-events-none"
        animate={{ rotate: [0, 2, -2, 0] }}
        transition={{ duration: 10, repeat: Infinity }}>
        {["🥗","🍲","🍛","🍜","🥑"].map((emoji, i) => (
          <motion.div key={i} className="absolute text-3xl"
            style={{ top: `${Math.random()*100}%`, left: `${Math.random()*100}%` }}
            animate={{ y: [0, -20, 0], x: [0, 15, 0], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 6 + i, repeat: Infinity, repeatType: "mirror", delay: i }}>
            {emoji}
          </motion.div>
        ))}
      </motion.div>

      {/* Баннер */}
      <motion.div className="w-full max-w-full bg-[#4CAF50] rounded-3xl py-8 px-6 mb-8 shadow-xl flex justify-center items-center"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}>
        <h1 className="text-6xl font-extrabold text-white text-center flex items-center gap-3">
          🐾 Meal Kits 🐾
        </h1>
      </motion.div>

      {/* Инструкция */}
      <motion.div ref={ref} className="w-full max-w-6xl flex flex-col md:flex-row justify-between gap-6 mb-12">
        {[
          { emoji: "📦", title: "Бокс доставлен", text: "Продукты готовы к использованию" },
          { emoji: "🍲", title: "Готовим за 10-15 мин", text: "Вода + кастрюля = наслаждение" },
          { emoji: "🍽️", title: "Едим с друзьями", text: "Быстро, удобно и вкусно!" }
        ].map((step, i) => (
          <motion.div key={i} className="flex-1 flex flex-col items-center text-center bg-white rounded-2xl p-6 shadow-lg"
            variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }}
            initial="hidden"
            animate={controls}
            transition={{ duration: 0.8, delay: i * 0.3 }}
            whileHover={{ scale: 1.05 }}>
            <div className="w-44 h-44 mb-4 flex items-center justify-center bg-[#FFF3E0] rounded-2xl border-2 border-dashed border-[#FFB74D]">
              <span className="text-6xl">{step.emoji}</span>
            </div>
            <h4 className="text-2xl font-extrabold text-[#E53935] mb-2">{step.title}</h4>
            <p className="text-[#4E342E]">{step.text}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Блоки блюд */}
      {mealBlocks.map((block, idx) => (
        <div key={idx} className="w-full max-w-6xl mb-12">
          <h2 className="text-4xl font-extrabold text-[#E53935] mb-6">{block.title}</h2>
          <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {block.dishes.map((dish, i) => (
              <motion.div key={i} className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 hover:shadow-2xl transition-transform duration-300 relative"
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 50 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i*0.2 }}>

                {/* Картинка блюда */}
                <motion.div className="w-64 h-44 mb-4 flex items-center justify-center bg-[#FFF3E0] rounded-2xl border-2 border-dashed border-[#FFB74D]"
                  whileHover={{ scale: 1.1, rotate: [0,3,-3,0] }}
                  animate={{ rotate: [0,2,-2,0] }}
                  transition={{ repeat: Infinity, duration: 5 }}>
                  <span className="text-6xl">{dish.img}</span>
                </motion.div>

                {/* Кошки линии вокруг */}
                <motion.div className="absolute top-2 left-2 w-16 h-16"
                  animate={{ rotate: [0,10,-10,0] }}
                  transition={{ repeat: Infinity, duration: 6 }}>
                  <span className="text-2xl">🐈</span>
                </motion.div>

                <h3 className="text-2xl font-extrabold text-[#E53935] mb-2">{dish.title}</h3>
                <p className="text-[#4E342E] mb-2">{dish.desc}</p>
                <ul className="text-[#4E342E] mb-2 list-disc list-inside">
                  {dish.ingredients.map((ing, j) => <li key={j}>{ing}</li>)}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      ))}

      {/* Пасс-боксы */}
      <motion.div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6 w-full max-w-6xl">
        {passes.map((pass, index) => (
          <motion.div key={index} className="bg-[#FF6F00] rounded-2xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 hover:shadow-2xl transition-transform duration-300">
            <h3 className="text-2xl font-extrabold text-white mb-2">{pass.title}</h3>
            <p className="text-white mb-4">{pass.desc}</p>
            <div className="text-3xl font-bold text-white">{pass.price} zł</div>
            <button className="mt-4 bg-[#FF8F00] hover:bg-[#FF6F00] text-white px-4 py-2 rounded-2xl font-semibold transform hover:scale-105 transition-transform duration-300">
              Выбрать
            </button>
          </motion.div>
        ))}
      </motion.div>

      {/* QR/YouTube */}
      <motion.div className="w-full max-w-6xl bg-white rounded-2xl p-8 mt-12 flex flex-col md:flex-row items-center justify-between shadow-lg gap-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}>
        <div className="flex-1 text-[#4E342E]">
          <h3 className="text-3xl font-extrabold mb-2">Инструкции всегда доступны</h3>
          <p className="mb-4">На каждом боксе есть QR-код с видео приготовления блюда на YouTube — удобно, быстро и наглядно!</p>
        </div>
        <div className="flex-1 flex justify-center">
          <div className="w-48 h-48 bg-[#FFF3E0] rounded-2xl flex items-center justify-center border-2 border-dashed border-[#FFB74D] text-6xl">
            📱
          </div>
        </div>
      </motion.div>

    </div>
  );
}