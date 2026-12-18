"use client";

import { useEffect, useState } from "react";

import Image from "next/image";
import Link from "next/link";

import { Helmet } from "react-helmet";

import { motion } from "framer-motion";

import profilePic from "@/public/assets/images/about/profile_pic.png";

import Icon from "../components/Icon";
import Skills from "../components/Skills";

import styles from "@/public/styles/About.module.scss";

const AboutPage = () => {
  const [scrollY, setScrollY] = useState(0);
  const [count, setContactLoads] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const height = window.innerHeight;
      const y = window.scrollY - height;
      setScrollY(y);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const combinedTop = `calc(20% + ${0.3 * scrollY}px)`;

  const styleBg: React.CSSProperties = {
    top: combinedTop,
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const values = [
      "and I'm a Product Engineer",
      "and I build AI assistants",
      "and I build web and mobile products",
      "and I work across design and engineering",
    ];
    let index = 0;

    const change = () => {
      const element = document.getElementById("word");
      if (element) {
        element.innerHTML = values[index];
      }
      index = (index + 1) % values.length;
    };

    change();
    const interval = setInterval(change, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const stored = sessionStorage.getItem("aboutLoads");
    const count = stored === null ? 1 : Number(stored) + 1;
    sessionStorage.setItem("aboutLoads", String(count));

    setContactLoads(count);
  }, []);

  return (
    <motion.div
      className="container text-center  bg-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <Helmet title="about | marc lópez portfolio" />
      <div className={styles.main}>
        <div
          className={`${styles.content} ${
            count === 1 ? styles.animate_page : ""
          }`}
        >
          <div className={styles.first_content_parent}>
            <section className={styles.first_content}>
              <div className={styles.text_parent}>
                <h1 className={styles.title}>
                  IT'S ME,<br></br>
                  <b>marc lópez</b>
                </h1>
                <div className={styles.tag_container}>
                  <span className={styles.tag_sizer} aria-hidden="true">
                    and I work across design and engineering
                  </span>
                  <p className={styles.tag} id="word">
                    and I&apos;m a Product Engineer
                  </p>
                </div>
              </div>
              <Image
                src={profilePic}
                width={300}
                height={300}
                className={styles.image}
                alt="Marc López profile picture"
              />
            </section>
          </div>
          <section
            className={styles.second_content}
            style={{
              backgroundImage: 'url("/assets/images/about/profile_bg.jpg")',
            }}
          >
            <p style={styleBg}>
              I build SaaS products, AI assistants and mobile apps, from the
              interface to the backend and the infrastructure they run on.
              <br></br>
              <br></br>
              Based in Barcelona, working in Spanish, Catalan and English.
            </p>
          </section>
          <section className={styles.third_section}>
            <div className={styles.about}>
              <h2>who am I?</h2>
              <p>
                a multimedia graduate from CITM (UPC) with a postgraduate in
                full-stack web technologies from UPC School. I currently work
                as a Product Engineer at Polaris Technologies, where I am one
                of the developers building NEXEN, an AI-powered customer
                communications platform.
                <br></br>
                <br></br>
                <b id={styles.time}>applied AI</b> is a large part of my work.
                I build AI assistants for customer service in chat and by
                voice, a citizen assistant for the public sector with
                retrieval-augmented generation and live-data tools, and the
                assistant features inside NEXEN, with MCP tools, human
                handoff and multilingual support. Outside work I research
                RAG, embeddings and document search, including Catalan
                embeddings.
                <br></br>
                <br></br>
                <b id={styles.time}>product engineering</b> means I work
                across the whole product: web, mobile and desktop clients,
                telephony and WebRTC, conversation flows, analytics and
                internationalisation, with TypeScript, React, React Native,
                Node.js and NestJS.
                <br></br>
                <br></br>
                <b id={styles.time}>backend and data</b> covers the systems
                underneath: PostgreSQL with pgvector for semantic search,
                Redis, multi-tenant data models, role-based access, payments
                and integrations with third-party services.
                <br></br>
                <br></br>
                <b id={styles.time}>cloud and delivery</b> is Docker, Google
                Cloud and CI/CD pipelines, with the environments, secrets and
                release process each product needs.
                <br></br>
                <br></br>
                <b id={styles.time}>design and multimedia</b> is where I
                started. Before Polaris I worked in web design and
                development and in HMI UX/UI testing for automotive. My
                interactive exhibition neuragest, built with p5.js and AI,
                won an award at the Setmana del Talent and was presented at
                Integrated Systems Europe. I also maintain notiflow, an
                open-source React notification library published on npm.
              </p>
            </div>
            <div className={styles.skills_parent}>
              <h2>skills</h2>
              <div className={styles.skills}>
                <Skills title={"TypeScript, React & Next.js"} num="95%" />
                <Skills title={"React Native"} num="90%" />
                <Skills title={"Node.js & NestJS"} num="90%" />
                <Skills title={"LLM, RAG & AI Agents"} num="90%" />
                <Skills title={"PostgreSQL & pgvector"} num="85%" />
                <Skills title={"Docker, GCP & CI/CD"} num="85%" />
                <Skills title={"Product & UX/UI Design"} num="80%" />
                <Skills title={"Telephony & WebRTC"} num="75%" />
              </div>
            </div>
            <div className={styles.tools}>
              <h2>tools</h2>
              <div className={styles.tools_child}>
                <h3 className={styles.h3}>languages</h3>
                <div className={styles.tools_icon}>
                  <Icon url={"typescript.png"} name="typescript" />
                  <Icon url={"javascript.png"} name="javascript" />
                  <Icon url={"python.png"} name="python" />
                </div>
              </div>
              <div className={styles.tools_child}>
                <h3 className={styles.h3}>frontend</h3>
                <div className={styles.tools_icon}>
                  <Icon url={"react.png"} name="react" />
                  <Icon url={"nextjs.png"} name="next.js" />
                  <Icon url={"react.png"} name="react native" />
                  <Icon url={"sass.png"} name="sass" />
                </div>
              </div>
              <div className={styles.tools_child}>
                <h3 className={styles.h3}>backend</h3>
                <div className={styles.tools_icon}>
                  <Icon url={"nodejs.png"} name="node.js" />
                  <Icon url={"postgresql.png"} name="postgresql" />
                  <Icon url={"mongodb.png"} name="mongodb" />
                  <Icon url={"elasticsearch.png"} name="elasticsearch" />
                </div>
              </div>
              <div className={styles.tools_child}>
                <h3 className={styles.h3}>cloud & devops</h3>
                <div className={styles.tools_icon}>
                  <Icon url={"gcp.png"} name="gcp" />
                  <Icon url={"docker.png"} name="docker" />
                  <Icon url={"github.png"} name="github" />
                  <Icon url={"gitlab.png"} name="gitlab" />
                </div>
              </div>
              <div className={styles.tools_child}>
                <h3 className={styles.h3}>AI</h3>
                <div className={styles.tools_icon}>
                  <Icon url={"anthropic.png"} name="anthropic" />
                  <Icon url={"openai.png"} name="openai" />
                </div>
              </div>
              <div className={styles.tools_child}>
                <h3 className={styles.h3}>tools</h3>
                <div className={styles.tools_icon}>
                  <Icon url={"figma.png"} name="figma" />
                  <Icon url={"git.png"} name="git" />
                  <Icon url={"linear.png"} name="linear" />
                  <Icon url={"openapi.png"} name="openapi" />
                </div>
              </div>
            </div>
            <div className={styles.contact}>
              <p>
                do you want to know more about me?<br></br>then, let's get in
                touch
              </p>
              <Link href="/contact" className={styles.link}>
                CONTACT ME
              </Link>
            </div>
          </section>
        </div>
      </div>
    </motion.div>
  );
};

export default AboutPage;
