import ForumIcon from "@mui/icons-material/Forum";
import {UserDTO} from "../../redux/auth/AuthModel";
import './WelcomePage.css';

interface WelcomePageProps {
    reqUser: UserDTO | null;
}

const WelcomePage = (props: WelcomePageProps) => {
    return (
        <div className="welcomeContainer">
            <div className="innerWelcomeContainer">
                <ForumIcon sx={{
                    width: '10rem',
                    height: '10rem',
                }}/>
                <h1>Welcome, {props.reqUser?.fullName}!</h1>
                <p>Create New Chat First.!</p>
            </div>
        </div>
    );
};

export default WelcomePage;