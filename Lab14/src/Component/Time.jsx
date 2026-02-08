function Time() {
  const date = new Date();
  const timeOnly = date.toLocaleTimeString(); // This gets just the time

  return (
    <div className="time-block">
      <p>The date now is:</p>
      <h2>{timeOnly}</h2>
    </div>
  );
}
export default Time;