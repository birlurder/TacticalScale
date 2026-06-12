type SearchBarProps = {
  search: string

  setSearch: (
    value: string
  ) => void
}

export default function SearchBar({
  search,
  setSearch,
}: SearchBarProps) {

  return (
    <div
      className="
        bg-white/5
        border
        border-white/10
        rounded-2xl
        px-5
        py-4
        flex
        items-center
      "
    >

      <input
        type="text"
        placeholder="Поиск моделей..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        className="
          bg-transparent
          outline-none
          w-full
          text-white
          placeholder:text-gray-500
        "
      />

    </div>
  )
}