import './CreateSingleChat.css'
import {Button, IconButton, InputAdornment, TextField} from "@mui/material";
import WestIcon from "@mui/icons-material/West";
import React, {useEffect, useState} from "react";
import {createChat, createGroupChat} from "../../redux/chat/ChatAction";
import {useDispatch, useSelector} from "react-redux";
import {AppDispatch, RootState} from "../../redux/Store";
import {UserDTO} from "../../redux/auth/AuthModel";
import GroupMember from "./GroupMember";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import {searchUser} from "../../redux/auth/AuthAction";

interface CreateSingleChatProps {
    setIsShowCreateSingleChat: (isShowSingleChat: boolean) => void;
}


const CreateSingleChat = (props: CreateSingleChatProps) => {

    const authState = useSelector((state: RootState) => state.auth);
    const token = localStorage.getItem('token');
    const dispatch: AppDispatch = useDispatch();
    const [selectedUser, setSelectedUser] = useState<UserDTO | null>(null);
    const [focused, setFocused] = useState<boolean>(false);
    const [userQuery, setUserQuery] = useState<string>("");

    useEffect(() => {
        if (token && userQuery.length > 0) {
            dispatch(searchUser(userQuery, token));
        }
    }, [userQuery, token]);

    const onHandleBack = () => {
        props.setIsShowCreateSingleChat(false);
    };

    const onCreate = () => {
        if (token && selectedUser) {
            dispatch(createChat(selectedUser.id, token));
            props.setIsShowCreateSingleChat(false);
        }
    };

    const onChangeQuery = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
        setUserQuery(e.target.value);
    };

    const onClearQuery = () => {
        setUserQuery("");
    };

    const getSearchEndAdornment = () => {
        return userQuery.length > 0 &&
            <InputAdornment position='end'>
                <IconButton onClick={onClearQuery}>
                    <ClearIcon/>
                </IconButton>
            </InputAdornment>
    };

    const onSetUser = (user: UserDTO) => {
        setSelectedUser(user);
    };

    return (
        <div className="createSingleChatOuterContainer">
            <div className="createSingleChatNavContainer">
                <IconButton onClick={onHandleBack}>
                    <WestIcon fontSize='medium'/>
                </IconButton>
                <h2>Create New Chat</h2>
            </div>
            <div className="createSingleChatTextContainer">
                <p className="createSingleChatText">Start chat with:</p>
            </div>
            <div className="createSingleChatSelectedUserContainer">
                {selectedUser && <GroupMember member={selectedUser} key={selectedUser.id}/>}
            </div>
            <div className="createSingleChatTextField">
                <TextField
                    id='searchUser'
                    type='text'
                    label='Search user to chat ...'
                    size='small'
                    fullWidth
                    value={userQuery}
                    onChange={onChangeQuery}
                    sx={{backgroundColor: 'white'}}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position='start'>
                                <SearchIcon/>
                            </InputAdornment>
                        ),
                        endAdornment: getSearchEndAdornment(),
                    }}
                    InputLabelProps={{
                        shrink: focused || userQuery.length > 0,
                        style: {marginLeft: focused || userQuery.length > 0 ? 0 : 30}
                    }}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}/>
            </div>
            <div className="createSingleChatUserContainer">
                {userQuery.length > 0 && authState.searchUser?.map((user: UserDTO) =>
                    <GroupMember member={user} onAddMember={onSetUser} key={user.id}/>)}
            </div>
            <div className="createSingleChatButton">
                <Button variant={"contained"} onClick={onCreate}>Create Chat</Button>
            </div>
        </div>
    );
};

export default CreateSingleChat;