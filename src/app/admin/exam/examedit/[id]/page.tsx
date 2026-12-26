import ExamActions from '@/app/features/diploma/components/admin/exam/ExamActions/EditExam/Component/ViewPage'
import React from 'react'
type Prop = {
  params: Promise<{
    id: string;
  }>;
};
export default async function page({params}:Prop) {
  const {id} = await params
  console.log("idparmas" , id);
  
  return (
    <ExamActions mode="edit" id={id}/>
  )
}
