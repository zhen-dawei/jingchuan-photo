import { motion } from "framer-motion";
import logo from "../assets/logo.png";

export default function Navbar({ onBookingClick }) {
  return (
    <header className="fixed w-full z-50 bg-white/90 backdrop-blur">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-10 py-5">

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="flex items-center gap-3">
            <img src={logo} alt="镜川摄影" className="w-16 h-16" />
            <div>
              <h1 className="text-3xl font-bold text-teal-900">
                镜川摄影
              </h1>
              <p className="text-xs tracking-widest">
                JINGCHUAN PHOTOGRAPHY
              </p>
            </div>
          </div>
        </motion.div>

        <nav className="hidden md:flex gap-10">
          <a href="#home">首页</a>
          <a href="#portfolio">作品展示</a>
          <a href="#packages">旅拍套餐</a>
          <a href="#services">拍摄服务</a>
          <a href="#about">关于我们</a>
          <a href="#contact">联系我们</a>
        </nav>

        <button
          onClick={onBookingClick}
          className="bg-amber-600 text-white px-6 py-2 rounded-full"
        >
          在线预约
        </button>

      </div>
    </header>
  );
}