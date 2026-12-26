import ViewDiploma from '@/app/features/diploma/components/admin/ViewDiploma/components/ViewDiploma'

type Params = {
  params: Promise<{ id: string }>;
};

export default async function DiplomaDetailsAdmin({ params }: Params) {
  const { id } = await params;
  return <ViewDiploma id={id} />;
}