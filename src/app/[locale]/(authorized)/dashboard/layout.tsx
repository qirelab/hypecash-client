import { Box } from '@mui/material';
import WithAuth from '@/components/Common/HOC/WithAuth';
import HypeAppBar from '@/components/Common/HypeAppBar/HypeAppBar';
import Footer from '@/components/Footer/Footer';

export default async function LocaleLayout({ children }: { children: React.ReactNode; }) {
  return (
    <WithAuth>
      <HypeAppBar
        name="Nikita"
        money={1234.34}
        icon="/images/logo.png"
      />
      <Box position="relative" marginLeft="256px" flexGrow={1}>
        {children}
      </Box>
      <Footer />
    </WithAuth>
  );
}
