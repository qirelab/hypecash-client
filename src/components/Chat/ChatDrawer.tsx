import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import { closeChat } from '@/store/slice/chat';
import { StyledChatDrawer } from './ChatDrawer.styled';

const Chat = dynamic(() => import('./Chat'), { ssr: false });

interface Props {
  open: boolean;
}

const ChatDrawer: React.FC<Props> = ({ open }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { isTablet } = useBreakpoint();

  useEffect(() => {
    if (open && isTablet) {
      router.push('/dashboard/chat');
      dispatch(closeChat());
    };
  }, [open, isTablet, router, dispatch]);

  return (
    <StyledChatDrawer
      variant="persistent"
      anchor="right"
      open={open}
    >
      {open && <Chat />}
    </StyledChatDrawer>
  );
};

export default ChatDrawer;
