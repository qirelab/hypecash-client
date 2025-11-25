'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import dynamic from 'next/dynamic';
import { Box } from '@mui/material';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import { openChat } from '@/store/slice/chat';

const Chat = dynamic(() => import('@/components/Chat/Chat'), { ssr: false });

export default function ChatPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { isDesktop } = useBreakpoint();
  const hideChat = true; // ! hidden-functionality - chat

  useEffect(() => {
    // remove this `if` when chat will be implemented
    if (hideChat) {
      router.back();
    }

    if (isDesktop) {
      router.back();
      dispatch(openChat());
    };
  }, [isDesktop, router, dispatch]);

  

  return (
    <Box width="100vw" height="calc(100dvh - 116px)">
      <Chat />
    </Box>
  );
};
