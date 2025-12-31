import API from '../api/api';
import { useNavigate } from 'react-router-dom';
import './style.css'

function Register() {
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    const data = {
      fullName: e.target.fullName.value,
      emailAddress: e.target.email.value,
      mobileNo: e.target.mobile.value,
      password: e.target.password.value
    };

    const res = await API.post('/user/register', data);
    alert(res.data.message);

    if (res.data.status) navigate('/');
  };

  return (
    <div className="page">
      <div className="container">
        <div className="auth-container">
          <form className="auth-form" onSubmit={handleRegister}>
            <h2 className="form-title">Register</h2>

            <div className="form-group">
              <label>Full Name</label>
              <input name="fullName" placeholder="Full Name" />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input name="email" placeholder="Email" />
            </div>

            <div className="form-group">
              <label>Mobile</label>
              <input name="mobile" placeholder="Mobile" />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input name="password" type="password" placeholder="Password" />
            </div>

            <button className="btn btn-primary" type="submit">Register</button>

            <p style={{ textAlign: 'center', marginTop: '1rem' }}>
              already have an account?{' '}
              <span onClick={() => navigate('/login')}>
                Login here
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;
