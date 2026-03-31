import NavBar from "@/components/Bars/NavBar";
import { redirect } from "next/navigation";

export default function Home() {
  redirect("/food");
}
