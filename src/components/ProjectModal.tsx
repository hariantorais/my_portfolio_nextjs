"use client";

import Image from "next/image";
import { HiX } from "react-icons/hi";
import { useEffect } from "react";

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  imageSrc: string;
  description: string;
  techStack: string[];
  closeLabel: string;
  privateLabel?: string;
}

export default function ProjectModal({
  isOpen,
  onClose,
  title,
  imageSrc,
  description,
  techStack,
  closeLabel,
  privateLabel = "Private / Internal System",
}: ProjectModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        // Menutup modal jika area backdrop hitam di luar card diklik
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in"
    >
      <div className="bg-[#161920] border border-gray-800 rounded-xl max-w-xl w-full overflow-hidden flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-800">
          <h5 id="modal-title" className="font-bold text-white tracking-wide">
            {title}
          </h5>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="text-gray-400 hover:text-white transition p-1 rounded-lg hover:bg-gray-800"
          >
            <HiX size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          <div className="relative w-full h-56 sm:h-64 rounded-lg overflow-hidden border border-gray-800 bg-[#0f1115]">
            <Image
              className="object-contain p-2"
              src={imageSrc}
              alt={title}
              fill
              sizes="(max-width: 640px) 100vw, 576px"
            />
          </div>
          <p className="text-gray-300 text-sm leading-relaxed text-left">
            {description}
          </p>

          {/* Tech Stack */}
          <div className="pt-2 border-t border-gray-800/60">
            <p className="text-xs text-gray-500 font-medium mb-2 uppercase tracking-wider">
              Tech Stack
            </p>
            <div className="flex flex-wrap gap-2 text-xs text-gray-300">
              {techStack.map((tech, index) => (
                <span
                  key={index}
                  className="px-2.5 py-1 bg-[#0f1115] border border-gray-800 rounded flex items-center gap-1.5"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Button */}
        <div className="p-4 border-t border-gray-800 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-800 bg-[#0f1115] px-3 py-1 text-xs text-gray-400">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            {privateLabel}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="bg-gray-800 hover:bg-gray-700 text-white text-sm px-4 py-2 rounded-lg transition"
          >
            {closeLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
