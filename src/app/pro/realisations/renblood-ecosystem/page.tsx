import type { Metadata } from "next";
import RenbloodProject from "@/components/RenbloodProject";
export const metadata: Metadata = { title: "Renblood — Architecture & développement | Alban Moragny", description: "Étude complète de Renblood : Minecraft, React, Django, mods Java, données, administration et historique depuis 2021." };
export default function RenbloodEcosystemPage() { return <RenbloodProject />; }
