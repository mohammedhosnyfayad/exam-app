import CreateQuestionPage from '@/app/features/diploma/components/admin/Questions/QuestionAdd/components/ViewPage'
import React from 'react'
type Props = {
  params: Promise<{
    id: string;
  }>;
};
export default async function page({params}:Props) {
    const {id} = await params
  return (
    <CreateQuestionPage mode="exam" id={id}/>
  )
}
