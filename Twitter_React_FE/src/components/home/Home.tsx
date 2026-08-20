import { useNavigate } from "react-router";
import { useAppSelector } from "../../store";

const Home = () => {
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
   const navigate = useNavigate();
  if (!isAuthenticated) {
    navigate('/login');
  }
  return (
      <div>Welcome Home, {user?.name || user?.username}</div>
  )
}

export default Home