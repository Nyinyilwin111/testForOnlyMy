import { Avatar, Badge } from "@mui/material";
import { getChatName, getInitialsFromName, transformDateToString } from "../utils/Utils";
import './ChatCard.css';
import { ChatDTO } from "../../redux/chat/ChatModel";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/Store";
import { MessageDTO } from "../../redux/message/MessageModel";

interface ChatCardProps {
  chat: ChatDTO;
}

const ChatCard = (props: ChatCardProps) => {
  const authState = useSelector((state: RootState) => state.auth);

  const name: string = getChatName(props.chat, authState.reqUser);
  const initials: string = getInitialsFromName(name);

  const messages: MessageDTO[] = props.chat.messages || [];

  const sortedMessages: MessageDTO[] = [...messages].sort(
    (a, b) => +new Date(a.timeStamp) - +new Date(b.timeStamp)
  );

  const lastMessage: MessageDTO | undefined =
    sortedMessages.length > 0 ? sortedMessages[sortedMessages.length - 1] : undefined;

  const lastMessageContent: string = lastMessage?.content
    ? lastMessage.content.length > 25
      ? lastMessage.content.slice(0, 25) + "..."
      : lastMessage.content
    : "";

  const lastMessageName: string = lastMessage
    ? lastMessage.user.fullName === authState.reqUser?.fullName
      ? "You"
      : lastMessage.user.fullName
    : "";

  const lastMessageString: string = lastMessage
    ? lastMessageName + ": " + lastMessageContent
    : "";

  const lastDate: string = lastMessage ? transformDateToString(new Date(lastMessage.timeStamp)) : "";

  const numberOfReadMessages: number = messages.filter(
    msg =>
      msg.user.id === authState.reqUser?.id ||
      msg.readBy?.includes(authState.reqUser!.id || "")
  ).length;

  const numberOfUnreadMessages: number = messages.length - numberOfReadMessages;

  return (
    <div className="chatCardOuterContainer">
      <div className="chatCardAvatarContainer">
        <Avatar
          sx={{
            width: '2.5rem',
            height: '2.5rem',
            fontSize: '1rem',
            mr: '0.75rem',
          }}
        >
          {initials}
        </Avatar>
      </div>
      <div className="chatCardContentContainer">
        <div className="chatCardContentInnerContainer">
          <p className="chatCardLargeTextContainer">{name}</p>
          <p className="chatCardSmallTextContainer">{lastDate}</p>
        </div>
        <div className="chatCardContentInnerContainer">
          <p className="chatCardSmallTextContainer">{lastMessageString}</p>
          <Badge
            badgeContent={numberOfUnreadMessages}
            color="primary"
            sx={{ mr: '0.75rem' }}
          />
        </div>
      </div>
    </div>
  );
};

export default ChatCard;
