import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import styles from "./page.module.css";
import Header from "@/app/components/header";
import Hero from "@/app/components/hero";
import Services from "@/app/components/services";
import Process from "@/app/components/process";
import Courses from "@/app/components/courses";
import Contact from "@/app/components/contact";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--f-display" });
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--f-body" });

export default function Page() {
  return (
    <div className={`${display.variable} ${body.variable} ${styles.page}`}>
      <Header />
      <Hero />
      <Services />
      <Process />
      <Courses />
      <Contact />
    </div>
  );
}
