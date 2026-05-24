import { motion } from "framer-motion";

export default function Reviews() {
  return (
    <motion.section
      className="py-24 bg-white"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.25 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >

      <div className="max-w-4xl mx-auto">

        <motion.h2
          className="
            text-center
            text-5xl
            font-bold
            text-teal-900
          "
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          客户评价
        </motion.h2>

        <motion.div
          className="
            mt-16
            bg-stone-50
            p-12
            rounded-3xl
            shadow
          "
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.8, delay: 0.12, ease: "easeOut" }}
        >
          <p className="text-xl leading-10">
            “在音乐台拍的写真太美了！
            摄影师非常专业，
            每个过程都很愉快，
            成片效果远超预期。”
          </p>

          <motion.p
            className="
              mt-8
              text-right
              text-gray-500
            "
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            —— 小林 & 小雨
          </motion.p>
        </motion.div>

      </div>

    </motion.section>
  );
}