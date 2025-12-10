import { ArrowLeft } from "lucide-react";
import { motion } from "motion/react";
import React from "react";
type propType = {
  previousStep: (s: number) => void;
};

const RegisterForm = ({ previousStep }: propType) => {
  return (
    <div className="flex flex-col item-center justify-center min-h-screen px-6 py-10 bg-white relative">
      <div className="absolute top-6 flex left-6 items-center gap-2 text-green-700 hovor:text-green-800 transition-colors cursor-pointer"
        onClick={() => previousStep(1)}>
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back</span>
      </div>
    <motion.h1 className="text-4xl font-extrabold text-green-700 mb-2 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 2 }}
        transition={{ duration: 2, ease: "easeIn" }}>
    Create Account
    </motion.h1>
    <motion.p>
        
    </motion.p>
    </div>
  );
};

export default RegisterForm;
