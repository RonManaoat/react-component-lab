function UserCard(props) {
  return (
    <div className="card">
      <h2>{props.name}</h2>

      <p>Course: {props.course}</p>

      <p>School: {props.school}</p>
    </div>
  );
}

export default UserCard;
