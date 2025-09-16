
import { motion } from 'framer-motion';
import { FaQrcode, FaLink, FaImage, FaEnvelope, FaFont, FaPhone } from 'react-icons/fa';

const AnimationIcônes = () => {
    const isMobile = window.innerWidth < 768;
    const radius = isMobile ? 50 : 151.2;
    const numberOfIcons = 5;

    return (
        <div className="relative w-72 h-72 mx-auto">
     
            <motion.div
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10"
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
            >
                <FaQrcode className="w-16 lg:w-24 h-16 lg:h-24 text-[#0000FF]" />
            </motion.div>
            <div className="absolute w-full h-full">
                {[{ icon: FaLink, color: "text-blue-600" },
                  { icon: FaImage, color: "text-green-500" },
                  { icon: FaEnvelope, color: "text-red-500" },
                  { icon: FaFont, color: "text-yellow-500" },
                  { icon: FaPhone, color: "text-purple-500" }].map((item, index) => {
                    const angle = (index * (2 * Math.PI / numberOfIcons));
                    const x = Math.cos(angle) * radius;
                    const y = Math.sin(angle) * radius;

                    return (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: 0, y: 0 }}
                            animate={{
                                opacity: 1,
                                x: x,
                                y: y,
                                rotate: 360
                            }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                            className={`absolute w-10 h-10`}
                            style={{
                                top: `calc(50% - 20px)`,
                                left: `calc(50% - 20px)`
                            }}
                        >
                            <item.icon className={`w-full h-full ${item.color}`} />
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
};

export default AnimationIcônes;
