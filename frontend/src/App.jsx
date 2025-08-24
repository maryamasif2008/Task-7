import LoginPage from './components/LoginPage';
import AdminDashboard from './components/AdminDashboard';
import { useSelector } from 'react-redux';

function App() {
  const user = useSelector(state => state.auth.user);

  return (
    <div>
      {!user ? <LoginPage /> : <AdminDashboard />}
    </div>
  );
}

export default App;
