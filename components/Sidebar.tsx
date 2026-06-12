type Props = {
  selectedCategory: string
  setSelectedCategory: (category: string) => void

  selectedBadge: string
  setSelectedBadge: (badge: string) => void

  selectedScale: string
  setSelectedScale: (scale: string) => void

  minPrice: string
  setMinPrice: (value: string) => void

  maxPrice: string
  setMaxPrice: (value: string) => void

  resetFilters: () => void
}

const categories = [
  "Все",
  "Авиация",
  "Бронетехника",
  "Флот",
  "Декали",
]

export default function Sidebar({
  selectedCategory,
  setSelectedCategory,

  selectedBadge,
  setSelectedBadge,

  selectedScale,
  setSelectedScale,

  minPrice,
  setMinPrice,

  maxPrice,
  setMaxPrice,

  resetFilters,
}: Props)
 {
  return (
    <aside
      className="
        bg-white/5
        border
        border-white/10
        rounded-[30px]
        p-8
        sticky
        top-28
      "
    >
      <h3 className="text-2xl font-black mb-8">
        Фильтры
      </h3>

      <div className="mb-10">
        <p className="text-gray-400 mb-4">
          Категории
        </p>

        <div className="flex flex-col gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() =>
                setSelectedCategory(category)
              }
              className={
                selectedCategory === category
                  ? "text-orange-400 text-left"
                  : "text-left hover:text-orange-400 transition"
              }
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-10">
        <p className="text-gray-400 mb-4">
          Популярное
        </p>

        <div className="flex flex-col gap-3">
          <button
            onClick={() =>
              setSelectedBadge("Хит")
            }
            className="text-left hover:text-orange-400 transition"
          >
            🔥 Хиты
          </button>

          <button
            onClick={() =>
              setSelectedBadge("Новинка")
            }
            className="text-left hover:text-orange-400 transition"
          >
            🆕 Новинки
          </button>

          <button
            onClick={() =>
              setSelectedBadge("Скидка")
            }
            className="text-left hover:text-orange-400 transition"
          >
            💸 Скидки
          </button>
        </div>
      </div>

      <div className="mb-10">
        <p className="text-gray-400 mb-4">
          Цена
        </p>

        <div className="flex gap-2">
          <input
            type="number"
            placeholder="От"
            value={minPrice}
            onChange={(e) =>
              setMinPrice(e.target.value)
            }
            className="
              w-full
              bg-white/5
              border
              border-white/10
              rounded-xl
              px-3
              py-2
              text-sm
            "
          />

          <input
            type="number"
            placeholder="До"
            value={maxPrice}
            onChange={(e) =>
              setMaxPrice(e.target.value)
            }
            className="
              w-full
              bg-white/5
              border
              border-white/10
              rounded-xl
              px-3
              py-2
              text-sm
            "
          />
        </div>
      </div>

      <div>
        <p className="text-gray-400 mb-4">
          Масштаб
        </p>

        <div className="flex flex-col gap-3">
          <button
            onClick={() =>
              setSelectedScale("1:72")
            }
            className="text-left hover:text-orange-400 transition"
          >
            1:72
          </button>

          <button
            onClick={() =>
              setSelectedScale("1:48")
            }
            className="text-left hover:text-orange-400 transition"
          >
            1:48
          </button>

          <button
            onClick={() =>
              setSelectedScale("1:35")
            }
            className="text-left hover:text-orange-400 transition"
          >
            1:35
          </button>
        </div>
      </div>

      <div className="mt-10">
  <button
    onClick={resetFilters}
    className="
      w-full
      py-3
      rounded-xl
      bg-orange-500
      hover:bg-orange-400
      transition
      font-bold
    "
  >
    Сбросить фильтры
  </button>
</div>
    </aside>
  )
}
