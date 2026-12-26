import React from 'react'
import { Diploma } from '../types/diploma';
import { GraduationCap } from 'lucide-react';
import Link from "next/link";
type Props = {
  card: Diploma;
};

export default function DiplomaCard({card}:Props) {
console.log(card);

    
  return (
<Link href={`/getDiplomaDetails/${card.id}`} className="group relative block font-geist-mono h-[448px] w-full overflow-hidden">

  <div className="flex w-full items-center font-inter gap-4 bg-blue-600 p-4 text-white">
    <GraduationCap className="size-8" strokeWidth={1.5} />
    <h1 className="text-2xl font-semibold">Diplomas</h1>
  </div>

  <img
    src={card.image}
    alt={card.title}
    className="absolute inset-0 h-full w-full object-cover"
  />

  <div className="absolute inset-x-2.5 bottom-2.5 bg-blue-600/70 p-4 backdrop-blur-sm">
    <h3 className="text-xl font-semibold text-white">
      {card.title}
    </h3>

    <p className="mt-1 line-clamp-2 text-sm leading-snug text-white/90 group-hover:line-clamp-none">
      {card.description}
    </p>
  </div>

</Link>
  )
}
