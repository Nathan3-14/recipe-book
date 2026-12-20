import type { State } from "../../App";

export default function Onboarding({state}: {state: State}) {
    console.log(state.userID);
    return <div className="onboarding page">
        <h1>New User</h1>
    </div>
}