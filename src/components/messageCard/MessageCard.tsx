import { MessageDTO } from "../../redux/message/MessageModel";
import { UserDTO } from "../../redux/auth/AuthModel";
import './MessageCard.css';
import { Chip, Avatar } from "@mui/material";
import { useEffect, useState } from "react";
import { getDateFormat } from "../utils/Utils";

interface MessageCardProps {
  message: MessageDTO;
  reqUser: UserDTO | null;
  isNewDate: boolean;
  isGroup: boolean;
}

const MessageCard = (props: MessageCardProps) => {
  const { message, reqUser, isNewDate, isGroup } = props;
  const user = message.user || { id: "", fullName: "Unknown" };
  const isOwnMessage = user.id === reqUser?.id;
  const date = new Date(message.timeStamp);
  const [timeString, setTimeString] = useState("");
  const backendUrl = "http://localhost:8081";

  const getRelativeTime = (date: Date): string => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (seconds < 60) return "Just now";
    if (minutes < 60) return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;
    if (hours < 24) return `${hours} hour${hours > 1 ? "s" : ""} ago`;
    if (days < 7) return `${days} day${days > 1 ? "s" : ""} ago`;
    return getDateFormat(date);
  };

  useEffect(() => {
    const update = () => setTimeString(getRelativeTime(date));
    update();
    const interval = setInterval(update, 30 * 1000);
    return () => clearInterval(interval);
  }, [date]);

  const avatarLetter = user.fullName.charAt(0).toUpperCase();

  const label = (
    <div className="bubbleContainer">
      {isGroup && !isOwnMessage && (
        <h4 className="senderName">{user.fullName}</h4>
      )}
      <p className="contentContainer">{message.content || ""}</p>
      <p className="timeContainer">{timeString}</p>
    </div>
  );

  const dateLabel = <p>{getDateFormat(date)}</p>;
  const filePath = message.filePath;
  const fileUrl = filePath ? `${backendUrl}/${filePath}` : "";

  const renderFilePreview = () => {
    if (!filePath) return null;

    // IMAGE FILES
    if (filePath.match(/\.(jpeg|jpg|png|gif|avif)$/i)) {
      const fileName = filePath.split("/").pop();

      const handleImageDownload = async () => {
        try {
          const response = await fetch(fileUrl);
          const blob = await response.blob();
          const url = window.URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = fileName || "image.jpg";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          window.URL.revokeObjectURL(url);
        } catch (error) {
          console.error("Image download failed:", error);
        }
      };

      return (
        <img
          src={fileUrl}
          alt="uploaded"
          className="previewImage"
          onClick={handleImageDownload}
        />
      );
    }

    // VIDEO FILES
    if (filePath.match(/\.(mp4|webm)$/i)) {
      const fileName = filePath.split("/").pop();

      const handleVideoDownload = async () => {
        try {
          const response = await fetch(fileUrl);
          const blob = await response.blob();
          const url = window.URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = fileName || "video.mp4";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          window.URL.revokeObjectURL(url);
        } catch (error) {
          console.error("Video download failed:", error);
        }
      };

      return (
        <div className="videoPreviewContainer">
          <video
            src={fileUrl}
            controls
            className="previewVideo"
          />
          <button
            onClick={handleVideoDownload}
            className="downloadButton"
          >
            ⬇ Download
          </button>
        </div>
      );
    }

    // DOCUMENT FILES
    if (filePath.match(/\.(pdf|docx?|xlsx?|pptx?)$/i)) {
      const fileName = filePath.split("/").pop();
      return (
        <a
          href={fileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="fileCard"
        >
          📄 {fileName}
        </a>
      );
    }

    return null;
  };

  return (
    <div className="messageCardInnerContainer">
      {isNewDate && (
        <div className="date">
          <Chip
            label={dateLabel}
            className="dateChip"
          />
        </div>
      )}

      <div className={`messageRow ${isOwnMessage ? 'ownRow' : 'otherRow'}`}>
        {!isOwnMessage && (
          <Avatar className="otherAvatar">
            {avatarLetter}
          </Avatar>
        )}

        <div className={isOwnMessage ? 'ownMessage' : 'othersMessage'}>
          <Chip
            label={label}
            className="messageChip"
          />
          {renderFilePreview()}
        </div>

        {isOwnMessage && (
          <Avatar className="ownAvatar">
            {avatarLetter}
          </Avatar>
        )}
      </div>
    </div>
  );
};

export default MessageCard;