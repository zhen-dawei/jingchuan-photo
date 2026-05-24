import {
  Phone,
  MessageCircle,
  BookOpen,
  X,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

export default function BookingModal({
  isOpen,
  onClose,
}) {
  const phoneNumber = "18012345678";

  const xiaohongshuUrl =
    "https://www.xiaohongshu.com";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* 遮罩 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="
              fixed
              inset-0
              bg-black/60
              backdrop-blur-sm
              z-[999]
            "
          />

          {/* 弹窗 */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
              y: 40,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.9,
              y: 40,
            }}
            transition={{
              duration: 0.35,
            }}
            className="
              fixed
              left-1/2
              top-1/2
              -translate-x-1/2
              -translate-y-1/2

              z-[1000]

              w-[92%]
              max-w-2xl

              rounded-3xl

              bg-white/10
              backdrop-blur-2xl

              border
              border-white/20

              shadow-[0_20px_80px_rgba(0,0,0,0.4)]

              overflow-hidden
            "
          >
            {/* 关闭按钮 */}
            <button
              onClick={onClose}
              className="
                absolute
                right-5
                top-5
                text-white
              "
            >
              <X size={22} />
            </button>

            {/* 标题 */}
            <div className="text-center pt-10">
              <h2 className="text-4xl font-bold text-white">
                联系我们
              </h2>

              <p className="mt-3 text-white/70">
                选择您喜欢的预约方式
              </p>
            </div>

            {/* 三种联系方式 */}
            <div
              className="
                grid
                md:grid-cols-3
                gap-6
                p-8
              "
            >
              {/* 微信 */}
              <motion.div
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                className="
                  bg-white/10
                  border
                  border-white/10
                  rounded-2xl
                  p-6
                  text-center
                "
              >
                <div
                  className="
                    w-14
                    h-14
                    mx-auto
                    rounded-2xl
                    bg-green-500/20

                    flex
                    items-center
                    justify-center
                  "
                >
                  <MessageCircle
                    className="text-green-400"
                  />
                </div>

                <h3 className="text-white mt-4 text-xl font-semibold">
                  微信预约
                </h3>

                <p className="text-white/60 text-sm mt-2">
                  扫码添加摄影顾问
                </p>

                <div
                  className="
                    w-36
                    h-36
                    bg-white
                    rounded-xl
                    mx-auto
                    mt-5
                    overflow-hidden
                  "
                >
                  <img
                    src="/wechat-qrcode.jpg"
                    alt="微信二维码"
                    className="
                      w-full
                      h-full
                      object-cover
                    "
                  />
                </div>
              </motion.div>

              {/* 电话 */}
              <motion.a
                href={`tel:${phoneNumber}`}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                className="
                  bg-white/10
                  border
                  border-white/10
                  rounded-2xl
                  p-6
                  text-center
                  block
                "
              >
                <div
                  className="
                    w-14
                    h-14
                    mx-auto
                    rounded-2xl
                    bg-amber-500/20

                    flex
                    items-center
                    justify-center
                  "
                >
                  <Phone
                    className="text-amber-400"
                  />
                </div>

                <h3 className="text-white mt-4 text-xl font-semibold">
                  电话预约
                </h3>

                <p className="text-white/60 text-sm mt-2">
                  点击直接拨打
                </p>

                <div className="mt-8">
                  <p className="text-2xl text-white font-bold">
                    180-1234-5678
                  </p>
                </div>
              </motion.a>

              {/* 小红书 */}
              <motion.a
                href={xiaohongshuUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                className="
                  bg-white/10
                  border
                  border-white/10
                  rounded-2xl
                  p-6
                  text-center
                  block
                "
              >
                <div
                  className="
                    w-14
                    h-14
                    mx-auto
                    rounded-2xl
                    bg-red-500/20

                    flex
                    items-center
                    justify-center
                  "
                >
                  <BookOpen
                    className="text-red-400"
                  />
                </div>

                <h3 className="text-white mt-4 text-xl font-semibold">
                  小红书
                </h3>

                <p className="text-white/60 text-sm mt-2">
                  查看更多客片作品
                </p>

                <div className="mt-8">
                  <p className="text-xl text-white font-semibold">
                    镜川摄影
                  </p>
                </div>
              </motion.a>
            </div>

            {/* 底部按钮 */}
            <div className="px-8 pb-8">
              <button
                onClick={onClose}
                className="
                  w-full
                  py-4

                  rounded-full

                  bg-amber-600
                  hover:bg-amber-500

                  text-white
                  font-semibold

                  transition
                "
              >
                关闭窗口
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}