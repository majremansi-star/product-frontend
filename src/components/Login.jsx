import API from '../api/api';
import { useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    const emailAddress = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const res = await API.post('/user/login', {
      emailAddress,
      password
    });

    alert(res.data.message);

    if (res.data.status) navigate('/dashboard');
  };

  return (
    <div id="loginPage" className="page">
      <div className="container">
        <div className="auth-container">
          <form className="auth-form" onSubmit={handleLogin}>
            <h2 className="form-title">Welcome Back</h2>

            <div className="form-group">
              <label>Email</label>
              <input type="email" id="loginEmail" required />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input type="password" id="loginPassword" required />
            </div>

            <button className="btn btn-primary" style={{ width: '100%' }}>
              Login
            </button>

            <p style={{ textAlign: 'center', marginTop: '1rem' }}>
              Don&apos;t have an account?{' '}
              <span onClick={() => navigate('/register')}>
                Register here
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
