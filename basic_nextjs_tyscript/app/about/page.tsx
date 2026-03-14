import type { Metadata } from "next";
import About from "./About"


export const metadata: Metadata = {
  title: "About",
  description: "About",
};
type Props = {}
function AboutPage({}: Props) {
  return (
    <div>
      <About/>
    </div>
  )
}
export default AboutPage