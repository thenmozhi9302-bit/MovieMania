
const Course1 = 'HTML'
function Course(props) {
    return (
        <div className="card">
        <img src={props.img}  />
        <h2>{props.name}</h2>
        <p>{props.price}</p>
        </div>
    );
}
export default Course;