import { motion } from "framer-motion";
import {
  Camera,
  MapPin,
  Shirt,
  HeartHandshake,
} from "lucide-react";

const features = [
  {
    icon: Camera,
    title: "专业摄影团队",
    sub: "PROFESSIONAL TEAM",
  },
  {
    icon: MapPin,
    title: "中山陵景区拍摄",
    sub: "SCENIC LOCATION",
  },
  {
    icon: Shirt,
    title: "多套服装任选",
    sub: "MULTIPLE OUTFITS",
  },
  {
    icon: HeartHandshake,
    title: "贴心售后服务",
    sub: "PREMIUM SERVICE",
  },
];

export default function Features() {
  const fadeUp = {
    initial: { opacity: 0, y: 80 },
    whileInView: { opacity: 1, y: 0 },
    transition: {
      duration: 1.2,
      ease: "easeOut"
    }
  };

  return (
    <section id="services" style={{ scrollMarginTop: '6rem' }} className="relative -mt-28 z-20 px-6">
      <motion.div
        {...fadeUp}
        viewport={{ once: false }}
        className="
          max-w-7xl
          mx-auto
        "
      >
        <div
          className="
            grid
            md:grid-cols-4
            overflow-hidden
            rounded-3xl

            backdrop-blur-xl
            bg-white/10

            border
            border-white/20

            shadow-[0_20px_60px_rgba(0,0,0,0.25)]
          "
        >
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={fadeUp.initial}
                whileInView={fadeUp.whileInView}
                transition={{
                  ...fadeUp.transition,
                  delay: index * 0.15,
                }}
                whileHover={{
                  scale: 1.04,
                  y: -5,
                  transition: {
                    duration: 0.24,
                    ease: "easeOut"
                  }
                }}
                whileTap={{
                  scale: 0.98
                }}
                className="
                  p-8
                  text-white

                  border-white/10
                  md:border-r

                  transition
                  duration-300
                "
              >
                <div
                  className="
                    w-14
                    h-14
                    rounded-2xl
                     bg-amber-500/20
    ring-1
    ring-amber-400/30

                    bg-gradient-to-br
                    from-white/20
                    to-white/5
                    before:absolute
before:inset-0
before:bg-white/5

                    flex
                    items-center
                    justify-center

                    mb-5
                  "
                >
                  <Icon size={28} />
                </div>

                <h3
                  className="
                    text-lg
                    font-semibold
                  "
                >
                  {item.title}
                </h3>

                <p
                  className="
                    mt-2
                    text-xs
                    tracking-[0.15em]
                    text-white/60
                  "
                >
                  {item.sub}
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}