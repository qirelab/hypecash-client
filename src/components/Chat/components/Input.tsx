import { useEffect, useState, type ChangeEvent, type KeyboardEvent, type UIEvent } from 'react';
import { Box } from '@mui/material';
import { SendMessage } from '@/icons';
import { StyledInput, StyledSubmitButton, HighlightOverlay } from './Input.styles';
import { renderHighlightedText } from './helpers';

interface Props {
  mentions: string[];
  onSubmit: (text: string) => void;
  onMentionsUpdate: (mentions: string[]) => void;
}

const Input: React.FC<Props> = ({ onSubmit, mentions, onMentionsUpdate }) => {
  const [text, setText] = useState('');
  const [scrollLeft, setScrollLeft] = useState(0);
  const disabled = !text.trim();

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = e.target.value;
    setText(value);
    setScrollLeft(e.target.scrollLeft);

    if (onMentionsUpdate) {
      const remainingMentions = mentions.filter((m) => value.includes(m));
      onMentionsUpdate(remainingMentions);
    }
  };

  const handleSubmit = () => {
    if (text.trim()) {
      onSubmit(text);
      setText('');
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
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
    <Box display="flex" gap="10px" position="relative">
      <Box position="relative" flex={1}>
        <StyledInput
          value={text}
          placeholder="Enter smt..."
          inputType="text"
          backgroundcolor="#1C2147"
          onKeyDown={handleKeyDown}
          onChange={handleChange}
          onScroll={(e: UIEvent<HTMLDivElement>) => {
            if (e.currentTarget) {
              setScrollLeft(e.currentTarget.scrollLeft);
            }
          }}
        />
        <Box overflow="hidden" height="100%" position="absolute" top={0} right={12} left={12}>
          <HighlightOverlay style={{ marginLeft: `-${scrollLeft}px` }}>
            {renderHighlightedText(text)}
          </HighlightOverlay>
        </Box>
      </Box>
      <StyledSubmitButton variant="contained" color="success" onClick={handleSubmit} disabled={disabled}>
        <SendMessage fill={disabled ? '#A7B1F4' : ''} />
      </StyledSubmitButton>
    </Box>
  );
};

export default Input;
