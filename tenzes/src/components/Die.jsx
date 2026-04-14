export default function Die(props){

    const styles =props.isHeld ? { backgroundColor: "white" } : { backgroundColor: "green" }

    return(
        <button onClick={props.onClick} style={styles}>
            {props.value}
        </button>
    )

}