import Hero from "../components/Hero";
import Categories from "../components/Categories";
import Lookbook from "../components/Lookbook";
import Features from "../components/Features";
import Subscribe from "../components/Subscribe";

// Головна сторінка. Порядок блоків тут це порядок блоків на сторінці зверху вниз.
export default function Home() {
  return (
    <>
      {/* Верхній екран сайту з відео, меню, заголовком і кнопкою. */}
      <Hero />
      <main>
        {/* Блок із чотирма картками категорій. */}
        <Categories />
        {/* Фото лукбука із заголовком і кнопкою. */}
        <Lookbook />
        {/* Три переваги магазину. */}
        <Features />
        {/* Підписка на розсилку. */}
        <Subscribe />
      </main>
    </>
  );
}