import React from 'react';
import { HighlightedText } from './Input.styles';

export const renderHighlightedText = (text: string) => {
  if (!text) return null;

  const mentionRegex = /@[\w.-]+/g;
  const parts: Array<string | React.ReactNode> = [];
  let lastIndex = 0;
  let match;

  while ((match = mentionRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index));
    }

    const prefix = text.substring(0, match.index);
    const isAtStart = prefix.trim().length === 0;

    parts.push(
      <HighlightedText
        key={`mention-${match.index}`}
        className={isAtStart ? 'start-mention' : undefined}
      >
        {match[0]}
      </HighlightedText>
    );

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  return parts;
};
