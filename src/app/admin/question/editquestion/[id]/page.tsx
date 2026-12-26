import QuestionDetails from '@/app/features/diploma/components/admin/Questions/QuestionEdit/Component/QuestionDetails'
import React from 'react'
type Props = {
  params: Promise<{ id: string }>;
};
export default async function page({params}:Props) {
    const {id} = await params

  return (
   <QuestionDetails id={id}/>
  )
}
