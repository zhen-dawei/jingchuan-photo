import { motion } from "framer-motion";
import qrImage from "../assets/images/wechat-qr.svg";

export default function WechatQrModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl"
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.96 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold">微信预约</h2>
            <p className="text-slate-500">长按识别二维码，加我微信预约拍摄</p>
          </div>
          <button
            type="button"
            className="text-2xl font-semibold text-slate-600 hover:text-slate-900"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <motion.div
          className="mt-8 rounded-3xl bg-slate-100 p-6 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05, ease: "easeOut" }}
        >
          <motion.div className="mx-auto mb-6 inline-flex items-center justify-center rounded-3xl bg-white p-4 shadow-inner"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <img
              src={qrImage}
              alt="微信二维码"
              className="h-72 w-72 rounded-3xl object-contain"
            />
          </motion.div>
          <p className="text-sm text-slate-600">如果你有自己的微信二维码图片，把此文件替换为真实二维码即可。</p>
        </motion.div>

        <div className="mt-8 flex justify-center">
          <motion.button
            type="button"
            className="rounded-full bg-amber-600 px-6 py-3 text-white hover:bg-amber-700"
            onClick={onClose}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            关闭
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
