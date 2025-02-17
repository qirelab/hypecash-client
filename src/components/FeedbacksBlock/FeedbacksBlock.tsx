'use client';

import { Box, CardActions, CardContent, Grid2, ListItem, ListItemAvatar, ListItemText, Typography } from '@mui/material';
import HypeCard from '@/components/Common/HypeCard/HypeCard';
import HypeAvatar from '@/components/Common/HypeAvatar/HypeAvatar';
import { FeedbacksBlockProps, StyledGridFeedBack } from './FeedbacksBlock.styles';

const FeedbacksBlock: React.FC<FeedbacksBlockProps> = ({ maxWidth='1105px' ,feedBacks, ...props }) => {
  return (
    <Grid2 {...props} container spacing="10px" rowSpacing="10px" width="100%" maxWidth={maxWidth}>
      {feedBacks.map(({ id, title, text, author, date, image }) => (
        <StyledGridFeedBack key={id} size={4}>
          <HypeCard type="feedback" height="100%">
            <CardContent>
              <Box>
                <img src="/images/feedback.png" alt="feedback" />
                <Typography>{title}</Typography>
              </Box>
              <Typography>{text}</Typography>
            </CardContent>
            <CardActions>
              <ListItem alignItems="center">
                <ListItemAvatar>
                  <HypeAvatar size="32px" showborder={false} src={image} />
                </ListItemAvatar>
                <ListItemText
                  primary={author}
                  secondary={date}
                />
              </ListItem>
            </CardActions>
          </HypeCard>
        </StyledGridFeedBack>
      ))}
    </Grid2>
  );
};

export default FeedbacksBlock;