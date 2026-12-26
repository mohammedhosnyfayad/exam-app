import AddDiplomaPage from '@/app/features/diploma/components/admin/DiplomaForm'
import React from 'react'
type Props = {
  params: Promise<{ id: string }>;
};

export const instant = false;
export default async function Page({ params }: Props) {
  const { id } = await params;

const mode = id ? "edit" : "create";

  return <AddDiplomaPage id={id} mode={mode} />;
}