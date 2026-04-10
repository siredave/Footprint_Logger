import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const { email, password } = formData;

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    try {
      await login({ email, password });
      navigate('/dashboard');
    } catch (err) {
      alert('Invalid Credentials');
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface text-on-surface selection:bg-primary-fixed selection:text-on-primary-fixed">
      <main className="flex-grow flex items-center justify-center p-6 sm:p-12 relative overflow-hidden">
        
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary-fixed/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-secondary-fixed/30 rounded-full blur-3xl"></div>
        </div>

        <div className="w-full max-w-lg z-10">
          <div className="flex flex-col items-center mb-10 text-center">
            <div className="w-16 h-16 bg-primary-container rounded-xl flex items-center justify-center mb-4 shadow-ambient">
              <span className="material-symbols-outlined text-on-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tighter text-primary font-headline">The Living Ledger</h1>
            <p className="text-on-surface-variant font-medium mt-2 font-body">Harmonizing Data with Nature</p>
          </div>

          <div className="bg-surface-container-lowest rounded-xl p-8 sm:p-12 shadow-ambient border border-outline-variant/10">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-on-surface font-headline">Welcome back</h2>
              <p className="text-on-surface-variant text-sm mt-1 font-body">Access your carbon dashboard and log new footprints.</p>
            </div>

            <form onSubmit={onSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant block ml-1 font-label" htmlFor="email">Email Address</label>
                <div className="relative">
                  <input 
                    className="w-full h-14 px-5 bg-surface-container-high rounded-full border-none focus:ring-2 focus:ring-primary/40 transition-all text-on-surface placeholder:text-outline font-body outline-none" 
                    id="email" 
                    name="email" 
                    placeholder="name@domain.com" 
                    required 
                    type="email"
                    value={email}
                    onChange={onChange}
                  />
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 text-outline">
                    <span className="material-symbols-outlined text-xl">mail</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant block font-label" htmlFor="password">Password</label>
                  <Link to="#" className="text-xs font-semibold text-primary hover:text-primary-container transition-colors">Forgot password?</Link>
                </div>
                <div className="relative">
                  <input 
                    className="w-full h-14 px-5 bg-surface-container-high rounded-full border-none focus:ring-2 focus:ring-primary/40 transition-all text-on-surface placeholder:text-outline font-body outline-none" 
                    id="password" 
                    name="password" 
                    placeholder="••••••••" 
                    required 
                    type="password"
                    value={password}
                    onChange={onChange}
                  />
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 text-outline">
                    <span className="material-symbols-outlined text-xl">lock</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 px-1">
                <input className="w-5 h-5 rounded border-none bg-outline-variant text-primary focus:ring-primary/40 focus:ring-offset-0" id="remember" name="remember" type="checkbox" />
                <label className="text-sm font-medium text-on-surface-variant cursor-pointer" htmlFor="remember">Stay logged in for 30 days</label>
              </div>

              <button className="w-full h-14 bg-primary text-on-primary rounded-full font-bold text-lg hover:scale-[1.02] active:scale-95 transition-all shadow-ambient flex items-center justify-center gap-2 mt-4 font-headline" type="submit">
                Log in
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </form>

            <div className="mt-10 pt-8 border-t border-outline-variant/10 text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-outline mb-6 font-label">Or continue with</p>
              <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center h-12 rounded-full bg-surface-container hover:bg-surface-container-high transition-colors text-on-surface-variant font-semibold text-sm gap-2">
                  <span className="material-symbols-outlined text-lg">globe</span> Google
                </button>
                <button className="flex items-center justify-center h-12 rounded-full bg-surface-container hover:bg-surface-container-high transition-colors text-on-surface-variant font-semibold text-sm gap-2">
                  <span className="material-symbols-outlined text-lg">brand_awareness</span> Apple
                </button>
              </div>
            </div>
          </div>

          <p className="text-center mt-10 text-on-surface-variant font-medium font-body">
            New to the ledger? 
            <Link to="/register" className="text-primary font-bold hover:underline underline-offset-4 ml-1">Create an account</Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default Login;
