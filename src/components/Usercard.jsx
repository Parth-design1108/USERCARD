import "./usercard.css"
function Usercard(props) {
    return (
        <>
            <div className="div-container">
                <h1 id="first-heading">{props.name || "USER"}</h1>
                <img id="user-img" src={props.imagePath} alt="User's Image"></img>
                <p id="para">{props.info}</p>
            </div>
        </>
    )
}

export default Usercard
