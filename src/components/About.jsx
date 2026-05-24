import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" style={{ scrollMarginTop: '7rem' }} className="py-24 bg-white">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h2 className="text-5xl font-bold text-teal-900">
            关于我们
          </h2>

          <p className="mt-8 text-gray-600 leading-8">
            镜川摄影（南京）有限公司，
            专注中山陵、音乐台等景区旅拍。

            用专业摄影技术和贴心服务，
            为每一位客户留下美好的回忆。
          </p>

          <button className="
            mt-10
            border
            border-amber-600
            px-8
            py-3
            rounded-full
          ">
            了解更多
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
          className="
            h-[400px]
            rounded-3xl
            bg-slate-200
          "
        />
      </div>

    </section>
  );
}