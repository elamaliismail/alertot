import { motion } from 'framer-motion';

export default function PageHeader({ title, description, action }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
    >
      <div>
        <p className="text-sm font-semibold uppercase tracking-normal text-primary">ALERTO</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-normal text-ink md:text-4xl">{title}</h1>
        {description ? <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">{description}</p> : null}
      </div>
      {action}
    </motion.header>
  );
}
