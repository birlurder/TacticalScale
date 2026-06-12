"use client"

import { useState } from "react"

import Sidebar from "@/components/Sidebar"
import ProductCard from "@/components/ProductCard"
import SearchBar from "@/components/SearchBar"

import { products } from "@/data/products"

export default function HomePage() {
  const [search, setSearch] = useState("")

  const [selectedCategory, setSelectedCategory] =
    useState("Все")

  const [selectedBadge, setSelectedBadge] =
    useState("Все")

  const [selectedScale, setSelectedScale] =
    useState("Все")

  const [minPrice, setMinPrice] =
    useState("")

  const [maxPrice, setMaxPrice] =
    useState("")

  const filteredProducts = products.filter(
    (product) => {
      const matchesSearch =
        product.title
          .toLowerCase()
          .includes(search.toLowerCase())

      const matchesCategory =
        selectedCategory === "Все"
          ? true
          : product.category === selectedCategory

      const matchesBadge =
        selectedBadge === "Все"
          ? true
          : product.badge === selectedBadge

      const matchesScale =
        selectedScale === "Все"
          ? true
          : product.scale === selectedScale

      const matchesMinPrice =
        minPrice === ""
          ? true
          : product.price >= Number(minPrice)

      const matchesMaxPrice =
        maxPrice === ""
          ? true
          : product.price <= Number(maxPrice)

          

      return (
        matchesSearch &&
        matchesCategory &&
        matchesBadge &&
        matchesScale &&
        matchesMinPrice &&
        matchesMaxPrice
      )
    }
  )
 const resetFilters = () => {
    setSelectedCategory("Все")
    setSelectedBadge("Все")
    setSelectedScale("Все")
    setMinPrice("")
    setMaxPrice("")
  }
  return (
    <main className="bg-black text-white min-h-screen">
      {/* HEADER */}

      <header
        className="
          fixed
          top-0
          left-0
          w-full
          z-50
          backdrop-blur-xl
          bg-black/70
          border-b
          border-white/10
        "
      >
        <div
          className="
            max-w-7xl
            mx-auto
            px-6
            py-2
            flex
            items-center
            justify-between
          "
        >
<div className="flex items-center gap-3">

  <img
    src="/logo/logotip.png"
    alt="Hobby32"
    className="w-20 h-20 object-contain"
  />

  <div>
    <h1 className="text-2xl font-black">
      TACTICAL SCALE
    </h1>

    <p className="text-xs text-white/40">
      Модели на заказ
    </p>
  </div>

</div>


          <nav
            className="
              hidden
              md:flex
              items-center
              gap-10
              text-sm
              text-white/70
            "
          >
            <button
              onClick={() =>
                setSelectedCategory("Авиация")
              }
              className="hover:text-orange-400 transition"
            >
              Авиация
            </button>

            <button
              onClick={() =>
                setSelectedCategory("Бронетехника")
              }
              className="hover:text-orange-400 transition"
            >
              Бронетехника
            </button>

            <button
              onClick={() =>
                setSelectedCategory("Флот")
              }
              className="hover:text-orange-400 transition"
            >
              Флот
            </button>

            <button
              onClick={() =>
                setSelectedCategory("Декали")
              }
              className="hover:text-orange-400 transition"
            >
              Декали
            </button>

            <button
              onClick={() =>
                setSelectedCategory("Все")
              }
              className="hover:text-orange-400 transition"
            >
              Все
            </button>
          </nav>

          <div className="flex items-center gap-3">

  <div className="group relative">

    <button
      className="
        px-4
        py-2
        rounded-full
        border
        border-white/10
        text-sm
        hover:border-orange-500
        transition
      "
    >
      FAQ
    </button>

    <div
      className="
        absolute
        right-0
        top-12
        w-[420px]
        bg-[#111111]
        border
        border-white/10
        rounded-2xl
        p-5
        opacity-0
        invisible
        group-hover:opacity-100
        group-hover:visible
        transition
        z-50
        text-sm
        text-white/80
      "
    >
      <p className="font-bold mb-3">
        Частые вопросы
      </p>

      <p className="mb-2 font-semibold">
        — Как оформить заказ
      </p>

      <p className="mb-4">
        Выберите нужный товар. 📦<br />
        Нажмите «Подробнее». 👉<br />
        Напишите нам на почту. 📞<br />
        Согласовываем детали. 💬<br />
        Вносите предоплату. 💰<br />
        Отправляем заказ. 🎁
      </p>

      <p className="mb-2 font-semibold">
        — Есть доставка за рубеж?
      </p>

      <p className="mb-4">
        Да, мы отправляем за границу, но не во все страны.
        Уточняйте у нас по почте.
      </p>

      <p className="mb-2 font-semibold">
        — Есть ли скидки?
      </p>

      <p>
        Да, у нас действует система скидок.
      </p>

    </div>

  </div>

  <a
    href="https://vk.com/TacticalScale"
    target="_blank"
    className="
      px-4
      py-2
      rounded-full
      bg-orange-500
      text-sm
      font-bold
      hover:bg-orange-400
      transition
    "
  >
    Сайт не работает?
  </a>

</div>
        </div>
      </header>

      {/* HERO */}

      <section className="pt-32 px-6">
        <div
          className="
            max-w-7xl
            mx-auto
            grid
            lg:grid-cols-2
            overflow-hidden
            rounded-[40px]
            border
            border-white/10
            bg-[#0f0f0f]
            min-h-[450px]
          "
        >
          <div
            className="
              p-12
              flex
              flex-col
              justify-center
            "
          >
            <p
              className="
                text-orange-400
                uppercase
                tracking-[8px]
                text-xs
                mb-6
              "
            >
              TACTICAL SCALE STORE
            </p>

            <h2
              className="
                text-6xl
                font-black
                leading-none
                mb-6
              "
            >
              Создано для тех кто выбирает лучшее
              <br />
            
            </h2>

            <p
              className="
                text-white/70
                text-lg
                max-w-xl
              "
            >
              Коллекционные модели авиации,
              бронетехники и флота.
            </p>
          </div>

          <div>
            <img
              src="/images/ava.png"
              alt=""
              className="
                w-full
                h-full
                object-cover
              "
            />
          </div>
        </div>
      </section>

      {/* PRODUCTS */}

      <section className="px-6 py-14">
        <div
          className="
            max-w-7xl
            mx-auto
            grid
            lg:grid-cols-[280px_1fr]
            gap-8
          "
        >
<Sidebar
  selectedCategory={selectedCategory}
  setSelectedCategory={setSelectedCategory}

  selectedBadge={selectedBadge}
  setSelectedBadge={setSelectedBadge}

  selectedScale={selectedScale}
  setSelectedScale={setSelectedScale}

  minPrice={minPrice}
  setMinPrice={setMinPrice}

  maxPrice={maxPrice}
  setMaxPrice={setMaxPrice}

  resetFilters={resetFilters}
/>
          

          <div>
            <div
              className="
                flex
                items-center
                justify-between
                mb-8
              "
            >
              <h2 className="text-5xl font-black">
                Популярные товары
              </h2>

              <SearchBar
                search={search}
                setSearch={setSearch}
              />
            </div>

            <div
              className="
                grid
                grid-cols-1
                md:grid-cols-2
                xl:grid-cols-3
                gap-6
              "
            >
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  title={product.title}
                  category={product.category}
                  price={product.price}
                  image={product.image}
                  badge={product.badge}
                  badgeIcon={product.badgeIcon}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-20">

  <div
    className="
      max-w-7xl
      mx-auto
      bg-gradient-to-br
      from-[#111111]
      to-[#1a1a1a]
      border
      border-white/10
      rounded-[40px]
      p-12
    "
  >

    <h2
      className="
        text-5xl
        font-black
        mb-4
      "
    >
      Почему именно мы?
    </h2>

    <p
      className="
        text-white/60
        text-lg
        mb-12
      "
    >
      Мы создаём модели для коллекционеров,
      моделистов и любителей военной техники.
    </p>

    <div
      className="
        grid
        md:grid-cols-2
        xl:grid-cols-4
        gap-6
      "
    >

      <div
        className="
          bg-white/5
          rounded-3xl
          p-6
          border
          border-white/10
        "
      >
<img
  src="/icons/detalizacia.svg"
  alt=""
  className="w-12 h-12 mb-4"
/>

        <h3 className="font-bold text-xl mb-2">
          Детализация
        </h3>

        <p className="text-white/60">
          Высокая точность исполнения и внимание
          к мелочам каждой модели.
        </p>
      </div>

      <div
        className="
          bg-white/5
          rounded-3xl
          p-6
          border
          border-white/10
        "
      >
<img
  src="/icons/box.svg"
  alt=""
  className="w-12 h-12 mb-4"
/>

        <h3 className="font-bold text-xl mb-2">
          Надёжная упаковка
        </h3>

        <p className="text-white/60">
          Каждая модель тщательно упаковывается
          перед отправкой.
        </p>
      </div>

      <div
        className="
          bg-white/5
          rounded-3xl
          p-6
          border
          border-white/10
        "
      >
<img
  src="/icons/poezd.svg"
  alt=""
  className="w-12 h-12 mb-4"
/>

        <h3 className="font-bold text-xl mb-2">
          Доставка
        </h3>

        <p className="text-white/60">
          Отправляем заказы по России и в другие
          страны мира.
        </p>
      </div>

      <div
        className="
          bg-white/5
          rounded-3xl
          p-6
          border
          border-white/10
        "
      >
<img
  src="/icons/xz.svg"
  alt=""
   className="w-12 h-12 mb-4 invert "
/>

        <h3 className="font-bold text-xl mb-2">
          Поддержка
        </h3>

        <p className="text-white/60">
          Всегда готовы ответить на вопросы и
          помочь с выбором модели.
        </p>
      </div>

    </div>

  </div>

</section>

<a
  href="https://vk.com/TacticalScale"
  target="_blank"
  rel="noopener noreferrer"
  className="
    fixed
    bottom-6
    right-6
    z-50
    flex
    items-center
    gap-3
    px-6
    py-4
    rounded-full
    bg-[#0077FF]
    text-white
    font-bold
    shadow-2xl
    hover:bg-[#0066dd]
    hover:scale-105
    transition
  "
>
  <img
    src="/icons/vk.svg"
    alt="VK"
      className="
    w-10
    h-10
    brightness-0
    invert
  "
  />

  <span>Написать нам</span>
</a>

<footer
  className="
    border-t
    border-white/10
    mt-20
    bg-[#0b0b0b]
  "
>
  <div
    className="
      max-w-7xl
      mx-auto
      px-6
      py-12
      grid
      md:grid-cols-3
      gap-10
    "
  >
    <div>
      <h3 className="text-3xl font-black mb-3">
        TACTICAL SCALE
      </h3>

      <p className="text-white/60">
        Коллекционные модели авиации,
        бронетехники, флота и декали.
      </p>
    </div>

    <div>
      <h4 className="font-bold mb-3">
        Контакты
      </h4>

      <a
        href="https://vk.com/TacticalScale"
        target="_blank"
        rel="noopener noreferrer"
        className="
          block
          text-orange-400
          hover:text-orange-300
        "
      >
        VK
      </a>


       <p>     
      <a
        href="https://t.me/TacticalScale"
        target="_blank"
        rel="noopener noreferrer"
        className="
          block
          text-orange-400
          hover:text-orange-300
        "
      >
        Telegram
      </a>
      </p>

            <p className="text-white/60 mt-2">
        ТУТ ПЧОАТ БУДЕТ
      </p>


      <p className="text-white/60 mt-2">
        Заказы и вопросы через ВК
      </p>
    </div>

    <div>
      <h4 className="font-bold mb-3">
        Информация
      </h4>

      <p className="text-white/60">
        Доставка по России и миру
      </p>

      <p className="text-white/60">
        Надёжная упаковка
      </p>

      <p className="text-white/60">
        Система скидок для клиентов
      </p>
    </div>
  </div>

  <div
    className="
      border-t
      border-white/10
      text-center
      py-5
      text-white/40
      text-sm
    "
  >
    © 2026 TACTICAL SCALE. Все права защищены.
  </div>
</footer>
    </main>
  )
}