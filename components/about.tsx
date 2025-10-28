import about1 from "@/public/about-1.png";
import about2 from "@/public/about-2.png";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr";
import { Check, MapPin } from "lucide-react";
import Image from "next/image";

export function About() {
  return (
    <section className="bg-[#fdf6ec] py-16">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="relative w-full h-[400px] rounded-3xl overflow-hidden">
              <Image
                src={about1}
                alt=""
                fill
                priority
                className="object-cover hover:scale-110 duration-300"
              />
            </div>

            <div className="absolute w-40 h-40 right-4 -bottom-8 rounded-lg border-4 overflow-hidden border-white">
              <Image src={about2} alt="" />
            </div>
          </div>

          <div className="space-y-6 mt-10">
            <h2 className="text-4xl font-bold">SOBRE</h2>

            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias
              ex assumenda nulla praesentium eaque odio voluptatem a. Delectus
              blanditiis, atque quos totam quisquam, laborum nulla explicabo
              quaerat asperiores porro inventore!
            </p>

            <ul className="space-y-4">
              <li className="flex items-center gap-2">
                <Check className="text-red-500" />
                Aberto desde 2006.
              </li>
              <li className="flex items-center gap-2">
                <Check className="text-red-500" />
                Equipe com mais de 10 veterinários.
              </li>
              <li className="flex items-center gap-2">
                <Check className="text-red-500" />
                Qualidade é nossa prioridade.
              </li>
            </ul>

            <div className="flex gap-2">
              <a
                href=""
                className="flex items-center justify-center bg-[#e84c3d] w-fit gap-2 px-4 py-2 rounded-md text-white"
              >
                <WhatsappLogoIcon
                  weight="light"
                  className="w-5 h-5 text-white"
                />
                Contacto via whatsapp
              </a>
              <a
                href=""
                className="flex items-center justify-center w-fit gap-2 px-4 py-2 rounded-md text-black"
              >
                <MapPin className="w-5 h-5 text-black" />
                Contacto via whatsapp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
