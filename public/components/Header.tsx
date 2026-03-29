"use client"

import React, { useState, useEffect } from "react"
import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion"
import Link from "next/link"

const menuVariants = {
  hidden: { opacity: 0, y: "-100%" },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    opacity: 0,
    y: "-100%",
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
  },
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: -40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
}

const navLinks = [
  { name: "STUDIO", href: "/Studio" },
  { name: "WORK", href: "/Work" },
  { name: "LAB", href: "/Lab" },
  { name: "CONTACT", href: "/Contact" },
]

export default function Header() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Hide header on scroll down
  useMotionValueEvent(scrollY, "change", (latest) => {
    if (isMenuOpen) return

    const previous = scrollY.getPrevious() ?? 0

    if (latest > previous && latest > 20) {
      setHidden(true)
    } else {
      setHidden(false)
    }
  })

  // Lock body scroll when menu open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isMenuOpen])

  return (
    <>
      {/* ================= HEADER ================= */}
      <motion.header
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="fixed top-0 inset-x-0 z-[5000] w-full bg-transparent px-6 md:px-10 py-6"
      >
        <div
          className={`relative flex w-full items-center justify-between 
          text-sm md:text-base font-bold tracking-widest uppercase
          ${
            isMenuOpen
              ? "text-[#1D1D1D]" // solid text when menu open
              : "mix-blend-difference text-black" // blend over page
          }`}
        >
          {/* LEFT: Logo */}
          <Link
            href="/"
            onClick={(e) => {
              if (window.location.pathname === "/") {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: "smooth" })
              }
              setIsMenuOpen(false)
            }}
            className="hover:opacity-70 transition-opacity cursor-pointer"
          >
            FRQNCY
          </Link>

          {/* CENTER TEXT */}
          <div className="absolute right-[25%] lg:right-[30%] hidden md:block cursor-default">
            LIVE FROM NEW YORK
          </div>

          {/* RIGHT: Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="hover:opacity-70 transition-opacity cursor-pointer"
          >
            {isMenuOpen ? "CLOSE" : "MENU"}
          </button>
        </div>
      </motion.header>

      {/* ================= FULLSCREEN MENU ================= */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-[4999] bg-[#E5E6E4] px-6 md:px-10 pt-20 pb-10 flex flex-col justify-between overflow-y-auto"
          >
            {/* TOP SECTION */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="w-full flex flex-col md:flex-row justify-between items-start md:items-end mt-10 md:mt-0 gap-12 md:gap-0"
            >
              {/* LEFT LINKS */}
              <div className="flex flex-col items-start space-y-2">
                {navLinks.map((link, index) => (
                  <motion.div key={index} variants={itemVariants}>
                    <Link
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <motion.h1
                        whileHover={{
                          x: 4,
                          backgroundColor: "#1D1D1D",
                          color: "#E5E6E4",
                        }}
                        transition={{ duration: 0.15 }}
                        className="inline-block cursor-pointer 
                        text-[14vw] md:text-[9vw] font-bold 
                        leading-[0.85] tracking-tighter uppercase 
                        text-[#1D1D1D] 
                        px-4 py-1 md:px-5 md:py-2 
                        -ml-4 md:-ml-5"
                      >
                        {link.name}
                      </motion.h1>
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* RIGHT SIDE */}
              <motion.div
                variants={itemVariants}
                className="flex flex-col items-start md:items-end gap-3 md:mb-6"
              >
                {/* Barcode */}
                <div className="flex gap-[6px] h-28 items-end">
                  <div className="w-[18px] h-full bg-[#333]" />
                  <div className="w-[10px] h-full bg-[#333]" />
                  <div className="w-[18px] h-full bg-[#333]" />
                  <div className="w-[24px] h-full bg-[#333]" />
                  <div className="w-[12px] h-full bg-[#333]" />
                  <div className="w-[8px] h-full bg-[#333]" />
                </div>

                <span className="text-[#6A6A6A] font-bold text-sm md:text-base tracking-tight">
                  New York, Independent Studio
                </span>
              </motion.div>
            </motion.div>

            {/* BOTTOM SECTION */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="w-full"
            >
              <div className="flex flex-col">
                <span className="text-[#8c8d8c] font-bold text-xs md:text-lg tracking-widest uppercase mb-3">
                  GET IN TOUCH
                </span>

                <a
                  href="mailto:hello@frqncy.studio"
                  className="text-3xl md:text-5xl font-bold tracking-tight text-[#2A2A2A] hover:opacity-70 transition-opacity"
                >
                  hello@frqncy.studio
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}