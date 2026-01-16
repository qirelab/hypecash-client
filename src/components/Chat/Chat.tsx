import { useCallback, useState } from 'react';
import Header from './components/Header';
import Message from './components/Message';
import Input from './components/Input';
import {
  StyledChatContainer,
  StyledChatHeaderContainer,
  StyledChatInputContainer,
  StyledChatMessagesContainer,
  StyledMessagesList,
} from './Chat.styles';

const MESSAGE = {
  username: 'Name',
  avatarUrl: '/images/review-avatar.jpg',
  message: 'Hello! Is the Paypal withdrawl not working?!',
  timestamp: '10:00 AM',
  rating: 128,
};

const messages = Array(25).fill(null).map((_, idx) => (
  { id: idx, ...MESSAGE, username: MESSAGE.username + idx, rating: Math.floor(Math.random() * 150) }
));

const Chat: React.FC = () => {
  // TODO: fetch data here.
  const [textMentions, setTextMentions] = useState<string[]>([]);
  const onlineCount = 6794;

  const handleHelpCenterClick = useCallback(() => { }, []);

  const handleMessageClick = useCallback((username: string) => {
    setTextMentions((prev) => [...prev, `@${username}`]);
  }, []);

  const handleSubmit = useCallback((text: string) => {
    console.log('submit:', text);
    setTextMentions([]);
  }, []);

  const handleMentionsUpdate = useCallback((remainingMentions: string[]) => {
    setTextMentions(remainingMentions);
  }, []);

  return (
    <StyledChatContainer>
      <StyledChatHeaderContainer>
        <Header onlineCount={onlineCount} onHelpCenterClick={handleHelpCenterClick} />
      </StyledChatHeaderContainer>
      <StyledChatMessagesContainer>
        <StyledMessagesList>
          {messages.map((message, index) => (
            <Message key={message.id} index={index} onMessageClick={handleMessageClick} {...message} />
          ))}
        </StyledMessagesList>
      </StyledChatMessagesContainer>
      <StyledChatInputContainer>
        <Input mentions={textMentions} onSubmit={handleSubmit} onMentionsUpdate={handleMentionsUpdate} />
      </StyledChatInputContainer>
    </StyledChatContainer>
  );
};

export default Chat;
