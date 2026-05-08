import { createFileRoute } from "@tanstack/react-router";
import Landing from "@/components/Landing";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      { title: "NeonSites — Landing pages que vendem" },
      { name: "description", content: "Criação de landing pages modernas, responsivas e prontas para converter visitantes em clientes." },
      { property: "og:title", content: "NeonSites — Landing pages que vendem" },
      { property: "og:description", content: "Sites profissionais para produtos, eventos e negócios que querem vender mais." },
    ],
  }),
});
