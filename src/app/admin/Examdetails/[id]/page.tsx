import ViewExam from '@/app/features/diploma/components/admin/exam/ViewExam/components/ViewExam';
import React from 'react'
type Props = {
  params: Promise<{ id: string }>;
};

export default async function page({params}:Props) {
  const {id} = await params
  console.log("idparams", id);
  
  return (
    <ViewExam id={id}/>
  )
}
