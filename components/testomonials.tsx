"use client";

import useEmblaCarousel from "embla-carousel-react";
import {
  ChevronLeft,
  ChevronRight,
  Syringe,
  CarTaxiFront,
  Hotel,
  Scissors,
  Clock,
} from "lucide-react";
import { WhatsappLogoIcon } from "@phosphor-icons/react";
import tutor1 from "@/public/tutor1.png"
import tutor2 from "@/public/tutor1.png"
import Image from "next/image";

const testimonials = [
  {
    content:
      "Desde que comecei a levar a Luna para banho e tosa aqui, ela nunca esteve tão feliz! O atendimento é impecável, os profissionais são super cuidadosos e sempre deixam minha peluda linda e cheirosa. Recomendo de olhos fechados!",
    author: "Mariana Souza",
    role: "Tutora da Luna (Golden Retriever)",
    image: tutor2,
  },
  {
    content:
      "O serviço de hotel para pets foi uma experiência incrível! Precisei viajar e fiquei tranquilo sabendo que o Thor estava sendo bem cuidado. Recebi fotos e atualizações diárias, e ele voltou para casa super feliz! Sem dúvida, o melhor petshop da região.",
    author: "Rafael",
    role: "Tutor do Thor (Bulldog Francês)",
    image: tutor1,
  },
  {
    content: "Meus gatos nunca gostaram de sair de casa, mas o atendimento nesse petshop fez toda a diferença. A equipe é muito paciente e cuidadosa, e o serviço de banho especializado para felinos foi maravilhoso! Agora sei onde confiar o cuidado deles.",
    author: "Camila fernandes",
    role: "Tutora da Mel e do Max",
    image: tutor2,
  },
]

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
  });

  function scrollPrev() {
    emblaApi?.scrollPrev();
  }

  function scrollNext() {
    emblaApi?.scrollNext();
  }

  return (
    <section className="bg-[#ffd449] py-16">
      <div className="container mx-auto px-4" data-aos="fade-right">
        <h2 className="text-4xl text-bold text-center mb-12">Depoimento dos nossos clientes</h2>

        <div className="relative max-w-3xl mx-auto">
          <div ref={emblaRef} className="overflow-hidden">
            <div className="flex">
              {testimonials.map((item, index) => {
                return (
                  <div
                    key={index}
                    className="flex-[0_0_100%] min-w-0 px-3"
                  >
                    <article className="bg-[#1e293b] text-white  rounded-2xl p-6 sapce-y-4 h-full  felx flex-col">
                      <div className="flex flex-col items-center text-center justify-center space-y-4">
                        <figure className="w-24 h-24">
                            <Image 
                            src={item.image}
                            alt={item.author}
                            className="object-cover rounded-full"
                            />
                        </figure>
                        <p className="text-gray-200">{item.content}</p>

                        <div>
                            <p className="font-bold">{item.author}</p>
                            <p className="text-sm text-gray-400">{item.role}</p>
                        </div>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            className="bg-white shadow-lg flex justify-center items-center rounded-full w-10 h-10 absolute left-3 -translate-y-1/2 -translate-x-1/2 top-1/2 z-10"
            onClick={scrollPrev}
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>

          <button
            className="bg-white shadow-lg flex justify-center items-center rounded-full w-10 h-10 absolute -right-6 -translate-y-1/2 -translate-x-1/2 top-1/2 z-100"
            onClick={scrollNext}
          >
            <ChevronRight className="w-6 h-6 text-gray-600" />
          </button>
        </div>
      </div>
    </section>
  );
}
