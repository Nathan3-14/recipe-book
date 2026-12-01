import { useNavigate } from "react-router";
import type { State } from "../../App";
import { auth } from "../../funcs";

export default function Account({state}: {state: State}) {
    const navigate = useNavigate();

    return <div className="page account">
        <h1>Account Page</h1>
        <h3>{state.username}</h3>
        <button onClick={() => {
            if (confirm("Logout?")) {
                auth.signOut()
                    .catch((err) => {
                        alert(`An error occurred: ${err}`);
                    })
                    .then(() => {
                        state.setUserEmail("-1");
                        state.setUserId("-1");
                        state.setUsername("-1");

                        navigate("/");
                    })
                ;
            }
        }}>Logout</button>
    </div>
}