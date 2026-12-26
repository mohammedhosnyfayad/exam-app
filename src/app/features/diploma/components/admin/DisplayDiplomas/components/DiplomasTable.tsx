"use client"

// React & Next.js
import React from 'react'
import { useState } from 'react';
import Link from "next/link";

// Hooks
import useDiplomas from '@/app/features/diploma/hooks/useDiplomas';
import { useDiplomaActionsDelete } from '../../DiplomaActions/DiplomaDelete/hooks/hooks';

// Icons
import { Pencil } from "lucide-react";


// Props coming from the parent
type DiplomasTableProps = {
  useDiplomasHook: ReturnType<typeof useDiplomas>;
};


export default function DiplomasTable({useDiplomasHook}:DiplomasTableProps) {

  // Which row menu is open
  const [openId, setOpenId] = useState<string | null>(null);

  // Delete mutation
  const {mutateAsync , isPending , variables } = useDiplomaActionsDelete()
  console.log(variables);


  return (
    <table className="w-full table-fixed text-left">

      {/* Table header */}
      <thead>
        <tr className="bg-blue-600 text-[10px] font-semibold text-white">
          <th className="w-[62px] px-3 py-2">Image</th>
          <th className="w-[108px] px-3 py-2">Title</th>
          <th className="px-3 py-2">Description</th>
          <th className="w-[60px] px-3 py-2 text-right">Sort ⇅</th>
        </tr>
      </thead>


      {/* Table rows */}
      <tbody className="divide-y divide-gray-100">
        {useDiplomasHook.data?.payload.data.map((Diploma)  => (

          <tr key={Diploma.id}>

            {/* Image */}
            <td className="px-3 py-2">
              <img src={Diploma.image} alt="" className="size-[38px] object-cover" />
            </td>

            {/* Title */}
            <td className="px-3 py-2 text-[10px]">{Diploma.title}</td>

            {/* Description */}
            <td className="px-3 py-2">
              <p className="line-clamp-3 pr-6 text-[9px] leading-[14px] text-gray-500">
                {Diploma.description}
              </p>
            </td>

            {/* Actions */}
            <td className="px-3 py-2 text-right">
              <div className="relative inline-block">

                {openId === Diploma.id && (
                  <>
                    {/* Click outside to close the menu */}
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setOpenId(null)}
                    />

                    {/* Dropdown menu */}
                    <div className="absolute bottom-full right-0 z-50 mb-1 w-[100px] border border-gray-200 bg-white py-1.5 text-left shadow-md">

                      {/* View */}
                      <button className="flex w-full items-center gap-2.5 px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">
                        <span className="text-emerald-500">👁</span>
                        <Link href={`/admin/diplomadetails/${Diploma.id}`}>
                          View
                        </Link>
                      </button>

                      {/* Edit */}
                      <button className="flex w-full items-center gap-2.5 px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">
                        <Pencil size={16} className="text-emerald-500" />
                        <Link href={`/admin/editediplomas/${Diploma.id}`}>
                          Edit
                        </Link>
                      </button>

                      {/* Delete (hidden for protected diplomas) */}
                      {!Diploma.immutable && <>
                        <button
                          disabled={isPending && variables === Diploma.id}
                          onClick={async () => {
                            await mutateAsync(Diploma.id);
                          }}
                          className="flex w-full items-center gap-2.5 px-3 py-2 text-xs text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                        >
                          <span className="text-red-500">🗑</span>
                          {isPending && variables === Diploma.id ? "Deleting..." : "Delete"}
                        </button>
                      </>}

                    </div>
                  </>
                )}


                {/* Open / close button */}
                <button
                  onClick={() => setOpenId(openId === Diploma.id ? null : Diploma.id)}
                  className="bg-gray-200 px-2 py-1 text-[10px] font-bold"
                >
                  ···
                </button>

              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}