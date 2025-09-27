import { Link } from 'react-router-dom';
import { PiBookOpenTextLight } from 'react-icons/pi';
import { BiUserCircle } from 'react-icons/bi';
import { AiOutlineEdit } from 'react-icons/ai';
import { BsInfoCircle } from 'react-icons/bs';
import { MdOutlineDelete } from 'react-icons/md';
import AccountSingleCard from './AccountSingleCard';

const AccountsCard = ({ accounts }) => {
  return (
    <div className='grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
      {accounts.map((item) => (
        <AccountSingleCard key={item._id} account={item} />
      ))}
    </div>
  );
};

export default AccountsCard;
