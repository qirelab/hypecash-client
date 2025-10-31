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

  useEffect(() => {
    if (isDesktop) {
      router.push('/dashboard/earn');
      dispatch(openChat());
    };
  }, [isDesktop, router, dispatch]);

  return (
    <Box width="100vw" height="calc(100vh - 116px)">
      <Chat />
    </Box>
  );
};
