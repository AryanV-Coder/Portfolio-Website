import React, { useEffect, useState } from "react";
import { FaPython, FaJava, FaGithub, FaGitAlt, FaShieldAlt, FaBrain } from "react-icons/fa";
import {
    SiCplusplus, SiDart, SiFastapi, SiFlutter, SiSpringboot, SiMysql, SiDjango, SiFlask,
    SiPostgresql, SiMongodb, SiLangchain, SiPytorch, SiScikitlearn, SiOpencv, SiSqlite,
    SiDocker, SiHuggingface, SiTwilio, SiSupabase, SiGooglegemini
} from "react-icons/si";
import { TbLetterC } from "react-icons/tb";
import "./SkillsOrbit.css";

// Inner orbit skills - Core Languages, Databases & Security
const skills = [
    { icon: <FaPython color="#3776AB" />, name: "Python" },
    { icon: <FaJava color="#F89820" />, name: "Java" },
    { icon: <SiDart color="#0175C2" />, name: "Dart" },
    { icon: <TbLetterC color="#A8B9CC" />, name: "C" },
    { icon: <SiCplusplus color="#00599C" />, name: "C++" },
    { icon: <SiPostgresql color="#4169E1" />, name: "PostgreSQL" },
    { icon: <SiMongodb color="#47A248" />, name: "MongoDB" },
    { icon: <SiMysql color="#4479A1" />, name: "MySQL" },
    { icon: <SiSqlite color="#60A5FA" />, name: "SQLite" },
    { icon: <FaShieldAlt color="#22C55E" />, name: "Cybersecurity" },
];

// Outer orbit skills - GenAI, ML/CV, Backend & Tools
const skill2 = [
    { icon: <SiPytorch color="#EE4C2C" />, name: "PyTorch" },
    { icon: <SiScikitlearn color="#F7931E" />, name: "Scikit-learn" },
    { icon: <SiOpencv color="#5C3EE8" />, name: "OpenCV" },
    { icon: <SiLangchain color="#4ADE80" />, name: "LangChain" },
    { icon: <SiHuggingface color="#FFD21E" />, name: "HuggingFace" },
    { icon: <SiGooglegemini color="#8E75B2" />, name: "Gemini API" },
    { icon: <FaBrain color="#F97316" />, name: "GenAI & LLMs" },
    { icon: <SiFastapi color="#009688" />, name: "FastAPI" },
    { icon: <SiDjango color="#44B78B" />, name: "Django" },
    { icon: <SiFlask color="#FFFFFF" />, name: "Flask" },
    { icon: <SiFlutter color="#02569B" />, name: "Flutter" },
    { icon: <SiSpringboot color="#6DB33F" />, name: "Spring Boot" },
    { icon: <SiDocker color="#2496ED" />, name: "Docker" },
    { icon: <SiSupabase color="#3ECF8E" />, name: "Supabase" },
    { icon: <SiTwilio color="#F22F46" />, name: "Twilio" },
    { icon: <FaGitAlt color="#F05032" />, name: "Git" },
    { icon: <FaGithub color="#FFFFFF" />, name: "GitHub" },
];

const SkillsOrbit = () => {
    const [rotation, setRotation] = useState(0);
    const [isLoaded, setIsLoaded] = useState(false);
    const containerRef = React.useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && !isLoaded) {
                        setIsLoaded(true);
                    }
                });
            },
            { threshold: 0.3 }
        );

        const currentContainer = containerRef.current;

        if (currentContainer) {
            observer.observe(currentContainer);
        }

        return () => {
            if (currentContainer) {
                observer.unobserve(currentContainer);
            }
        };
    }, [isLoaded]);

    useEffect(() => {
        const interval = setInterval(() => {
            setRotation((prev) => prev + 2);
        }, 100);
        return () => clearInterval(interval);
    }, []);

    const [radius1, setRadius1] = useState(120);
    const [radius2, setRadius2] = useState(220);

    useEffect(() => {
        const updateRadius = () => {
            const width = window.innerWidth;

            if (width < 480) {
                setRadius1(50);
                setRadius2(90);
            } else if (width < 768) {
                setRadius1(70);
                setRadius2(120);
            } else if (width < 1024) {
                setRadius1(90);
                setRadius2(140);
            } else if (width < 1280) {
                setRadius1(100);
                setRadius2(160);
            } else {
                setRadius1(120);
                setRadius2(220);
            }
        };

        updateRadius();
        window.addEventListener("resize", updateRadius);
        return () => window.removeEventListener("resize", updateRadius);
    }, []);

    return (
        <div ref={containerRef} className={`orbit-container ${isLoaded ? 'loaded' : ''}`}>
            <div className="center-text">Skills</div>

            {/* Inner Orbit */}
            <div className="orbit" style={{ transform: `rotate(${-rotation}deg)` }}>
                {skills.map((skill, index) => {
                    const angle = (360 / skills.length) * index;
                    return (
                        <div
                            key={index}
                            className="orbit-item"
                            title={skill.name}
                            style={{
                                transform: `rotate(${angle}deg) translate(${radius1}px) rotate(${rotation - angle}deg)`,
                            }}
                        >
                            {skill.icon}
                        </div>
                    );
                })}
            </div>

            {/* Outer Orbit */}
            <div className="orbit" style={{ transform: `rotate(${rotation}deg)` }}>
                {skill2.map((skill, index) => {
                    const angle = (360 / skill2.length) * index;
                    return (
                        <div
                            key={index}
                            className="orbit-item"
                            title={skill.name}
                            style={{
                                transform: `rotate(${angle}deg) translate(${radius2}px) rotate(-${rotation + angle}deg)`,
                            }}
                        >
                            {skill.icon}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default SkillsOrbit;
