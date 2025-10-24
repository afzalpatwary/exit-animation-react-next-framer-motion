import Head from 'next/head'
import Inner from '@/components/Layout/Inner'
import Image from 'next/image'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Contact() {
  const imagePaths = [
    '/images/1.jpg',
    '/images/2.jpg',
    '/images/3.jpg',
    '/images/4.jpg',
    '/images/5.jpg',
    '/images/6.jpg',
    '/images/7.jpg',
    '/images/8.jpg',
    '/images/1.jpg',
  ]

  const rows = [1, 2, 3, 4]

  // Row animation: fade in + slide up
  const rowVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.01, // reduced delay between rows
        duration: 0.3,
        ease: 'easeOut',
        when: 'beforeChildren',
        staggerChildren: 0.03, // reduced stagger for images
      },
    }),
  }

  // Image animation: slide up + zoom out to scale 1
  const imageVariants = {
    hidden: { opacity: 0, y: 20, scale: 1.1 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.3,
        ease: 'easeOut',
      },
    },
  }

  return (
    <>
      <Head>
        <title>Overview</title>
        <meta name="description" content="Overview animation page" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Inner>
        <div id="overview-wrapper" className="flex flex-col gap-8">
          {rows.map((row, i) => (
            <motion.div
              key={i}
              className="overview-image-row flex flex-wrap justify-center gap-4"
              custom={i}
              variants={rowVariants}
              initial="hidden"
              animate="visible"
            >
              {imagePaths.map((src, idx) => (
                <motion.div key={idx} variants={imageVariants} className="flex-shrink-0">
                  <Link href='/'>
                    <Image
                      src={src}
                      alt={`seiko-cartoon-${idx}`}
                      width={150}
                      height={150}
                      className="rounded-full shadow-lg"
                    />
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          ))}
        </div>
      </Inner>
    </>
  )
}
