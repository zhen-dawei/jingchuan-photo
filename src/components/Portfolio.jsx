import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import photo1 from "../assets/images/photo1.jpg";
import photo2 from "../assets/images/photo2.jpg";
import photo3 from "../assets/images/photo3.jpg";
import photo4 from "../assets/images/photo4.jpg";
import photo5 from "../assets/images/photo5.jpg";
import photo6 from "../assets/images/photo6.jpg";

// 导入photo7-24 (请将实际图片放在 src/assets/images/ 文件夹中)
// 临时使用占位符，实际项目中应替换为真实图片
import placeholderImage from "../assets/images/photo1.jpg";

const getImagePath = (photoNum) => {
  // 如果照片存在，使用实际图片；否则使用占位符
  const imageMap = {
    1: photo1,
    2: photo2,
    3: photo3,
    4: photo4,
    5: photo5,
    6: photo6,
  };
  return imageMap[photoNum] || placeholderImage;
};

const portfolioData = [
  // photo1-photo6: 情侣写真
  {
    id: 1,
    image: photo1,
    title: "photo1",
    category: "情侣写真",
    height: "h-[560px]",
  },
  {
    id: 2,
    image: photo2,
    title: "photo2",
    category: "情侣写真",
    height: "h-[420px]",
  },
  {
    id: 3,
    image: photo3,
    title: "photo3",
    category: "情侣写真",
    height: "h-[640px]",
  },
  {
    id: 4,
    image: photo4,
    title: "photo4",
    category: "情侣写真",
    height: "h-[460px]",
  },
  {
    id: 5,
    image: photo5,
    title: "photo5",
    category: "情侣写真",
    height: "h-[520px]",
  },
  {
    id: 6,
    image: photo6,
    title: "photo6",
    category: "情侣写真",
    height: "h-[640px]",
  },
  // photo7-photo12: 毕业季
  {
    id: 7,
    image: placeholderImage,
    title: "photo7",
    category: "毕业季",
    height: "h-[480px]",
  },
  {
    id: 8,
    image: placeholderImage,
    title: "photo8",
    category: "毕业季",
    height: "h-[560px]",
  },
  {
    id: 9,
    image: placeholderImage,
    title: "photo9",
    category: "毕业季",
    height: "h-[620px]",
  },
  {
    id: 10,
    image: placeholderImage,
    title: "photo10",
    category: "毕业季",
    height: "h-[440px]",
  },
  {
    id: 11,
    image: placeholderImage,
    title: "photo11",
    category: "毕业季",
    height: "h-[500px]",
  },
  {
    id: 12,
    image: placeholderImage,
    title: "photo12",
    category: "毕业季",
    height: "h-[580px]",
  },
  // photo13-photo18: 个人写真
  {
    id: 13,
    image: placeholderImage,
    title: "photo13",
    category: "个人写真",
    height: "h-[520px]",
  },
  {
    id: 14,
    image: placeholderImage,
    title: "photo14",
    category: "个人写真",
    height: "h-[600px]",
  },
  {
    id: 15,
    image: placeholderImage,
    title: "photo15",
    category: "个人写真",
    height: "h-[460px]",
  },
  {
    id: 16,
    image: placeholderImage,
    title: "photo16",
    category: "个人写真",
    height: "h-[540px]",
  },
  {
    id: 17,
    image: placeholderImage,
    title: "photo17",
    category: "个人写真",
    height: "h-[620px]",
  },
  {
    id: 18,
    image: placeholderImage,
    title: "photo18",
    category: "个人写真",
    height: "h-[480px]",
  },
  // photo19-photo24: 家庭写真
  {
    id: 19,
    image: placeholderImage,
    title: "photo19",
    category: "家庭写真",
    height: "h-[500px]",
  },
  {
    id: 20,
    image: placeholderImage,
    title: "photo20",
    category: "家庭写真",
    height: "h-[580px]",
  },
  {
    id: 21,
    image: placeholderImage,
    title: "photo21",
    category: "家庭写真",
    height: "h-[450px]",
  },
  {
    id: 22,
    image: placeholderImage,
    title: "photo22",
    category: "家庭写真",
    height: "h-[560px]",
  },
  {
    id: 23,
    image: placeholderImage,
    title: "photo23",
    category: "家庭写真",
    height: "h-[640px]",
  },
  {
    id: 24,
    image: placeholderImage,
    title: "photo24",
    category: "家庭写真",
    height: "h-[520px]",
  },
];

export default function Portfolio() {
  const [active, setActive] = useState("全部作品");
  const [selectedImage, setSelectedImage] = useState(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const categories = [
    "全部作品",
    "情侣写真",
    "毕业季",
    "个人写真",
    "家庭写真",
  ];

  const filtered =
    active === "全部作品"
      ? portfolioData
      : portfolioData.filter(
          (item) => item.category === active
        );

  // 初始显示6张照片，展开后显示全部
  const displayedItems = isExpanded ? filtered : filtered.slice(0, 6);

  return (
    <>
      <section id="portfolio" style={{ scrollMarginTop: '7rem' }} className="relative py-32 bg-[#f8f7f5] overflow-hidden">

        {/* 背景装饰 */}
        <div
          className="
            absolute
            top-0
            left-1/2
            -translate-x-1/2
            w-[900px]
            h-[900px]
            bg-amber-100/30
            blur-[180px]
            rounded-full
          "
        />

        <div className="relative max-w-7xl mx-auto px-6">

          {/* 标题 */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <p className="uppercase tracking-[6px] text-gray-400 text-sm">
              Portfolio
            </p>

            <h2
              className="
                mt-4
                text-5xl
                md:text-7xl
                font-semibold
                text-zinc-900
              "
            >
              光影作品集
            </h2>

            <p
              className="
                mt-6
                text-zinc-500
                max-w-2xl
                mx-auto
                leading-relaxed
              "
            >
              每一次快门，都是时间与情绪的定格。
              我们用镜头记录人与风景之间最真实的故事。
            </p>
          </motion.div>

          {/* 分类 */}

          <div
            className="
              flex
              justify-center
              gap-3
              flex-wrap
              mt-16
            "
          >
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => {
                  setActive(item);
                  setIsExpanded(false);
                }}
                className={`
                  px-6
                  py-3
                  rounded-full
                  text-sm
                  transition-all
                  duration-300
                  backdrop-blur-xl

                  ${
                    active === item
                      ? `
                        bg-black
                        text-white
                        shadow-xl
                      `
                      : `
                        bg-white/70
                        border
                        border-white/60
                        hover:bg-white
                      `
                  }
                `}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Masonry Gallery */}

          <motion.div
            className="
              columns-1
              md:columns-2
              lg:columns-3
              gap-6
              mt-20
            "
          >
            <AnimatePresence mode="wait">
              {displayedItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{
                    opacity: 0,
                    y: 50,
                    scale: 0.9,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    y: -50,
                    scale: 0.9,
                  }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.08,
                  }}
                  className="
                    relative
                    mb-6
                    break-inside-avoid
                    group
                    cursor-pointer
                    overflow-hidden
                    rounded-[32px]
                  "
                  onClick={() =>
                    setSelectedImage(item.image)
                  }
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`
                      w-full
                      ${item.height}
                      object-cover
                      transition-all
                      duration-700
                      group-hover:scale-105
                    `}
                  />

                  {/* 渐变遮罩 */}

                  <div
                    className="
                      absolute
                      inset-0
                      bg-gradient-to-t
                      from-black/70
                      via-black/10
                      to-transparent
                      opacity-0
                      group-hover:opacity-100
                      transition
                      duration-500
                    "
                  />

                  {/* 文字 */}

                  <div
                    className="
                      absolute
                      bottom-0
                      left-0
                      w-full
                      p-8
                      translate-y-10
                      opacity-0
                      group-hover:translate-y-0
                      group-hover:opacity-100
                      transition-all
                      duration-500
                    "
                  >
                    <p className="text-white/70 text-sm">
                      {item.category}
                    </p>

                    <h3
                      className="
                        text-white
                        text-2xl
                        font-medium
                        mt-1
                      "
                    >
                      {item.title}
                    </h3>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* 按钮 */}

          <motion.div 
            className="text-center mt-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {!isExpanded && filtered.length > 6 && (
              <motion.button
                onClick={() => setIsExpanded(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="
                  px-10
                  py-4
                  rounded-full
                  bg-black
                  text-white
                  font-medium
                  transition-all
                  duration-300
                  hover:shadow-xl
                  flex
                  items-center
                  gap-2
                  mx-auto
                "
              >
                <span>浏览更多作品</span>
                <motion.svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <path d="M10 5v10m0 0l-3-3m3 3l3-3" />
                </motion.svg>
              </motion.button>
            )}
            {isExpanded && (
              <motion.button
                onClick={() => setIsExpanded(false)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="
                  px-10
                  py-4
                  rounded-full
                  bg-gray-700
                  text-white
                  font-medium
                  transition-all
                  duration-300
                  hover:shadow-xl
                  flex
                  items-center
                  gap-2
                  mx-auto
                "
              >
                <span>收起作品</span>
                <motion.svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <path d="M10 15V5m0 0l-3 3m3-3l3 3" />
                </motion.svg>
              </motion.button>
            )}
          </motion.div>
        </div>
      </section>

      {/* 灯箱 */}

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            onClick={() =>
              setSelectedImage(null)
            }
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="
              fixed
              inset-0
              z-[999]
              bg-black/95
              flex
              items-center
              justify-center
              p-8
            "
          >
            <motion.img
              src={selectedImage}
              alt=""
              initial={{
                scale: 0.9,
                opacity: 0,
              }}
              animate={{
                scale: 1,
                opacity: 1,
              }}
              exit={{
                scale: 0.95,
                opacity: 0,
              }}
              className="
                max-h-[90vh]
                max-w-[90vw]
                rounded-3xl
                shadow-2xl
              "
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}