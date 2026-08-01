import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function ServiceCard({ service, index }) {
  const Icon = service.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.55,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -8 }}
      className="
        group
        overflow-hidden
        rounded-2xl
        border border-white/10
        bg-[#101522]
        transition-all
        duration-500
        hover:border-cyan-400/30
        hover:shadow-[0_0_40px_rgba(0,255,255,.12)]
        h-full
        flex
        flex-col
      "
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="
            h-full
            w-full
            object-cover
            duration-700
            transition-transform
            group-hover:scale-110
          "
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#101522] via-[#101522]/35 to-transparent" />

        {/* Small Glow */}
        <div className="absolute inset-0 bg-cyan-500/5 opacity-0 transition duration-500 group-hover:opacity-100" />

        {/* Icon */}
        <motion.div
          whileHover={{ rotate: -8, scale: 1.08 }}
          className="absolute bottom-5 left-5"
        >
          <div
            className={`
              h-14
              w-14
              rounded-2xl
              grid
              place-items-center
              ring-1
              backdrop-blur-xl
              shadow-xl
              ${service.accent}
            `}
          >
            <Icon className="h-6 w-6" strokeWidth={1.8} />
          </div>
        </motion.div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-white transition duration-300 group-hover:text-cyan-300">
          {service.title}
        </h3>

        <p className="mt-3 text-sm leading-7 text-gray-400 flex-1">
          {service.description}
        </p>

        <div className="mt-7 flex items-center justify-between">
          <span className="text-xs text-gray-500">
            Starting at{" "}
            <span className="font-semibold text-white">
              {service.price}
            </span>
          </span>

          <motion.div
            whileHover={{ x: 4 }}
            className="
              h-10
              w-10
              rounded-full
              bg-white/5
              grid
              place-items-center
              text-white/70
              transition-all
              duration-300
              group-hover:bg-cyan-500
              group-hover:text-white
            "
          >
            <ArrowRight size={18} />
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
}