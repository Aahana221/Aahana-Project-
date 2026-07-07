import { useParams } from "react-router-dom"

export default function ContactPage (){
        const {id} = useParams()
    return (
        <div>
            <h1>Contact #{id}</h1>
            <p>Details will load here.</p>
        </div>
    );
}

