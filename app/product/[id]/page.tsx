"use client"

import { useParams } from "next/navigation"
import Link from "next/link"
import { useState } from "react"
import { products } from "@/data/products"

export default function ProductPage() {
  const params = useParams()

  const product = products.find(
    (item) => item.id === Number(params.id)
  )

  const [activeImage, setActiveImage] = useState(
    product?.images[0]
  )

  if (!product) {
    return (
      <div className="text-white p-10">
        Товар не найден
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-black text-white px-6 py-10">
      <div className="max-w-7xl mx-auto">
        <Link
          href="/"
          className="
            inline-flex
            mb-8
            text-white/60
            hover:text-white
            transition
          "
        >
          ← Назад
        </Link>

        <div
          className="
            grid
            lg:grid-cols-2
            gap-10
            items-start
          "
        >
          {/* ГАЛЕРЕЯ */}
          <div>
            <div
              className="
                overflow-hidden
                rounded-[32px]
                border
                border-white/10
                bg-[#111111]
              "
            >
              <img
                src={activeImage}
                alt={product.title}
                className="
                  w-full
                  h-[600px]
                  object-cover
                "
              />
            </div>

            <div className="grid grid-cols-4 gap-4 mt-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(image)}
                  className={`
                    overflow-hidden
                    rounded-2xl
                    border
                    transition

                    ${
                      activeImage === image
                        ? "border-orange-500"
                        : "border-white/10"
                    }
                  `}
                >
                  <img
                    src={image}
                    alt=""
                    className="
                      w-full
                      h-[110px]
                      object-cover
                    "
                  />
                </button>
              ))}
            </div>
          </div>

          {/* ИНФА */}
          <div>
            <p className="text-orange-400 mb-3">
              {product.category}
            </p>

            <h1
              className="
                text-5xl
                font-black
                leading-tight
                mb-6
              "
            >
              {product.title}
            </h1>

            <div
              className="
                text-4xl
                font-black
                text-white
                mb-8
              "
            >
              ₽{product.price}
            </div>

            <p
              className="
                text-white/70
                text-lg
                leading-relaxed
                mb-10
              "
            >
              {product.description}
            </p>

            <div
              className="
                grid
                grid-cols-2
                gap-4
                mb-10
              "
            >
              <div className="bg-[#111111] rounded-2xl p-5 border border-white/10">
                <p className="text-white/40 text-sm mb-1">
                  Масштаб
                </p>

                <p className="font-bold text-lg">
                  {product.scale}
                </p>
              </div>

              <div className="bg-[#111111] rounded-2xl p-5 border border-white/10">
                <p className="text-white/40 text-sm mb-1">
                  Производитель
                </p>

                <p className="font-bold text-lg">
                  {product.manufacturer}
                </p>
              </div>

              <div className="bg-[#111111] rounded-2xl p-5 border border-white/10">
                <p className="text-white/40 text-sm mb-1">
                  Материал
                </p>

                <p className="font-bold text-lg">
                  {product.material}
                </p>
              </div>
            </div>

            <a
              href="https://vk.com/market-238035635?screen=group"
              target="_blank"
              className="
                inline-flex
                items-center
                justify-center
                px-8
                py-4
                rounded-full
                bg-orange-500
                text-white
                text-lg
                font-bold
                hover:bg-orange-400
                transition
              "
            >
              Купить ВКонтакте
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}