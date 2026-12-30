"use client"

import { Printer } from "lucide-react"
import styles from "./courses.module.css"

export function PrintCourse() {
  return <button type="button" className={styles.textLink} onClick={() => window.print()}>
    <Printer size={17} aria-hidden="true" /> Print course outline
  </button>
}
