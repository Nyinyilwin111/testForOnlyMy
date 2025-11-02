import { useNavigate, useLocation } from 'react-router-dom';
import chatIcon from '../assets/favicon.ico';

function ChatButton() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = () => {
    if (location.pathname === '/chatPage') {
      navigate('/dashboard'); // Go back to dashboard
    } else {
      navigate('/chatPage'); // Go to chat page
    }
  };

  // Determine button label or icon
  const isChatPage = location.pathname === '/chatPage';

  return (
    <button className="chat-floating-btn" onClick={handleClick}>
      {isChatPage ? 'BACK' : <img src={chatIcon} alt="Chat" className="chat-icon" />}
    </button>
  );
}

export default ChatButton;
