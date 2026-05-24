import { motion } from "framer-motion";

const team = [
  {
    name: "川子",
    role: "首席摄影师",
  },
  {
    name: "阿镜",
    role: "摄影师",
  },
  {
    name: "小川",
    role: "摄影师",
  },
];

export default function Photographers() {
  return (
    <motion.section
      className="py-24 bg-stone-50"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.25 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >

      <div className="max-w-7xl mx-auto">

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
          摄影师团队
        </motion.h2>

        <div className="
          grid
          md:grid-cols-3
          gap-8
          mt-16
        ">

          {team.map((item, index) => (
            <motion.div
              key={item.name}
              className="
                bg-white
                rounded-2xl
                overflow-hidden
                shadow-lg
              "
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.8, delay: index * 0.12, ease: "easeOut" }}
            >
              <motion.div
                className="
                  h-80
                  bg-slate-300
                "
                initial={{ scale: 0.96, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />

              <motion.div
                className="p-6 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              >
                <h3 className="text-2xl font-bold">
                  {item.name}
                </h3>

                <p className="text-gray-500">
                  {item.role}
                </p>
              </motion.div>
            </motion.div>
          ))}

        </div>

      </div>
    </motion.section>
  );
}