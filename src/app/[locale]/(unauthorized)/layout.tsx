import { Box } from '@mui/material';
import HypeAppBar from '@/components/Common/HypeAppBar/HypeAppBar';
import LeftNavBar from '@/components/LeftNavBar/leftNavBar';
import Footer from '@/components/Footer/Footer';
import WithoutAuth from '@/components/Common/HOC/WithoutAuth';

export default async function LocaleLayout({ children }: { children: React.ReactNode; }) {
  return (
    <WithoutAuth>
      <HypeAppBar
        name="Nikita"
        money={1234.34}
        icon="/images/logo.png"
      />
      <Box position="relative" marginLeft="256px" flexGrow={1}>
        <LeftNavBar />
        {children}
      </Box>
      <Footer />
    </WithoutAuth>
  );
}
