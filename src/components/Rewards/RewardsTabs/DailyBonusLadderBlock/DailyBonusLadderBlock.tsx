import TopWins from './TopWins';
import Levels from './Levels';
import { StyledBlockContainer, StyledBlock } from './DailyBonusLadderBlock.styles';

const DailyBonusLadderBlock: React.FC = () => {
  return (
    <StyledBlockContainer>
      <StyledBlock>
        <Levels />
      </StyledBlock>
      <StyledBlock>
        <TopWins users={undefined} />
      </StyledBlock>
    </StyledBlockContainer>
  );
};

export default DailyBonusLadderBlock;
