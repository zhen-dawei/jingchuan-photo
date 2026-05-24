import { motion, useScroll, useTransform } from "framer-motion";
import hero from "../assets/images/hero.jpg";
import { fadeUp, staggerContainer, hoverBounce, tapScale } from "../utils/animations";

export default function Hero({ onBookingClick }) {

  const { scrollY } = useScroll();

  // 背景图移动速度较慢
  const imageY = useTransform(scrollY, [0, 800], [0, 200]);

  // 文字移动速度较快
  const textY = useTransform(scrollY, [0, 800], [0, -120]);

  // 渐隐
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section id="home" className="relative h-screen overflow-hidden">

      {/* 背景图 */}
      <motion.div
        style={{
          y: imageY,
          backgroundImage: `url(${hero})`
        }}
        className="
          absolute
          inset-0
          bg-cover
          bg-center
          scale-110
        "
      />

      {/* 暗色遮罩 */}
      <div className="absolute inset-0 bg-black/35" />

      {/* 内容 */}
      <motion.div
        style={{
          y: textY,
          opacity
        }}
        className="
          relative
          z-10
          max-w-7xl
          mx-auto
          h-full
          flex
          items-center
        "
      >
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          className="text-white"
        >
          <motion.h1
            variants={fadeUp}
            className="
              text-7xl
              md:text-8xl
              font-bold
            "
          >
            镜川摄影
          </motion.h1>

          <motion.h2
            variants={fadeUp}
            className="
              text-2xl
              md:text-4xl
              mt-6
            "
          >
            中山陵 · 音乐台 · 专业旅拍
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-6 text-lg md:text-xl"
          >
            用镜头记录美好
            <span className="mx-4">|</span>
            用光影留住时光
          </motion.p>

          <motion.button
            variants={fadeUp}
            whileHover={hoverBounce}
            whileTap={tapScale}
            className="
              mt-10
              px-8
              py-4
              rounded-full
              bg-amber-600
            "
            onClick={onBookingClick}
          >
            立即预约拍摄
          </motion.button>

        </motion.div>
      </motion.div>
<motion.div
  animate={{
    y: [0, 10, 0]
  }}
  transition={{
    repeat: Infinity,
    duration: 2
  }}
  className="
    absolute
    bottom-12
    right-12
    text-white
    z-20
  "
>
  <div className="flex flex-col items-center">

    <span className="text-xs tracking-widest">
      SCROLL
    </span>

    <div className="
      h-16
      w-[1px]
      bg-white
      mt-3
    " />

  </div>
</motion.div>
    </section>
  );
}