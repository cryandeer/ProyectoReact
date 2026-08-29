const saludos = ({ nombre, apellidos }) => {
    return (
        <h1> Buenos dias {nombre}{apellidos}
            <saludos nombre="Anderson" apellidos="Penelope" /></h1 >
    )
}
export default saludos