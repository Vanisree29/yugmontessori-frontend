// import React from "react";

// import { Users, Phone } from "lucide-react";
// import { useStudents } from "../../hooks/use.admin.js";

// export default function ParentsDirectory() {
//   const { data, isLoading, error } = useStudents();
//   const students = data?.data;
//   if (isLoading) {
//     return (
//       <div className="text-center py-4 text-sm text-gray-600">Loading...</div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="text-center py-4 text-sm text-red-600">
//         Error: {error.message}
//       </div>
//     );
//   }

//   return (
//     <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
//       <div className="overflow-x-auto">
//         <table className="w-full">
//           <thead>
//             <tr className="bg-gray-100 border-b border-gray-300">
//               <th
//                 className="px-4 py-2.5 text-left text-xs font-semibold text-gray-700 border-r border-gray-300"
//                 rowSpan="2"
//               >
//                 Student Info
//               </th>
//               <th
//                 className="px-4 py-2.5 text-center text-xs font-semibold text-gray-700 border-r border-gray-300"
//                 colSpan="4"
//               >
//                 Father's Details
//               </th>
//               <th
//                 className="px-4 py-2.5 text-center text-xs font-semibold text-gray-700"
//                 colSpan="4"
//               >
//                 Mother's Details
//               </th>
//             </tr>
//             <tr className="bg-gray-50 border-b border-gray-300">
//               <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 border-r border-gray-200">
//                 Photo
//               </th>
//               <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 border-r border-gray-200">
//                 Name
//               </th>
//               <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 border-r border-gray-200">
//                 Phone
//               </th>
//               <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 border-r border-gray-300">
//                 Occupation
//               </th>
//               <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 border-r border-gray-200">
//                 Photo
//               </th>
//               <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 border-r border-gray-200">
//                 Name
//               </th>
//               <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 border-r border-gray-200">
//                 Phone
//               </th>
//               <th className="px-3 py-2 text-left text-xs font-medium text-gray-600">
//                 Occupation
//               </th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-gray-200">
//             {students?.map((student, index) => (
//               <tr
//                 key={student.id}
//                 className={`hover:bg-gray-50 transition-colors ${
//                   index % 2 === 0 ? "bg-white" : "bg-gray-50"
//                 }`}
//               >
//                 <td className="pl-4 py-3 border-r border-gray-200">
//                   <div className="flex items-center gap-2.5">
//                     <div className="w-9 h-9 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center shrink-0">
//                       {student.image ? (
//                         <img
//                           src={student.image}
//                           alt={student.name}
//                           className="w-full h-full object-cover"
//                         />
//                       ) : (
//                         <Users className="w-4 h-4 text-gray-400" />
//                       )}
//                     </div>
//                     <div className="min-w-0">
//                       <div className="text-xs font-medium text-gray-900 truncate">
//                         {student.name}
//                       </div>
//                       <div className="text-xs text-gray-500">
//                         ADM NO.: {student.admissionNumber}
//                       </div>
//                     </div>
//                   </div>
//                 </td>

//                 {/* Father columns */}
//                 <td className="px-3 py-3 border-r border-gray-200">
//                   <div className="w-9 h-9 rounded-full overflow-hidden bg-purple-50 flex items-center justify-center">
//                     {student.fatherImage ? (
//                       <img
//                         src={student.fatherImage}
//                         alt={student.fatherName}
//                         className="w-full h-full object-cover"
//                       />
//                     ) : (
//                       <Users className="w-4 h-4 text-gray-400" />
//                     )}
//                   </div>
//                 </td>
//                 <td className="px-3 py-3 text-xs text-gray-900 border-r border-gray-200">
//                   {student.fatherName}
//                 </td>
//                 <td className="px-3 py-3 border-r border-gray-200">
//                   <a
//                     href={`tel:${student.fatherPhone}`}
//                     className="flex items-center gap-1.5 text-xs text-purple-600 hover:text-purple-700 hover:underline"
//                   >
//                     <Phone className="w-3 h-3" />
//                     {student.fatherPhone}
//                   </a>
//                 </td>
//                 <td className="px-3 py-3 text-xs text-gray-400 border-r border-gray-300">
//                   -
//                 </td>

//                 {/* Mother columns */}
//                 <td className="px-3 py-3 border-r border-gray-200">
//                   <div className="w-9 h-9 rounded-full overflow-hidden bg-pink-50 flex items-center justify-center">
//                     {student.motherImage ? (
//                       <img
//                         src={student.motherImage}
//                         alt={student.motherName}
//                         className="w-full h-full object-cover"
//                       />
//                     ) : (
//                       <Users className="w-4 h-4 text-gray-400" />
//                     )}
//                   </div>
//                 </td>
//                 <td className="px-3 py-3 text-xs text-gray-900 border-r border-gray-200">
//                   {student.motherName}
//                 </td>
//                 <td className="px-3 py-3 border-r border-gray-200">
//                   <a
//                     href={`tel:${student.motherPhone}`}
//                     className="flex items-center gap-1.5 text-xs text-purple-600 hover:text-purple-700 hover:underline"
//                   >
//                     <Phone className="w-3 h-3" />
//                     {student.motherPhone}
//                   </a>
//                 </td>
//                 <td className="px-3 py-3 text-xs text-gray-400">-</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         {students?.length === 0 && (
//           <div className="text-center py-8 text-gray-500">
//             <Users className="w-10 h-10 mx-auto mb-2 text-gray-300" />
//             <p className="text-xs">No parent data available</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }


import React from "react";
import { Users, Phone } from "lucide-react";
import { useStudents } from "../../hooks/use.admin.js";

export default function ParentsDirectory() {
  const { data, isLoading, error } = useStudents();
  const students = data?.data;

  if (isLoading) {
    return (
      <div className="text-center py-4 text-sm text-gray-600">Loading...</div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-4 text-sm text-red-600">
        Error: {error.message}
      </div>
    );
  }

  return (
    <>
      {/* ================= DESKTOP TABLE ================= */}
      <div className="hidden sm:block bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100 border-b border-gray-300">
                <th
                  className="px-4 py-2.5 text-left text-xs font-semibold text-gray-700 border-r border-gray-300"
                  rowSpan="2"
                >
                  Student Info
                </th>
                <th
                  className="px-4 py-2.5 text-center text-xs font-semibold text-gray-700 border-r border-gray-300"
                  colSpan="4"
                >
                  Father's Details
                </th>
                <th
                  className="px-4 py-2.5 text-center text-xs font-semibold text-gray-700"
                  colSpan="4"
                >
                  Mother's Details
                </th>
              </tr>
              <tr className="bg-gray-50 border-b border-gray-300">
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 border-r border-gray-200">
                  Photo
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 border-r border-gray-200">
                  Name
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 border-r border-gray-200">
                  Phone
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 border-r border-gray-300">
                  Occupation
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 border-r border-gray-200">
                  Photo
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 border-r border-gray-200">
                  Name
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 border-r border-gray-200">
                  Phone
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-600">
                  Occupation
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
              {students?.map((student, index) => (
                <tr
                  key={student.id}
                  className={`hover:bg-gray-50 transition-colors ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  }`}
                >
                  <td className="pl-4 py-3 border-r border-gray-200">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center shrink-0">
                        {student.image ? (
                          <img
                            src={student.image}
                            alt={student.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Users className="w-4 h-4 text-gray-400" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-gray-900 truncate">
                          {student.name}
                        </div>
                        <div className="text-xs text-gray-500">
                          ADM NO.: {student.admissionNumber}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Father */}
                  <td className="px-3 py-3 border-r border-gray-200">
                    <div className="w-9 h-9 rounded-full overflow-hidden bg-purple-50 flex items-center justify-center">
                      {student.fatherImage ? (
                        <img
                          src={student.fatherImage}
                          alt={student.fatherName}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Users className="w-4 h-4 text-gray-400" />
                      )}
                    </div>
                  </td>
                  <td className="px-3 py-3 text-xs text-gray-900 border-r border-gray-200">
                    {student.fatherName}
                  </td>
                  <td className="px-3 py-3 border-r border-gray-200">
                    <a
                      href={`tel:${student.fatherPhone}`}
                      className="flex items-center gap-1.5 text-xs text-purple-600 hover:underline"
                    >
                      <Phone className="w-3 h-3" />
                      {student.fatherPhone}
                    </a>
                  </td>
                  <td className="px-3 py-3 text-xs text-gray-400 border-r border-gray-300">
                    -
                  </td>

                  {/* Mother */}
                  <td className="px-3 py-3 border-r border-gray-200">
                    <div className="w-9 h-9 rounded-full overflow-hidden bg-pink-50 flex items-center justify-center">
                      {student.motherImage ? (
                        <img
                          src={student.motherImage}
                          alt={student.motherName}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Users className="w-4 h-4 text-gray-400" />
                      )}
                    </div>
                  </td>
                  <td className="px-3 py-3 text-xs text-gray-900 border-r border-gray-200">
                    {student.motherName}
                  </td>
                  <td className="px-3 py-3 border-r border-gray-200">
                    <a
                      href={`tel:${student.motherPhone}`}
                      className="flex items-center gap-1.5 text-xs text-purple-600 hover:underline"
                    >
                      <Phone className="w-3 h-3" />
                      {student.motherPhone}
                    </a>
                  </td>
                  <td className="px-3 py-3 text-xs text-gray-400">-</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ================= MOBILE CARDS ================= */}
      {/* ================= MOBILE CARDS ================= */}
      <div className="sm:hidden space-y-3 px-2">
        {students?.map((student) => (
          <div
            key={student.id}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-3"
          >
            {/* STUDENT INFO (NOT CLICKABLE) */}
            <div className="flex items-center gap-3 pb-2 border-b border-gray-100">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center shrink-0">
                {student.image ? (
                  <img
                    src={student.image}
                    alt={student.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Users className="w-4 h-4 text-gray-400" />
                )}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">
                  {student.name}
                </p>
                <p className="text-xs text-gray-500">
                  ADM NO.: {student.admissionNumber}
                </p>
              </div>
            </div>

            {/* FATHER */}
            <div className="pt-2">
              <p className="text-[11px] uppercase tracking-wide text-gray-400 mb-1">
                Father
              </p>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full overflow-hidden bg-purple-50 flex items-center justify-center shrink-0">
                  {student.fatherImage ? (
                    <img
                      src={student.fatherImage}
                      alt={student.fatherName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Users className="w-3.5 h-3.5 text-gray-400" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-gray-900 truncate">
                    {student.fatherName || "-"}
                  </p>
                  <a
                    href={`tel:${student.fatherPhone}`}
                    className="inline-flex items-center gap-1 text-[11px] text-purple-600"
                  >
                    <Phone className="w-3 h-3" />
                    {student.fatherPhone || "-"}
                  </a>
                  <p className="text-[11px] text-gray-400 mt-0.5">
                    Occupation: -
                  </p>
                </div>
              </div>
            </div>

            {/* MOTHER */}
            <div className="pt-2 mt-2 border-t border-gray-100">
              <p className="text-[11px] uppercase tracking-wide text-gray-400 mb-1">
                Mother
              </p>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full overflow-hidden bg-pink-50 flex items-center justify-center shrink-0">
                  {student.motherImage ? (
                    <img
                      src={student.motherImage}
                      alt={student.motherName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Users className="w-3.5 h-3.5 text-gray-400" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-gray-900 truncate">
                    {student.motherName || "-"}
                  </p>
                  <a
                    href={`tel:${student.motherPhone}`}
                    className="inline-flex items-center gap-1 text-[11px] text-purple-600"
                  >
                    <Phone className="w-3 h-3" />
                    {student.motherPhone || "-"}
                  </a>
                  <p className="text-[11px] text-gray-400 mt-0.5">
                    Occupation: -
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
