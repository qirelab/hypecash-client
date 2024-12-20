import { Box } from '@mui/material';
import AuthBlock from '@/components/Auth/AuthBlock';

export default function HomePage() {
  return (
    <Box width="100%" height="100%" display="flex" alignItems="center" justifyContent="center" className="bg-darkblue-700">
      <AuthBlock/>
    </Box>
  );
}