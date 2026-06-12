type CartProps = {
  cart: {
    id: number
    title: string
    price: number
  }[]

  isOpen: boolean

  onClose: () => void

  onRemove: (
    index: number
  ) => void
}

export default function Cart({
  cart,
  isOpen,
  onClose,
  onRemove,
}: CartProps) {

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  )

  return (
    <>

      {/* OVERLAY */}

      <div
        onClick={onClose}
        className={`
          fixed
          inset-0
          bg-black/70
          backdrop-blur-sm
          z-40
          transition

          ${
            isOpen
              ? "opacity-100 visible"
              : "opacity-0 invisible"
          }
        `}
      />

      {/* DRAWER */}

      <div
        className={`
          fixed
          top-0
          right-0
          h-screen
          w-[420px]
          bg-[#0b0b0b]
          border-l
          border-white/10
          z-50
          p-8
          flex
          flex-col
          transition
          duration-500

          ${
            isOpen
              ? "translate-x-0"
              : "translate-x-full"
          }
        `}
      >

        {/* TOP */}

        <div className="flex items-center justify-between mb-10">

          <h2 className="text-3xl font-black">
            Корзина
          </h2>

          <button
            onClick={onClose}
            className="
              text-gray-400
              hover:text-white
              text-2xl
            "
          >
            ✕
          </button>

        </div>

        {/* ITEMS */}

        <div className="flex-1 overflow-auto flex flex-col gap-4">

          {cart.length === 0 && (

            <div
              className="
                border
                border-dashed
                border-white/10
                rounded-3xl
                p-10
                text-center
                text-gray-500
              "
            >
              Корзина пуста
            </div>

          )}

          {cart.map((item, index) => (

            <div
              key={index}
              className="
                bg-white/5
                border
                border-white/10
                rounded-2xl
                p-5
              "
            >

              <div className="flex justify-between mb-3">

                <h3 className="font-bold">
                  {item.title}
                </h3>

                <button
                  onClick={() =>
                    onRemove(index)
                  }
                  className="
                    text-red-400
                    hover:text-red-300
                  "
                >
                  ✕
                </button>

              </div>

              <p className="text-orange-400 font-bold">
                ${item.price}
              </p>

            </div>

          ))}

        </div>

        {/* BOTTOM */}

        <div
          className="
            border-t
            border-white/10
            pt-6
            mt-6
          "
        >

          <div className="flex justify-between mb-6">

            <span className="text-gray-400">
              Итого
            </span>

            <span className="text-2xl font-black">
              ${total}
            </span>

          </div>

          <button
            className="
              w-full
              bg-orange-500
              hover:bg-orange-400
              py-5
              rounded-2xl
              font-bold
              text-lg
            
            "
          
          >
            Оформить через VK
          </button>

        </div>

      </div>

    </>
  )
}