import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers } from '../slices/userSlice';

export default function AdminDashboard() {
  const dispatch = useDispatch();
  const users = useSelector(state => state.users.list);
  const isAdmin = useSelector(state => state.auth.user?.isAdmin);

  useEffect(() => {
    if (isAdmin) {
      dispatch(fetchUsers());
    }
  }, [dispatch, isAdmin]);

  if (!isAdmin) return <p>Access Denied</p>;

  return (
    <div>
      <h2>All Users</h2>
      <ul>
        {users.map(u => (
          <li key={u._id}>{u.name} - {u.email}</li>
        ))}
      </ul>
    </div>
  );
}
