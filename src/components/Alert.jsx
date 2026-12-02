export default function Alert({ title, variant, children }) {
  return (
    <>
      <div className={"alert alert-" + variant}>
        <h3 className="alert-title"> {title} </h3>
        <div> {children} </div>
      </div>
    </>
  );
}
