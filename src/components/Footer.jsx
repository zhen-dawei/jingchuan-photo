import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      id="contact"
      className="
        bg-teal-950
        text-white
        py-16
      "
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.25 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >

      <div className="
        max-w-7xl
        mx-auto
        grid
        md:grid-cols-3
        gap-8
      ">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-3xl font-bold">
            镜川摄影
          </h2>

          <p className="mt-4 opacity-70">
            用镜头记录美好
            用光影留住时光
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
        >
          <p>
            <a
              href="https://uri.amap.com/marker?position=118.8213,32.0617&name=%E9%9F%B3%E4%B9%90%E5%8F%B0"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              南京市玄武区中山陵景区（音乐台）
            </a>
          </p>
          <p className="mt-2">
            131-9662-6001
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          <p>微信预约</p>
          <motion.div className="
            w-32
            h-32
            bg-white
            mt-4
          "
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </motion.div>

      </div>

    </motion.footer>
  );
}