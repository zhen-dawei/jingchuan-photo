import { motion } from "framer-motion";

const packages = [
  {
    title: "清风套餐",
    price: "99",
  },
  {
    title: "梧桐套餐",
    price: "199",
  },
  {
    title: "音乐台套餐",
    price: "199",
  },
];

export default function Packages() {
  return (
    <section id="packages" style={{ scrollMarginTop: '7rem' }} className="bg-gradient-to-r from-teal-900 to-slate-800 py-24">

      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center text-white text-5xl font-bold mb-16"
        >
          旅拍套餐
        </motion.h2>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.25 }}
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.18,
              },
            },
          }}
        >

          {packages.map((item) => (
            <motion.div
              key={item.title}
              className="bg-white rounded-2xl p-8 text-center"
              variants={{
                hidden: { opacity: 0, y: 40 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <h3 className="text-2xl font-bold">
                {item.title}
              </h3>

              <p className="text-5xl text-amber-600 mt-6">
                ¥{item.price}
              </p>

              <button className="mt-8 bg-amber-600 text-white px-6 py-3 rounded-full">
                立即预约
              </button>
            </motion.div>
          ))}

        </motion.div>

      </div>
    </section>
  );
}