import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { type State } from "../../App"
import { redirect } from "react-router";
import { onValue, ref } from "firebase/database";
import { auth, db } from "../../funcs";

export default function Login({state}: {state: State}) {
    const providerGoogle = new GoogleAuthProvider();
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
        redirect("/");
    }

    return <>
        <button onClick={() => login()}>Login with Google</button><br />
    </>
}