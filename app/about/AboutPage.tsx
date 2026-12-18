"use client";

import { useEffect } from "react";
import { Helmet } from "react-helmet";
import Link from "next/link";
import { motion } from "framer-motion";

import styles from "@/public/styles/Minimal.module.scss";

const facts: Array<[string, string]> = [
  ["base", "barcelona"],
  ["languages", "es / ca / en"],
  ["stack", "ts · react · node · nestjs"],
  ["focus", "ai assistants · saas · mobile"],
  ["education", "citm · upc"],
];

const skills = [
  "typescript, react & next.js",
  "react native",
  "node.js & nestjs",
  "llm, rag & ai agents",
  "postgresql & pgvector",
  "docker, gcp & ci/cd",
  "product & ux/ui design",
  "telephony & webrtc",
];

const AboutPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <Helmet title="about | marc lópez portfolio" />
      <main className={styles.page}>
        <div className={styles.split}>
          <header>
            <p className={styles.kicker}>{"// whoami"}</p>
            <h1 className={styles.title}>marc lópez</h1>
            <p className={styles.lede}>
              Product engineer in Barcelona.
              <br />
              Multimedia background, full-stack present.
            </p>
            <span className={styles.block_cursor} aria-hidden="true" />
          </header>
          <div className={styles.meta} style={{ marginTop: 0 }}>
            {facts.map(([label, value]) => (
              <div key={label} className={styles.meta_row}>
                <span className={styles.meta_label}>{label}</span>
                <p className={styles.meta_value}>{value}</p>
              </div>
            ))}
          </div>
        </div>

        <section className={styles.section}>
          <h2 className={styles.section_title}>{"// background"}</h2>
          <p className={styles.paragraph}>
            A multimedia graduate from CITM (UPC) with a postgraduate in
            full-stack web technologies from UPC School. I currently work as a
            Product Engineer at Polaris Technologies, where I am one of the
            developers building NEXEN, an AI-powered customer communications
            platform.
          </p>
          <p className={styles.paragraph}>
            <b>applied AI</b> is a large part of my work. I build AI
            assistants for customer service in chat and by voice, a citizen
            assistant for the public sector with retrieval-augmented
            generation and live-data tools, and the assistant features inside
            NEXEN, with MCP tools, human handoff and multilingual support.
            Outside work I research RAG, embeddings and document search,
            including Catalan embeddings.
          </p>
          <p className={styles.paragraph}>
            <b>product engineering</b> means I work across the whole product:
            web, mobile and desktop clients, telephony and WebRTC,
            conversation flows, analytics and internationalisation, with
            TypeScript, React, React Native, Node.js and NestJS.
          </p>
          <p className={styles.paragraph}>
            <b>backend and data</b> covers the systems underneath:
            PostgreSQL with pgvector for semantic search, Redis, multi-tenant
            data models, role-based access, payments and integrations with
            third-party services.
          </p>
          <p className={styles.paragraph}>
            <b>cloud and delivery</b> is Docker, Google Cloud and CI/CD
            pipelines, with the environments, secrets and release process
            each product needs.
          </p>
          <p className={styles.paragraph}>
            <b>design and multimedia</b> is where I started. Before Polaris I
            worked in web design and development and in HMI UX/UI testing for
            automotive. My interactive exhibition neuragest, built with
            p5.js and AI, won an award at the Setmana del Talent and was
            presented at Integrated Systems Europe. I also maintain notiflow,
            an open-source React notification library published on npm.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.section_title}>{"// skills"}</h2>
          <div className={styles.tags}>
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>

        <nav className={styles.links_row} aria-label="Profiles">
          <a
            href="https://www.linkedin.com/in/marclopezsoler/"
            target="_blank"
            rel="noreferrer"
          >
            {"linkedin ->"}
          </a>
          <a
            href="https://github.com/marclopezsoler"
            target="_blank"
            rel="noreferrer"
          >
            {"github ->"}
          </a>
          <a href="/assets/CV_MarcLopez.pdf" target="_blank">
            {"cv ->"}
          </a>
          <Link href="/contact">{"contact ->"}</Link>
        </nav>
      </main>
    </motion.div>
  );
};

export default AboutPage;
