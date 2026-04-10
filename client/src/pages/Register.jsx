import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const { name, email, password, confirmPassword } = formData;

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    try {
      await register({ name, email, password });
      navigate('/dashboard');
    } catch (err) {
      alert('Registration failed');
    }
  };

  return (
    <div className="bg-surface font-body text-on-surface min-h-screen flex flex-col">
      <main className="flex-grow flex items-center justify-center p-6 md:p-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 max-w-6xl w-full bg-surface-container-low rounded-xl overflow-hidden shadow-ambient">
          {/* Visual Column */}
          <div className="lg:col-span-5 hidden lg:block relative overflow-hidden">
            <div className="absolute inset-0 bg-litho-gradient opacity-90 z-10"></div>
            <img className="absolute inset-0 w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9Jy2__eNg3zbqaw1_neEeew2a2Ke0rzVfIVDU72nYnsS1iuS5BcPWZW5nsq3IROu-QgRuMHuafISOq83A1zcxTY58pEgVigCGKE5O8bj0jBT8Qq7hBtWEPy_PuaUddlZGTqUzEUh7SFxTl2XSjdNEQqctdTLALfeqaojMxUHJN1nz0c2e7592V-dQqkWH4QIA8GyI7wUWchzb2ICUPDaJMAUX7vv-FmprhLQqkrxGrjFAC8DHTQfDr8gN-o9Xc4oOAsahtXj_Tvw"/>
            <div className="relative z-20 h-full flex flex-col justify-between p-12 text-on-primary">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-4xl">eco</span>
                <span className="font-headline font-extrabold text-2xl tracking-tighter">The Living Ledger</span>
              </div>
              <div className="space-y-6">
                <h1 className="font-headline font-bold text-5xl leading-tight tracking-tight">Your impact, meticulously archived.</h1>
                <p className="text-on-primary/80 text-lg max-w-md leading-relaxed">
                  Join our community of conscious stewards. Start logging your footprint today to see the hidden patterns of your environmental legacy.
                </p>
              </div>
              <div className="pt-8 border-t border-on-primary/20">
                <span className="font-label text-xs uppercase tracking-widest text-on-primary/60 font-semibold">Sustainability Partner Since 2024</span>
              </div>
            </div>
          </div>
          
          {/* Form Column */}
          <div className="lg:col-span-7 bg-surface-container-lowest p-8 md:p-16 flex flex-col justify-center">
            <div className="max-w-md mx-auto w-full">
              <div className="mb-10 text-center lg:text-left">
                <h2 className="font-headline font-bold text-3xl mb-2 text-primary">Create Account</h2>
                <p className="text-on-surface-variant font-body">Step into the future of environmental tracking.</p>
              </div>
              
              <form className="space-y-5" onSubmit={onSubmit}>
                <div>
                  <label className="font-label text-[0.75rem] font-semibold uppercase tracking-wider text-on-surface-variant block mb-2 px-1">Full Name</label>
                  <input 
                    className="w-full px-6 py-4 rounded-default bg-surface-container-highest border-none focus:ring-2 focus:ring-primary/40 text-on-surface placeholder:text-outline/50 transition-all font-body outline-none" 
                    placeholder="John Doe" 
                    type="text"
                    name="name"
                    value={name}
                    onChange={onChange}
                    required
                  />
                </div>
                <div>
                  <label className="font-label text-[0.75rem] font-semibold uppercase tracking-wider text-on-surface-variant block mb-2 px-1">Email Address</label>
                  <input 
                    className="w-full px-6 py-4 rounded-default bg-surface-container-highest border-none focus:ring-2 focus:ring-primary/40 text-on-surface placeholder:text-outline/50 transition-all font-body outline-none" 
                    placeholder="john@example.com" 
                    type="email"
                    name="email"
                    value={email}
                    onChange={onChange}
                    required
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="relative">
                    <label className="font-label text-[0.75rem] font-semibold uppercase tracking-wider text-on-surface-variant block mb-2 px-1">Password</label>
                    <input 
                      className="w-full px-6 py-4 rounded-default bg-surface-container-highest border-none focus:ring-2 focus:ring-primary/40 text-on-surface placeholder:text-outline/50 transition-all font-body outline-none" 
                      placeholder="••••••••" 
                      type="password"
                      name="password"
                      value={password}
                      onChange={onChange}
                      required
                      minLength="6"
                    />
                  </div>
                  <div className="relative">
                    <label className="font-label text-[0.75rem] font-semibold uppercase tracking-wider text-on-surface-variant block mb-2 px-1">Confirm</label>
                    <input 
                      className="w-full px-6 py-4 rounded-default bg-surface-container-highest border-none focus:ring-2 focus:ring-primary/40 text-on-surface placeholder:text-outline/50 transition-all font-body outline-none" 
                      placeholder="••••••••" 
                      type="password"
                      name="confirmPassword"
                      value={confirmPassword}
                      onChange={onChange}
                      required
                      minLength="6"
                    />
                  </div>
                </div>
                <div className="pt-4">
                  <button className="w-full py-5 text-on-primary rounded-full font-headline font-bold text-lg hover:scale-[1.02] active:scale-95 transition-transform bg-litho-gradient shadow-ambient" type="submit">
                    Log My First Footprint
                  </button>
                </div>
              </form>
              
              <div className="relative my-10 text-center">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-outline-variant/30"></div>
                </div>
                <span className="relative px-4 bg-surface-container-lowest font-label text-xs uppercase tracking-widest text-on-surface-variant">or continue with</span>
              </div>
              
              <button className="w-full py-4 border border-outline-variant/50 rounded-full flex items-center justify-center gap-3 font-headline font-semibold text-on-surface hover:bg-surface-container transition-colors group">
                <img alt="Google Logo" className="w-5 h-5 grayscale group-hover:grayscale-0 transition-all" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5wfkd_ZwdKsXZF6VISs9dcwQNv4S_wHVdDOFQyProwqFhOvNoxsCOjFShB1r2xKDKgoCAoBF5PylqJMeaeFdJOltf9pgZIwTLJAzLLuYs0CtthnJ3o4SrC_zot1hZvfOumLclSTStxvVgnkTX9lGIuQ_-RI45EjMr45FNrnT-zR69JpqrJ392hgldO-1qVBjCeVxeooiFsP--UziMlXz9IIVa-YGuBL_gxM_HJYNRdHah4-WWFkaz399COuV3JHtBSHICcu4TDso"/>
                Sign up with Google
              </button>
              
              <p className="mt-10 text-center text-on-surface-variant font-body">
                Already measuring? 
                <Link to="/login" className="text-primary font-bold hover:underline decoration-2 underline-offset-4 ml-1">Log in</Link>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Register;
