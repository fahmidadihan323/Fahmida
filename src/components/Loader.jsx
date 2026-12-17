import { motion } from 'framer-motion'
import { site } from '../config/site'

export default function Loader() {
  return (
    <motion.div className="fixed inset-0 z-[100] grid place-items-center bg-bg" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} role="status" aria-label="Loading">
      <motion.img src={site.logo} alt="" width="72" height="72" className="h-[72px] w-[72px]"
        animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.2, repeat: Infinity }} />
    </motion.div>
  )
}
