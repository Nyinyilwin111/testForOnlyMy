import React, { useEffect, useState } from "react";
import { Snackbar, Alert, Slide, Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { over } from "stompjs";
import SockJS from "sockjs-client";
import "./GroupChat.css";

function SlideDown(props: any) {
  return <Slide {...props} direction="down" />;
}

interface GroupChatProps {
  userId: string;
}

const GroupChat: React.FC<GroupChatProps> = ({ userId }) => {
  const navigate = useNavigate();
  const [stompClient, setStompClient] = useState<any>(null);
  const [notification, setNotification] = useState<string>("");

  useEffect(() => {
    const socket = new SockJS("http://localhost:8081/ws");
    const stomp = over(socket);
    stomp.connect({}, () => {
      setStompClient(stomp);
      stomp.subscribe(`/topic/chat-removed/${userId}`, (message) => {
        const chat = JSON.parse(message.body);
        setNotification(`You have been removed from "${chat.chatName}"`);
        setTimeout(() => navigate("/welcome"), 2500);
      });
    });

    return () => {
       stomp.disconnect(() => {}, {});
    };
  }, [userId, navigate]);

  return (
    <Box className="groupChatContainer">
      <Box className="chatHeader">
        <Typography className="chatTitle">Group Chat</Typography>
      </Box>

      <Box className="chatContent">
        {/* Messages will go here */}
      </Box>

      <Snackbar
        open={!!notification}
        autoHideDuration={2500}
        onClose={() => setNotification("")}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        TransitionComponent={SlideDown}
        className="snackbar"
      >
        <Alert severity="warning" variant="filled" className="alert">
          {notification}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default GroupChat;
