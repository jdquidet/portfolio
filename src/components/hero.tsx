import { GridSection } from "@/components/grid-section";
import { ArrowUpRight, Mail, FileText } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export function Hero() {
  return (
    <GridSection code="01" title="OVERVIEW">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Core Headline & Bio */}
        <div className="lg:col-span-8 space-y-6">
          <div className="inline-block px-2 py-1 font-mono text-xs bg-(--text-primary) text-(--bg-paper) uppercase tracking-widest">
            Software Engineer
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-(--text-primary) leading-tight">
            Building resilient architectures and seamless interfaces.
          </h1>

          <p className="text-sm md:text-base text-(--text-muted) leading-relaxed max-w-2xl">
            Recent Computer Science graduate from University of the Philippines Diliman specializing in software engineering. Driven by the pursuit of the right to information.
          </p>
        </div>

        {/* Quick Action Links */}
        <div className="lg:col-span-4 space-y-3 font-mono text-xs">
          <div className="text-(--text-muted) uppercase tracking-wider mb-2">
            {"// "}CONNECT & LINKS
          </div>

          <a
            href="https://github.com/jdquidet"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between p-3 border border-(--border-grid) hover:border-(--accent-vermillion) hover:text-(--accent-vermillion) transition-colors group"
          >
            <span className="flex items-center gap-2">
              <FaGithub className="w-4 h-4" /> GitHub
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
          </a>

          <a
            href="https://linkedin.com/in/jdquidet"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between p-3 border border-(--border-grid) hover:border-(--accent-vermillion) hover:text-(--accent-vermillion) transition-colors group"
          >
            <span className="flex items-center gap-2">
              <FaLinkedin className="w-4 h-4" /> LinkedIn
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
          </a>

          <a
            href="mailto:janalbertquidet@gmail.com"
            className="flex items-center justify-between p-3 border border-(--border-grid) hover:border-(--accent-vermillion) hover:text-(--accent-vermillion) transition-colors group">
            <span className="flex items-center gap-2">
              <Mail className="w-4 h-4" /> Email
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            className="flex items-center justify-between p-3 border border-(--border-grid) hover:border-(--accent-vermillion) hover:text-(--accent-vermillion) transition-colors group"
          >
            <span className="flex items-center gap-2">
              <FileText className="w-4 h-4" /> Resume PDF
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
          </a>
        </div>
      </div>
    </GridSection>
  );
}
