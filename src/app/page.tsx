import { Contacto } from "@/componentes/Contacto";
import { PortadaHero } from "@/componentes/PortadaHero";
import { SeccionProyectos } from "@/componentes/SeccionProyectos";
import { SobreMi } from "@/componentes/SobreMi";
import { Tecnologias } from "@/componentes/Tecnologias";

export default function PaginaInicio() {
  return (
    <>
      <PortadaHero />
      <SeccionProyectos />
      <SobreMi />
      <Tecnologias />
      <Contacto />
    </>
  );
}
