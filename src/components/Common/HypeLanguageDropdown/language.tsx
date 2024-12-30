import {
  Danish, Dutch, English, French,
  German, Italian, Japan, Korean, Polish,
  Portuguese, Spanish, Swedish, Turkish,
} from '@/icons';
import { LanguageOption } from './HypeLanguageDropdown.styles';

export const languages: LanguageOption[] = [
  { code: 'EN', label: 'English', icon: <English /> },
  { code: 'DE', label: 'German', icon: <German /> },
  { code: 'FR', label: 'French', icon: <French /> },
  { code: 'ES', label: 'Spanish', icon: <Spanish /> },
  { code: 'PT', label: 'Portuguese', icon: <Portuguese /> },
  { code: 'DK', label: 'Danish', icon: <Danish /> },
  { code: 'IT', label: 'Italian', icon: <Italian /> },
  { code: 'NL', label: 'Dutch', icon: <Dutch /> },
  { code: 'PL', label: 'Polish', icon: <Polish /> },
  { code: 'SE', label: 'Swedish', icon: <Swedish /> },
  { code: 'TR', label: 'Turkish', icon: <Turkish /> },
  { code: 'KR', label: 'Korean', icon: <Korean /> },
  { code: 'JP', label: 'Japan', icon: <Japan /> },
];
