import { useState } from 'react';
import { FiEye, FiEyeOff } from 'react-icons/fi';

// Password field that is hidden by default.
// The eye button on the right shows or hides what was typed.
function PasswordInput({
  name,
  value,
  onChange,
  placeholder,
  required,
  minLength,
  autoComplete
}) {

  const [visible, setVisible] = useState(false);

  const label = visible ? 'Hide password' : 'Show password';

  return (
    <div className="password-field">

      <input
        type={visible ? 'text' : 'password'}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        minLength={minLength}
        autoComplete={autoComplete}
      />

      <button
        type="button"
        className="password-toggle"
        onClick={() => setVisible(current => !current)}
        aria-label={label}
        title={label}
      >
        {visible ? <FiEyeOff /> : <FiEye />}
      </button>

    </div>
  );
}

export default PasswordInput;