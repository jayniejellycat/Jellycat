import { useState } from 'react';
import { useApp } from '../AppContext';

// Used by the Sign Up window in the header and by the Settings page
function AccountForm({ submitLabel = 'Save', onDone }) {
  const { account, signUp, updateAccount } = useApp();
  const [name, setName] = useState(account ? account.name : '');
  const [email, setEmail] = useState(account ? account.email : '');
  const [errors, setErrors] = useState({});

  function submit(e) {
    e.preventDefault();
    const found = {};
    if (!name.trim()) found.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) found.email = 'Please enter a valid email address.';
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    const data = { name: name.trim(), email: email.trim() };
    if (account) updateAccount(data);
    else signUp(data);
    if (onDone) onDone();
  }

  return (
    <form onSubmit={submit} noValidate>
      <label className="nm-field">
        <span>Name</span>
        <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" aria-invalid={!!errors.name} />
        {errors.name && <em className="nm-error">{errors.name}</em>}
      </label>
      <label className="nm-field">
        <span>Email</span>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" aria-invalid={!!errors.email} />
        {errors.email && <em className="nm-error">{errors.email}</em>}
      </label>
      <button className="nm-btn" type="submit">{submitLabel}</button>
      {!account && (
        <p className="nm-demo">Demo account: no password needed, and nothing leaves this browser.</p>
      )}
    </form>
  );
}

export default AccountForm;
