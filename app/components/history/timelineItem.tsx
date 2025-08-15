import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";

export interface TimelineItemProps {
  title: string;
  companyOrSchool: string;
  date: string;
  description: string;
  side: "left" | "right"; // ✅ String literal type
  type: "work" | "education"; // ✅ String literal type
}

export default function TimelineItem({ title, companyOrSchool, date, description, side, type }: TimelineItemProps) {
  return (
    <motion.div 
      className={`flex w-full ${side === "left" ? "justify-start" : "justify-end"} relative`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="w-1/2 p-4">
        <div className="bg-white shadow-md rounded-lg p-4 relative">
          <div className="absolute top-1/2 -translate-y-1/2 right-full pr-2">
            {type === "work" ? <Briefcase size={20} className="text-gray-700" /> : <GraduationCap size={20} className="text-blue-700" />}
          </div>
          <h3 className="font-semibold text-lg">{title}</h3>
          <p className="text-sm text-gray-500">{companyOrSchool} • {date}</p>
          <p className="mt-2 text-gray-700">{description}</p>
        </div>
      </div>
    </motion.div>
  );
}