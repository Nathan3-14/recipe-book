import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { type State } from "../../App"
import { onValue, ref } from "firebase/database";
import { auth, db } from "../../funcs";
import { useNavigate } from "react-router";

export default function Login({state}: {state: State}) {
    const providerGoogle = new GoogleAuthProvider();
    const navigate = useNavigate();
    // const providerEmail = new EmailAuthProvider();
    

    const login = () => {
        signInWithPopup(auth, providerGoogle)
            .then((result) => {
                const user = result.user;
                state.setUserEmail(user.email);
                state.setUserId(user.uid);
                onValue(ref(db, `${user.uid}/username`), (snapshot) => {
                    state.setUsername(snapshot.val());
                })
            })
            .catch((error) => {
                alert(error.message);
        });
    };

    if (state.userID != "-1") {
        navigate("/");
    }

    return <div className="login page">
        <button onClick={() => login()}>Login with Google</button><br />
    </div>
}