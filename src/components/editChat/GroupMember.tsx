import {UserDTO} from "../../redux/auth/AuthModel";
import {Avatar, IconButton} from "@mui/material"
import {useSelector} from "react-redux";
import {RootState} from "../../redux/Store";
import {getInitialsFromName} from "../utils/Utils";
import './GroupMember.css';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

interface GroupMemberProps {
    member: UserDTO;
    onRemoveMember?: (member: UserDTO) => void;
    onAddMember?: (member: UserDTO) => void;
}

const GroupMember = (props: GroupMemberProps) => {

    const authState = useSelector((state: RootState) => state.auth);
    const currentUser = authState.reqUser;

    const initials: string = getInitialsFromName(props.member.fullName);

    const onRemove = () => {
        if (props.onRemoveMember) {
            props.onRemoveMember(props.member);
        }
    };

    const onAdd = () => {
        if (props.onAddMember) {
            props.onAddMember(props.member);
        }
    };

    return (
        <div className="groupMemberOuterContainer">
            <div className="groupMemberAvatarContainer">
                <Avatar sx={{
                    width: '2.5rem',
                    height: '2.5rem',
                    fontSize: '1rem',
                    mr: '0.75rem'
                }}>
                    {initials}
                </Avatar>
                <p>{props.member.fullName}</p>
            </div>

            {/* Add icon shown if onAddMember exists */}
            {props.onAddMember &&
                <IconButton onClick={onAdd}>
                    <AddIcon/>
                </IconButton>
            }

            {/* Remove icon shown only if member is current user */}
            {props.onRemoveMember && currentUser?.id === props.member.id &&
                <IconButton onClick={onRemove}>
                    <RemoveIcon/>
                </IconButton>
            }
        </div>
    );
};

export default GroupMember;
