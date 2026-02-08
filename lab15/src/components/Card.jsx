function Card(props) {
  return (
    <div className="card-block">
      <h3>{props.name}</h3>
      <p>Status: <strong>{props.status}</strong></p>
    </div>
  );
}
export default Card;