import React from 'react'
import QuestionsPage from '../../features/exam/components/ExamQuestions'
export const instant = false;

type Props = {
  params: Promise<{ id: string }>;
};

export default async function page({ params }: Props) {
      const {id} = await params
    console.log(id);


  return (
    <QuestionsPage id={id}/>
  )
}
