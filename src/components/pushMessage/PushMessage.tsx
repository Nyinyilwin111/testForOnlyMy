import React from "react";
import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";
import './PushMessage.css';

interface State {
  message: string | null;
  visible: boolean;
}

export class PushMessage extends React.Component<{}, State> {
  private stompClient: Client | null = null;
  private hideTimer: any = null;

  constructor(props: {}) {
    super(props);
    this.state = {
      message: null,
      visible: false,
    };
  }

  componentDidMount() {
    const socket = new SockJS("http://localhost:8081/ws");
    const stompClient = new Client({
      webSocketFactory: () => socket as any,
      reconnectDelay: 5000,
      onConnect: () => {
        console.log("Connected to WebSocket");
        stompClient.subscribe("/topic/push", (msg) => {
          if (msg.body) {
            this.showMessage(msg.body);
          }
        });
      },
    });
    stompClient.activate();
    this.stompClient = stompClient;
  }

  showMessage(message: string) {
    // Clear any existing timer
    if (this.hideTimer) clearTimeout(this.hideTimer);

    // Show new message
    this.setState({ message, visible: true });

    // Hide after 3 seconds
    this.hideTimer = setTimeout(() => {
      this.setState({ visible: false });
    }, 3000);
  }

  componentWillUnmount() {
    this.stompClient?.deactivate();
    if (this.hideTimer) clearTimeout(this.hideTimer);
  }

  render() {
    if (!this.state.visible || !this.state.message) return null;

    return (
      <div className="pushContainer">
        <div className="pushBox">
          <p>{this.state.message}</p>
        </div>
      </div>
    );
  }
}
