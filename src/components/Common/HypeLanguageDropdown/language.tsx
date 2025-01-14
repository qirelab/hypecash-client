import {
  Danish, Dutch, English, French,
  German, Italian, Japan, Korean, Polish,
  Portuguese, Spanish, Swedish, Turkish,
} from '@/icons';
import languagesData from '@/store/static/Languages.json';
import { LanguageOption } from './HypeLanguageDropdown.styles';


const iconMap: Record<string, React.ReactNode> = {
  English: <English />,
  German: <German />,
  French: <French />,
  Spanish: <Spanish />,
  Portuguese: <Portuguese />,
  Danish: <Danish />,
  Italian: <Italian />,
  Dutch: <Dutch />,
  Polish: <Polish />,
  Swedish: <Swedish />,
  Turkish: <Turkish />,
  Korean: <Korean />,
  Japan: <Japan />,
};

export const languages: LanguageOption[] = languagesData.map((lang) => ({
  ...lang,
  icon: iconMap[lang.label] || null, 
}));

