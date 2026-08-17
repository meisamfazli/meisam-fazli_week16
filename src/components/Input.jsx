function Input({ value, handleChange }) {
  return (
    <div className="input">
      <input
        type="text"
        value={value}
        onChange={handleChange}
      />
    </div>
  );
}

export default Input;