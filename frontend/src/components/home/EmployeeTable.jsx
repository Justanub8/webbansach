import { Link } from 'react-router-dom';
import { AiOutlineEdit } from 'react-icons/ai';
import { BsInfoCircle } from 'react-icons/bs';
import { MdOutlineDelete } from 'react-icons/md';

const EmployeeTable = ({ employees }) => {
  return (
    <table className='w-full border-separate border-spacing-2'>
      <thead>
        <tr>
          <th className='border border-slate-600 rounded-md'>No</th>
          <th className='border border-slate-600 rounded-md'>Full Name</th>
          <th className='border border-slate-600 rounded-md max-md:hidden'>Age</th>
          <th className='border border-slate-600 rounded-md max-md:hidden'>Position</th>
          <th className='border border-slate-600 rounded-md max-md:hidden'>Email</th>
          <th className='border border-slate-600 rounded-md max-md:hidden'>Phone</th>
          <th className='border border-slate-600 rounded-md'>Operations</th>
        </tr>
      </thead>
      <tbody>
        {employees.map((employee, index) => (
          <tr key={employee._id} className='h-8'>
            <td className='border border-slate-700 rounded-md text-center'>
              {index + 1}
            </td>
            <td className='border border-slate-700 rounded-md text-center'>
              {employee.fullName}
            </td>
            <td className='border border-slate-700 rounded-md text-center max-md:hidden'>
              {employee.age}
            </td>
            <td className='border border-slate-700 rounded-md text-center max-md:hidden'>
              {employee.position}
            </td>
            <td className='border border-slate-700 rounded-md text-center max-md:hidden'>
              {employee.email}
            </td>
            <td className='border border-slate-700 rounded-md text-center max-md:hidden'>
              {employee.phoneNumber}
            </td>
            <td className='border border-slate-700 rounded-md text-center'>
              <div className='flex justify-center gap-x-4'>
                <Link to={`/admin/employees/details/${employee._id}`}>
                  <BsInfoCircle className='text-2xl text-green-800' />
                </Link>
                <Link to={`/admin/employees/edit/${employee._id}`}>
                  <AiOutlineEdit className='text-2xl text-yellow-600' />
                </Link>
                <Link to={`/admin/employees/delete/${employee._id}`}>
                  <MdOutlineDelete className='text-2xl text-red-600' />
                </Link>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default EmployeeTable;
