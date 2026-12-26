import DiplomaDetailsView from '@/app/features/diploma/getDiplomaDetails/components/DiplomaDetailsView'
import React from 'react'
export const instant = false;
type Props = {
  params: Promise<{ id: string }>;
};

export default async function page({ params }: Props) {

    const {id} = await params
    console.log(id);
    
  return (
    <DiplomaDetailsView id={id}/>
  )
}
