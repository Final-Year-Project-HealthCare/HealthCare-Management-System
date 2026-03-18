import React from 'react'

interface TableProps{
    columns: {header: string; key:string; className?:string}[];
    renderRow: (item: any)=>React.ReactNode;
    data:any[];
}

export const Table = ({ columns, renderRow, data}:TableProps) => {
  return (
    <table className='w-full mt-4'>
        <thead>
            <tr className='text-left text-gray-500 text-sm lg:uppercase'>
                {columns.map(({header,key,className})=>(
                    <th key={key} className={className}>
                        {header}
                    </th>
                ))}
            </tr>
        </thead>
        <tbody>
  {data?.length < 1 && (
    <tr>
      <td colSpan={columns.length} className="text-center py-6 text-gray-400">
        No data found
      </td>
    </tr>
  )}

  {data?.length > 0 &&
    data?.map((item, id) => renderRow({ ...item, index: id }))}
</tbody>
    </table>
  );
}

export default Table;