"use client"

import Link from "next/link"

type Props = {
  id: number
  title: string
  category: string
  price: number
  image: string
  badge?: string
  badgeIcon?: string
}

export default function ProductCard({
  id,
  title,
  category,
  price,
  image,
  badge,
  badgeIcon,
}: Props) {
  return (
    <div
      className="
        group
        relative
        bg-[#111111]
        border
        border-white/10
        rounded-[28px]
        overflow-hidden
        hover:border-orange-500/40
        transition
      "
    >
      {/* Бейдж */}

      {badge && (
        <div className="absolute top-4 left-4 z-10">
          <div
            className="
              flex
              items-center
              gap-2
              bg-orange-500
              text-white
              px-3
              py-1
              rounded-full
              font-bold
              shadow-lg
            "
          >
            {badgeIcon && (
              <img
                src={badgeIcon}
                alt=""
                className="w-4 h-4"
              />
            )}

            <span>{badge}</span>
          </div>
        </div>
      )}

      {/* Фото */}

      <div className="overflow-hidden">
        <img
          src={image}
          alt={title}
          className="
            w-full
            h-[260px]
            object-cover
            group-hover:scale-105
            transition
            duration-500
          "
        />
      </div>

      {/* Информация */}

      <div className="p-5">
        <p className="text-sm text-white/40 mb-1">
          {category}
        </p>

        <h3 className="text-2xl font-bold mb-3">
          {title}
        </h3>

        <div className="flex items-center justify-between">
          <span className="text-orange-400 text-2xl font-black">
            ₽{price}
          </span>

          <Link
            href={`/product/${id}`}
            className="
              bg-white
              text-black
              px-4
              py-2
              rounded-full
              font-semibold
              hover:bg-orange-500
              hover:text-white
              transition
            "
          >
            Подробнее
          </Link>
        </div>
      </div>
    </div>
  )
}