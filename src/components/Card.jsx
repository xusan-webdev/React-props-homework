export default function Card({ title, children }) {
  return (
    <div ClassName="card">
      <h3 ClassName="card-title"> {title} </h3>
      {children}
    </div>
  );
}
