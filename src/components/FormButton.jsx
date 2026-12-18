const FormButton = ({ children, className }) => {
  return (
    <>
      <button type="submit" className={className}>
        {children}
      </button>
    </>
  );
}

export default FormButton;
