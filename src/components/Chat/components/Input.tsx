import { useEffect, useState, type ChangeEvent, type KeyboardEvent } from 'react';
import { Box } from '@mui/material';
import { SendMessage } from '@/icons';
import { StyledInput, StyledSubmitButton } from './Input.styles';

interface Props {
  mentions: string[];
  onSubmit: (text: string) => void;
  onMentionsUpdate: (mentions: string[]) => void;
}

const Input: React.FC<Props> = ({ onSubmit, mentions, onMentionsUpdate }) => {
  const [text, setText] = useState('');

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = e.target.value;
    setText(value);

    if (onMentionsUpdate) {
      const remainingMentions = mentions.filter((m) => value.includes(m));
      onMentionsUpdate(remainingMentions);
    };
  };

  const handleSubmit = () => {
    if (text.trim()) {
      onSubmit(text);
      setText('');
    };
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter') {
      handleSubmit();
    };
  };

  useEffect(() => {
    if (mentions.length === 0) return;

    setText((prev) => {
      let result = prev;
      mentions.forEach((mention) => {
        if (!result.includes(mention)) {
          result += (result ? ' ' : '') + mention;
        }
      });
      return result;
    });
  }, [mentions]);

  return (
    <Box display="flex" gap="10px">
      <StyledInput
        value={text}
        placeholder="Enter smt..."
        inputType="text"
        backgroundcolor="#1C2147"
        onKeyDown={handleKeyDown}
        onChange={handleChange}
      />
      <StyledSubmitButton variant="contained" color="success" onClick={handleSubmit} disabled={!text.trim()}>
        <SendMessage />
      </StyledSubmitButton>
    </Box>
  );
};

export default Input;
