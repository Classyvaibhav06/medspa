"use client";
import { Sparkles } from "lucide-react";
import { useRef } from "react";
import { motion } from "framer-motion";

export default function AboutSection2() {
  const heroRef = useRef<HTMLDivElement>(null);
  
  const revealVariants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.4,
        duration: 0.7,
      },
    }),
    hidden: {
      filter: "blur(10px)",
      y: 40,
      opacity: 0,
    },
  };
  
  const textVariants = {
    visible: (i: number) => ({
      filter: "blur(0px)",
      opacity: 1,
      transition: {
        delay: i * 0.3,
        duration: 0.7,
      },
    }),
    hidden: {
      filter: "blur(10px)",
      opacity: 0,
    },
  };
  
  return (
    <section className="py-32 px-4 bg-gray-50 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto w-full" ref={heroRef}>
        
        <div className="flex flex-col lg:flex-row items-center gap-8">
          
          {/* Left side - Text Content */}
          <div className="w-full lg:w-[40%] z-10 relative">
            <motion.h1
              custom={0}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={revealVariants}
              className="sm:text-4xl text-3xl md:text-5xl lg:text-[2.5rem] xl:text-[3rem] !leading-[1.25] font-semibold text-gray-900 mb-10"
            >
              We are{" "}
              <motion.span
                custom={1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={textVariants}
                className="text-blue-600 border-2 border-blue-500 inline-block border-dotted px-4 py-1 rounded-xl mb-1 lg:mb-0"
              >
                redefining
              </motion.span>{" "}
              aesthetic care to be more reliable and always you-first. Our
              goal is to continually raise the bar and{" "}
              <motion.span
                custom={2}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={textVariants}
                className="text-orange-600 border-2 border-orange-500 inline-block border-dotted px-4 py-1 rounded-xl mb-1 lg:mb-0"
              >
                elevate
              </motion.span>{" "}
              how things could{" "}
              <motion.span
                custom={3}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={textVariants}
                className="text-green-600 border-2 border-green-500 inline-block border-dotted px-4 py-1 rounded-xl"
              >
                feel for you.
              </motion.span>
            </motion.h1>

            <div className="mt-12 flex flex-col sm:flex-row gap-6 sm:items-center justify-between pr-4">
              <motion.div
                custom={4}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={textVariants}
                className="sm:text-xl text-base"
              >
                <div className="font-medium text-gray-900 mb-1 capitalize">
                  We are MedSpa and we will
                </div>
                <div className="text-gray-600 font-bold uppercase tracking-widest">
                  bring out your best
                </div>
              </motion.div>

              <motion.button
                custom={5}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={textVariants}
                className="bg-blue-600 hover:bg-blue-700 transition-colors gap-3 font-medium shadow-xl shadow-blue-600/30 text-white h-14 px-8 rounded-full text-base inline-flex items-center cursor-pointer whitespace-nowrap"
              >
                <Sparkles fill="white" size={18} />
                About MedSpa
              </motion.button>
            </div>
          </div>

          {/* Right side - Image Cutout */}
          <div className="w-full lg:w-[60%] mt-16 lg:mt-0 relative lg:-mr-8">
            <motion.figure
              custom={3}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={revealVariants}
              className="relative group w-full drop-shadow-2xl"
            >
              <svg
                className="w-full transition-transform duration-700"
                width={"100%"}
                height={"100%"}
                viewBox="0 0 100 70"
              >
                <defs>
                  <clipPath id="clip-inverted" clipPathUnits="objectBoundingBox">
                    <path
                      d="M0.0998072 1H0.422076H0.749756C0.767072 1 0.774207 0.961783 0.77561 0.942675V0.807325C0.777053 0.743631 0.791844 0.731953 0.799059 0.734076H0.969813C0.996268 0.730255 1.00088 0.693206 0.999875 0.675159V0.0700637C0.999875 0.0254777 0.985045 0.00477707 0.977629 0H0.902473C0.854975 0 0.890448 0.138535 0.850165 0.138535H0.0204424C0.00408849 0.142357 0 0.180467 0 0.199045V0.410828C0 0.449045 0.0136283 0.46603 0.0204424 0.469745H0.0523086C0.0696245 0.471019 0.0735527 0.497877 0.0733523 0.511146V0.915605C0.0723903 0.983121 0.090588 1 0.0998072 1Z"
                    />
                  </clipPath>
                </defs>
                <image
                  clipPath="url(#clip-inverted)"
                  preserveAspectRatio="xMidYMid slice"
                  width="100%"
                  height="100%"
                  xlinkHref="https://images.unsplash.com/photo-1718601980986-0ce75101d52d?w=1200&auto=format&fit=crop"
                ></image>
              </svg>
            </motion.figure>
          </div>

        </div>
      </div>
    </section>
  );
}
