import { ArrowLeft, Award, ExternalLink } from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const Certificates = () => {
    const navigate = useNavigate();
    const [selectedCertificate, setSelectedCertificate] = useState(null);

    const certificates = [
        {
            id: 1,
            title: "Adobe Hackathon Certificate",
            image: "/certificates/Adobe%20Hackathon%20Certificate.pdf",
            issuer: "Adobe",
            date: "9 Aug 2026",
            description: "Certificate for participating in the Adobe Hackathon."
        },
        {
            id: 2,
            title: "Problem Solving (Basic)",
            image: "/certificates/problem_solving_basic%20certificate%20%283%29.pdf",
            issuer: "HackerRank",
            date: "21 Nov 2024",
            description: "Certified in basic problem solving skills."
        },
        {
            id: 3,
            title: "Problem Solving (Intermediate)",
            image: "/certificates/problem_solving_intermediate%20certificate%20%282%29_compressed.pdf",
            issuer: "HackerRank",
            date: "21 Nov 2024",
            description: "Certified in intermediate problem solving skills."
        },
        {
            id: 4,
            title: "SQL (Basic)",
            image: "/certificates/sql_basic%20certificate.pdf",
            issuer: "HackerRank",
            date: "31 Mar 2026",
            description: "Certified in basic SQL skills."
        },
        {
            id: 5,
            title: "SQL (Intermediate)",
            image: "/certificates/sql_intermediate%20certificate_compressed.pdf",
            issuer: "HackerRank",
            date: "31 Mar 2026",
            description: "Certified in intermediate SQL skills."
        },
        {
            id: 6,
            title: "SQL (Advanced)",
            image: "/certificates/sql_advanced%20certificate.pdf",
            issuer: "HackerRank",
            date: "31 Mar 2026",
            description: "Certified in advanced SQL skills."
        },
        {
            id: 7,
            title: "JOVAC Training Completion",
            image: "/certificates/Aditya%20Kumar%20%281%29.pdf",
            issuer: "GLA University",
            date: "31 Oct 2026",
            description: "Completed JOVAC training at GLA University."
        }
    ];

    return (
        <div className="w-full min-h-screen flex justify-center" style={{ backgroundColor: "var(--bg-primary)", color: "var(--text-primary)" }}>
            <div className="w-full max-w-7xl border-l border-r min-h-screen flex flex-col" style={{ borderColor: "var(--border-secondary)", backgroundColor: "var(--bg-primary)" }}>
                {/* Header */}
                <header className="px-6 md:px-20 pt-24 pb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-white/20 bg-black/50 backdrop-blur-sm">
                    <div className="flex flex-col gap-2 md:gap-5">
                        <motion.h3
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight" style={{ color: "var(--text-primary)" }}
                        >
                            Certificates
                        </motion.h3>
                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-base md:text-xl text-[color:var(--text-secondary)] font-light"
                        >
                            My certifications and achievements.
                        </motion.p>
                    </div>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        onClick={() => navigate(-1)}
                        className="flex justify-center items-center gap-3 border-2 border-white/50 px-4 py-2 rounded-xl hover:bg-white hover:text-black transition-all duration-300 cursor-pointer group"
                    >
                        <ArrowLeft
                            size={20}
                            className="group-hover:-translate-x-1 transition-transform"
                        />
                        <span>Back</span>
                    </motion.div>
                </header>

                <main className="flex flex-col items-center py-10 px-3 md:px-10 flex-1">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full max-w-6xl">
                        {certificates.map((cert, index) => (
                            <motion.div
                                key={cert.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                onClick={() => setSelectedCertificate(cert)}
                                className="group relative rounded-xl overflow-hidden cursor-pointer transition-all duration-200 hover:-translate-y-0.5 flex flex-col" style={{ backgroundColor: "var(--bg-tertiary)", border: "1px solid var(--border-secondary)" }}
                            >
                                <div className="w-full aspect-[16/9] bg-[#1a1a1a] flex items-center justify-center overflow-hidden p-3">
                                    {cert.image.endsWith('.pdf') ? (
                                        <img
                                            src={`/certificates/thumbs/${cert.image.split("/").pop().replace(".pdf",".png")}`}
                                            alt={cert.title}
                                            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                                            onError={(e) => { e.target.style.display="none"; e.target.parentElement.innerHTML='<div class="text-[color:var(--text-tertiary)] text-sm text-center">Certificate Preview</div>'; }}
                                        />
                                    ) : (
                                        <img
                                            src={cert.image}
                                            alt={cert.title}
                                            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                                            onError={(e) => {
                                                e.target.style.display = "none";
                                                e.target.parentElement.innerHTML =
                                                    '<div class="text-[color:var(--text-tertiary)] text-sm text-center">Certificate Preview</div>';
                                            }}
                                        />
                                    )}
                                </div>
                                <div className="p-5 flex-1 flex flex-col justify-between">
                                    <div>
                                        <h4 className="text-xl font-semibold mb-2 group-hover:text-[#b2b2d8] transition-colors">
                                            {cert.title}
                                        </h4>
                                        <p className="text-[color:var(--text-secondary)] text-sm mb-4">
                                            {cert.description}
                                        </p>
                                    </div>
                                    <div className="flex justify-between items-center text-xs text-[color:var(--text-tertiary)] border-t border-white/10 pt-4">
                                        <span>{cert.issuer}</span>
                                        <span>{cert.date}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </main>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {selectedCertificate && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedCertificate(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md overflow-y-auto"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full max-w-5xl bg-[#0a0a0a] border border-white/20 rounded-xl overflow-hidden my-8"
                        >
                            <button
                                onClick={() => setSelectedCertificate(null)}
                                className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-black/70 hover:bg-black/90 rounded-full border border-white/20 transition-colors"
                            >
                                <span className="text-white text-2xl">×</span>
                            </button>

                            <div className="w-full flex items-center justify-center p-4 md:p-8" style={{ backgroundColor: "var(--bg-tertiary)" }}>
                                {selectedCertificate.image.endsWith('.pdf') ? (
                                    <iframe
                                        src={selectedCertificate.image}
                                        title={selectedCertificate.title}
                                        className="w-full h-[75vh]"
                                    />
                                ) : (
                                    <img
                                        src={selectedCertificate.image}
                                        alt={selectedCertificate.title}
                                        className="w-full h-auto max-h-[75vh] object-contain"
                                    />
                                )}
                            </div>

                            <div className="p-6 border-t border-white/10 bg-[#050505]">
                                <h3 className="text-2xl font-semibold mb-2">
                                    {selectedCertificate.title}
                                </h3>
                                <p className="text-[color:var(--text-secondary)]">
                                    Issued by {selectedCertificate.issuer} • {selectedCertificate.date}
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Certificates;
