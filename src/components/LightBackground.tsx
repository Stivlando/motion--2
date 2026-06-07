import React from "react";
import { AbsoluteFill } from "remotion";
import FloatingParticle from "./FloatingParticle";
import FloatingBlock from "./FloatingBlock";

export const LightBackground: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#F6F9FC",
        background: "linear-gradient(180deg, #F6F9FC 0%, #F0F4F8 100%)",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        zIndex: 0,
      }}
    >
      {/* Decorative gradient spot at the bottom right */}
      <div
        style={{
          position: "absolute",
          bottom: "-200px",
          right: "-200px",
          width: "800px",
          height: "800px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(234, 243, 255, 0.9) 0%, rgba(99, 102, 241, 0.05) 100%)",
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      />
      
      {/* Decorative gradient spot at the top left */}
      <div
        style={{
          position: "absolute",
          top: "-150px",
          left: "-150px",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0, 91, 170, 0.06) 0%, rgba(255, 255, 255, 0) 70%)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />

      {/* Background Floating Blocks */}
      <FloatingBlock x={10} y={15} width={120} height={120} rotation={15} opacity={0.12} delay={0} />
      <FloatingBlock x={80} y={25} width={160} height={160} rotation={-12} opacity={0.08} delay={40} speed={1.2} />
      <FloatingBlock x={5} y={65} width={180} height={140} rotation={8} opacity={0.1} delay={90} speed={0.8} />
      <FloatingBlock x={75} y={75} width={140} height={140} rotation={-20} opacity={0.12} delay={120} />
      <FloatingBlock x={45} y={85} width={100} height={100} rotation={45} opacity={0.07} delay={180} speed={1.5} />
      <FloatingBlock x={85} y={45} width={90} height={90} rotation={30} opacity={0.09} delay={220} speed={0.7} />

      {/* Background Floating Particles */}
      <FloatingParticle x={25} y={12} size={12} opacity={0.25} delay={10} />
      <FloatingParticle x={70} y={18} size={8} opacity={0.2} delay={50} speed={1.4} />
      <FloatingParticle x={85} y={32} size={24} opacity={0.15} delay={100} speed={0.8} color="#6366F1" />
      <FloatingParticle x={15} y={45} size={16} opacity={0.25} delay={30} speed={1.1} />
      <FloatingParticle x={90} y={60} size={10} opacity={0.3} delay={80} />
      <FloatingParticle x={35} y={72} size={6} opacity={0.2} delay={140} speed={1.6} />
      <FloatingParticle x={20} y={85} size={28} opacity={0.12} delay={200} speed={0.7} color="#6366F1" />
      <FloatingParticle x={60} y={90} size={14} opacity={0.25} delay={110} />
      <FloatingParticle x={50} y={30} size={8} opacity={0.15} delay={170} speed={1.2} />
      <FloatingParticle x={82} y={88} size={18} opacity={0.2} delay={250} />
    </AbsoluteFill>
  );
};
export default LightBackground;
