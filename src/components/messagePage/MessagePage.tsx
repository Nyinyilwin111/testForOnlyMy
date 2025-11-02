import {
    Avatar,
    IconButton,
    InputAdornment,
    Menu,
    MenuItem,
    TextField,
} from "@mui/material";
import { getChatName, getInitialsFromName } from "../utils/Utils";
import React, { useEffect, useRef, useState, useMemo, useCallback } from "react";
import { ChatDTO } from "../../redux/chat/ChatModel";
import { UserDTO } from "../../redux/auth/AuthModel";
import { MessageDTO } from "../../redux/message/MessageModel";
import "./MesaggePage.css";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import SearchIcon from "@mui/icons-material/Search";
import SendIcon from "@mui/icons-material/Send";
import ClearIcon from "@mui/icons-material/Clear";
import MoodIcon from "@mui/icons-material/Mood";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import CloseIcon from "@mui/icons-material/Close";
import MessageCard from "../messageCard/MessageCard";
import { AppDispatch } from "../../redux/Store";
import { useDispatch } from "react-redux";
import { deleteChat } from "../../redux/chat/ChatAction";
import EmojiPicker from "emoji-picker-react";
import { EmojiClickData } from "emoji-picker-react/dist/types/exposedTypes";

interface MessagePageProps {
    chat: ChatDTO;
    reqUser: UserDTO | null;
    messages: MessageDTO[];
    newMessage: string;
    setNewMessage: (newMessage: string) => void;
    // Add optional file parameter  
    onSendMessage: (file?: File) => void;
    setIsShowEditGroupChat: (isShowEditGroupChat: boolean) => void;
    setCurrentChat: (chat: ChatDTO | null) => void;
}


export default function MessagePage(props: MessagePageProps) {
    const {
        chat,
        reqUser,
        messages,
        newMessage,
        setNewMessage,
        onSendMessage,
        setIsShowEditGroupChat,
        setCurrentChat,
    } = props;

    const [messageQuery, setMessageQuery] = useState<string>("");
    const [isFocused, setIsFocused] = useState<boolean>(false);
    const [isSearch, setIsSearch] = useState<boolean>(false);
    const [anchor, setAnchor] = useState<null | HTMLElement>(null);
    const [isEmojiPickerOpen, setIsEmojiPickerOpen] = useState<boolean>(false);
    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
    const [previews, setPreviews] = useState<{ url: string; type: string; name: string }[]>([]);
    const lastMessageRef = useRef<HTMLDivElement | null>(null);
    const dispatch: AppDispatch = useDispatch();
    const open = Boolean(anchor);
    const token: string | null = localStorage.getItem('token');

    // Sort messages by timestamp
    const sortedMessages = useMemo(
        () => [...messages].sort((a, b) => new Date(a.timeStamp).getTime() - new Date(b.timeStamp).getTime()),
        [messages]
    );

    // Auto scroll to bottom
    useEffect(() => {
        if (lastMessageRef.current) {
            lastMessageRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [sortedMessages]);

    // Menu handlers
    const onOpenMenu = (e: React.MouseEvent<HTMLButtonElement>) => setAnchor(e.currentTarget);
    const onCloseMenu = () => setAnchor(null);

    const onEditGroupChat = () => {
        onCloseMenu();
        setIsShowEditGroupChat(true);
    };

    const onDeleteChat = useCallback(() => {
        onCloseMenu();
        if (token) {
            dispatch(deleteChat(chat.id, token));
            setCurrentChat(null);
        }
    }, [chat.id, token, dispatch, setCurrentChat]);

    // Message input
    const onChangeNewMessage = (e: React.ChangeEvent<HTMLInputElement>) => {
        // setIsEmojiPickerOpen(false);
        setNewMessage(e.target.value);
    };

    const onChangeMessageQuery = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setMessageQuery(e.target.value.toLowerCase());
    };

    const onClearQuery = () => {
        setMessageQuery("");
        setIsSearch(false);
    };

    const getSearchEndAdornment = () => (
        <InputAdornment position="end">
            <IconButton onClick={onClearQuery}>
                <ClearIcon />
            </IconButton>
        </InputAdornment>
    );

    // Emoji picker
    const onEmojiClick = (e: EmojiClickData) => {
        // setIsEmojiPickerOpen(false);
        setNewMessage(newMessage + e.emoji);
    };

    // File upload
    const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files ? Array.from(e.target.files) : [];
        setSelectedFiles(files);

        const newPreviews = files.map((file) => ({
            url: file.type.startsWith("image/") || file.type.startsWith("video/")
                ? URL.createObjectURL(file)
                : "",
            type: file.type,
            name: file.name,
        }));
        setPreviews(newPreviews);
    };

    // Send message
    const handleSend = () => {
    if (selectedFiles.length > 0) {
        // Send each file separately
        selectedFiles.forEach((file) => {
        onSendMessage(file);
        });
    }

    if (newMessage.trim() !== "") {
        onSendMessage(); // send text only
    }

    // Clear inputs
    setSelectedFiles([]);
    setPreviews([]);
    setNewMessage("");
    };

    const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    // Filter messages
    const messagesToRender = useMemo(
        () =>
            messageQuery.length > 0
                ? sortedMessages.filter(
                    (msg) =>
                        (msg.content ?? "")
                            .toLowerCase()
                            .includes(messageQuery)
                )
                : sortedMessages,
        [messageQuery, sortedMessages]
    );

    return (
        <div className="outerMessagePageContainer">
            {/* Header */}
            <div className="messagePageHeaderContainer">
                <div className="messagePageInnerHeaderContainer">
                    <div className="messagePageHeaderNameContainer">
                        <Avatar sx={{ width: 40, height: 40, fontSize: 16, mr: 1 }}>
                            {getInitialsFromName(getChatName(chat, reqUser))}
                        </Avatar>
                        <p>{getChatName(chat, reqUser)}</p>
                    </div>
                    <div className="messagePageHeaderNameContainer">
                        {!isSearch && (
                            <IconButton onClick={() => setIsSearch(true)}>
                                <SearchIcon />
                            </IconButton>
                        )}
                        {isSearch && (
                            <TextField
                                type="text"
                                label="Search messages..."
                                size="small"
                                value={messageQuery}
                                onChange={onChangeMessageQuery}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <SearchIcon />
                                        </InputAdornment>
                                    ),
                                    endAdornment: getSearchEndAdornment(),
                                }}
                                onFocus={() => setIsFocused(true)}
                                onBlur={() => setIsFocused(false)}
                            />
                        )}
                        <IconButton onClick={onOpenMenu}>
                            <MoreVertIcon />
                        </IconButton>
                        <Menu anchorEl={anchor} open={open} onClose={onCloseMenu}>
                            {chat.isGroup && <MenuItem onClick={onEditGroupChat}>Edit Group Chat</MenuItem>}
                            <MenuItem onClick={onDeleteChat}>{chat.isGroup ? "Delete Group Chat" : "Delete Chat"}</MenuItem>
                        </Menu>
                    </div>
                </div>
            </div>

            {/* Messages */}
            <div className="messageContentContainer" onClick={() => setIsEmojiPickerOpen(false)}>
                {messagesToRender.map((msg) => (
                    <MessageCard key={msg.id} message={msg} reqUser={reqUser} isGroup={chat.isGroup} isNewDate={false} />
                ))}
                <div ref={lastMessageRef}></div>
            </div>

            {/* File previews */}
            {previews.length > 0 && (
            <div className="telegramFilePreviewContainer">
                {previews.map((file, index) => (
                <div key={index} className="telegramFilePreviewItem">
                    {file.url && file.type.startsWith("image/") && (
                    <img src={file.url} alt="preview" className="telegramPreviewImage"/>
                    )}
                    {file.url && file.type.startsWith("video/") && (
                    <video src={file.url} className="telegramPreviewImage" controls />
                    )}
                    {!file.url && (
                    <div className="telegramFileCard">
                        <p>{file.name}</p>
                    </div>
                    )}
                    <IconButton
                    size="small"
                    className="previewCloseBtn"
                    onClick={() => {
                        setSelectedFiles(selectedFiles.filter((_, i) => i !== index));
                        setPreviews(previews.filter((_, i) => i !== index));
                    }}
                    >
                    <CloseIcon fontSize="small" />
                    </IconButton>
                </div>
                ))}
            </div>
            )}
            {/* Footer */}
            <div className="footerContainer">
                <IconButton onClick={() => setIsEmojiPickerOpen((prev) => !prev)} style={{ marginBottom: "35px" }}>
                    <MoodIcon />
                </IconButton>

                <input type="file" id="fileUpload" style={{ display: "none" }} multiple onChange={onFileChange} />
                <label htmlFor="fileUpload">
                    <IconButton component="span" style={{ marginBottom: "35px" }}>
                        <AttachFileIcon />
                    </IconButton>
                </label>

                <TextField
                    type="text"
                    label="Enter new message..."
                    size="small"
                    style={{ width: "50%", marginBottom: "35px" }}
                    multiline
                    minRows={1}
                    maxRows={5}
                    value={newMessage}
                    onChange={onChangeNewMessage}
                    onKeyDown={onKeyDown}
                    InputProps={{
                        endAdornment: (
                            <InputAdornment position="end">
                                <IconButton onClick={handleSend}>
                                    <SendIcon />
                                </IconButton>
                            </InputAdornment>
                        ),
                        sx: { overflow: "hidden", resize: "none" },
                    }}
                />
            </div>

            {isEmojiPickerOpen && (
                <div className="emojiOuterContainer">
                    <EmojiPicker onEmojiClick={onEmojiClick} searchDisabled skinTonesDisabled />
                </div>
            )}
        </div>
    );
}
